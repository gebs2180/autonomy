/** Sending one app email: check it, take a place under the daily limits, send it, give the place back if refused. */
import { APP_DAILY_LIMIT, RESEND_ORIGIN, RESEND_TIMEOUT_MS, SENDER_DOMAIN, TOTAL_DAILY_LIMIT, USER_AGENT } from "./config";
import { release, reserve } from "./counts";
import { errorName, log } from "./log";
import { isKeyRefused, readError } from "./resend";
import type { MailFailureCode, MailMessage, MailResult } from "./types";

/** A slug, as `new-app` makes them. No "/", which separates the app from its key in an idempotency key. */
const APP_PATTERN = /^[a-z0-9](?:[a-z0-9-]{0,62})$/;
/** An address or `Name <address>`: no control characters, and nothing in the name that could start another address. */
const SENDER_PATTERN = /^(?:[^\p{Cc}<>@,;:"\\]*<([^\s<>@,;:"\\]+)@([^\s<>@,;:"\\]+)>|([^\s<>@,;:"\\]+)@([^\s<>@,;:"\\]+))$/u;
/** One address. Resend checks the rest; this only keeps a second address or a header out. */
const ADDRESS_PATTERN = /^[^\s<>,;]+@[^\s<>,;@]+$/;

export function isAllowedSender(from: unknown): boolean {
  if (typeof from !== "string") return false;
  const match = SENDER_PATTERN.exec(from);
  const domain = match?.[2] ?? match?.[4];
  return domain?.toLowerCase() === SENDER_DOMAIN;
}

/** The first problem with the message, or undefined. Checked at runtime: callers are separate deployments. */
function messageProblem(message: MailMessage): string | undefined {
  const isAddress = (value: unknown) => typeof value === "string" && ADDRESS_PATTERN.test(value);
  if (!isAddress(message.to)) return "to must be one address";
  if (message.replyTo !== undefined && !isAddress(message.replyTo)) return "replyTo must be one address";
  for (const field of ["subject", "text", "html"] as const) {
    if (typeof message[field] !== "string") return `${field} must be text`;
  }
  const key: unknown = message.idempotencyKey;
  if (key !== undefined && (typeof key !== "string" || key === "")) return "idempotencyKey must be text";
  return undefined;
}

/**
 * The key Resend sees: the app, then a hash of the app's own key. The app keeps two apps' equal keys apart; the hash
 * keeps it under Resend's 256 characters and keeps an address inside a key (alerts have one) out of Resend's records.
 */
async function resendIdempotencyKey(app: string, key: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key));
  return `${app}/${[...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("")}`;
}

export async function sendMail(
  env: Env,
  props: unknown,
  message: MailMessage,
  { now = new Date(), fetch: doFetch = fetch }: { now?: Date; fetch?: typeof fetch } = {},
): Promise<MailResult> {
  const app = (props as { app?: unknown } | null | undefined)?.app;
  if (typeof app !== "string" || !APP_PATTERN.test(app)) {
    log("error", "mail.refused", { app: "?", code: "bad_app" });
    return { ok: false, code: "bad_app", status: 400, message: "The binding has no usable props.app (a lowercase slug)" };
  }
  const refuse = (code: MailFailureCode, status: number, text: string): MailResult => {
    log("warn", "mail.refused", { app, code, status });
    return { ok: false, code, status, message: text };
  };

  if (typeof message !== "object" || message === null) return refuse("bad_message", 400, "No message");
  if (!isAllowedSender(message.from)) {
    return refuse("bad_sender", 403, `The sender must be at exactly ${SENDER_DOMAIN}, with no , : ; @ or quotes in its name`);
  }
  const problem = messageProblem(message);
  if (problem) return refuse("bad_message", 400, problem);

  let place: Awaited<ReturnType<typeof reserve>>;
  try {
    place = await reserve(env.DB, app, now);
  } catch (error) {
    log("error", "mail.count_failed", { app, error: errorName(error) });
    return refuse("unavailable", 503, "The daily count can't be read, so nothing was sent");
  }
  if (place === "app_limit") return refuse(place, 429, `Over the app's limit of ${APP_DAILY_LIMIT} emails a day`);
  if (place === "total_limit") return refuse(place, 429, `Over the limit of ${TOTAL_DAILY_LIMIT} emails a day for all apps`);

  let response: Response;
  try {
    const headers: Record<string, string> = {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      "User-Agent": USER_AGENT,
    };
    if (message.idempotencyKey !== undefined) {
      headers["Idempotency-Key"] = await resendIdempotencyKey(app, message.idempotencyKey);
    }
    response = await doFetch(`${RESEND_ORIGIN}/emails`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        from: message.from,
        to: [message.to],
        ...(message.replyTo === undefined ? {} : { reply_to: [message.replyTo] }),
        subject: message.subject,
        text: message.text,
        html: message.html,
      }),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });
  } catch (error) {
    // Resend may have the email and only its answer was lost, so the place stays taken: the limits must hold.
    log("error", "mail.no_answer", { app, error: errorName(error) });
    return refuse("no_answer", 504, `Resend didn't answer (${errorName(error)})`);
  }

  if (!response.ok) {
    const error = await readError(response);
    await release(env.DB, app, now).catch((cause: unknown) => {
      log("error", "mail.release_failed", { app, error: errorName(cause) });
    });
    if (isKeyRefused(response.status, error)) {
      return refuse("key_refused", response.status, "Resend refused the mail Worker's API key");
    }
    // Resend's message can quote the recipient; its error name can't, as long as it looks like one.
    const name = error.name && /^[a-z_]{1,60}$/.test(error.name) ? `, ${error.name}` : "";
    return refuse("rejected", response.status, `Resend refused the email (HTTP ${response.status}${name})`);
  }

  const body: { id?: unknown } | null = await response.json<{ id?: unknown }>().catch(() => null);
  log("info", "mail.sent", { app });
  return { ok: true, id: typeof body?.id === "string" ? body.id : undefined };
}

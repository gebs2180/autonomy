/** Whether Resend accepts the key, found out without sending an email. */
import { KEY_CHECK_EVERY_MS, RESEND_ORIGIN, RESEND_TIMEOUT_MS, USER_AGENT } from "./config";
import { errorName, log } from "./log";
import { isKeyRefused, isSendingOnlyKey, readError } from "./resend";
import type { KeyStatus } from "./types";

/**
 * Asks Resend to list domains. A sending-only key isn't allowed to, and Resend says exactly that (401, "restricted to
 * only send emails"), which it can only say about a key it knows. A key it doesn't know gets "API key is invalid".
 * Anything else, an outage or a rate limit included, is "unknown".
 */
async function askResend(key: string, doFetch: typeof fetch): Promise<KeyStatus> {
  try {
    const response = await doFetch(`${RESEND_ORIGIN}/domains?limit=1`, {
      headers: { Authorization: `Bearer ${key}`, "User-Agent": USER_AGENT },
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });
    if (response.ok) {
      await response.body?.cancel();
      return "ok";
    }
    const error = await readError(response);
    if (isSendingOnlyKey(response.status, error)) return "ok";
    if (isKeyRefused(response.status, error)) return "refused";
    log("warn", "key.unclear_answer", { status: response.status });
    return "unknown";
  } catch (error) {
    log("warn", "key.no_answer", { error: errorName(error) });
    return "unknown";
  }
}

/**
 * The key's status, at most KEY_CHECK_EVERY_MS old. One request claims the next check in a single SQL statement; the
 * others get the stored answer, which is "unknown" while that check runs (a stale "ok" would hide a refused key).
 */
export async function keyStatus(
  env: Env,
  { now = new Date(), fetch: doFetch = fetch }: { now?: Date; fetch?: typeof fetch } = {},
): Promise<KeyStatus> {
  // Nothing can be sent without a key, so this needs no call.
  if (!env.RESEND_API_KEY) return "refused";
  try {
    return await cachedStatus(env, now, doFetch);
  } catch (error) {
    // Without the database there is no ten-minute limit either, so don't ask Resend.
    log("error", "key.database_failed", { error: errorName(error) });
    return "unknown";
  }
}

async function cachedStatus(env: Env, now: Date, doFetch: typeof fetch): Promise<KeyStatus> {
  const at = now.getTime();
  const claimed = await env.DB.prepare(
    `INSERT INTO key_status (id, status, checked_at) VALUES (1, 'unknown', ?1)
     ON CONFLICT (id) DO UPDATE SET status = 'unknown', checked_at = ?1 WHERE checked_at <= ?2
     RETURNING id`,
  )
    .bind(at, at - KEY_CHECK_EVERY_MS)
    .first();
  if (!claimed) {
    const row = await env.DB.prepare("SELECT status FROM key_status WHERE id = 1").first<{ status: KeyStatus }>();
    return row?.status ?? "unknown";
  }
  const status = await askResend(env.RESEND_API_KEY, doFetch);
  try {
    // Only this check's own row, in case a slow one finishes after the next has started.
    await env.DB.prepare("UPDATE key_status SET status = ?1 WHERE id = 1 AND checked_at = ?2").bind(status, at).run();
  } catch (error) {
    // This request still has the answer; the next ones get "unknown" until the next check.
    log("error", "key.store_failed", { error: errorName(error) });
  }
  if (status === "refused") log("error", "key.refused");
  return status;
}

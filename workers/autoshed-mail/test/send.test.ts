import { env, exports } from "cloudflare:workers";
import { describe, expect, it, vi } from "vitest";

import { APP_DAILY_LIMIT, TOTAL_DAILY_LIMIT } from "../src/config";
import { sendMail } from "../src/send";
import type { MailMessage } from "../src/types";

const now = new Date("2027-01-06T15:00:00Z");
const DAY = "2027-01-06";

const message: MailMessage = {
  from: "Sitslot <noreply@autoshed.app>",
  to: "someone@example.test",
  subject: "Confirm your email",
  text: "Open https://sitslot.autoshed.app/verify?token=secret-token",
  html: "<p>Open the link</p>",
};

const accepted = () => vi.fn<typeof fetch>(() => Promise.resolve(Response.json({ id: "email_123" })));
const answers = (status: number, body: unknown) =>
  vi.fn<typeof fetch>(() => Promise.resolve(Response.json(body, { status })));

function send(app: string, options: { message?: Partial<MailMessage>; fetch?: typeof fetch; now?: Date } = {}) {
  return sendMail(
    env,
    { app },
    { ...message, ...options.message },
    { now: options.now ?? now, fetch: options.fetch ?? accepted() },
  );
}

async function setCount(app: string, sent: number, day = DAY) {
  await env.DB.prepare("INSERT INTO send_count (day, app, sent) VALUES (?1, ?2, ?3)").bind(day, app, sent).run();
}

async function countOf(app: string, day = DAY) {
  const row = await env.DB.prepare("SELECT sent FROM send_count WHERE day = ?1 AND app = ?2")
    .bind(day, app)
    .first<{ sent: number }>();
  return row?.sent ?? 0;
}

describe("sending", () => {
  it("posts to Resend with the key, a User-Agent and Reply-To", async () => {
    const fetchStub = accepted();
    const result = await send("sitslot", { fetch: fetchStub, message: { replyTo: "support@autoshed.app" } });

    expect(result).toEqual({ ok: true, id: "email_123" });
    const [url, init] = fetchStub.mock.calls[0] ?? [];
    expect(url).toBe("https://api.resend.com/emails");
    const headers = new Headers(init?.headers);
    expect(headers.get("authorization")).toBe("Bearer re_testOnlyNotARealKey");
    expect(headers.get("user-agent")).toBe("autoshed-mail/1.0");
    expect(headers.has("idempotency-key")).toBe(false);
    expect(JSON.parse(init?.body as string)).toEqual({
      from: message.from,
      to: [message.to],
      reply_to: ["support@autoshed.app"],
      subject: message.subject,
      text: message.text,
      html: message.html,
    });
  });

  it("passes on only the fields it knows, so a caller can't add recipients", async () => {
    const fetchStub = accepted();
    await send("sitslot", { fetch: fetchStub, message: { bcc: "other@example.test" } as Partial<MailMessage> });
    expect(JSON.parse(fetchStub.mock.calls[0]?.[1]?.body as string)).not.toHaveProperty("bcc");
  });

  it("takes the app from the binding's props, over a real service binding call", async () => {
    vi.mocked(globalThis.fetch).mockImplementation(() => Promise.resolve(Response.json({ id: "email_rpc" })));
    // A field in the message can't change who is counted.
    const sender = exports.MailSender({ props: { app: "sitslot" } });
    const result = await sender.send({ ...message, app: "bowerkeep" } as MailMessage);
    expect(result).toEqual({ ok: true, id: "email_rpc" });
    const { results } = await env.DB.prepare("SELECT app, sent FROM send_count").all();
    expect(results).toEqual([{ app: "sitslot", sent: 1 }]);
  });

  it.each([undefined, {}, { app: "" }, { app: "Sit Slot" }, { app: "a/b" }, { app: 7 }])(
    "refuses a binding without a usable app name: %j",
    async (props) => {
      const fetchStub = accepted();
      const result = await sendMail(env, props, message, { now, fetch: fetchStub });
      expect(result).toMatchObject({ ok: false, code: "bad_app" });
      expect(fetchStub).not.toHaveBeenCalled();
    },
  );
});

describe("daily limits", () => {
  it("has the limits decided on 2026-12-21", () => {
    expect([APP_DAILY_LIMIT, TOTAL_DAILY_LIMIT]).toEqual([50, 90]);
  });

  it("accepts an app's 50th email and refuses its 51st as over the app's limit", async () => {
    await setCount("sitslot", 49);
    expect(await send("sitslot")).toMatchObject({ ok: true });
    const fetchStub = accepted();
    expect(await send("sitslot", { fetch: fetchStub })).toMatchObject({ ok: false, code: "app_limit", status: 429 });
    expect(fetchStub).not.toHaveBeenCalled();
    expect(await countOf("sitslot")).toBe(50);
  });

  it("refuses the 91st email as over the total, even from an app that has sent none", async () => {
    await setCount("sitslot", 45);
    await setCount("bowerkeep", 44);
    expect(await send("bowerkeep")).toMatchObject({ ok: true });
    const fetchStub = accepted();
    expect(await send("newapp", { fetch: fetchStub })).toMatchObject({ ok: false, code: "total_limit", status: 429 });
    expect(fetchStub).not.toHaveBeenCalled();
    expect(await countOf("newapp")).toBe(0);
  });

  it("starts both counts again at 00:00 UTC", async () => {
    await setCount("sitslot", 50);
    await setCount("bowerkeep", 40);
    const last = new Date("2027-01-06T23:59:59.999Z");
    const midnight = new Date("2027-01-07T00:00:00.000Z");
    expect(await send("sitslot", { now: last })).toMatchObject({ code: "app_limit" });
    expect(await send("newapp", { now: last })).toMatchObject({ code: "total_limit" });
    expect(await send("sitslot", { now: midnight })).toMatchObject({ ok: true });
    expect(await send("newapp", { now: midnight })).toMatchObject({ ok: true });
    expect(await countOf("sitslot", "2027-01-07")).toBe(1);
  });

  it("accepts exactly one of two concurrent calls at 49", async () => {
    await setCount("sitslot", 49);
    const fetchStub = accepted();
    const results = await Promise.all([send("sitslot", { fetch: fetchStub }), send("sitslot", { fetch: fetchStub })]);
    expect(results.filter((r) => r.ok)).toHaveLength(1);
    expect(results.filter((r) => !r.ok)).toMatchObject([{ code: "app_limit" }]);
    expect(fetchStub).toHaveBeenCalledOnce();
  });

  it("holds the total under concurrent calls from different apps", async () => {
    await setCount("sitslot", 50);
    await setCount("bowerkeep", 38);
    const results = await Promise.all(["a", "b", "c", "d", "e"].map((app) => send(app)));
    expect(results.filter((r) => r.ok)).toHaveLength(2);
  });

  it("deletes counts older than a week", async () => {
    await setCount("sitslot", 5, "2026-12-29");
    await setCount("sitslot", 5, "2026-12-31");
    await send("sitslot");
    expect(await countOf("sitslot", "2026-12-29")).toBe(0);
    expect(await countOf("sitslot", "2026-12-31")).toBe(5);
  });
});

describe("failures", () => {
  it("does not count an email Resend rejects, and says why without quoting Resend", async () => {
    await setCount("sitslot", 49);
    const rejected = answers(422, { name: "validation_error", message: "Invalid `to`: someone@example.test" });
    const result = await send("sitslot", { fetch: rejected });
    expect(result).toEqual({ ok: false, code: "rejected", status: 422, message: "Resend refused the email (HTTP 422, validation_error)" });
    expect(await countOf("sitslot")).toBe(49);
    expect(await send("sitslot")).toMatchObject({ ok: true });
  });

  it.each([
    [401, { name: "validation_error", message: "API key is invalid" }],
    [403, { name: "restricted_api_key", message: "API key is not active" }],
    [403, { name: "suspended_api_key", message: "This API key is suspended" }],
  ])("reports a refused key: %i %j", async (status, body) => {
    expect(await send("sitslot", { fetch: answers(status, body) })).toMatchObject({ ok: false, code: "key_refused", status });
    expect(await countOf("sitslot")).toBe(0);
  });

  it("passes Resend's own 429 on, uncounted", async () => {
    const quota = answers(429, { name: "daily_quota_exceeded", message: "You have exceeded your daily email sending quota." });
    expect(await send("sitslot", { fetch: quota })).toMatchObject({ code: "rejected", status: 429 });
    expect(await countOf("sitslot")).toBe(0);
  });

  it("does not quote an error name that isn't a plain identifier", async () => {
    const odd = answers(400, { name: "bad someone@example.test", message: "x" });
    expect(await send("sitslot", { fetch: odd })).toMatchObject({ message: "Resend refused the email (HTTP 400)" });
  });

  it("keeps the count when Resend never answers, because the email may have gone out", async () => {
    const timeout = vi.fn<typeof fetch>(() => Promise.reject(new DOMException("timed out", "TimeoutError")));
    expect(await send("sitslot", { fetch: timeout })).toMatchObject({ ok: false, code: "no_answer", status: 504 });
    expect(await countOf("sitslot")).toBe(1);
  });

  it("counts an accepted email whose answer can't be read", async () => {
    const odd = vi.fn<typeof fetch>(() => Promise.resolve(new Response("not json")));
    expect(await send("sitslot", { fetch: odd })).toEqual({ ok: true, id: undefined });
    expect(await countOf("sitslot")).toBe(1);
  });

  it("refuses to send when it can't count", async () => {
    const fetchStub = accepted();
    const broken = { ...env, DB: { prepare: () => { throw new Error("D1 is down"); } } } as unknown as Env;
    expect(await sendMail(broken, { app: "sitslot" }, message, { now, fetch: fetchStub })).toMatchObject({
      ok: false,
      code: "unavailable",
      status: 503,
    });
    expect(fetchStub).not.toHaveBeenCalled();
  });
});

describe("sender", () => {
  it.each(["Sitslot <noreply@autoshed.app>", "noreply@autoshed.app", "Zoe's Dog & Cat Co. <hello@AUTOSHED.app>"])(
    "accepts %s",
    async (from) => {
      expect(await send("sitslot", { message: { from } })).toMatchObject({ ok: true });
    },
  );

  it.each([
    "Sitslot <noreply@other.example>",
    "Sitslot <noreply@autoshed.app.evil.example>",
    "Sitslot <noreply@hello.autoshed.app>",
    "Sitslot <noreply@notautoshed.app>",
    "Sitslot <noreply@autoshed.app@evil.example>",
    "Sitslot <noreply@autoshed.app> <x@evil.example>",
    "a@evil.example, noreply@autoshed.app",
    "noreply@autoshed.app <x@evil.example>",
    "Sitslot <noreply@autoshed.app>\r\nBcc: x@evil.example",
    "Sit\nslot <noreply@autoshed.app>",
    "noreply@autoshed.app\n",
    "@autoshed.app",
    "",
  ])("refuses %j", async (from) => {
    const fetchStub = accepted();
    expect(await send("sitslot", { fetch: fetchStub, message: { from } })).toMatchObject({ ok: false, code: "bad_sender" });
    expect(fetchStub).not.toHaveBeenCalled();
    expect(await countOf("sitslot")).toBe(0);
  });
});

describe("sender name", () => {
  it("is named in the refusal, since the domain may be right", async () => {
    const result = await send("sitslot", { message: { from: "Paws, Claws & Co <noreply@autoshed.app>" } });
    expect(result).toMatchObject({ ok: false, code: "bad_sender" });
    expect(result).toHaveProperty("message", expect.stringMatching(/exactly autoshed\.app.*name/));
  });
});

describe("message", () => {
  it.each<[string, Partial<MailMessage>]>([
    ["no recipient", { to: "" }],
    ["two recipients", { to: "a@example.test, b@example.test" }],
    ["a list of recipients", { to: ["a@example.test"] as unknown as string }],
    ["a line break in Reply-To", { replyTo: "a@example.test\r\nBcc: b@example.test" }],
    ["no subject", { subject: undefined as unknown as string }],
    ["an idempotency key that isn't text", { idempotencyKey: 7 as unknown as string }],
  ])("refuses %s", async (_what, change) => {
    const fetchStub = accepted();
    expect(await send("sitslot", { fetch: fetchStub, message: change })).toMatchObject({ ok: false, code: "bad_message" });
    expect(fetchStub).not.toHaveBeenCalled();
    expect(await countOf("sitslot")).toBe(0);
  });

  it("refuses something that isn't a message at all", async () => {
    expect(await sendMail(env, { app: "sitslot" }, null as unknown as MailMessage, { now, fetch: accepted() })).toMatchObject({
      code: "bad_message",
    });
  });
});

describe("idempotency keys", () => {
  const keyFor = async (app: string, idempotencyKey: string) => {
    const fetchStub = accepted();
    await send(app, { fetch: fetchStub, message: { idempotencyKey } });
    return new Headers(fetchStub.mock.calls[0]?.[1]?.headers).get("idempotency-key");
  };

  it("are separated by app, and stable within one", async () => {
    const [sitslot, bowerkeep, again] = [
      await keyFor("sitslot", "verify/user-1"),
      await keyFor("bowerkeep", "verify/user-1"),
      await keyFor("sitslot", "verify/user-1"),
    ];
    expect(sitslot).not.toBe(bowerkeep);
    expect(sitslot).toBe(again);
    expect(sitslot).toMatch(/^sitslot\/[0-9a-f]{64}$/);
  });

  it("fit Resend's 256 characters however long the app's key is", async () => {
    const key = await keyFor("a".repeat(63), "k".repeat(1000));
    expect(key?.length).toBeLessThanOrEqual(256);
  });
});

describe("what is stored and logged", () => {
  it("is never a recipient, body, link, subject, key or idempotency key", async () => {
    const lines: unknown[] = [];
    for (const level of ["log", "info", "warn", "error"] as const) {
      vi.spyOn(console, level).mockImplementation((...args: unknown[]) => void lines.push(...args));
    }
    await send("sitslot", { message: { idempotencyKey: "alert-1-someone@example.test" } });
    await send("sitslot", { fetch: answers(422, { name: "validation_error", message: "bad someone@example.test" }) });
    await send("sitslot", { fetch: vi.fn<typeof fetch>(() => Promise.reject(new Error("re_testOnlyNotARealKey https://x"))) });
    await setCount("bowerkeep", 88);
    await send("sitslot");
    await send("sitslot");
    const tables = await env.DB.batch([env.DB.prepare("SELECT * FROM send_count"), env.DB.prepare("SELECT * FROM key_status")]);
    vi.restoreAllMocks();

    expect(lines.length).toBeGreaterThan(3);
    const all = JSON.stringify([lines, tables.map((t) => t.results)]);
    for (const secret of ["example.test", "https://", "secret-token", "Confirm your email", "re_test", "alert-1"]) {
      expect(all).not.toContain(secret);
    }
  });
});

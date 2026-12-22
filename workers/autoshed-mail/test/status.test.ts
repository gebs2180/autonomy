import { env, exports } from "cloudflare:workers";
import { describe, expect, it, vi } from "vitest";

import { MailStatus } from "../src/index";
import { keyStatus } from "../src/status";

const start = new Date("2027-01-06T15:00:00Z");
const after = (ms: number) => new Date(start.getTime() + ms);
const TEN_MINUTES = 10 * 60 * 1000;

const answers = (status: number, body: unknown) =>
  vi.fn<typeof fetch>(() => Promise.resolve(Response.json(body, { status })));
/** What Resend answers a good sending-only key on a read endpoint. */
const sendingOnly = () => answers(401, { name: "restricted_api_key", message: "This API key is restricted to only send emails." });
const invalid = () => answers(400, { name: "validation_error", message: "API key is invalid" });

const check = (fetchStub: typeof fetch, now = start) => keyStatus(env, { now, fetch: fetchStub });

describe("key status", () => {
  it("asks a read endpoint, so no email is sent", async () => {
    const fetchStub = sendingOnly();
    await check(fetchStub);
    const [url, init] = fetchStub.mock.calls[0] ?? [];
    expect(url).toBe("https://api.resend.com/domains?limit=1");
    expect(init?.method ?? "GET").toBe("GET");
    expect(new Headers(init?.headers).get("user-agent")).toBe("autoshed-mail/1.0");
  });

  it("is ok for a good sending-only key", async () => {
    expect(await check(sendingOnly())).toBe("ok");
  });

  it("is ok for a key that may read", async () => {
    expect(await check(answers(200, { object: "list", data: [] }))).toBe("ok");
  });

  it.each([
    [400, { name: "validation_error", message: "API key is invalid" }],
    [401, { name: "validation_error", message: "API key is invalid" }],
    [401, { name: "missing_api_key", message: "Missing API Key" }],
    [403, { name: "restricted_api_key", message: "API key is not active" }],
    [403, { name: "suspended_api_key", message: "This API key is suspended" }],
  ])("is refused for %i %j", async (status, body) => {
    expect(await check(answers(status, body))).toBe("refused");
  });

  it.each([
    [500, { name: "application_error", message: "An unexpected error occurred." }],
    [503, { name: "service_unavailable", message: "Unavailable" }],
    [503, { name: "validation_error", message: "API key is invalid" }],
    [429, { name: "rate_limit_exceeded", message: "Too many requests." }],
    [400, { name: "validation_error", message: "The `limit` field must be a number" }],
    [401, { name: "something_new", message: "?" }],
    [403, {}],
    [404, null],
  ])("is unknown for %i %j", async (status, body) => {
    expect(await check(answers(status, body))).toBe("unknown");
  });

  it("is unknown when Resend doesn't answer, or answers something unreadable", async () => {
    const timeout = vi.fn<typeof fetch>(() => Promise.reject(new DOMException("timed out", "TimeoutError")));
    expect(await check(timeout)).toBe("unknown");
    const html = vi.fn<typeof fetch>(() => Promise.resolve(new Response("<html>", { status: 401 })));
    expect(await check(html, after(TEN_MINUTES))).toBe("unknown");
  });

  it("makes one Resend call for two requests within ten minutes, and a new one after", async () => {
    const first = invalid();
    expect(await check(first)).toBe("refused");
    const second = sendingOnly();
    expect(await check(second, after(TEN_MINUTES - 1))).toBe("refused");
    expect(second).not.toHaveBeenCalled();
    expect(await check(second, after(TEN_MINUTES))).toBe("ok");
    expect(second).toHaveBeenCalledOnce();
  });

  it("makes one Resend call for concurrent requests", async () => {
    const fetchStub = sendingOnly();
    await Promise.all([check(fetchStub), check(fetchStub), check(fetchStub)]);
    expect(fetchStub).toHaveBeenCalledOnce();
    expect(await check(fetchStub, after(1000))).toBe("ok");
  });

  it("is unknown while a check is running, not the last answer", async () => {
    await check(sendingOnly());
    let release = (_: Response) => {};
    const slow = vi.fn<typeof fetch>(() => new Promise((done) => (release = done)));
    const running = check(slow, after(TEN_MINUTES));
    await vi.waitFor(() => expect(slow).toHaveBeenCalled());
    expect(await check(sendingOnly(), after(TEN_MINUTES + 100))).toBe("unknown");
    release(Response.json({ name: "validation_error", message: "API key is invalid" }, { status: 400 }));
    expect(await running).toBe("refused");
  });

  it("is refused without a call when no key is set", async () => {
    const fetchStub = sendingOnly();
    expect(await keyStatus({ ...env, RESEND_API_KEY: "" }, { now: start, fetch: fetchStub })).toBe("refused");
    expect(fetchStub).not.toHaveBeenCalled();
  });

  it("is unknown, without a call, when the database doesn't answer", async () => {
    const fetchStub = sendingOnly();
    const prepare = () => {
      throw new Error("D1 is down");
    };
    expect(await keyStatus({ ...env, DB: { prepare } as unknown as D1Database }, { now: start, fetch: fetchStub })).toBe("unknown");
    expect(fetchStub).not.toHaveBeenCalled();
  });

  it("still gives Resend's answer when it can't be stored", async () => {
    const prepare = (sql: string) => {
      if (sql.startsWith("UPDATE key_status")) throw new Error("D1 is down");
      return env.DB.prepare(sql);
    };
    expect(await keyStatus({ ...env, DB: { prepare } as unknown as D1Database }, { now: start, fetch: invalid() })).toBe("refused");
  });

  it("answers over the site's binding, which can't send", async () => {
    vi.mocked(globalThis.fetch).mockImplementation(sendingOnly());
    expect(await exports.MailStatus({ props: {} }).keyStatus()).toBe("ok");
    expect("send" in MailStatus.prototype).toBe(false);
  });
});

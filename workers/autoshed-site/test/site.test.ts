import { createExecutionContext, waitOnExecutionContext } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

import { CAMPAIGNS, CHANNELS, CONTACT_EMAIL, DAILY_CLICK_CAP, NAME_MAX_LENGTH, NAME_PATTERN, OWNER_NAME, OWNER_PLACE } from "../src/config";
import { handleRequest } from "../src/index";
import { isAllowedDestination, resolveLink } from "../src/links";

const BROWSER = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36";
const now = new Date("2027-01-06T15:00:00Z");

async function get(url: string, init: RequestInit = {}) {
  const ctx = createExecutionContext();
  const headers = new Headers(init.headers);
  if (!headers.has("user-agent")) headers.set("user-agent", BROWSER);
  const response = await handleRequest(new Request(url, { ...init, headers }), env, ctx, now);
  await waitOnExecutionContext(ctx);
  return response;
}

async function counts() {
  const { results } = await env.DB.prepare(
    "SELECT day, channel, campaign, clicks, bot_clicks FROM link_click ORDER BY channel, campaign",
  ).all();
  return results;
}

describe("root page", () => {
  it("serves the page with who runs it, how to reach him and how to opt out", async () => {
    const response = await get("https://autoshed.app/");
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("text/html; charset=utf-8");
    const html = await response.text();
    expect(html).toContain(OWNER_NAME);
    expect(html).toContain(OWNER_PLACE);
    expect(html).toContain(`mailto:${CONTACT_EMAIL}`);
    expect(html).toMatch(/no thanks/i);
    expect(html).toContain('<html lang="en">');
  });

  it("has no scripts, external resources or noindex", async () => {
    const html = await (await get("https://autoshed.app/")).text();
    expect(html).not.toMatch(/<script|<iframe|<img|<link rel="stylesheet"|@import|noindex/i);
    // The only absolute URL is its own canonical link.
    const urls = html.match(/https?:\/\/[^\s"'<>]+/g) ?? [];
    expect(urls).toEqual(["https://autoshed.app/"]);
  });

  it("sends the security headers", async () => {
    const response = await get("https://autoshed.app/");
    expect(response.headers.get("content-security-policy")).toContain("default-src 'none'");
    expect(response.headers.get("content-security-policy")).not.toContain("script-src");
    expect(response.headers.get("x-content-type-options")).toBe("nosniff");
    expect(response.headers.get("set-cookie")).toBeNull();
  });

  it("answers HEAD without a body", async () => {
    const response = await get("https://autoshed.app/", { method: "HEAD" });
    expect(response.status).toBe(200);
    expect(response.body).toBeNull();
  });

  it("refuses other methods", async () => {
    const response = await get("https://autoshed.app/", { method: "POST", body: "x" });
    expect(response.status).toBe(405);
    expect(response.headers.get("allow")).toBe("GET, HEAD");
  });

  it("serves robots.txt that keeps crawlers off /go/", async () => {
    const response = await get("https://autoshed.app/robots.txt");
    expect(response.status).toBe(200);
    expect(await response.text()).toContain("Disallow: /go/");
  });

  it.each(["/index.html", "/favicon.ico", "/go", "/go/", "/admin", "//evil.example", "/%2F%2Fevil.example"])(
    "404s %s",
    async (path) => {
      const response = await get(`https://autoshed.app${path}`);
      expect(response.status).toBe(404);
      expect(response.headers.get("location")).toBeNull();
    },
  );
});

describe("hello.autoshed.app", () => {
  it.each(["/", "/go/direct-note/bowerkeep", "/anything?x=https://evil.example"])("redirects %s to the root page", async (path) => {
    const response = await get(`https://hello.autoshed.app${path}`);
    expect(response.status).toBe(302);
    expect(response.headers.get("location")).toBe("https://autoshed.app/");
  });
});

describe("tracked links", () => {
  it("redirects to the allow-listed page with utm_source and utm_campaign, and counts the click", async () => {
    const response = await get("https://autoshed.app/go/direct-note/bowerkeep");
    expect(response.status).toBe(302);
    expect(response.headers.get("location")).toBe(
      "https://bowerkeep.autoshed.app/?utm_source=direct-note&utm_campaign=bowerkeep",
    );
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(response.headers.get("set-cookie")).toBeNull();
    expect(await counts()).toEqual([
      { day: "2027-01-06", channel: "direct-note", campaign: "bowerkeep", clicks: 1, bot_clicks: 0 },
    ]);
  });

  it("accepts one trailing slash", async () => {
    const response = await get("https://autoshed.app/go/host/bowerkeep/");
    expect(response.status).toBe(302);
  });

  it("ignores the request's query string and never forwards it", async () => {
    const response = await get("https://autoshed.app/go/group/bowerkeep?utm_source=ads&next=https://evil.example");
    expect(response.headers.get("location")).toBe("https://bowerkeep.autoshed.app/?utm_source=group&utm_campaign=bowerkeep");
  });

  it("adds up clicks per day, channel and campaign", async () => {
    await get("https://autoshed.app/go/intro/bowerkeep");
    await get("https://autoshed.app/go/intro/bowerkeep");
    await get("https://autoshed.app/go/social/bowerkeep");
    expect(await counts()).toEqual([
      { day: "2027-01-06", channel: "intro", campaign: "bowerkeep", clicks: 2, bot_clicks: 0 },
      { day: "2027-01-06", channel: "social", campaign: "bowerkeep", clicks: 1, bot_clicks: 0 },
    ]);
  });

  it.each([
    ["no user agent", { "user-agent": "" }, "GET"],
    ["a link previewer", { "user-agent": "facebookexternalhit/1.1" }, "GET"],
    ["a crawler", { "user-agent": "Mozilla/5.0 (compatible; Googlebot/2.1)" }, "GET"],
    ["a HEAD request", {}, "HEAD"],
  ])("counts %s as a bot click, and still redirects", async (_name, headers, method) => {
    const response = await get("https://autoshed.app/go/direct-note/bowerkeep", { headers, method });
    expect(response.status).toBe(302);
    expect(await counts()).toEqual([
      { day: "2027-01-06", channel: "direct-note", campaign: "bowerkeep", clicks: 0, bot_clicks: 1 },
    ]);
  });

  it("stops counting a link at the daily cap but keeps redirecting", async () => {
    await env.DB.prepare(
      "INSERT INTO link_click (day, channel, campaign, clicks, bot_clicks) VALUES ('2027-01-06', 'host', 'bowerkeep', ?1, 0)",
    )
      .bind(DAILY_CLICK_CAP)
      .run();
    const response = await get("https://autoshed.app/go/host/bowerkeep");
    expect(response.status).toBe(302);
    expect(await counts()).toEqual([
      { day: "2027-01-06", channel: "host", campaign: "bowerkeep", clicks: DAILY_CLICK_CAP, bot_clicks: 0 },
    ]);
  });

  it.each([
    "/go/email/bowerkeep", // unknown channel
    "/go/direct-note/counterlot", // unknown campaign
    "/go/Direct-Note/bowerkeep", // names are lowercase
    "/go/direct-note/constructor", // not an own key
    "/go/direct-note/__proto__",
    "/go/direct-note/bowerkeep/extra",
    "/go/direct-note//bowerkeep",
    "/go/direct-note/bowerkeep//",
    "/go/direct-note/bowerkeep%2F",
    "/go/direct-note/%62owerkeep",
    "/go/direct-note/https:%2F%2Fevil.example",
    "/go/direct-note",
  ])("404s %s without counting", async (path) => {
    const response = await get(`https://autoshed.app${path}`);
    expect(response.status).toBe(404);
    expect(response.headers.get("location")).toBeNull();
    expect(await counts()).toEqual([]);
  });

  it("still redirects when counting fails", async () => {
    const broken = { ...env, DB: { prepare: () => { throw new Error("D1 down"); } } as unknown as D1Database };
    const ctx = createExecutionContext();
    const response = await handleRequest(
      new Request("https://autoshed.app/go/direct-note/bowerkeep", { headers: { "user-agent": BROWSER } }),
      broken,
      ctx,
      now,
    );
    await waitOnExecutionContext(ctx);
    expect(response.status).toBe(302);
  });
});

describe("mail status", () => {
  const status = async (keyStatus: () => Promise<unknown>, init?: RequestInit) => {
    const ctx = createExecutionContext();
    const fake = { ...env, MAIL_STATUS: { keyStatus } as unknown as Service };
    return handleRequest(new Request("https://autoshed.app/status/mail", init), fake, ctx, now);
  };

  it.each(["ok", "refused", "unknown"])("says %s and nothing else", async (answer) => {
    const response = await status(async () => answer);
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("text/plain; charset=utf-8");
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(await response.text()).toBe(`${answer}\n`);
  });

  it("says unknown when the mail Worker is down", async () => {
    const response = await status(async () => {
      throw new Error("internal detail");
    });
    expect(response.status).toBe(200);
    expect(await response.text()).toBe("unknown\n");
  });

  it("lets the check finish when the visitor disconnects", async () => {
    // The mail Worker stores "unknown" until its check ends, so a check cut short would hide a refused key.
    const kept: Promise<unknown>[] = [];
    const ctx = { waitUntil: (promise: Promise<unknown>) => void kept.push(promise) } as unknown as ExecutionContext;
    const binding = { keyStatus: async () => "refused" } as unknown as Service;
    await handleRequest(new Request("https://autoshed.app/status/mail"), { ...env, MAIL_STATUS: binding }, ctx, now);
    expect(await Promise.all(kept)).toEqual(["refused"]);
  });

  it("never passes on an answer it doesn't know", async () => {
    expect(await (await status(async () => "re_secret")).text()).toBe("unknown\n");
  });

  it("reaches MailStatus through the binding in wrangler.jsonc", async () => {
    // vitest.config.ts runs a stand-in mail Worker whose MailStatus says "ok".
    expect(await (await get("https://autoshed.app/status/mail")).text()).toBe("ok\n");
  });

  it("is read-only, and only at that path on that host", async () => {
    let calls = 0;
    const counted = async () => {
      calls += 1;
      return "ok";
    };
    expect((await status(counted, { method: "POST" })).status).toBe(405);
    expect((await status(counted, { method: "HEAD" })).body).toBeNull();
    expect(calls).toBe(0);
    expect((await get("https://autoshed.app/status")).status).toBe(404);
    expect((await get("https://autoshed.app/status/mail/x")).status).toBe(404);
    expect((await get("https://hello.autoshed.app/status/mail")).status).toBe(302);
  });
});

describe("allow-list", () => {
  it("has the five channels decided on 2026-12-15", () => {
    expect([...CHANNELS].sort()).toEqual(["direct-note", "group", "host", "intro", "social"]);
  });

  it("names every channel and campaign in the URL-safe shape", () => {
    for (const name of [...CHANNELS, ...CAMPAIGNS.keys()]) {
      expect(name.length).toBeLessThanOrEqual(NAME_MAX_LENGTH);
      expect(name).toMatch(NAME_PATTERN);
    }
  });

  it("sends every campaign only to https on a subdomain of autoshed.app", () => {
    expect(CAMPAIGNS.size).toBeGreaterThan(0);
    for (const [campaign, destination] of CAMPAIGNS) {
      expect(isAllowedDestination(destination), `${campaign}: ${destination}`).toBe(true);
      expect(new URL(destination).searchParams.has("utm_source")).toBe(false);
      expect(resolveLink(`/go/direct-note/${campaign}`)?.location.startsWith(destination)).toBe(true);
    }
  });

  it.each([
    "http://bowerkeep.autoshed.app/",
    "https://autoshed.app.evil.example/",
    "https://evilautoshed.app/",
    "https://user:pass@bowerkeep.autoshed.app/",
    "https://bowerkeep.autoshed.app:8443/",
    "javascript:alert(1)",
    "//bowerkeep.autoshed.app/",
  ])("rejects %s as a destination", (destination) => {
    expect(isAllowedDestination(destination)).toBe(false);
  });

  it("keeps HTML-special characters out of the page's config values", () => {
    for (const value of [OWNER_NAME, OWNER_PLACE, CONTACT_EMAIL]) {
      expect(value).not.toMatch(/[<>&"']/);
    }
  });
});

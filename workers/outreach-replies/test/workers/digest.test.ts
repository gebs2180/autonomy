import { env } from "cloudflare:workers";
import { describe, expect, it, vi } from "vitest";

import { buildDigest, loadDigestData, runDigest, type DigestData } from "../../src/digest";
import { digest, inboundMessage, send } from "../../src/schema";
import { db } from "../../src/store";

const database = db(env.DB);
const now = new Date("2027-01-07T12:00:00Z");
const TEST = "2026-12-petsitter-waitlist";

function empty(overrides: Partial<DigestData> = {}): DigestData {
  return { day: "2027-01-07", outreachEnabled: false, newMessages: [], tests: [], suppressionTotal: 0, unmatchedBounces: 0, ...overrides };
}

describe("buildDigest", () => {
  it("says nothing new, and how to add sends, on a quiet day", () => {
    const { subject, text } = buildDigest(empty());
    expect(subject).toBe("Outreach digest 2027-01-07: nothing new");
    expect(text).toContain("Sending switch (OUTREACH_ENABLED): off");
    expect(text).toContain("No sends recorded yet");
  });

  it("counts new messages by label and lists senders and subjects", () => {
    const { subject, text } = buildDigest(
      empty({
        newMessages: [
          { id: 1, receivedAt: now, fromAddress: "a@x.example", subject: "Re: slots", label: "reply", testId: TEST, contactEmail: "a@x.example", snippet: "We use paper" },
          { id: 2, receivedAt: now, fromAddress: "b@x.example", subject: "Re: slots", label: "opt_out", testId: TEST, contactEmail: "b@x.example", snippet: "No thanks" },
          { id: 3, receivedAt: now, fromAddress: "mailer-daemon@g.example", subject: "Failure", label: "bounce", testId: null, contactEmail: null, snippet: "" },
          { id: 4, receivedAt: now, fromAddress: "noreply@google.com", subject: "Report", label: "report", testId: null, contactEmail: null, snippet: "" },
        ],
      }),
    );
    expect(subject).toBe("Outreach digest 2027-01-07: 4 new (1 reply, 1 opt-out, 1 bounce, 1 DMARC report)");
    expect(text).toContain(`- reply [${TEST}]: a@x.example`);
    expect(text).toContain('"We use paper"');
    expect(text).toContain(`- opt-out [${TEST}]: b@x.example`);
    expect(text).toContain("- bounce [no test matched]: bounce for unknown address");
    expect(text).not.toContain("noreply@google.com");
  });

  it("shows per-test rates and the bounce stop rule", () => {
    const { text } = buildDigest(
      empty({
        tests: [{ testId: TEST, contacts: 20, sendsLast24h: 5, followUps: 0, failedSends: 0, replied: 3, optOuts: 1, bounces: 1, autoReplies: 2 }],
      }),
    );
    expect(text).toContain("Contacts: 20; sends in the last 24 hours: 5");
    expect(text).toContain("Replied: 3 (15%); opt-outs: 1; bounces: 1 (5%)");
    expect(text).toContain("STOP RULE");
  });

  it("keeps a hostile subject on one line", () => {
    const { text } = buildDigest(
      empty({ newMessages: [{ id: 1, receivedAt: now, fromAddress: "a@x.example", subject: "hi\r\nBcc: x@y", label: "reply", testId: null, contactEmail: "a@x.example", snippet: "" }] }),
    );
    expect(text).toContain("Subject: hi Bcc: x@y");
  });
});

describe("loadDigestData and runDigest", () => {
  async function seed() {
    await database.insert(send).values([
      { testId: TEST, contactEmail: "a@x.example", template: "first", sentAt: new Date("2027-01-06T15:00:00Z") },
      { testId: TEST, contactEmail: "b@x.example", template: "first", sentAt: new Date("2027-01-06T15:05:00Z") },
      { testId: TEST, contactEmail: "c@x.example", template: "first", sentAt: new Date("2027-01-01T15:00:00Z") },
      { testId: TEST, contactEmail: "c@x.example", template: "follow_up", sentAt: new Date("2027-01-06T16:00:00Z") },
      { testId: TEST, contactEmail: "d@x.example", template: "first", sentAt: new Date("2027-01-06T16:00:00Z"), status: "failed" },
    ]);
    const base = { envelopeFrom: "", recipient: "zach@hello.autoshed.app", subject: "Re: slots", snippet: "", receivedAt: new Date("2027-01-06T20:00:00Z") };
    await database.insert(inboundMessage).values([
      { ...base, messageId: "<1>", fromAddress: "a@x.example", label: "reply", contactEmail: "a@x.example", testId: TEST },
      { ...base, messageId: "<2>", fromAddress: "a@x.example", label: "reply", contactEmail: "a@x.example", testId: TEST },
      { ...base, messageId: "<3>", fromAddress: "b@x.example", label: "opt_out", contactEmail: "b@x.example", testId: TEST },
      { ...base, messageId: "<4>", fromAddress: "mailer-daemon@g.example", label: "bounce", contactEmail: null, testId: null },
      { ...base, messageId: "<old>", fromAddress: "z@x.example", label: "reply", contactEmail: "z@x.example", testId: null, digestedAt: new Date("2027-01-06T12:00:00Z") },
    ]);
  }

  it("totals sends and replies per test and lists only undigested messages", async () => {
    await seed();
    const data = await loadDigestData(database, now, false);
    expect(data.newMessages.map((m) => m.subject)).toHaveLength(4);
    expect(data.unmatchedBounces).toBe(1);
    expect(data.tests).toEqual([
      { testId: TEST, contacts: 3, sendsLast24h: 3, followUps: 1, failedSends: 1, replied: 1, optOuts: 1, bounces: 0, autoReplies: 0 },
    ]);
  });

  it("sends through Resend once a day and marks messages digested", async () => {
    await seed();
    const fetchStub = vi.fn<typeof fetch>(() => Promise.resolve(Response.json({ id: "email_1" })));
    const config = { ...env, RESEND_API_KEY: "re_testOnly", DIGEST_TO: "inbox@example.test" };

    expect(await runDigest(config, database, now, fetchStub)).toEqual({ sent: true, emailId: "email_1" });
    const [url, init] = fetchStub.mock.calls[0] ?? [];
    expect(url).toBe("https://api.resend.com/emails");
    const headers = new Headers(init?.headers);
    expect(headers.get("Authorization")).toBe("Bearer re_testOnly");
    expect(headers.get("Idempotency-Key")).toBe("outreach-digest/2027-01-07");
    const body = JSON.parse(init?.body as string) as { from: string; to: string[]; subject: string };
    expect(body.from).toBe("Outreach digest <digest@hello.autoshed.app>");
    expect(body.to).toEqual(["inbox@example.test"]);
    expect(body.subject).toContain("4 new");

    const undigested = (await database.select().from(inboundMessage)).filter((m) => m.digestedAt === null);
    expect(undigested).toHaveLength(0);
    expect(await database.select().from(digest)).toHaveLength(1);

    // A retried cron run the same day sends nothing.
    expect(await runDigest(config, database, now, fetchStub)).toEqual({ sent: false, emailId: null });
    expect(fetchStub).toHaveBeenCalledOnce();
  });

  it("leaves messages for the next run when Resend refuses", async () => {
    await seed();
    const fetchStub = vi.fn<typeof fetch>(() => Promise.resolve(new Response("rate limited", { status: 429 })));
    const config = { ...env, RESEND_API_KEY: "re_testOnly", DIGEST_TO: "inbox@example.test" };
    await expect(runDigest(config, database, now, fetchStub)).rejects.toThrow(/429/);
    const undigested = (await database.select().from(inboundMessage)).filter((m) => m.digestedAt === null);
    expect(undigested).toHaveLength(4);
    expect(await database.select().from(digest)).toHaveLength(0);
  });

  it("refuses a digest address on the outreach subdomain", async () => {
    const config = { ...env, RESEND_API_KEY: "re_testOnly", DIGEST_TO: "zach@hello.autoshed.app" };
    await expect(runDigest(config, database, now, vi.fn<typeof fetch>())).rejects.toThrow(/loop/);
  });
});

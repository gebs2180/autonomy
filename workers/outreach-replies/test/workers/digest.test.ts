import { env } from "cloudflare:workers";
import { describe, expect, it, vi } from "vitest";

import { buildDigest, DIGEST_LIST_LIMIT, loadDigestData, runDigest, type DigestData, type NewMessage } from "../../src/digest";
import { digest, inboundMessage, LABELS, send, type Label } from "../../src/schema";
import { DAILY_LOG_CAP, db } from "../../src/store";

const database = db(env.DB);
const now = new Date("2027-01-07T12:00:00Z");
const TEST = "2026-12-petsitter-waitlist";

function empty(overrides: Partial<DigestData> = {}): DigestData {
  const newCounts = Object.fromEntries(LABELS.map((label) => [label, 0])) as Record<Label, number>;
  return {
    day: "2027-01-07",
    outreachEnabled: false,
    newCounts,
    newMessages: [],
    unverified: 0,
    cappedDays: [],
    maxId: null,
    tests: [],
    suppressionTotal: 0,
    unmatchedBounces: 0,
    ...overrides,
  };
}

/** Digest data for these messages, as loadDigestData would count and list them. */
function withMessages(messages: NewMessage[], overrides: Partial<DigestData> = {}): DigestData {
  const data = empty(overrides);
  for (const m of messages) data.newCounts[m.label]++;
  data.newMessages = messages.filter((m) => m.label !== "report");
  data.unverified = data.newMessages.filter((m) => !m.senderVerified).length;
  return data;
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
      withMessages([
        { id: 1, receivedAt: now, fromAddress: "a@x.example", subject: "Re: slots", label: "reply", testId: TEST, contactEmail: "a@x.example", snippet: "We use paper", senderVerified: true },
        { id: 2, receivedAt: now, fromAddress: "b@x.example", subject: "Re: slots", label: "opt_out", testId: TEST, contactEmail: "b@x.example", snippet: "No thanks", senderVerified: true },
        { id: 3, receivedAt: now, fromAddress: "mailer-daemon@g.example", subject: "Failure", label: "bounce", testId: null, contactEmail: null, snippet: "", senderVerified: true },
        { id: 4, receivedAt: now, fromAddress: "noreply@google.com", subject: "Report", label: "report", testId: null, contactEmail: null, snippet: "", senderVerified: true },
      ]),
    );
    expect(subject).toBe("Outreach digest 2027-01-07: 4 new (1 reply, 1 opt-out, 1 bounce, 1 DMARC report)");
    expect(text).toContain(`- reply [${TEST}]: a@x.example`);
    expect(text).toContain('"We use paper"');
    expect(text).toContain(`- opt-out [${TEST}]: b@x.example`);
    expect(text).toContain("- bounce [no test matched]: bounce for unknown address");
    expect(text).not.toContain("noreply@google.com");
    expect(text).not.toContain("unverified");
  });

  it("marks unverified senders and says what to do", () => {
    const { text } = buildDigest(
      withMessages([
        { id: 1, receivedAt: now, fromAddress: "b@x.example", subject: "stop", label: "opt_out", testId: null, contactEmail: "b@x.example", snippet: "unsubscribe", senderVerified: false },
      ]),
    );
    expect(text).toContain("- opt-out [UNVERIFIED sender]: b@x.example");
    expect(text).toContain("1 message from unverified senders: not matched to a test and not suppressed");
  });

  it("shows per-test rates and the bounce stop rule", () => {
    const { text } = buildDigest(
      empty({
        tests: [{ testId: TEST, contacts: 20, sendsLast24h: 5, followUps: 0, failedSends: 0, replied: 3, optOuts: 1, bounces: 1, autoReplies: 2 }],
      }),
    );
    expect(text).toContain("Contacts: 20; sends in the last 24 hours: 5");
    expect(text).toContain("Replied: 3 (15%); opt-outs: 1; bounces: 1 (5%)");
    // Exactly 5% doesn't stop a test: the envelope and scripts/due-today.mjs both say over 5%.
    expect(text).not.toContain("STOP RULE");
  });

  it("stops a test when bounces pass 5%", () => {
    const { text } = buildDigest(
      empty({
        tests: [{ testId: TEST, contacts: 39, sendsLast24h: 5, followUps: 0, failedSends: 0, replied: 3, optOuts: 1, bounces: 2, autoReplies: 2 }],
      }),
    );
    expect(text).toContain("STOP RULE: bounce rate is over 5%. Pause this test.");
  });

  it.each([
    { contacts: 3, bounces: 1, stops: false },
    { contacts: 19, bounces: 1, stops: false },
    { contacts: 3, bounces: 2, stops: true },
    { contacts: 19, bounces: 2, stops: true },
  ])("before 20 notes, $bounces bounces of $contacts stops: $stops", ({ contacts, bounces, stops }) => {
    const { text } = buildDigest(
      empty({
        tests: [{ testId: TEST, contacts, sendsLast24h: 3, followUps: 0, failedSends: 0, replied: 0, optOuts: 0, bounces, autoReplies: 0 }],
      }),
    );
    expect(text.includes("STOP RULE")).toBe(stops);
  });

  it("keeps a hostile subject on one line", () => {
    const { text } = buildDigest(
      withMessages([{ id: 1, receivedAt: now, fromAddress: "a@x.example", subject: "hi\r\nBcc: x@y", label: "reply", testId: null, contactEmail: "a@x.example", snippet: "", senderVerified: true }]),
    );
    expect(text).toContain("Subject: hi Bcc: x@y");
  });

  it.each(["\u2028", "\u2029", "\u0085", "\f", "\v"])("keeps a subject holding %j on one line", (separator) => {
    const message: NewMessage = { id: 1, receivedAt: now, fromAddress: "a@x.example", subject: `hi${separator}there`, label: "reply", testId: null, contactEmail: "a@x.example", snippet: "", senderVerified: true };
    expect(buildDigest(withMessages([message])).text).toContain("Subject: hi there");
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
    const base = { senderVerified: true, envelopeFrom: "", recipient: "zach@hello.autoshed.app", subject: "Re: slots", snippet: "", receivedAt: new Date("2027-01-06T20:00:00Z") };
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
    expect(data.newCounts).toEqual({ reply: 2, opt_out: 1, bounce: 1, auto_reply: 0, report: 0 });
    expect(data.unmatchedBounces).toBe(1);
    expect(data.tests).toEqual([
      { testId: TEST, contacts: 3, sendsLast24h: 3, followUps: 1, failedSends: 1, replied: 1, optOuts: 1, bounces: 0, autoReplies: 0 },
    ]);
  });

  it("counts both follow-ups of one contact", async () => {
    await database.insert(send).values([
      { testId: TEST, contactEmail: "a@x.example", template: "first", sentAt: new Date("2027-01-05T15:00:00Z") },
      { testId: TEST, contactEmail: "a@x.example", template: "follow_up", sentAt: new Date("2027-01-08T15:00:00Z") },
      { testId: TEST, contactEmail: "a@x.example", template: "follow_up_2", sentAt: new Date("2027-01-15T15:00:00Z") },
    ]);
    const data = await loadDigestData(database, new Date("2027-01-16T12:00:00Z"), false);
    expect(data.tests).toMatchObject([{ testId: TEST, contacts: 1, followUps: 2 }]);
    expect(buildDigest(data).text).toContain("follow-ups: 2;");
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
    expect(body.from).toBe("Outreach digest <digest@autoshed.app>");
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

  it("refuses a digest address on the Worker's inbound subdomain", async () => {
    const config = { ...env, RESEND_API_KEY: "re_testOnly", DIGEST_TO: "log@in.hello.autoshed.app" };
    await expect(runDigest(config, database, now, vi.fn<typeof fetch>())).rejects.toThrow(/loop/);
  });

  it("stays bounded under a flood: lists the first 100, counts the rest, marks all digested", async () => {
    const flood = DIGEST_LIST_LIMIT + 150;
    const rows = Array.from({ length: flood }, (_, i) => ({
      messageId: `<flood-${i}@evil.example>`,
      receivedAt: new Date("2027-01-06T20:00:00Z"),
      envelopeFrom: "x@evil.example",
      fromAddress: `x${i}@evil.example`,
      recipient: "hello@hello.autoshed.app",
      subject: "spam",
      snippet: "spam",
      label: "reply" as const,
      senderVerified: false,
    }));
    // D1 allows 100 bound parameters per statement.
    for (let i = 0; i < rows.length; i += 8) await database.insert(inboundMessage).values(rows.slice(i, i + 8));
    await database.insert(inboundMessage).values({ ...rows[0]!, messageId: "<dmarc-report>", label: "report", fromAddress: "noreply@google.com" });

    const data = await loadDigestData(database, now, false);
    expect(data.newMessages).toHaveLength(DIGEST_LIST_LIMIT);
    expect(data.newCounts.reply).toBe(flood);
    expect(data.unverified).toBe(flood);

    const fetchStub = vi.fn<typeof fetch>(() => Promise.resolve(Response.json({ id: "email_2" })));
    await runDigest({ ...env, RESEND_API_KEY: "re_testOnly", DIGEST_TO: "inbox@example.test" }, database, now, fetchStub);
    const body = JSON.parse(fetchStub.mock.calls[0]?.[1]?.body as string) as { subject: string; text: string };
    expect(body.subject).toContain(`${flood + 1} new`);
    expect(body.text).toContain(`...and ${flood - DIGEST_LIST_LIMIT} more, not listed`);
    expect(body.text.split("\n").filter((line) => line.startsWith("- reply")).length).toBe(DIGEST_LIST_LIMIT);

    expect((await database.select().from(inboundMessage)).filter((m) => m.digestedAt === null)).toHaveLength(0);
    const [day] = await database.select().from(digest);
    expect(day?.newMessages).toBe(flood + 1);
  });

  it("says when logging stopped at the daily limit, also when an earlier digest took part of the day", async () => {
    const row = (i: number, label: Label, at: string, digested: boolean) => ({
      messageId: `<cap-${label}-${at}-${i}>`,
      receivedAt: new Date(at),
      envelopeFrom: "",
      fromAddress: "x@evil.example",
      recipient: "hello@hello.autoshed.app",
      subject: "s",
      snippet: "",
      label,
      digestedAt: digested ? now : null,
    });
    const rows = [
      ...Array.from({ length: DAILY_LOG_CAP }, (_, i) => row(i, "reply", "2027-01-06T10:00:00Z", i < 200)),
      ...Array.from({ length: DAILY_LOG_CAP - 1 }, (_, i) => row(i, "reply", "2027-01-07T00:00:00Z", false)),
      ...Array.from({ length: 5 }, (_, i) => row(i, "report", "2027-01-07T00:00:00Z", false)),
    ];
    for (let i = 0; i < rows.length; i += 8) await database.insert(inboundMessage).values(rows.slice(i, i + 8));

    const data = await loadDigestData(database, now, false);
    expect(data.cappedDays).toEqual(["2027-01-06"]);
    expect(buildDigest(data).text).toContain("LOGGING LIMIT REACHED on 2027-01-06");
    expect(buildDigest(empty()).text).not.toContain("LOGGING LIMIT");
  });

  it("lists verified senders before an earlier flood of unverified ones", async () => {
    const base = { receivedAt: now, envelopeFrom: "", recipient: "hello@hello.autoshed.app", subject: "s", snippet: "", label: "reply" as const };
    for (let i = 0; i < DIGEST_LIST_LIMIT + 5; i += 8) {
      await database.insert(inboundMessage).values(
        Array.from({ length: 8 }, (_, j) => ({ ...base, messageId: `<spam-${i + j}>`, fromAddress: `x${i + j}@evil.example`, senderVerified: false })),
      );
    }
    await database.insert(inboundMessage).values({ ...base, messageId: "<real>", fromAddress: "owner@pawsco.example", senderVerified: true });
    const data = await loadDigestData(database, now, false);
    expect(data.newMessages[0]?.fromAddress).toBe("owner@pawsco.example");
  });

  it("leaves a message that arrives while the digest is sending for the next digest", async () => {
    await seed();
    const fetchStub = vi.fn<typeof fetch>(async () => {
      await database.insert(inboundMessage).values({
        messageId: "<late>", receivedAt: now, envelopeFrom: "", fromAddress: "late@x.example", recipient: "zach@hello.autoshed.app",
        subject: "late", snippet: "", label: "reply", senderVerified: true,
      });
      return Response.json({ id: "email_3" });
    });
    await runDigest({ ...env, RESEND_API_KEY: "re_testOnly", DIGEST_TO: "inbox@example.test" }, database, now, fetchStub);
    const left = (await database.select().from(inboundMessage)).filter((m) => m.digestedAt === null);
    expect(left.map((m) => m.messageId)).toEqual(["<late>"]);
  });
});

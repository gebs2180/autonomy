import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

import { handleEmail } from "../../src/index";
import { inboundMessage, send, suppression } from "../../src/schema";
import { db, recordInbound } from "../../src/store";
import { parseInbound } from "../../src/parse";
import { makeMessage, passingAuth, plainEmail } from "./helpers";

const database = db(env.DB);
const now = new Date("2027-01-06T15:00:00Z");

async function seedSend(contactEmail: string, testId = "2026-12-petsitter-waitlist") {
  await database.insert(send).values({ testId, contactEmail, template: "first", sentAt: new Date("2027-01-05T15:00:00Z") });
}

describe("email handler", () => {
  it("logs a reply with its test and forwards nothing", async () => {
    await seedSend("owner@pawsco.example");
    const { message, forward } = makeMessage({
      from: "owner@pawsco.example",
      to: "zach@hello.autoshed.app",
      raw: plainEmail({
        from: '"Paws Co" <Owner@PawsCo.example>',
        subject: "Re: When a holiday booking cancels, who gets the slot?",
        messageId: "<reply-1@pawsco.example>",
        body: "We use a paper list.\n\nOn Mon, Jan 5, 2027 at 9:02 AM Zach wrote:\n> reply \"no thanks\" and I won't write again",
      }),
    });

    await handleEmail(message, env, now);

    expect(forward).not.toHaveBeenCalled();
    const rows = await database.select().from(inboundMessage);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      messageId: "<reply-1@pawsco.example>",
      fromAddress: "owner@pawsco.example",
      recipient: "zach@hello.autoshed.app",
      label: "reply",
      testId: "2026-12-petsitter-waitlist",
      contactEmail: "owner@pawsco.example",
      snippet: "We use a paper list.",
      digestedAt: null,
      senderVerified: true,
    });
    expect(rows[0]?.receivedAt.getTime()).toBe(now.getTime());
    expect(await database.select().from(suppression)).toHaveLength(0);
  });

  it("suppresses an opt-out", async () => {
    await seedSend("busy@sitter.example");
    const { message } = makeMessage({
      from: "busy@sitter.example",
      to: "zach@hello.autoshed.app",
      raw: plainEmail({ from: "busy@sitter.example", subject: "Re: hello", body: "No thanks." }),
    });

    await handleEmail(message, env, now);

    const [row] = await database.select().from(suppression);
    expect(row).toMatchObject({ email: "busy@sitter.example", reason: "opt_out" });
  });

  it("suppresses the failed recipient of a bounce, not the mailer-daemon", async () => {
    await seedSend("gone@sitter.example");
    const raw = [
      passingAuth("mailer-daemon@googlemail.com"),
      "From: Mail Delivery Subsystem <mailer-daemon@googlemail.com>",
      "To: zach@hello.autoshed.app",
      "Subject: Delivery Status Notification (Failure)",
      "Message-ID: <bounce-1@mx.example>",
      "X-Failed-Recipients: gone@sitter.example",
      "MIME-Version: 1.0",
      "Content-Type: text/plain",
      "",
      "Address not found. Your message wasn't delivered to gone@sitter.example.",
    ].join("\n");
    const { message, forward } = makeMessage({ from: "", to: "zach@hello.autoshed.app", raw });

    await handleEmail(message, env, now);

    expect(forward).not.toHaveBeenCalled();
    const [logged] = await database.select().from(inboundMessage);
    expect(logged).toMatchObject({ label: "bounce", contactEmail: "gone@sitter.example", testId: "2026-12-petsitter-waitlist" });
    const [suppressed] = await database.select().from(suppression);
    expect(suppressed).toMatchObject({ email: "gone@sitter.example", reason: "bounce" });
  });

  it("logs a redelivered copy once", async () => {
    const raw = plainEmail({ from: "a@b.example", subject: "Hello", body: "Hi", messageId: "<same@b.example>" });
    for (let i = 0; i < 2; i++) {
      const { message, forward } = makeMessage({ from: "a@b.example", to: "hello@hello.autoshed.app", raw });
      await handleEmail(message, env, now);
      expect(forward).not.toHaveBeenCalled();
    }
    expect(await database.select().from(inboundMessage)).toHaveLength(1);
  });

  it("gives a message without a Message-ID a generated one", async () => {
    const raw = ["From: a@b.example", "To: zach@hello.autoshed.app", "Subject: hi", "", "body"].join("\n");
    const { message } = makeMessage({ from: "a@b.example", to: "zach@hello.autoshed.app", raw });
    await handleEmail(message, env, now);
    const [row] = await database.select().from(inboundMessage);
    expect(row?.messageId).toMatch(/^missing-/);
    expect(row?.testId).toBeNull();
  });

  it("never throws when logging fails", async () => {
    const broken = { ...env, DB: { prepare: () => { throw new Error("D1 down"); } } as unknown as D1Database };
    const { message, forward } = makeMessage({
      from: "a@b.example",
      to: "zach@hello.autoshed.app",
      raw: plainEmail({ from: "a@b.example", subject: "hi", body: "hello" }),
    });
    await expect(handleEmail(message, broken, now)).resolves.toBeUndefined();
    expect(forward).not.toHaveBeenCalled();
  });

  it("skips its own digest when it comes back as a copy", async () => {
    const { message, forward } = makeMessage({
      from: "digest@autoshed.app",
      to: "log@in.hello.autoshed.app",
      raw: plainEmail({ from: "Outreach digest <digest@autoshed.app>", subject: "Outreach digest", body: "counts" }),
    });
    await handleEmail(message, env, now);
    expect(forward).not.toHaveBeenCalled();
    expect(await database.select().from(inboundMessage)).toHaveLength(0);
  });

  it("logs an unverified message that claims to be the digest", async () => {
    const { message } = makeMessage({
      from: "attacker@evil.example",
      to: "log@in.hello.autoshed.app",
      raw: plainEmail({ from: "digest@autoshed.app", subject: "Outreach digest", body: "x", authResults: null }),
    });
    await handleEmail(message, env, now);
    const [row] = await database.select().from(inboundMessage);
    expect(row).toMatchObject({ fromAddress: "digest@autoshed.app", senderVerified: false });
  });

  it("labels a DMARC report sent to the inbound subdomain", async () => {
    const { message, forward } = makeMessage({
      from: "noreply-dmarc-support@google.com",
      to: "dmarc@in.hello.autoshed.app",
      raw: plainEmail({ from: "noreply-dmarc-support@google.com", subject: "Report domain: hello.autoshed.app", body: "zip" }),
    });
    await handleEmail(message, env, now);
    expect(forward).not.toHaveBeenCalled();
    const [row] = await database.select().from(inboundMessage);
    expect(row).toMatchObject({ label: "report", recipient: "dmarc@in.hello.autoshed.app" });
  });

  describe("sender authentication", () => {
    const forgedFail = "Authentication-Results: mx.cloudflare.net; spf=pass smtp.mailfrom=evil.example; dkim=none; dmarc=fail header.from=sitter.example";

    it("does not suppress a forged opt-out, but logs it as unverified", async () => {
      await seedSend("busy@sitter.example");
      const { message, forward } = makeMessage({
        from: "attacker@evil.example",
        to: "hello@hello.autoshed.app",
        raw: plainEmail({ from: "busy@sitter.example", subject: "unsubscribe", body: "unsubscribe", authResults: forgedFail }),
      });

      await handleEmail(message, env, now);

      expect(forward).not.toHaveBeenCalled();
      expect(await database.select().from(suppression)).toHaveLength(0);
      const [row] = await database.select().from(inboundMessage);
      expect(row).toMatchObject({ label: "opt_out", senderVerified: false, testId: null });
    });

    it("does not count a forged reply towards the contact's test", async () => {
      await seedSend("owner@pawsco.example");
      const { message } = makeMessage({
        from: "attacker@evil.example",
        to: "zach@hello.autoshed.app",
        raw: plainEmail({ from: "owner@pawsco.example", subject: "Re: slots", body: "Yes please", authResults: null }),
      });
      await handleEmail(message, env, now);
      const [row] = await database.select().from(inboundMessage);
      expect(row).toMatchObject({ label: "reply", senderVerified: false, testId: null, contactEmail: "owner@pawsco.example" });
    });

    it("ignores a Cloudflare-looking field the sender wrote below the real one", async () => {
      await seedSend("busy@sitter.example");
      const { message } = makeMessage({
        from: "attacker@evil.example",
        to: "hello@hello.autoshed.app",
        raw: plainEmail({
          from: "busy@sitter.example",
          subject: "unsubscribe",
          body: "unsubscribe",
          authResults: `${forgedFail}\nAuthentication-Results: mx.cloudflare.net; dmarc=pass header.from=sitter.example`,
        }),
      });
      await handleEmail(message, env, now);
      expect(await database.select().from(suppression)).toHaveLength(0);
    });

    it("does not suppress from a forged bounce", async () => {
      await seedSend("victim@sitter.example");
      const raw = [
        "From: Mail Delivery Subsystem <mailer-daemon@googlemail.com>",
        "To: hello@hello.autoshed.app",
        "Subject: Delivery Status Notification (Failure)",
        "X-Failed-Recipients: victim@sitter.example",
        "",
        "Address not found.",
      ].join("\n");
      const { message } = makeMessage({ from: "", to: "hello@hello.autoshed.app", raw });
      await handleEmail(message, env, now);
      expect(await database.select().from(suppression)).toHaveLength(0);
      const [row] = await database.select().from(inboundMessage);
      expect(row).toMatchObject({ label: "bounce", senderVerified: false, testId: null });
    });

    it("does not suppress a bounce for an address we never wrote to", async () => {
      const raw = [
        passingAuth("mailer-daemon@evil.example"),
        "From: <mailer-daemon@evil.example>",
        "To: hello@hello.autoshed.app",
        "Subject: Undeliverable",
        "X-Failed-Recipients: stranger@sitter.example",
        "",
        "Address not found.",
      ].join("\n");
      const { message } = makeMessage({ from: "", to: "hello@hello.autoshed.app", raw });
      await handleEmail(message, env, now);
      expect(await database.select().from(suppression)).toHaveLength(0);
    });
  });

  it("reads an encoded subject", async () => {
    const encoded = `=?utf-8?B?${btoa(String.fromCharCode(...new TextEncoder().encode("Unsubscribe \u2013 caf\u00e9")))}?=`;
    const { message } = makeMessage({
      from: "busy@sitter.example",
      to: "zach@hello.autoshed.app",
      raw: plainEmail({ from: "busy@sitter.example", subject: encoded, body: "Thank you" }),
    });
    await handleEmail(message, env, now);
    const [row] = await database.select().from(inboundMessage);
    expect(row).toMatchObject({ subject: "Unsubscribe \u2013 caf\u00e9", label: "opt_out" });
    expect(await database.select().from(suppression)).toHaveLength(1);
  });

  it("honours a verified opt-out past the daily cap from an address that isn't in send", async () => {
    const record = async (from: string, body: string, authResults?: null) => {
      const { message } = makeMessage({ from, to: "zach@hello.autoshed.app", raw: plainEmail({ from, subject: "Re: hi", body, authResults }) });
      return recordInbound(database, await parseInbound(message), now, 1);
    };
    await record("a@b.example", "hi");
    expect(await record("other@sitter.example", "No thanks")).toMatchObject({ inserted: false, capped: true, suppressed: true });
    expect(await record("forged@sitter.example", "No thanks", null)).toMatchObject({ capped: true, suppressed: false });
    expect((await database.select().from(suppression)).map((row) => row.email)).toEqual(["other@sitter.example"]);
    expect(await database.select().from(inboundMessage)).toHaveLength(1);
  });

  it("caps DMARC reports on their own, so they can't use up the limit for replies", async () => {
    const record = async (to: string, i: number) => {
      const from = "noreply@reports.example";
      const { message } = makeMessage({ from, to, raw: plainEmail({ from: to.startsWith("dmarc") ? from : "a@b.example", subject: `r${i}`, body: "hi" }) });
      return recordInbound(database, await parseInbound(message), now, 2);
    };
    const reports = [];
    for (let i = 0; i < 3; i++) reports.push((await record("dmarc@hello.autoshed.app", i)).capped);
    expect(reports).toEqual([false, false, true]);
    expect((await record("zach@hello.autoshed.app", 9)).capped).toBe(false);
  });

  it("stops logging at the daily cap but still forwards", async () => {
    const cap = 3;
    for (let i = 0; i < cap + 2; i++) {
      const { message } = makeMessage({
        from: "a@b.example",
        to: "hello@hello.autoshed.app",
        raw: plainEmail({ from: "a@b.example", subject: `n${i}`, body: "hi", messageId: `<cap-${i}@b.example>` }),
      });
      const result = await recordInbound(database, await parseInbound(message), now, cap);
      expect(result.capped).toBe(i >= cap);
    }
    expect(await database.select().from(inboundMessage)).toHaveLength(cap);

    // The cap is per UTC day.
    const { message } = makeMessage({ from: "a@b.example", to: "hello@hello.autoshed.app", raw: plainEmail({ from: "a@b.example", subject: "next", body: "hi" }) });
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    expect((await recordInbound(database, await parseInbound(message), tomorrow, cap)).inserted).toBe(true);
  });

  it("still logs a verified reply from a contact past the daily cap", async () => {
    await seedSend("owner@pawsco.example");
    const cap = 1;
    const junk = makeMessage({ from: "a@b.example", to: "hello@hello.autoshed.app", raw: plainEmail({ from: "a@b.example", subject: "junk", body: "hi", authResults: null }) });
    await recordInbound(database, await parseInbound(junk.message), now, cap);
    const reply = makeMessage({ from: "owner@pawsco.example", to: "zach@hello.autoshed.app", raw: plainEmail({ from: "owner@pawsco.example", subject: "Re: slots", body: "No thanks" }) });
    const result = await recordInbound(database, await parseInbound(reply.message), now, cap);
    expect(result).toMatchObject({ inserted: true, capped: false, suppressed: true });

    const forged = makeMessage({ from: "x@evil.example", to: "zach@hello.autoshed.app", raw: plainEmail({ from: "owner@pawsco.example", subject: "Re: slots", body: "hi", authResults: null }) });
    expect((await recordInbound(database, await parseInbound(forged.message), now, cap)).capped).toBe(true);
  });
});

import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

import { handleEmail } from "../../src/index";
import { inboundMessage, send, suppression } from "../../src/schema";
import { db } from "../../src/store";
import { makeMessage, plainEmail } from "./helpers";

const database = db(env.DB);
const now = new Date("2027-01-06T15:00:00Z");

async function seedSend(contactEmail: string, testId = "2026-12-petsitter-waitlist") {
  await database.insert(send).values({ testId, contactEmail, template: "first", sentAt: new Date("2027-01-05T15:00:00Z") });
}

describe("email handler", () => {
  it("logs a reply with its test, then forwards it", async () => {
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

    expect(forward).toHaveBeenCalledExactlyOnceWith("inbox@example.test");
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

    expect(forward).toHaveBeenCalledOnce();
    const [logged] = await database.select().from(inboundMessage);
    expect(logged).toMatchObject({ label: "bounce", contactEmail: "gone@sitter.example", testId: "2026-12-petsitter-waitlist" });
    const [suppressed] = await database.select().from(suppression);
    expect(suppressed).toMatchObject({ email: "gone@sitter.example", reason: "bounce" });
  });

  it("logs a retried message once and still forwards it", async () => {
    const raw = plainEmail({ from: "a@b.example", subject: "Hello", body: "Hi", messageId: "<same@b.example>" });
    for (let i = 0; i < 2; i++) {
      const { message, forward } = makeMessage({ from: "a@b.example", to: "hello@hello.autoshed.app", raw });
      await handleEmail(message, env, now);
      expect(forward).toHaveBeenCalledOnce();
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

  it("still forwards when logging fails", async () => {
    const broken = { ...env, DB: { prepare: () => { throw new Error("D1 down"); } } as unknown as D1Database };
    const { message, forward } = makeMessage({
      from: "a@b.example",
      to: "zach@hello.autoshed.app",
      raw: plainEmail({ from: "a@b.example", subject: "hi", body: "hello" }),
    });
    await handleEmail(message, broken, now);
    expect(forward).toHaveBeenCalledOnce();
  });

  it("refuses to forward into its own subdomain, after logging", async () => {
    const looping = { ...env, FORWARD_TO: "zach@hello.autoshed.app" };
    const { message, forward } = makeMessage({
      from: "a@b.example",
      to: "zach@hello.autoshed.app",
      raw: plainEmail({ from: "a@b.example", subject: "hi", body: "hello" }),
    });
    await expect(handleEmail(message, looping, now)).rejects.toThrow(/loop/);
    expect(forward).not.toHaveBeenCalled();
    expect(await database.select().from(inboundMessage)).toHaveLength(1);
  });
});

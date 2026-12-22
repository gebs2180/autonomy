import { and, count, desc, eq, gte, ne } from "drizzle-orm";
import { drizzle } from "drizzle-orm/d1";

import type { ParsedInbound } from "./parse";
import { inboundMessage, send, suppression } from "./schema";

export function db(d1: D1Database) {
  return drizzle(d1, { casing: "snake_case" });
}
export type Db = ReturnType<typeof db>;

/**
 * Most messages logged per UTC day. Past it a message is not logged (the original is still in the mailbox), so a flood can't fill D1
 * or the digest. Verified replies from contacts in `send` are exempt, so a flood can't hide them, and a verified opt-out
 * is honoured even when it isn't logged. DMARC reports have a cap of their own, so they can't use up this one.
 */
export const DAILY_LOG_CAP = 300;

export interface RecordResult {
  /** False when the same Message-ID was logged before (an Email Routing retry), or the daily cap was reached. */
  inserted: boolean;
  /** True when the message wasn't logged because DAILY_LOG_CAP messages were already logged today. */
  capped: boolean;
  testId: string | null;
  suppressed: boolean;
}

/**
 * Logs one inbound message. Idempotent per Message-ID.
 *
 * Only a verified sender (src/auth.ts) is matched to a test or changes the suppression list: an opt-out suppresses
 * the sender; a bounce suppresses the failed recipient, and only when that is a contact we sent to. Unverified mail
 * is logged with sender_verified = false and shown as such in the digest, so Zach can act on it by hand.
 */
export async function recordInbound(
  database: Db,
  parsed: ParsedInbound,
  now: Date,
  dailyCap: number = DAILY_LOG_CAP,
): Promise<RecordResult> {
  const testId = parsed.senderVerified && parsed.contactEmail ? await latestTestFor(database, parsed.contactEmail) : null;

  // Before the cap: an opt-out counts however busy the day is, also from an address that isn't in `send` (yet).
  const suppress =
    parsed.senderVerified &&
    parsed.contactEmail !== null &&
    (parsed.label === "opt_out" || (parsed.label === "bounce" && testId !== null));
  if (suppress && parsed.contactEmail) {
    await database
      .insert(suppression)
      .values({
        email: parsed.contactEmail,
        reason: parsed.label === "bounce" ? "bounce" : "opt_out",
        sourceMessageId: parsed.messageId,
        createdAt: now,
      })
      .onConflictDoNothing({ target: suppression.email });
  }

  // A verified contact we wrote to is always logged: there are only as many as `send` has rows.
  if (testId === null) {
    const dayStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    const [today] = await database.select({ n: count() }).from(inboundMessage).where(
      and(
        gte(inboundMessage.receivedAt, dayStart),
        parsed.label === "report" ? eq(inboundMessage.label, "report") : ne(inboundMessage.label, "report"),
      ),
    );
    if ((today?.n ?? 0) >= dailyCap) return { inserted: false, capped: true, testId: null, suppressed: suppress };
  }

  const inserted = await database
    .insert(inboundMessage)
    .values({
      messageId: parsed.messageId,
      receivedAt: now,
      envelopeFrom: parsed.envelopeFrom,
      fromAddress: parsed.fromAddress,
      recipient: parsed.recipient,
      subject: parsed.subject,
      snippet: parsed.snippet,
      label: parsed.label,
      contactEmail: parsed.contactEmail,
      testId,
      senderVerified: parsed.senderVerified,
    })
    .onConflictDoNothing({ target: inboundMessage.messageId })
    .returning({ id: inboundMessage.id });

  return { inserted: inserted.length > 0, capped: false, testId, suppressed: suppress };
}

async function latestTestFor(database: Db, contactEmail: string): Promise<string | null> {
  const rows = await database
    .select({ testId: send.testId })
    .from(send)
    .where(eq(send.contactEmail, contactEmail))
    .orderBy(desc(send.sentAt))
    .limit(1);
  return rows[0]?.testId ?? null;
}

import { desc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/d1";

import type { ParsedInbound } from "./parse";
import { inboundMessage, send, suppression } from "./schema";

export function db(d1: D1Database) {
  return drizzle(d1, { casing: "snake_case" });
}
export type Db = ReturnType<typeof db>;

export interface RecordResult {
  /** False when the same Message-ID was logged before (an Email Routing retry). */
  inserted: boolean;
  testId: string | null;
  suppressed: boolean;
}

/**
 * Logs one inbound message and, for an opt-out or a bounce with a known recipient, adds the contact to the
 * suppression list. Idempotent per Message-ID.
 */
export async function recordInbound(database: Db, parsed: ParsedInbound, now: Date): Promise<RecordResult> {
  const testId = parsed.contactEmail ? await latestTestFor(database, parsed.contactEmail) : null;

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
    })
    .onConflictDoNothing({ target: inboundMessage.messageId })
    .returning({ id: inboundMessage.id });

  let suppressed = false;
  if ((parsed.label === "opt_out" || parsed.label === "bounce") && parsed.contactEmail) {
    await database
      .insert(suppression)
      .values({
        email: parsed.contactEmail,
        reason: parsed.label,
        sourceMessageId: parsed.messageId,
        createdAt: now,
      })
      .onConflictDoNothing({ target: suppression.email });
    suppressed = true;
  }

  return { inserted: inserted.length > 0, testId, suppressed };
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

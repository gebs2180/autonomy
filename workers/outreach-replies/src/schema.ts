/**
 * D1 schema for outreach O1, built to outlive it.
 *
 * - `inbound_message`: every message Email Routing hands the Worker, with its triage label.
 * - `send`: one row per outreach email. In O1 Zach (or a session, from his log) fills it with
 *   scripts/record-sends.mjs; from O2 the `send_outreach` tool writes the same rows with `source = 'tool'`.
 * - `suppression`: addresses never to write to again (opt-outs, bounces, complaints, manual). The later sender checks
 *   it before every send; in O1 Zach checks it before each batch.
 * - `digest`: one row per digest sent, so a retried cron run doesn't mail twice.
 *
 * Generate SQL with `npm.cmd run db:generate` after a change; wrangler applies it.
 */
import { sql } from "drizzle-orm";
import { index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const LABELS = ["reply", "opt_out", "bounce", "auto_reply", "report"] as const;
export type Label = (typeof LABELS)[number];

export const SEND_TEMPLATES = ["first", "follow_up", "follow_up_2"] as const;
export const SEND_STATUSES = ["sent", "failed"] as const;
export const SEND_SOURCES = ["manual", "tool"] as const;
export const SUPPRESSION_REASONS = ["opt_out", "bounce", "complaint", "manual"] as const;

export const inboundMessage = sqliteTable(
  "inbound_message",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    /** The Message-ID header, or a generated `missing-…` id. Unique, so Email Routing retries log once. */
    messageId: text().notNull(),
    receivedAt: integer({ mode: "timestamp_ms" }).notNull(),
    /** SMTP envelope sender. Empty for bounces. */
    envelopeFrom: text().notNull(),
    /** Address in the From header, lowercased. */
    fromAddress: text().notNull(),
    /** Envelope recipient on the subdomain, e.g. zach@hello.autoshed.app. */
    recipient: text().notNull(),
    subject: text().notNull(),
    /** Up to 280 characters of the new text, quoted history removed. */
    snippet: text().notNull(),
    label: text({ enum: LABELS }).notNull(),
    /** The contact this is about: the sender, or for a bounce the failed recipient when it can be read. */
    contactEmail: text(),
    /** The test the contact was last sent for, from `send`. Only set when the sender is verified. */
    testId: text(),
    /** The From domain passed DMARC or aligned DKIM in Email Routing's Authentication-Results (src/auth.ts). */
    senderVerified: integer({ mode: "boolean" }).notNull().default(false),
    digestedAt: integer({ mode: "timestamp_ms" }),
  },
  (t) => [
    uniqueIndex("inbound_message_message_id_unique").on(t.messageId),
    index("inbound_message_digested_at_idx").on(t.digestedAt),
    index("inbound_message_contact_idx").on(t.contactEmail),
    index("inbound_message_received_at_idx").on(t.receivedAt),
  ],
);

export const send = sqliteTable(
  "send",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    /** Matches the envelope file name, e.g. 2026-12-petsitter-waitlist. */
    testId: text().notNull(),
    contactEmail: text().notNull(),
    business: text(),
    template: text({ enum: SEND_TEMPLATES }).notNull(),
    sentAt: integer({ mode: "timestamp_ms" }).notNull(),
    /** Resend's email id or the Message-ID, when known. */
    messageId: text(),
    status: text({ enum: SEND_STATUSES }).notNull().default("sent"),
    source: text({ enum: SEND_SOURCES }).notNull().default("manual"),
    createdAt: integer({ mode: "timestamp_ms" })
      .notNull()
      .default(sql`(unixepoch() * 1000)`),
  },
  (t) => [
    // One row per contact, test and touch: a first note and up to two follow-ups, the envelope's limit.
    uniqueIndex("send_test_contact_template_unique").on(t.testId, t.contactEmail, t.template),
    index("send_contact_idx").on(t.contactEmail),
    index("send_sent_at_idx").on(t.sentAt),
  ],
);

export const suppression = sqliteTable("suppression", {
  /** Lowercased address. */
  email: text().primaryKey(),
  reason: text({ enum: SUPPRESSION_REASONS }).notNull(),
  /** The inbound message that caused it, if any. */
  sourceMessageId: text(),
  createdAt: integer({ mode: "timestamp_ms" }).notNull(),
});

export const digest = sqliteTable("digest", {
  /** UTC date of the run, YYYY-MM-DD: one digest a day. */
  day: text().primaryKey(),
  sentAt: integer({ mode: "timestamp_ms" }).notNull(),
  newMessages: integer().notNull(),
  /** Resend's email id, or "console" when printed locally. */
  emailId: text().notNull(),
});

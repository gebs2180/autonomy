/**
 * The daily digest: what came in since the last digest, and running totals per test.
 *
 * - loadDigestData reads D1.
 * - buildDigest is pure: data in, subject and text out. Tested on its own.
 * - runDigest sends it through Resend, then marks the messages as digested. A failed send leaves them for the next
 *   run; the per-day `digest` row and Resend's Idempotency-Key stop a retried cron run from mailing twice.
 *
 * Bounded whatever arrives: the digest lists at most DIGEST_LIST_LIMIT messages, counts the rest with aggregate
 * queries, and marks every message up to the newest one it saw as digested in one statement. A flood can't make it
 * too large or too slow to send, which would otherwise leave the rows undigested and fail every later run too.
 */
import { and, asc, count, desc, countDistinct, eq, gte, isNull, lte, max, min, ne, sql, type SQL } from "drizzle-orm";

import { digest, inboundMessage, LABELS, send, suppression, type Label } from "./schema";
import { DAILY_LOG_CAP, type Db } from "./store";

export interface NewMessage {
  id: number;
  receivedAt: Date;
  fromAddress: string;
  subject: string;
  label: Label;
  testId: string | null;
  contactEmail: string | null;
  snippet: string;
  senderVerified: boolean;
}

/** Most messages listed one by one in a digest; the rest are counted. */
export const DIGEST_LIST_LIMIT = 100;

export interface TestTotals {
  testId: string;
  /** Distinct contacts sent a first note. */
  contacts: number;
  sendsLast24h: number;
  followUps: number;
  failedSends: number;
  /** Distinct contacts per label, all time. */
  replied: number;
  optOuts: number;
  bounces: number;
  autoReplies: number;
}

export interface DigestData {
  day: string;
  outreachEnabled: boolean;
  /** All messages since the last digest, by label. */
  newCounts: Record<Label, number>;
  /** Up to DIGEST_LIST_LIMIT new messages that aren't DMARC reports: verified senders first, then oldest first. */
  newMessages: NewMessage[];
  /** New messages from senders that failed authentication (src/auth.ts). */
  unverified: number;
  /** UTC days with new messages on which logging stopped at DAILY_LOG_CAP. */
  cappedDays: string[];
  /** The newest message id included, so runDigest marks exactly what was counted. Null when nothing is new. */
  maxId: number | null;
  tests: TestTotals[];
  suppressionTotal: number;
  /** New bounces whose failed address couldn't be read: Zach checks those by hand. */
  unmatchedBounces: number;
}

export async function loadDigestData(database: Db, now: Date, outreachEnabled: boolean): Promise<DigestData> {
  const since = new Date(now.getTime() - 24 * 60 * 60 * 1000);

  const [newest] = await database.select({ id: max(inboundMessage.id) }).from(inboundMessage).where(isNull(inboundMessage.digestedAt));
  const maxId = newest?.id ?? null;
  const pending = and(isNull(inboundMessage.digestedAt), lte(inboundMessage.id, maxId ?? 0));

  const newMessages = await database
    .select({
      id: inboundMessage.id,
      receivedAt: inboundMessage.receivedAt,
      fromAddress: inboundMessage.fromAddress,
      subject: inboundMessage.subject,
      label: inboundMessage.label,
      testId: inboundMessage.testId,
      contactEmail: inboundMessage.contactEmail,
      snippet: inboundMessage.snippet,
      senderVerified: inboundMessage.senderVerified,
    })
    .from(inboundMessage)
    .where(and(pending, ne(inboundMessage.label, "report")))
    // Verified senders first, so a flood of unverified mail can't push real replies out of the list.
    .orderBy(desc(inboundMessage.senderVerified), asc(inboundMessage.id))
    .limit(DIGEST_LIST_LIMIT);

  const newCounts = Object.fromEntries(LABELS.map((label) => [label, 0])) as Record<Label, number>;
  const countRows = await database
    .select({ label: inboundMessage.label, n: count() })
    .from(inboundMessage)
    .where(pending)
    .groupBy(inboundMessage.label);
  for (const row of countRows) newCounts[row.label] = row.n;

  const [unverifiedRow] = await database
    .select({ n: count() })
    .from(inboundMessage)
    .where(and(pending, eq(inboundMessage.senderVerified, false), ne(inboundMessage.label, "report")));
  const [unmatchedRow] = await database
    .select({ n: count() })
    .from(inboundMessage)
    .where(and(pending, eq(inboundMessage.label, "bounce"), isNull(inboundMessage.contactEmail)));

  const cappedDays = await loadCappedDays(database, pending);

  const sendRows = await database
    .select({
      testId: send.testId,
      contacts: sql<number>`count(distinct case when ${send.template} = 'first' and ${send.status} = 'sent' then ${send.contactEmail} end)`,
      sendsLast24h: sql<number>`sum(case when ${send.sentAt} >= ${since.getTime()} and ${send.status} = 'sent' then 1 else 0 end)`,
      followUps: sql<number>`sum(case when ${send.template} in ('follow_up', 'follow_up_2') and ${send.status} = 'sent' then 1 else 0 end)`,
      failedSends: sql<number>`sum(case when ${send.status} = 'failed' then 1 else 0 end)`,
    })
    .from(send)
    .groupBy(send.testId);

  const labelRows = await database
    .select({ testId: inboundMessage.testId, label: inboundMessage.label, contacts: countDistinct(inboundMessage.contactEmail) })
    .from(inboundMessage)
    .where(sql`${inboundMessage.testId} is not null`)
    .groupBy(inboundMessage.testId, inboundMessage.label);

  const tests = new Map<string, TestTotals>();
  const totalsFor = (testId: string): TestTotals => {
    let totals = tests.get(testId);
    if (!totals) {
      totals = { testId, contacts: 0, sendsLast24h: 0, followUps: 0, failedSends: 0, replied: 0, optOuts: 0, bounces: 0, autoReplies: 0 };
      tests.set(testId, totals);
    }
    return totals;
  };
  for (const row of sendRows) {
    Object.assign(totalsFor(row.testId), {
      contacts: Number(row.contacts ?? 0),
      sendsLast24h: Number(row.sendsLast24h ?? 0),
      followUps: Number(row.followUps ?? 0),
      failedSends: Number(row.failedSends ?? 0),
    });
  }
  for (const row of labelRows) {
    if (!row.testId) continue;
    const totals = totalsFor(row.testId);
    if (row.label === "reply") totals.replied = row.contacts;
    if (row.label === "opt_out") totals.optOuts = row.contacts;
    if (row.label === "bounce") totals.bounces = row.contacts;
    if (row.label === "auto_reply") totals.autoReplies = row.contacts;
  }

  const [suppressionRow] = await database.select({ n: count() }).from(suppression);
  return {
    day: now.toISOString().slice(0, 10),
    outreachEnabled,
    newCounts,
    newMessages,
    unverified: unverifiedRow?.n ?? 0,
    cappedDays,
    maxId,
    tests: [...tests.values()].sort((a, b) => a.testId.localeCompare(b.testId)),
    suppressionTotal: suppressionRow?.n ?? 0,
    unmatchedBounces: unmatchedRow?.n ?? 0,
  };
}

/** The UTC days, from the oldest undigested message on, that reached DAILY_LOG_CAP. Whole days: a digest splits one. */
async function loadCappedDays(database: Db, pending: SQL | undefined): Promise<string[]> {
  const [oldest] = await database.select({ at: min(inboundMessage.receivedAt) }).from(inboundMessage).where(pending);
  if (!oldest?.at) return [];
  const from = new Date(`${oldest.at.toISOString().slice(0, 10)}T00:00:00Z`);
  const day = sql<string>`date(${inboundMessage.receivedAt} / 1000, 'unixepoch')`;
  const rows = await database
    .select({ day })
    .from(inboundMessage)
    .where(and(gte(inboundMessage.receivedAt, from), ne(inboundMessage.label, "report")))
    .groupBy(day)
    .having(gte(count(), DAILY_LOG_CAP))
    .orderBy(day);
  return rows.map((row) => row.day);
}

const LABEL_NAMES: Record<Label, string> = {
  reply: "reply",
  opt_out: "opt-out",
  bounce: "bounce",
  auto_reply: "auto-reply",
  report: "DMARC report",
};

function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

function percent(part: number, whole: number): string {
  return whole === 0 ? "n/a" : `${Math.round((part / whole) * 1000) / 10}%`;
}

/** Keeps attacker-controlled header text on one short line. */
function oneLine(value: string, max = 120): string {
  const flat = value.replace(/[\s\u0085]+/g, " ").trim();
  return flat.length <= max ? flat : `${flat.slice(0, max - 1)}…`;
}

export function buildDigest(data: DigestData): { subject: string; text: string } {
  const total = LABELS.reduce((sum, label) => sum + data.newCounts[label], 0);
  const countLine = LABELS.filter((label) => data.newCounts[label] > 0)
    .map((label) => `${data.newCounts[label]} ${LABEL_NAMES[label]}`)
    .join(", ");
  const subject = `Outreach digest ${data.day}: ${total === 0 ? "nothing new" : `${total} new (${countLine})`}`;

  const lines: string[] = [];
  lines.push(`Outreach digest for ${data.day}`);
  lines.push(`Sending switch (OUTREACH_ENABLED): ${data.outreachEnabled ? "ON" : "off"}`);
  lines.push("");

  lines.push(`NEW SINCE THE LAST DIGEST: ${total}`);
  for (const label of LABELS) lines.push(`  ${LABEL_NAMES[label]}: ${data.newCounts[label]}`);
  if (data.unverified > 0) {
    lines.push(
      `  ${plural(data.unverified, "message")} from unverified senders: not matched to a test and not suppressed. Check it in the mailbox; suppress by hand if it is real.`,
    );
  }
  if (data.cappedDays.length > 0) {
    lines.push(
      `  LOGGING LIMIT REACHED on ${data.cappedDays.join(", ")} (${DAILY_LOG_CAP} messages a UTC day). Later messages that day are only in your inbox, except replies from contacts. Verified opt-outs still went on the suppression list; look for unverified ones there.`,
    );
  }
  lines.push("");

  if (data.newMessages.length > 0) {
    lines.push("NEW MESSAGES (the full text is in your inbox)");
    for (const m of data.newMessages) {
      const test = m.testId ? ` [${m.testId}]` : m.senderVerified ? " [no test matched]" : " [UNVERIFIED sender]";
      const who = m.label === "bounce" ? `bounce for ${m.contactEmail ?? "unknown address"}` : m.fromAddress;
      lines.push(`- ${LABEL_NAMES[m.label]}${test}: ${oneLine(who, 80)}`);
      lines.push(`  Subject: ${oneLine(m.subject) || "(none)"}`);
      if (m.snippet && m.label !== "bounce") lines.push(`  "${oneLine(m.snippet, 200)}"`);
    }
    const listable = total - data.newCounts.report;
    if (listable > data.newMessages.length) {
      lines.push(`- ...and ${listable - data.newMessages.length} more, not listed. Their copies are in your inbox.`);
    }
    lines.push("");
  }

  lines.push("PER TEST (all time; contacts = first notes sent)");
  if (data.tests.length === 0) lines.push("  No sends recorded yet. Add them with scripts/record-sends.mjs.");
  for (const t of data.tests) {
    lines.push(`- ${t.testId}`);
    lines.push(`  Contacts: ${t.contacts}; sends in the last 24 hours: ${t.sendsLast24h}; follow-ups: ${t.followUps}; failed: ${t.failedSends}`);
    lines.push(`  Replied: ${t.replied} (${percent(t.replied, t.contacts)}); opt-outs: ${t.optOuts}; bounces: ${t.bounces} (${percent(t.bounces, t.contacts)}); auto-replies: ${t.autoReplies}`);
    // The same rule as scripts/due-today.mjs: a rate from 20 first notes on, a count of 2 before that.
    if (t.contacts < 20) {
      if (t.bounces >= 2) lines.push("  STOP RULE: 2 or more bounces in the first 20 notes. Pause this test.");
    } else if (t.bounces / t.contacts > 0.05) {
      lines.push("  STOP RULE: bounce rate is over 5%. Pause this test.");
    }
  }
  lines.push("");

  lines.push(`Suppression list: ${plural(data.suppressionTotal, "address")}. Check it before every batch.`);
  if (data.unmatchedBounces > 0) {
    lines.push(`${plural(data.unmatchedBounces, "bounce")} since the last digest named no address: check it in the mailbox and add it by hand.`);
  }
  lines.push("Bounces are counted above. Complaints never reach this Worker: add any you see to the suppression list by hand.");
  lines.push("Sign-ups come from each app's own admin page.");

  return { subject, text: lines.join("\n") };
}

export interface DigestEnv {
  DB: D1Database;
  RESEND_API_KEY: string;
  DIGEST_TO: string;
  DIGEST_FROM: string;
  OUTREACH_ENABLED: string;
  MAIL_DOMAIN: string;
}

export async function runDigest(
  env: DigestEnv,
  database: Db,
  now: Date,
  doFetch: typeof fetch = fetch,
): Promise<{ sent: boolean; emailId: string | null }> {
  const day = now.toISOString().slice(0, 10);
  const already = await database.select({ day: digest.day }).from(digest).where(eq(digest.day, day));
  if (already.length > 0) return { sent: false, emailId: null };

  const data = await loadDigestData(database, now, env.OUTREACH_ENABLED === "true");
  const { subject, text } = buildDigest(data);

  let emailId: string;
  if (!env.RESEND_API_KEY) {
    console.log("digest.console", { note: "RESEND_API_KEY is empty, so the digest was printed instead of sent", subject, text });
    emailId = "console";
  } else {
    assertExternal(env.DIGEST_TO, env.MAIL_DOMAIN, "DIGEST_TO");
    const response = await doFetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "User-Agent": "autoshed-outreach-replies/1.0",
        "Idempotency-Key": `outreach-digest/${day}`,
      },
      body: JSON.stringify({ from: env.DIGEST_FROM, to: [env.DIGEST_TO], subject, text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      // The body explains the failure; it never echoes the key.
      throw new Error(`Resend responded ${response.status}: ${(await response.text()).slice(0, 300)}`);
    }
    emailId = (await response.json<{ id?: string }>()).id ?? "unknown";
  }

  // Everything the digest counted, listed or not, in one statement.
  if (data.maxId !== null) {
    await database
      .update(inboundMessage)
      .set({ digestedAt: now })
      .where(and(isNull(inboundMessage.digestedAt), lte(inboundMessage.id, data.maxId)));
  }
  const newTotal = LABELS.reduce((sum, label) => sum + data.newCounts[label], 0);
  await database.insert(digest).values({ day, sentAt: now, newMessages: newTotal, emailId }).onConflictDoNothing();
  return { sent: true, emailId };
}

/** Refuses an address on the outreach subdomain itself, which would loop back into this Worker. */
export function assertExternal(address: string, mailDomain: string, name: string): void {
  const value = address.trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) throw new Error(`${name} is not set to an email address`);
  const domain = value.split("@")[1] ?? "";
  const own = mailDomain.toLowerCase();
  if (domain === own || domain.endsWith(`.${own}`)) throw new Error(`${name} must not be on ${mailDomain}: it would loop`);
}

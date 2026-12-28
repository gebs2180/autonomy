#!/usr/bin/env node
/**
 * Daily due list for outreach (L2, outreach comparison, adopted 2026-12-21). Reads the private send log and a date
 * and prints:
 *   - the follow-ups due that day (overdue ones included, oldest first);
 *   - how many first notes fit under the mailbox caps (15 first notes, 30 sends a day, across all tests), counting
 *     follow-ups first (N4) and anything already logged that day;
 *   - the contacts and tests a stop rule has ended.
 *
 *   node scripts/due-today.mjs C:\path\to\sends.csv 2027-01-12
 *   node scripts/due-today.mjs C:\path\to\sends.csv 2027-01-05 --first-cap 5     (the warm-up week's limit)
 *
 * Read-only: it reads the one file it is given and writes nothing. The log holds business contacts, so it stays
 * outside the repo; only made-up fixtures live here.
 *
 * The log is the envelope template's send log (docs/tests/envelope-template.md, "Send log (private)"): one row per
 * send, columns test_id, contact_email, business, template (first | follow_up), sent_at (ISO with an offset), and
 * optionally channel, notes, status (sent | failed) and reply_class. reply_class takes the template's values (none,
 * auto, ooo, referral, opt-out, no, answer, yes) plus bounce and complaint, so a bounce or complaint can be logged on
 * the row it answers. An auto or ooo row's return date is the latest YYYY-MM-DD date in its notes (the template keeps
 * the return date in notes; there is no column for it).
 *
 * Rules, from the envelope template:
 *   - Follow-up 1 is due three business days after the first note; follow-up 2 five business days after follow-up 1;
 *     then never again. A form contact gets at most one follow-up.
 *   - Business days skip weekends and US federal holidays (observed dates), MLK Day included.
 *   - A reply written by a person (referral, opt-out, no, answer, yes), a bounce or a complaint ends the contact for
 *     its test; an opt-out or complaint ends the address in every test. A person's reply from anyone at the same
 *     business (the same business name, case ignored, or the same non-free-mail email domain) ends every contact
 *     there for that test.
 *   - An auto-reply or out-of-office (auto, ooo) doesn't end the contact (N1, Zach, 2026-12-21). With a return date,
 *     the next touch moves to the first business day on or after it; without one it keeps its date.
 *   - A test with 2 complaints is stopped: none of its follow-ups are listed. So is one with bounces over 5% of its
 *     first notes once 20 have gone, or 2 bounces before that (Zach, 2026-12-22).
 *   - First notes go Tuesday to Thursday only.
 * The suppression list in D1 and the digest are still checked before each batch; this reads the log only.
 */
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

import { parseCsv } from "../workers/outreach-replies/scripts/record-sends.mjs";

const SEND_CAP = 30;
const FIRST_CAP = 15;
const REPLY_CLASSES = new Set(["", "none", "auto", "ooo", "referral", "opt-out", "no", "answer", "yes", "bounce", "complaint"]);
/** reply_class values written by a person: they end every contact at the same business for the test (N1). */
export const PERSON_REPLY = new Set(["referral", "opt-out", "no", "answer", "yes", "complaint"]);
/** reply_class values that end the contact for its test. auto and ooo don't (N1, Zach, 2026-12-21). */
const ENDS_CONTACT = new Set([...PERSON_REPLY, "bounce"]);
/** reply_class values that move the next touch to a return date given in notes. */
export const AWAY = new Set(["auto", "ooo"]);
/** reply_class values that end the address in every test (they go on the suppression list). */
const ENDS_EVERYWHERE = new Set(["opt-out", "complaint"]);
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const DAY_MS = 86_400_000;

// ---- Calendar ---------------------------------------------------------------------------------------------------

const toDate = (iso) => new Date(`${iso}T00:00:00Z`);
const toIso = (date) => date.toISOString().slice(0, 10);
const plusDays = (iso, n) => toIso(new Date(toDate(iso).getTime() + n * DAY_MS));
export const weekday = (iso) => toDate(iso).getUTCDay();

/** The nth (1-based) given weekday of a month, or the last one when n is -1. Month is 1-12. */
function nthWeekday(year, month, day, n) {
  if (n === -1) {
    const last = new Date(Date.UTC(year, month, 0));
    return toIso(new Date(last.getTime() - ((last.getUTCDay() - day + 7) % 7) * DAY_MS));
  }
  const first = new Date(Date.UTC(year, month - 1, 1));
  return toIso(new Date(first.getTime() + (((day - first.getUTCDay() + 7) % 7) + (n - 1) * 7) * DAY_MS));
}

/** A fixed-date holiday's observed day: Saturday moves to Friday, Sunday to Monday. */
function observed(iso) {
  const day = weekday(iso);
  return day === 6 ? plusDays(iso, -1) : day === 0 ? plusDays(iso, 1) : iso;
}

const holidayCache = new Map();

/** The US federal holidays (5 U.S.C. 6103) observed in a year, as YYYY-MM-DD. */
export function federalHolidays(year) {
  if (holidayCache.has(year)) return holidayCache.get(year);
  const fixed = (month, day) => observed(`${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`);
  const days = [
    fixed(1, 1), // New Year's Day
    nthWeekday(year, 1, 1, 3), // Birthday of Martin Luther King, Jr.
    nthWeekday(year, 2, 1, 3), // Washington's Birthday
    nthWeekday(year, 5, 1, -1), // Memorial Day
    fixed(6, 19), // Juneteenth
    fixed(7, 4), // Independence Day
    nthWeekday(year, 9, 1, 1), // Labor Day
    nthWeekday(year, 10, 1, 2), // Columbus Day
    fixed(11, 11), // Veterans Day
    nthWeekday(year, 11, 4, 4), // Thanksgiving Day
    fixed(12, 25), // Christmas Day
    observed(`${year + 1}-01-01`), // next New Year's Day, observed on Dec 31 when Jan 1 is a Saturday
  ];
  const set = new Set(days.filter((d) => d.startsWith(`${year}-`)));
  holidayCache.set(year, set);
  return set;
}

export function isBusinessDay(iso) {
  const day = weekday(iso);
  return day !== 0 && day !== 6 && !federalHolidays(Number(iso.slice(0, 4))).has(iso);
}

export function addBusinessDays(iso, n) {
  let date = iso;
  for (let added = 0; added < n; ) {
    date = plusDays(date, 1);
    if (isBusinessDay(date)) added++;
  }
  return date;
}

function holidayName(iso) {
  return federalHolidays(Number(iso.slice(0, 4))).has(iso) ? "a federal holiday" : "a weekend";
}

// ---- Log --------------------------------------------------------------------------------------------------------

/** The log's rows, validated; throws listing every bad row by line. */
export function readLog(csvText) {
  const [header, ...rows] = parseCsv(csvText.replace(/^\uFEFF/, ""));
  if (!header) return [];
  const names = header.map((h) => h.trim().toLowerCase());
  for (const required of ["test_id", "contact_email", "template", "sent_at"]) {
    if (!names.includes(required)) throw new Error(`Missing column: ${required}`);
  }
  const get = (row, name) => (names.includes(name) ? (row[names.indexOf(name)] ?? "").trim() : "");
  const errors = [];
  const out = [];
  rows.forEach((row, index) => {
    const line = index + 2;
    const sentAt = get(row, "sent_at");
    const entry = {
      line,
      test_id: get(row, "test_id"),
      email: get(row, "contact_email").toLowerCase(),
      business: get(row, "business"),
      template: get(row, "template"),
      sentAt,
      // The day as Zach wrote it, in the offset the row gives: the sender's own calendar day.
      day: sentAt.slice(0, 10),
      time: Date.parse(sentAt),
      channel: get(row, "channel").toLowerCase(),
      notes: get(row, "notes"),
      status: get(row, "status").toLowerCase() || "sent",
      reply: get(row, "reply_class").toLowerCase(),
      subject: get(row, "subject").toUpperCase(),
      signedUp: get(row, "signed_up"),
    };
    if (!entry.test_id) errors.push(`line ${line}: test_id is empty`);
    if (!entry.email.includes("@")) errors.push(`line ${line}: contact_email is not an address`);
    if (entry.template !== "first" && entry.template !== "follow_up") {
      errors.push(`line ${line}: template must be first or follow_up, not "${entry.template}"`);
    }
    if (entry.status !== "sent" && entry.status !== "failed") errors.push(`line ${line}: status must be sent or failed`);
    if (!REPLY_CLASSES.has(entry.reply)) {
      errors.push(`line ${line}: reply_class "${entry.reply}" is not one of ${[...REPLY_CLASSES].filter(Boolean).join(", ")}`);
    }
    // Failed rows count for nothing below, so an opt-out or bounce on one would be lost.
    if (entry.status === "failed" && entry.reply && entry.reply !== "none") {
      errors.push(
        `line ${line}: status is failed but reply_class is "${entry.reply}". A note that bounced or was answered did go: set status to sent. ` +
        "If they answered another note, move reply_class to that note's row",
      );
    }
    if (!DATE.test(entry.day) || Number.isNaN(entry.time)) errors.push(`line ${line}: sent_at needs an ISO date-time`);
    out.push(entry);
  });
  if (errors.length > 0) throw new Error(`Fix these rows and run again:\n${errors.join("\n")}`);
  return out;
}

/**
 * The latest real YYYY-MM-DD date in a notes field, or null. The latest, not the first, so a note such as "received
 * 2027-01-08, back 2027-01-20" can only move the touch later, never send it while the contact is away.
 */
function returnDate(notes) {
  let latest = null;
  for (const [candidate] of notes.matchAll(/\b\d{4}-\d{2}-\d{2}\b/g)) {
    const date = toDate(candidate);
    if (!Number.isNaN(date.getTime()) && toIso(date) === candidate && (latest === null || candidate > latest)) latest = candidate;
  }
  return latest;
}

/** Mail providers whose domain says nothing about the business: never grouped as one business. */
export const FREE_MAIL = new Set([
  "gmail.com", "googlemail.com", "yahoo.com", "ymail.com", "hotmail.com", "outlook.com", "live.com", "msn.com",
  "aol.com", "icloud.com", "me.com", "mac.com", "comcast.net", "att.net", "sbcglobal.net", "verizon.net",
  "proton.me", "protonmail.com", "gmx.com", "mail.com", "zoho.com", "yandex.com",
  "aim.com", "rocketmail.com", "pm.me", "fastmail.com", "hey.com", "gmx.net", "gmx.us", "yandex.ru", "usa.net", "juno.com", "netzero.net",
  // Internet providers' mail, Ohio's included.
  "bellsouth.net", "ameritech.net", "swbell.net", "pacbell.net", "snet.net", "charter.net", "spectrum.net", "cox.net", "earthlink.net",
  "mindspring.com", "wowway.com", "windstream.net", "frontier.com", "frontiernet.net", "centurylink.net", "centurytel.net", "embarqmail.com",
  "q.com", "optonline.net", "optimum.net", "roadrunner.com", "rr.com", "twc.com", "columbus.rr.com", "cinci.rr.com", "neo.rr.com",
  "woh.rr.com", "insight.rr.com", "suddenlink.net", "mediacombb.net", "tds.net", "rcn.com", "fuse.net", "zoomtown.com", "buckeye-express.com",
]);

/** Every business name each address has had in `rows`, lower case. One row may leave it blank or spell it another way. */
export function businessNames(rows) {
  const names = new Map();
  for (const { email, business } of rows) {
    const name = business.trim().toLowerCase();
    if (name) names.set(email, (names.get(email) ?? new Set()).add(name));
  }
  return names;
}

/** The keys that tie a row to its business within its test: its address's business names and its email domain. */
function businessKeys(row, names) {
  const keys = [...(names.get(row.email) ?? [])].map((name) => `${row.test_id}\nname:${name}`);
  const domain = row.email.slice(row.email.lastIndexOf("@") + 1);
  if (domain && !FREE_MAIL.has(domain)) keys.push(`${row.test_id}\ndomain:${domain}`);
  return keys;
}

// ---- Due list ---------------------------------------------------------------------------------------------------

/**
 * The due list for `date` (YYYY-MM-DD). Rows dated after it are ignored, so a past day can be replayed; rows dated on
 * it count as sent that day. Failed sends are ignored. `names` is businessNames() of more rows than the log's own.
 */
export function dueToday(csvText, date, { sendCap = SEND_CAP, firstCap = FIRST_CAP, names } = {}) {
  if (!DATE.test(date) || Number.isNaN(toDate(date).getTime())) throw new Error(`Not a date: ${date}`);
  const log = readLog(csvText);
  const rows = log.filter((r) => r.status === "sent" && r.day <= date);
  const known = names ?? businessNames(log);

  const contacts = new Map();
  for (const row of rows) {
    const key = `${row.test_id}\n${row.email}`;
    if (!contacts.has(key)) contacts.set(key, []);
    contacts.get(key).push(row);
  }

  // Addresses that opted out or complained anywhere, with the test it happened in.
  const everywhere = new Map();
  for (const row of rows) {
    if (ENDS_EVERYWHERE.has(row.reply) && !everywhere.has(row.email)) everywhere.set(row.email, `${row.reply} in ${row.test_id}`);
  }

  // Test-level stop: 2 complaints, or too many bounces. workers/outreach-replies/src/digest.ts has the same rule.
  const tests = new Map();
  for (const [, touches] of contacts) {
    const { test_id } = touches[0];
    const t = tests.get(test_id) ?? { test_id, first: 0, bounce: 0, complaint: 0 };
    if (touches.some((r) => r.template === "first")) t.first++;
    if (touches.some((r) => r.reply === "bounce")) t.bounce++;
    if (touches.some((r) => r.reply === "complaint")) t.complaint++;
    tests.set(test_id, t);
  }
  const testsStopped = [];
  for (const t of tests.values()) {
    const reasons = [];
    if (t.complaint >= 2) reasons.push(`${t.complaint} complaints`);
    if (t.first < 20) {
      if (t.bounce >= 2) reasons.push(`${t.bounce} bounces in the first ${t.first} first notes`);
    } else if (t.bounce / t.first > 0.05) {
      reasons.push(`${t.bounce} bounces of ${t.first} first notes, over 5%`);
    }
    if (reasons.length > 0) testsStopped.push({ test_id: t.test_id, reason: reasons.join("; ") });
  }
  const stoppedTests = new Set(testsStopped.map((t) => t.test_id));

  // A person's reply from anyone at a business, per test: it ends every contact there (N1).
  const businessReply = new Map();
  for (const row of [...rows].sort((a, b) => a.time - b.time)) {
    if (!PERSON_REPLY.has(row.reply)) continue;
    for (const key of businessKeys(row, known)) if (!businessReply.has(key)) businessReply.set(key, row);
  }

  const ended = [];
  const due = [];
  const warnings = [];
  for (const [, touches] of contacts) {
    touches.sort((a, b) => a.time - b.time);
    const { test_id, email, business } = touches[0];
    const firsts = touches.filter((r) => r.template === "first");
    const followUps = touches.filter((r) => r.template === "follow_up");
    const reply = touches.find((r) => ENDS_CONTACT.has(r.reply));
    const colleague = touches.flatMap((r) => businessKeys(r, known)).map((key) => businessReply.get(key)).find(Boolean);
    if (everywhere.has(email)) {
      ended.push({ test_id, email, business, reason: everywhere.get(email) });
      continue;
    }
    if (reply) {
      ended.push({ test_id, email, business, reason: reply.reply });
      continue;
    }
    if (colleague) {
      ended.push({ test_id, email, business, reason: `${colleague.reply} from ${colleague.email} at the same business` });
      continue;
    }
    if (stoppedTests.has(test_id)) continue;
    if (firsts.length === 0) {
      warnings.push(`${test_id} ${email}: follow-up logged with no first note (line ${touches[0].line})`);
      continue;
    }
    const maxFollowUps = firsts[0].channel === "form" ? 1 : 2;
    if (followUps.length >= maxFollowUps) continue;
    const last = followUps.length > 0 ? followUps[followUps.length - 1] : firsts[0];
    let dueOn = addBusinessDays(last.day, followUps.length === 0 ? 3 : 5);
    // An auto-reply or out-of-office: the latest return date given moves the touch to the first business day on or
    // after it, if that is later than its normal date (N1).
    const away = touches.filter((r) => AWAY.has(r.reply));
    if (away.length > 0) {
      const returns = away.map((r) => returnDate(r.notes)).filter(Boolean).sort();
      if (returns.length > 0) {
        const back = returns[returns.length - 1];
        const onOrAfter = isBusinessDay(back) ? back : addBusinessDays(back, 1);
        if (onOrAfter > dueOn) dueOn = onOrAfter;
      } else if (away.some((r) => r.reply === "ooo")) {
        warnings.push(`${test_id} ${email}: out of office with no return date in notes (line ${away[0].line}); next touch keeps its date`);
      }
    }
    if (dueOn <= date) due.push({ test_id, email, business, touch: followUps.length + 1, due: dueOn, firstAt: firsts[0].time });
  }
  due.sort((a, b) => a.due.localeCompare(b.due) || a.firstAt - b.firstAt || a.email.localeCompare(b.email));
  ended.sort((a, b) => a.test_id.localeCompare(b.test_id) || a.email.localeCompare(b.email));

  const today = rows.filter((r) => r.day === date);
  const sentToday = {
    first: today.filter((r) => r.template === "first").length,
    followUp: today.filter((r) => r.template === "follow_up").length,
  };
  const businessDay = isBusinessDay(date);
  const capacity = businessDay ? Math.max(0, sendCap - sentToday.first - sentToday.followUp) : 0;
  const followUpsListed = due.slice(0, capacity).map(({ firstAt, ...rest }) => rest);
  const carried = due.slice(capacity).map(({ firstAt, ...rest }) => rest);
  const firstNoteDay = businessDay && [2, 3, 4].includes(weekday(date));
  const firstNoteRoom = firstNoteDay ? Math.max(0, Math.min(firstCap - sentToday.first, capacity - followUpsListed.length)) : 0;

  return {
    date,
    businessDay,
    notBusinessReason: businessDay ? null : holidayName(date),
    nextBusinessDay: addBusinessDays(date, 1),
    firstNoteDay,
    sendCap,
    firstCap,
    sentToday,
    followUps: followUpsListed,
    carried,
    carriedTo: carried.length > 0 ? addBusinessDays(date, 1) : null,
    firstNoteRoom,
    ended,
    testsStopped,
    warnings,
  };
}

export function formatDue(result) {
  const lines = [`Due list for ${result.date}`];
  if (!result.businessDay) {
    lines.push(`Not a business day (${result.notBusinessReason}): no follow-ups, no first notes. Next business day: ${result.nextBusinessDay}.`);
  } else {
    const { first, followUp } = result.sentToday;
    if (first + followUp > 0) lines.push(`Already logged today: ${first} first notes, ${followUp} follow-ups.`);
    lines.push(`Follow-ups due: ${result.followUps.length}${result.carried.length > 0 ? `, ${result.carried.length} carried to ${result.carriedTo}` : ""}`);
    for (const f of result.followUps) {
      const late = f.due < result.date ? ` (due ${f.due})` : "";
      lines.push(`  ${f.test_id}  follow-up ${f.touch}  ${f.email}  ${f.business}${late}`);
    }
    if (result.carried.length > 0) {
      lines.push(`Carried to ${result.carriedTo} (over the ${result.sendCap}-a-day cap):`);
      for (const f of result.carried) lines.push(`  ${f.test_id}  follow-up ${f.touch}  ${f.email}  ${f.business}`);
    }
    const why = result.firstNoteDay
      ? `(cap ${result.firstCap} first notes, ${result.sendCap} sends, follow-ups first)`
      : "(first notes go Tuesday to Thursday only)";
    lines.push(`First notes: ${result.firstNoteRoom} ${why}`);
  }
  if (result.testsStopped.length > 0) {
    lines.push("Tests stopped by a stop rule (send nothing; the main session drafts a note for Zach):");
    for (const t of result.testsStopped) lines.push(`  ${t.test_id}: ${t.reason}`);
  }
  lines.push(`Contacts ended by a stop rule: ${result.ended.length}`);
  for (const e of result.ended) lines.push(`  ${e.test_id}  ${e.email}  ${e.reason}`);
  for (const w of result.warnings) lines.push(`Warning: ${w}`);
  return lines.join("\n");
}

function readCapFlag(argv, flag) {
  const index = argv.indexOf(flag);
  if (index === -1) return { argv };
  const value = Number(argv[index + 1]);
  if (!Number.isInteger(value) || value < 0) throw new Error(`${flag} needs a whole number`);
  return { value, argv: [...argv.slice(0, index), ...argv.slice(index + 2)] };
}

export function main(argv, { out = console.log, err = console.error } = {}) {
  let rest = argv;
  let firstCap;
  let sendCap;
  try {
    ({ value: firstCap, argv: rest } = readCapFlag(rest, "--first-cap"));
    ({ value: sendCap, argv: rest } = readCapFlag(rest, "--send-cap"));
  } catch (error) {
    err(error.message);
    return 2;
  }
  const [file, date] = rest;
  if (!file || !date || !DATE.test(date)) {
    err("Usage: node scripts/due-today.mjs <send log .csv> <YYYY-MM-DD> [--first-cap N] [--send-cap N]");
    return 2;
  }
  try {
    out(formatDue(dueToday(readFileSync(file, "utf8"), date, { firstCap: firstCap ?? FIRST_CAP, sendCap: sendCap ?? SEND_CAP })));
    return 0;
  } catch (error) {
    err(error instanceof Error ? error.message : String(error));
    return 1;
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  process.exitCode = main(process.argv.slice(2));
}

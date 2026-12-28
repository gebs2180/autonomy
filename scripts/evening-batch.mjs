#!/usr/bin/env node
/**
 * Lays out the next sending day's outreach notes for Zach to schedule by hand in Gmail the evening before
 * (Zach, 2026-12-24, "Schedule by hand"). It sends nothing and has no access to Gmail: the Gmail API's policy bars
 * apps that send unsolicited commercial mail (docs/decisions.md, 2026-12-24).
 *
 *   node scripts/evening-batch.mjs C:\path\to\private-folder                (the next business day)
 *   node scripts/evening-batch.mjs C:\path\to\private-folder 2027-01-05     (a given day: today or the next one)
 *   node scripts/evening-batch.mjs C:\path\to\private-folder --replace      (redo a batch already laid out)
 *   node scripts/evening-batch.mjs C:\path\to\private-folder --check        (only show it; save nothing)
 *
 * Zach's steps, the private folder's files and every rule are in docs/tests/evening-batch.md. The rules come from
 * the envelopes, docs/tests/envelope-template.md and docs/tests/schedule.md; who is due, business days and the
 * complaint and bounce stops come from due-today.mjs. When an input is missing, old or contradicts another, it stops
 * and writes nothing. When one contact is in doubt, that contact is held and named.
 */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { dirname, join, relative, isAbsolute } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath, pathToFileURL } from "node:url";

import { parseCsv } from "../workers/outreach-replies/scripts/record-sends.mjs";
import { addBusinessDays, AWAY, businessNames, dueToday, FREE_MAIL, isBusinessDay, PERSON_REPLY, readLog, weekday } from "./due-today.mjs";

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..");
const EMAIL = /^[^@\s,;<>"]+@[^@\s,;<>"]+\.[a-z]{2,}$/i;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const MINUTE = 60_000;

/** Per mailbox, every test and hand-sent note counted (envelope template, "Caps" and "Warm-up"). */
const SEND_CAP = 30;
const FIRST_CAP = 15;
const WARM_UP_FIRST_CAP = 5;
/** First notes Zach accepted the Gmail policy risk for, all before Jan 6; others need a new yes (docs/decisions.md, 2026-12-24). */
const FIRST_NOTES_ACCEPTED = 30;
const NEW_YES_FROM = "2027-01-06";
/** Eastern, in minutes after midnight. */
const OPEN = 9 * 60;
const FIRST_NOTES_END = 11 * 60;
const CLOSE = 16 * 60;
const GAP_MIN = 10;
const GAP_MAX = 20;
/** A batch for today needs this long to be scheduled. */
const LEAD = 15;
const EXPORT_MAX_AGE = 60 * MINUTE;
const CLOCK_SLACK = 5 * MINUTE;
/** How long a reply from an unknown address is pointed out. An opt-out is, until the log names it. */
const UNMATCHED_REPLY_AGE = 21 * 24 * 60 * MINUTE;
const CHECKPOINT = 30;
const FORM_STOP = 15;

/** What Zach exports from the reply Worker's database before each batch. */
export const EXPORT_SQL =
  "SELECT 'exported' AS kind, '' AS email, '' AS detail, unixepoch()*1000 AS at " +
  "UNION ALL SELECT 'suppression', email, reason, created_at FROM suppression " +
  "UNION ALL SELECT 'reply', COALESCE(contact_email, from_address), label, received_at FROM inbound_message " +
  "WHERE label IN ('reply','opt_out','bounce','auto_reply')";

const FILES = { log: "sends.csv", contacts: "outreach-contacts.csv", settings: "outreach-settings.json", exported: "suppression.json", planned: "planned.csv" };
const PLANNED_COLUMNS = ["sent_at", "test_id", "contact_email", "template"];
const CONTACT_COLUMNS = ["test_id", "row", "contact_email", "business", "city", "first_name", "opener", "channel", "approved"];

// ---- Time -------------------------------------------------------------------------------------------------------

const isDate = (s) => typeof s === "string" && DATE.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s);

/** The date and minute of the day in Columbus, whatever this computer's time zone is. */
function easternClock(now) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
  }).formatToParts(now);
  const get = (type) => parts.find((p) => p.type === type).value;
  return { date: `${get("year")}-${get("month")}-${get("day")}`, minute: Number(get("hour")) * 60 + Number(get("minute")) };
}

/** An ISO date-time with the Eastern offset in force that day. Sending hours never touch the 2 AM change itself. */
export function eastern(date, minute) {
  const zone = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", timeZoneName: "longOffset" })
    .formatToParts(new Date(`${date}T15:00:00Z`)).find((p) => p.type === "timeZoneName").value;
  const two = (n) => String(n).padStart(2, "0");
  return `${date}T${two(Math.floor(minute / 60))}:${two(minute % 60)}:00${zone.replace("GMT", "")}`;
}

/** Up to `count` send minutes from `start` to `end`, 10 to 20 minutes apart; the gaps shrink when many must fit. */
export function slots(start, end, count, rng) {
  const widest = Math.min(GAP_MAX, Math.max(14, Math.floor((2 * (end - start)) / Math.max(1, count - 1)) - GAP_MIN));
  const out = [];
  for (let at = start + Math.floor(rng() * 6); at <= end && out.length < count; at += GAP_MIN + Math.floor(rng() * (widest - GAP_MIN + 1))) {
    out.push(at);
  }
  return out;
}

// ---- Inputs -----------------------------------------------------------------------------------------------------

/** Text from a file PowerShell 5.1 may have written as UTF-16 or with a byte-order mark. */
function decode(bytes) {
  const text = bytes[0] === 0xff && bytes[1] === 0xfe ? bytes.toString("utf16le") : bytes.toString("utf8");
  return text.replace(/^\uFEFF/, "");
}

export function readExport(bytes) {
  let rows;
  try {
    const [result] = JSON.parse(decode(bytes));
    if (result.success === true) rows = result.results;
  } catch {
    // Reported below: a failed command leaves an empty file or an error message.
  }
  const stamp = rows?.find((r) => r.kind === "exported");
  if (!Number.isFinite(stamp?.at)) throw new Error(`${FILES.exported}: the export failed or is empty. Run the export command again.`);
  const of = (kind) => rows.filter((r) => r.kind === kind).map((r) => ({ email: String(r.email).trim().toLowerCase(), label: r.detail, at: r.at }));
  return { at: stamp.at, suppressed: new Map(of("suppression").map((r) => [r.email, r.label])), replies: of("reply") };
}

function readTable(text, name, columns) {
  const [header, ...rows] = parseCsv(text.replace(/^\uFEFF/, ""));
  const names = (header ?? []).map((h) => h.trim().toLowerCase());
  for (const column of columns) if (!names.includes(column)) throw new Error(`${name}: missing column ${column}`);
  return rows.map((row, i) => ({ line: i + 2, ...Object.fromEntries(names.map((n, j) => [n, (row[j] ?? "").trim()])) }));
}

function readContacts(text) {
  const contacts = readTable(text, FILES.contacts, CONTACT_COLUMNS);
  const seen = new Map();
  const position = new Map();
  for (const c of contacts) {
    c.email = c.contact_email.toLowerCase();
    c.channel = c.channel.toLowerCase();
    // The subject rotates by place in the list, so holding a contact doesn't change anyone else's.
    c.position = position.get(c.test_id) ?? 0;
    position.set(c.test_id, c.position + 1);
    for (const key of [EMAIL.test(c.email) && c.email, c.business && `business "${c.business.toLowerCase()}"`]) {
      if (!key) continue;
      if (seen.has(key)) throw new Error(`${FILES.contacts}: ${key} is listed twice (lines ${seen.get(key)} and ${c.line})`);
      seen.set(key, c.line);
    }
  }
  return contacts;
}

function checkSettings(settings) {
  const bad = (what) => new Error(`${FILES.settings}: ${what}`);
  if (typeof settings.sender !== "string" || settings.sender.trim() === "" || /[{}[\]\n]/.test(settings.sender)) throw bad("sender is missing");
  if (typeof settings.postal_address !== "string" || /[{}[\]\n]/.test(settings.postal_address) || !/\d.*\b\d{5}(-\d{4})?\s*$/.test(settings.postal_address)) {
    throw bad("postal_address must be the full postal address on one line, ending in the ZIP code");
  }
  if (!Array.isArray(settings.tests) || settings.tests.length === 0) throw bad("tests is empty");
}

/** Joins the lines the doc wraps at about 115 characters, so Gmail wraps them instead. */
function unwrap(text) {
  const out = [];
  let previous = "";
  for (const line of text.split("\n")) {
    if (previous.length >= 90 && line !== "" && !/^(https?:|\[|\{page|[A-D]\. )/.test(line)) out[out.length - 1] += ` ${line}`;
    else out.push(line);
    previous = line;
  }
  return out.join("\n").trim();
}

/** The approved texts, subjects and window, read from the one approved copy. */
export function parseEnvelope(markdown) {
  const text = markdown.replace(/\r\n/g, "\n");
  if (!/^\*\*Status: approved by Zach, \d{4}-\d{2}-\d{2}/m.test(text)) throw new Error("the envelope is not approved by Zach");
  const window = /First notes \w{3} (\d{4}-\d{2}-\d{2}) to \w{3} (\d{4}-\d{2}-\d{2})[\s\S]*?last follow-up 2 (?:by )?\w{3} (\d{4}-\d{2}-\d{2})/.exec(text);
  if (!window) throw new Error("the envelope's Window row can't be read");
  const subjects = [...(/^Subjects, rotated in list order: ([\s\S]*?)\n\n/m.exec(text)?.[1] ?? "").matchAll(/`([^`]+)`/g)].map((m) => m[1]);
  if (subjects.length === 0 || subjects.length > 26) throw new Error("the envelope's subjects can't be read");
  const blocks = (name) => {
    const sections = text.split(/^(?=#{1,3} )/m).filter((s) => new RegExp(`^### ${name}(:|\\n)`).test(s));
    if (sections.length !== 1) throw new Error(`the envelope needs exactly one "${name}" section; it has ${sections.length}`);
    const found = [...sections[0].matchAll(/^```text\n([\s\S]*?)^```/gm)].map((m) => unwrap(m[1]));
    if (found.length === 0) throw new Error(`"${name}" has no text`);
    for (const body of found) {
      if (!/\n[^\n]*\[postal address\]\nReply "no thanks" and I won't write again\.$/.test(body)) throw new Error(`"${name}" doesn't end in the footer`);
    }
    return found;
  };
  const [firstNote] = blocks("First note");
  const [followUp1, placesTaken] = blocks("Follow-up 1");
  const [followUp2] = blocks("Follow-up 2");
  return { firstFrom: window[1], firstTo: window[2], lastFollowUp: window[3], subjects, firstNote, followUp1, placesTaken, followUp2 };
}

// ---- Text -------------------------------------------------------------------------------------------------------

/** Anything a mail program would turn into a link, bare domains included. */
const LINKS = /https?:\/\/\S+|\bwww\.\S+|\b(?:[a-z0-9-]+\.)+(?:com|net|org|app|io|co|us|biz|info|dev)\b\S*/gi;

function ownLink(link) {
  try {
    const url = new URL(link);
    return url.protocol === "https:" && url.username === "" && (url.hostname === "autoshed.app" || url.hostname.endsWith(".autoshed.app"));
  } catch {
    return false;
  }
}

/** Fills a text's fields. Returns the body, or throws the reason to hold the note. */
function compose(template, settings, contact, invite, links) {
  // Replacer functions, so a "$" in a name is kept as it is.
  const fill = (text, pairs) => pairs.reduce((t, [field, value]) => t.replaceAll(field, () => value), text);
  const own = [["{business}", contact?.business ?? "{business}"], ["{city}", contact?.city || "{city}"]];
  const body = fill(template, [
    ['{first_name or "{business} team"}', contact ? contact.first_name || `${contact.business || "{business}"} team` : "{first_name}"],
    ["{opener}", contact?.opener ? fill(contact.opener, own) : "{opener}"],
    ...own,
    ["{Zach's first and last name}", settings.sender],
    ["[postal address]", settings.postal_address],
    ["[invite link]", invite ?? "[invite link]"],
  ]);
  const left = /[{[][^}\]\n]*[}\]]?|[}\]]/.exec(body);
  if (left) throw new Error(`a field isn't filled: ${left[0]}`);
  const found = body.match(LINKS) ?? [];
  if (found.length !== links) throw new Error(links === 0 ? `it has a link, and this note may not: ${found[0]}` : `it needs exactly one link and has ${found.length}`);
  if (!found.every(ownLink)) throw new Error(`the link isn't an https link on autoshed.app: ${found.find((l) => !ownLink(l))}`);
  return body;
}

// ---- The batch --------------------------------------------------------------------------------------------------

const domainOf = (email) => email.slice(email.lastIndexOf("@") + 1);
/** What ties an address to its business: its email domain, unless it is free mail, and its names (businessNames). */
function identity(email, names) {
  const keys = [`email:${email}`];
  if (!FREE_MAIL.has(domainOf(email))) keys.push(`domain:${domainOf(email)}`);
  for (const name of names.get(email) ?? []) keys.push(`name:${name}`);
  return keys;
}

/** Stops if a note laid out earlier may or may not have gone. Returns the ledger rows to keep. */
function checkLedger(plannedCsv, log, now, replace) {
  const planned = plannedCsv.trim() === "" ? [] : readTable(plannedCsv, FILES.planned, PLANNED_COLUMNS);
  for (const p of planned) if (Number.isNaN(Date.parse(p.sent_at))) throw new Error(`${FILES.planned} line ${p.line}: sent_at isn't a date-time`);
  const future = planned.filter((p) => Date.parse(p.sent_at) > now.getTime());
  if (future.length > 0 && !replace) {
    throw new Error(
      `${future.length} notes are already laid out for later (the last at ${future.at(-1).sent_at}). To redo them, first delete them ` +
      "from Gmail's Scheduled folder, then run this again with --replace.",
    );
  }
  const past = planned.filter((p) => !future.includes(p));
  const unused = [...log].sort((a, b) => a.time - b.time);
  const missing = [];
  for (const p of past) {
    const match = unused.findIndex((r) => r.test_id === p.test_id && r.email === p.contact_email && r.template === p.template && r.day >= p.sent_at.slice(0, 10));
    if (match === -1) missing.push(`  ${p.sent_at}  ${p.contact_email}  ${p.template}`);
    else unused.splice(match, 1);
  }
  if (missing.length > 0) {
    throw new Error(`These notes were laid out but are not in the log. Add each to ${FILES.log}, with status sent if it went and failed if it didn't:\n${missing.join("\n")}`);
  }
  return past;
}

const csvCell = (value) => (/[",\r\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value);
const csvLine = (cells) => cells.map((c) => csvCell(String(c ?? ""))).join(",");

/**
 * Works out one day's batch. Throws when the whole batch must wait; a contact in doubt goes in `held` instead.
 * `answers`: { logged, waiting, oldest, angry: { test_id: count } }, what only Zach knows.
 */
export function planBatch({ contactsCsv, logCsv, plannedCsv, settings, exported, envelopes, answers, now, rng = Math.random, date, replace = false }) {
  const clock = easternClock(now);
  const target = date ?? addBusinessDays(clock.date, 1);
  if (!isDate(target)) throw new Error(`Not a date: ${target}`);
  if (target < clock.date) throw new Error(`${target} is in the past.`);
  if (!isBusinessDay(target)) throw new Error(`${target} is not a business day (a weekend or a federal holiday).`);
  if (target > addBusinessDays(clock.date, 1)) throw new Error(`${target} is too far ahead: replies before it couldn't be counted. Run this the evening before.`);

  checkSettings(settings);
  const contacts = readContacts(contactsCsv);
  const log = readLog(logCsv);
  const ahead = log.find((r) => r.time > now.getTime());
  if (ahead) throw new Error(`${FILES.log} line ${ahead.line} is dated in the future. Log a note only after it has gone, and check this computer's clock.`);
  if (answers.logged !== true) throw new Error(`Add every send so far, hand-sent ones included, to ${FILES.log} first: the caps count them.`);
  const kept = checkLedger(plannedCsv, log, now, replace);
  const age = now.getTime() - exported.at;
  if (age > EXPORT_MAX_AGE) throw new Error(`${FILES.exported} is ${Math.round(age / MINUTE)} minutes old. Export it again.`);
  if (age < -CLOCK_SLACK) throw new Error(`${FILES.exported} is dated ahead of this computer's clock. Check the clock, then export it again.`);

  const tests = settings.tests.map((t) => {
    try {
      const envelope = parseEnvelope(envelopes[t.test_id]);
      if (t.places_taken && !envelope.placesTaken) throw new Error(`the envelope has no "places taken" follow-up 1`);
      return { ...t, envelope };
    } catch (error) {
      throw new Error(`${t.test_id}: ${error.message}`);
    }
  });

  const sent = log.filter((r) => r.status === "sent");
  const held = [];
  const pauses = [];
  const warnings = [];
  const hold = (test_id, email, touch, reason) => held.push({ test_id, email, touch, reason });

  // Why an address may not be written to: it is suppressed, or someone there replied and the log doesn't say so yet.
  const loggedReplies = new Map();
  const names = businessNames([...log, ...contacts]);
  for (const row of log) {
    if (row.reply && row.reply !== "none") for (const key of identity(row.email, names)) loggedReplies.set(key, [...(loggedReplies.get(key) ?? []), row.reply]);
  }

  // The bounce stop is counted from the log, so a bounce only the export shows would let a stopped test go on.
  const bounces = [...exported.replies.filter((r) => r.label === "bounce").map((r) => r.email), ...[...exported.suppressed].filter(([, reason]) => reason === "bounce").map(([email]) => email)];
  const unlogged = [...new Set(bounces)].filter((email) => log.some((r) => r.email === email) && !log.some((r) => r.email === email && r.reply === "bounce"));
  if (unlogged.length > 0) {
    throw new Error(`These notes bounced, but ${FILES.log} doesn't say so. Set reply_class to bounce on each one's row, then run this again:\n${unlogged.map((e) => `  ${e}`).join("\n")}`);
  }

  const inNotes = (email) => log.filter((r) => email !== "" && r.reply && r.reply !== "none" && r.notes.toLowerCase().includes(email));
  // An opt-out from an address that a row's notes name (an assistant's, say) speaks for that row's business.
  const replies = exported.replies.map((r) => ({
    ...r,
    keys: [r.email, ...(r.label === "opt_out" ? inNotes(r.email).map((row) => row.email) : [])].flatMap((email) => identity(email, names)),
  }));
  // The Worker labels some away messages "reply". Zach logs those as auto or ooo on the note's row, which accounts for
  // one message in the day after that note. A second one that day, or one at another time, may be a person's. So may
  // one from an address other than the one the row's notes say the away message came from.
  const away = log.filter((row) => AWAY.has(row.reply)).map((row) => ({ ...row, keys: identity(row.email, names) }));
  const isLoggedAway = (r) =>
    away.some((row) => {
      const answers = (m) => m.label !== "bounce" && m.at >= row.time && m.at <= row.time + 24 * 3_600_000 && m.keys.some((k) => row.keys.includes(k));
      const from = row.notes.toLowerCase().match(/[^\s,;:<>()"']+@[^\s,;:<>()"']+[a-z0-9]/g) ?? [];
      return answers(r) && replies.filter(answers).length === 1 && (from.length === 0 || from.includes(r.email));
    });
  const loggedAway = [];
  const openReplies = replies.filter((r) => {
    // A bounce is about one address, not the business.
    if (r.label === "bounce") r.keys = r.keys.slice(0, 1);
    const classes = r.keys.flatMap((k) => loggedReplies.get(k) ?? []);
    if (r.label === "auto_reply") return classes.length === 0;
    if (r.label === "reply" && isLoggedAway(r) && !classes.some((c) => PERSON_REPLY.has(c))) {
      loggedAway.push(r.email);
      return false;
    }
    return !classes.some((c) => PERSON_REPLY.has(c) || (r.label === "bounce" && c === "bounce"));
  });
  // An opt-out speaks for the business; a bounce is about one address.
  const suppressed = new Map();
  for (const [email, reason] of exported.suppressed) {
    for (const key of identity(email, names).slice(0, reason === "bounce" ? 1 : undefined)) suppressed.set(key, `${email}: ${reason}`);
  }
  const blocked = (email) => {
    const keys = identity(email, names);
    const entry = keys.find((k) => suppressed.has(k));
    if (entry) return `on the suppression list (${suppressed.get(entry)})`;
    const reply = openReplies.find((r) => r.keys.some((k) => keys.includes(k)));
    return reply && `${reply.label} from ${reply.email} isn't in the log yet: read it and set reply_class, then run this again`;
  };
  const known = new Set([...sent, ...contacts].flatMap((r) => identity(r.email, names)));
  const firstSent = Math.min(...sent.map((r) => r.time)); // no note yet: Infinity, so nothing can be an answer
  for (const r of openReplies) {
    if (r.at < firstSent || r.keys.some((k) => known.has(k)) || inNotes(r.email).length > 0) continue;
    if (r.label !== "opt_out" && now.getTime() - r.at > UNMATCHED_REPLY_AGE) continue;
    warnings.push(
      `${r.label} from ${r.email || "(no address)"} matches no contact. Find who it is before scheduling anything. If it answers a note, ` +
      "set reply_class on that note's row and put this address in its notes.",
    );
  }

  // ---- Follow-ups. No cap here: contacts with nowhere to write are dropped before the cap is applied. ----
  const due = dueToday(logCsv, target, { sendCap: Number.MAX_SAFE_INTEGER, names });
  warnings.push(...due.warnings);
  for (const email of new Set(loggedAway)) {
    warnings.push(`${email}: the export calls their message a reply and the log calls it an away message. The log wins: if a person wrote it, set reply_class to no or answer and run this again`);
  }
  const stopped = new Map(due.testsStopped.map((t) => [t.test_id, t.reason]));
  for (const [id, reason] of stopped) pauses.push(`${id} is stopped: ${reason}. Tell the main session.`);

  const invites = new Map(); // link -> addresses it was logged for
  const invitesOf = (row) => row.notes.match(/https?:\/\/[^\s"'<>,;]+/gi) ?? [];
  for (const row of log) for (const link of invitesOf(row)) invites.set(link, new Set([...(invites.get(link) ?? []), row.email]));

  const followUps = [];
  for (const f of due.followUps) {
    if (f.email.endsWith(".invalid")) continue; // a form with no published address: nothing to write to
    const test = tests.find((t) => t.test_id === f.test_id);
    const rows = log.filter((r) => r.test_id === f.test_id && r.email === f.email);
    const first = rows.find((r) => r.template === "first" && r.status === "sent");
    const reason =
      (!test && `${f.test_id} isn't in ${FILES.settings}`) ||
      blocked(f.email) ||
      (rows.some((r) => r.signedUp && !/^(no|none|0|false)$/i.test(r.signedUp)) && "signed up, so no more notes") ||
      (target > test.envelope.lastFollowUp && `after the envelope's last day, ${test.envelope.lastFollowUp}`);
    if (reason) {
      hold(f.test_id, f.email, f.touch, reason);
      continue;
    }
    try {
      const template = f.touch === 2 ? test.envelope.followUp2 : test.places_taken ? test.envelope.placesTaken : test.envelope.followUp1;
      let invite;
      if (template.includes("[invite link]")) {
        const own = [...new Set(rows.flatMap(invitesOf))];
        if (own.length !== 1) throw new Error(`its log rows need exactly one invite link in notes and have ${own.length}`);
        [invite] = own;
        if (invites.get(invite).size > 1) throw new Error("its invite link is logged for another contact too");
      }
      const letter = first.subject;
      const subject = test.envelope.subjects[letter.charCodeAt(0) - 65];
      const thread = first.channel !== "form";
      if (!thread && !subject) throw new Error("its first note's subject (A, B or C) isn't in the log");
      followUps.push({
        test_id: f.test_id, email: f.email, business: f.business, touch: f.touch, template: "follow_up", channel: "email", row: "",
        thread, subjectLetter: letter, subject: thread ? `Re: ${subject ?? "(the first note's subject)"}` : subject,
        body: compose(template, settings, null, invite, f.touch === 1 ? 1 : 0),
      });
    } catch (error) {
      hold(f.test_id, f.email, f.touch, error.message);
    }
  }

  // ---- Room under the caps ----
  const sentThatDay = sent.filter((r) => r.day === target);
  const capacity = Math.max(0, SEND_CAP - sentThatDay.length);
  const chosenFollowUps = followUps.slice(0, capacity);
  const allFirsts = sent.filter((r) => r.template === "first").sort((a, b) => a.time - b.time);
  const monday = (iso) => new Date(Date.parse(iso) - ((weekday(iso) + 6) % 7) * 24 * 60 * MINUTE).toISOString().slice(0, 10);
  const warmUp = allFirsts.length === 0 || monday(allFirsts[0].day) === monday(target);
  const firstCap = warmUp ? WARM_UP_FIRST_CAP : FIRST_CAP;
  const approvedMore = isDate(settings.more_than_30_approved) && settings.more_than_30_approved <= clock.date;
  const accepted = approvedMore ? Infinity : target >= NEW_YES_FROM ? 0 : FIRST_NOTES_ACCEPTED - allFirsts.length;
  const bounced = new Set(log.filter((r) => r.reply === "bounce").map((r) => `${r.test_id}\n${r.email}`));
  const delivered = allFirsts.filter((r) => !bounced.has(`${r.test_id}\n${r.email}`));
  let room = [2, 3, 4].includes(weekday(target))
    ? Math.max(0, Math.min(firstCap - sentThatDay.filter((r) => r.template === "first").length, capacity - chosenFollowUps.length, accepted))
    : 0;
  if (accepted <= 0) pauses.push(`No first notes: Zach accepted Gmail's policy risk for the first ${FIRST_NOTES_ACCEPTED}, before ${NEW_YES_FROM}, only. After a new yes, set more_than_30_approved to its date.`);
  if (answers.waiting > 5 || (answers.waiting > 0 && addBusinessDays(answers.oldest, 2) <= target)) {
    room = 0;
    pauses.push("No first notes: more than 5 replies are waiting, or one has waited 2 business days. Answer them first.");
  }

  // ---- First notes, one test after another in the settings file's order ----
  const contacted = new Set(sent.flatMap((r) => identity(r.email, names)));
  const firsts = [];
  for (const test of tests) {
    if (room === 0) break;
    const { test_id, envelope } = test;
    const waiting = contacts.filter((c) => c.test_id === test_id && !identity(c.email, names).some((k) => contacted.has(k)));
    if (waiting.length === 0 || target < envelope.firstFrom || target > envelope.firstTo) continue;

    const started = delivered.filter((r) => r.test_id === test_id).slice(0, CHECKPOINT);
    const followedUp = (r) => r.channel === "form" || due.ended.some((e) => e.test_id === test_id && e.email === r.email) ||
      sent.some((s) => s.test_id === test_id && s.email === r.email && s.template === "follow_up");
    const answered = log.some((r) => r.test_id === test_id && PERSON_REPLY.has(r.reply));
    const pause =
      (stopped.has(test_id) && "the test is stopped") ||
      (!(isDate(test.seed_test_passed) && test.seed_test_passed <= clock.date) && "its seed test hasn't passed (seed_test_passed)") ||
      ((answers.angry[test_id] ?? 0) >= 2 && "2 or more angry or confused replies. Change the note or the list first") ||
      (started.length === CHECKPOINT && started.every(followedUp) && !answered && !isDate(test.checkpoint_cleared) &&
        `the first ${CHECKPOINT} have had follow-up 1 and nobody replied. Zach decides (checkpoint_cleared)`);
    if (pause) {
      pauses.push(`No first notes for ${test_id}, or for any test after it: ${pause}.`);
      break;
    }

    const forms = sent.filter((r) => r.test_id === test_id && r.template === "first" && r.channel === "form");
    const formReplied = log.some((r) => r.test_id === test_id && r.reply && !["none", "bounce"].includes(r.reply) && forms.some((f) => f.email === r.email));
    let formRoom = formReplied ? Infinity : FORM_STOP - forms.length;
    for (const c of waiting) {
      if (firsts.length >= room) break;
      const keys = identity(c.email, names);
      if (EMAIL.test(c.email) && keys.some((k) => contacted.has(k))) continue; // the same business, chosen a moment ago
      const reason =
        (c.approved.toLowerCase() !== "yes" && "not approved in the contacts file") ||
        (!EMAIL.test(c.email) && `"${c.contact_email}" isn't an address`) ||
        (!["email", "form"].includes(c.channel) && `channel must be email or form, not "${c.channel}"`) ||
        (c.channel === "email" && c.email.endsWith(".invalid") && "a stand-in address can't get email") ||
        (/[\r\n]/.test(c.business + c.city + c.first_name + c.opener) && "a field has a line break in it") ||
        blocked(c.email) ||
        (c.channel === "form" && formRoom <= 0 && `${FORM_STOP} forms have gone with no reply, so forms are stopped for this test`);
      if (reason) {
        hold(test_id, c.email, 0, `row ${c.row}: ${reason}`);
        continue;
      }
      try {
        const letter = c.position % envelope.subjects.length;
        const body = compose(envelope.firstNote, settings, c, null, 0);
        const words = body.slice(0, body.lastIndexOf(`\n\n${settings.sender}`)).split(/\s+/).length;
        if (words >= 80) warnings.push(`${c.email}: ${words} words before the footer; the limit is under 80.`);
        firsts.push({
          test_id, email: c.email, business: c.business, touch: 0, template: "first", channel: c.channel, row: c.row, thread: false,
          subjectLetter: String.fromCharCode(65 + letter), subject: envelope.subjects[letter], body,
          opener: c.opener.includes("{city}") ? "plain" : "signal", route: c.route ?? "",
          retry: log.some((r) => r.status === "failed" && r.email === c.email),
        });
        if (c.channel === "form") formRoom--;
        for (const k of keys) contacted.add(k);
      } catch (error) {
        hold(test_id, c.email, 0, `row ${c.row}: ${error.message}`);
      }
    }
  }

  // ---- Send times: first notes in their two hours, then follow-ups until 16:00 ----
  const open = target === clock.date ? Math.max(OPEN, clock.minute + LEAD) : OPEN;
  const firstTimes = slots(open, FIRST_NOTES_END, firsts.length, rng);
  const from = firstTimes.length > 0 ? firstTimes.at(-1) + GAP_MIN : open;
  const followUpTimes = slots(from, CLOSE, chosenFollowUps.length, rng);
  const at = (list, times) => times.map((minute, i) => ({ ...list[i], sentAt: eastern(target, minute) }));
  const items = [...at(firsts, firstTimes), ...at(chosenFollowUps, followUpTimes)];

  const ledger = [...kept.map((p) => PLANNED_COLUMNS.map((c) => p[c])), ...items.map((i) => [i.sentAt, i.test_id, i.email, i.template])];
  return {
    date: target,
    items,
    carried: followUps.slice(followUpTimes.length),
    firstNotesLeft: firsts.length - firstTimes.length,
    held,
    pauses,
    warnings,
    plannedCsv: `${[PLANNED_COLUMNS, ...ledger].map(csvLine).join("\n")}\n`,
  };
}

// ---- Output -----------------------------------------------------------------------------------------------------

const TOUCH = ["First note", "Follow-up 1", "Follow-up 2"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const clockTime = (iso) => {
  const hour = Number(iso.slice(11, 13));
  return `${hour % 12 || 12}:${iso.slice(14, 16)} ${hour < 12 ? "AM" : "PM"}`;
};
const html = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");

/** The rows to add to the send log once the notes have gone, in the log's own column order. */
function logRows(items, logCsv) {
  const [header] = parseCsv(logCsv.replace(/^\uFEFF/, ""));
  return items.map((i) => {
    const day = DAYS[weekday(i.sentAt.slice(0, 10))];
    const row = {
      test_id: i.test_id, contact_email: i.email, business: i.business, template: i.template, sent_at: i.sentAt, edited: "none",
      channel: i.channel === "form" ? "form" : "cold email", route: i.route, subject: i.subjectLetter, opener: i.opener,
      send_slot: `${day} ${Number(i.sentAt.slice(11, 13))}`, status: "sent",
    };
    return csvLine(header.map((h) => row[h.trim().toLowerCase()]));
  }).join("\n");
}

export function sheet(result, logCsv) {
  const field = (id, label, value, rows = 1) =>
    `<label for="${id}">${label}</label><textarea id="${id}" readonly rows="${rows}">${html(value)}</textarea><button type="button" data-for="${id}">Copy ${label.toLowerCase()}</button>`;
  const notes = result.items.map((item, i) => {
    const form = item.channel === "form";
    const how = form
      ? "Send this one yourself on the site's contact form, at about this time. Skip it if the site says no solicitations."
      : item.thread
        ? "Open the first note to this address in Sent, choose Reply, paste, then schedule."
        : "Compose a new email, paste, then schedule.";
    return `<section><h2><label><input type="checkbox"> ${clockTime(item.sentAt)}</label> · ${TOUCH[item.touch]}${form ? " · FORM" : ""}</h2>
<p>${html(item.business)}${item.row ? ` (row ${html(item.row)})` : ""}. ${how}${item.touch === 0 ? " Open the site first and check the opener is still true." : ""}${item.retry ? " <strong>An earlier try is logged as failed.</strong>" : ""}</p>
${form ? "" : field(`to${i}`, "To", item.email)}
${item.thread ? `<p>Subject stays: ${html(item.subject)}</p>` : field(`subject${i}`, "Subject", item.subject)}
${field(`body${i}`, "Text", item.body, item.body.split("\n").length + 4)}</section>`;
  });
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Notes for ${result.date}</title>
<style>body{font:16px/1.5 system-ui;max-width:46rem;margin:2rem auto;padding:0 1rem}section{border-top:1px solid #999;padding:1rem 0}h2{font-size:1.1rem}
label{display:block}h2 label{display:inline}textarea{width:100%;box-sizing:border-box;font:inherit}button{margin:.25rem 0 .75rem}</style></head><body>
<h1>Notes for ${DAYS[weekday(result.date)]} ${result.date}</h1>
<p>${result.items.length} notes, Eastern time. Schedule each in Gmail at the time shown. If a reply, opt-out or bounce arrives before a note goes, delete that
note from Gmail's Scheduled folder yourself: nothing else will.</p>
${notes.join("\n")}
<section><h2>After they have gone</h2><p>Add these rows to ${FILES.log}. Change <code>sent</code> to <code>failed</code> for any that didn't go, and
<code>edited</code> if you changed the text.</p>
${field("log", "Log rows", logRows(result.items, logCsv), Math.min(12, result.items.length + 1))}</section>
<script>document.addEventListener("click",(e)=>{const id=e.target.dataset?.for;if(!id)return;document.getElementById(id).select();e.target.textContent=document.execCommand("copy")?"Copied":"Press Ctrl+C";});</script>
</body></html>
`;
}

export function formatBatch(result, path) {
  const count = (test) => result.items.filter(test).length;
  const lines = [
    `Batch for ${DAYS[weekday(result.date)]} ${result.date}: ${count((i) => i.touch === 0)} first notes, ${count((i) => i.touch > 0)} follow-ups. Nothing has been sent.`,
    ...result.items.map((i) => `  ${clockTime(i.sentAt).padStart(8)}  ${TOUCH[i.touch]}${i.channel === "form" ? " (form)" : ""}  ${i.email}`),
    ...result.pauses,
  ];
  if (result.firstNotesLeft > 0) lines.push(`${result.firstNotesLeft} more first notes were allowed but don't fit before 11 AM. They wait for the next day.`);
  if (result.carried.length > 0) lines.push(`Follow-ups carried to the next business day: ${result.carried.map((c) => c.email).join(", ")}`);
  if (result.held.length > 0) lines.push("Held:", ...result.held.map((h) => `  ${h.email}  ${TOUCH[h.touch]}: ${h.reason}`));
  lines.push(...result.warnings.map((w) => `Warning: ${w}`));
  if (path) lines.push(`Open this to schedule them: ${path}`);
  return lines.join("\n");
}

// ---- Command ----------------------------------------------------------------------------------------------------

function askInTerminal(question) {
  return new Promise((resolve) => {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    rl.once("close", () => resolve(null)); // no terminal, or Ctrl+C: no answer
    rl.question(`${question} `, (answer) => {
      resolve(answer);
      rl.close();
    });
  });
}

async function yes(ask, question) {
  return /^y(es)?$/i.test((await ask(`${question} (yes/no)`))?.trim() ?? "");
}

async function count(ask, question) {
  const answer = (await ask(`${question} (a number)`))?.trim() ?? "";
  if (!/^\d+$/.test(answer)) throw new Error("That needs a number. Nothing was laid out.");
  return Number(answer);
}

/** The folder holds prospects, so it may not be this public repo, whichever checkout of it. */
function checkPrivate(folder, git) {
  const inside = relative(realpathSync(REPO), realpathSync(folder));
  const origin = git(["-C", folder, "remote", "get-url", "origin"]);
  if (inside === "" || !(inside.startsWith("..") || isAbsolute(inside)) || /[/:]autonomy(\.git)?\s*$/.test(origin.stdout ?? "")) {
    throw new Error("That folder is in the public autonomy repo. Use the private folder.");
  }
}

const runGit = (args) => spawnSync("git", args, { cwd: REPO, encoding: "utf8" });

export async function main(argv, { now = () => new Date(), rng = Math.random, git = runGit, ask = askInTerminal, out = console.log, err = console.error } = {}) {
  const replace = argv.includes("--replace");
  const check = argv.includes("--check");
  const [folder, date, ...extra] = argv.filter((a) => a !== "--replace" && a !== "--check");
  if (!folder || extra.length > 0 || date?.startsWith("-")) {
    err("Usage: node scripts/evening-batch.mjs <private folder> [YYYY-MM-DD] [--replace] [--check]");
    return 2;
  }
  try {
    if (!existsSync(folder)) throw new Error(`No such folder: ${folder}`);
    checkPrivate(folder, git);
    const read = (name) => {
      if (!existsSync(join(folder, name))) throw new Error(`${name} is missing from ${folder}. docs/tests/evening-batch.md says how to make it.`);
      return readFileSync(join(folder, name));
    };
    const logCsv = decode(read(FILES.log));
    const contactsCsv = decode(read(FILES.contacts));
    let settings;
    try {
      settings = JSON.parse(decode(read(FILES.settings)));
    } catch (error) {
      throw new Error(`${FILES.settings}: ${error.message}`);
    }
    checkSettings(settings);
    const exported = readExport(read(FILES.exported));
    const envelopes = {};
    for (const test of settings.tests) {
      // Main's own copy, so a draft or a local edit can't be laid out as the approved text.
      const merged = git(["show", `origin/main:${test.envelope}`]);
      if (merged.status !== 0) throw new Error(`${test.envelope} isn't on main, so it isn't a text Zach approved. Check the path in ${FILES.settings}.`);
      envelopes[test.test_id] = merged.stdout;
    }

    if (replace && !(await yes(ask, "Have you deleted every note still in Gmail's Scheduled folder?"))) {
      throw new Error("Delete them first: otherwise people get the same note twice.");
    }
    const answers = { logged: await yes(ask, `Is every send so far, hand-sent ones included, in ${FILES.log}?`), waiting: 0, oldest: null, angry: {} };
    if (answers.logged) {
      answers.waiting = await count(ask, "How many replies are waiting for your answer?");
      if (answers.waiting > 0) {
        answers.oldest = (await ask("When did the oldest of them arrive? (YYYY-MM-DD)"))?.trim();
        if (!isDate(answers.oldest)) throw new Error("That needs a date like 2027-01-05. Nothing was laid out.");
      }
      for (const id of new Set(readLog(logCsv).map((r) => r.test_id))) {
        answers.angry[id] = await count(ask, `${id}: how many angry or confused replies since its note or list last changed?`);
      }
    }

    const plannedPath = join(folder, FILES.planned);
    const plannedCsv = existsSync(plannedPath) ? decode(readFileSync(plannedPath)) : "";
    const result = planBatch({ contactsCsv, logCsv, plannedCsv, settings, exported, envelopes, answers, now: now(), rng, date, replace });
    if (check) {
      out(`${formatBatch(result)}\nCheck only: nothing was saved. Schedule nothing until you have run this without --check.`);
      return 0;
    }
    const path = join(folder, `batch-${result.date}.html`);
    // The ledger first: if the sheet can't be written, the next run stops instead of laying the notes out again.
    writeFileSync(plannedPath, result.plannedCsv);
    writeFileSync(path, sheet(result, logCsv));
    out(formatBatch(result, path));
    return 0;
  } catch (error) {
    err(error instanceof Error ? error.message : String(error));
    return 1;
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  process.exitCode = await main(process.argv.slice(2));
}

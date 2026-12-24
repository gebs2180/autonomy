#!/usr/bin/env node
/**
 * Turns Zach's private send log (CSV) into SQL rows for the `send` table, so the digest can count sends in O1.
 *
 *   cmd /c "node scripts\record-sends.mjs C:\path\to\sends.csv > sends-2027-01-05.sql"
 *   npx.cmd wrangler d1 execute DB --remote --env production --file sends-2027-01-05.sql
 *
 * Redirect through cmd: Windows PowerShell's own `>` writes UTF-16, which wrangler refuses.
 *
 * The CSV and the .sql file hold business contacts: keep both outside the repo or let .gitignore catch them
 * (*.csv and sends-*.sql are ignored in this folder). Give it the whole log every time, not only the new rows: the
 * follow-ups are numbered from it. Re-running is safe: a contact gets one `first`, one `follow_up` and one
 * `follow_up_2` row per test, and duplicates are skipped.
 *
 * CSV header (order free, extra columns ignored):
 *   test_id,contact_email,business,template,sent_at[,message_id][,status]
 * - template: first | follow_up (both follow-ups; a contact's sent ones are numbered by sent_at, two at most per test,
 *   and the second is stored as `follow_up_2`)
 * - sent_at: ISO date-time with an offset, e.g. 2027-01-05T09:30:00-05:00
 * - status: sent (default) | failed. A failed follow-up takes no number. A sent row for the same touch replaces it,
 *   also one recorded by an earlier run, as long as the failed row is still in the log: add the sent row below it.
 */
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const TEMPLATES = new Set(["first", "follow_up"]);
const STATUSES = new Set(["sent", "failed"]);
const EMAIL = /^[^@\s,;<>"]+@[^@\s,;<>"]+\.[a-z]{2,}$/i;
const TEST_ID = /^\d{4}-\d{2}-[a-z0-9-]+$/;

/** Minimal RFC 4180 parser: quoted fields, doubled quotes, commas and newlines inside quotes. */
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((cell) => cell.trim() !== ""));
}

function sqlString(value) {
  return value === null || value === undefined || value === "" ? "NULL" : `'${String(value).replace(/'/g, "''")}'`;
}

/**
 * Sets each row's `stored` template, the one it goes under in `send`. A contact's sent follow-ups in a test are
 * `follow_up` then `follow_up_2` by sent_at; a failed one goes under the touch it was attempting. A follow-up copied
 * twice in the log (same time and status) gets none, so it isn't counted as a second send.
 */
function numberFollowUps(entries, errors) {
  const contacts = new Map();
  for (const entry of entries) {
    if (entry.template === "first") entry.stored = "first";
    else {
      const key = `${entry.testId}\n${entry.email}`;
      if (!contacts.has(key)) contacts.set(key, []);
      contacts.get(key).push(entry);
    }
  }
  for (const followUps of contacts.values()) {
    followUps.sort((a, b) => a.sentAt - b.sentAt);
    const unique = followUps.filter((e, i) => !followUps.slice(0, i).some((o) => o.sentAt === e.sentAt && o.status === e.status));
    const sent = unique.filter((e) => e.status === "sent");
    if (sent.length > 2) {
      errors.push(`line ${sent[2].line}: more than two sent follow-ups for this contact in ${sent[2].testId}; two at most`);
    }
    for (const entry of unique) {
      const before = sent.filter((s) => s.sentAt < entry.sentAt).length;
      entry.stored = before === 0 ? "follow_up" : "follow_up_2";
    }
  }
}

/** Validates every row and returns the SQL, or throws listing every bad row. */
export function toSql(csvText) {
  const [header, ...rows] = parseCsv(csvText.replace(/^\uFEFF/, ""));
  if (!header) throw new Error("The CSV is empty.");
  const names = header.map((h) => h.trim().toLowerCase());
  for (const required of ["test_id", "contact_email", "template", "sent_at"]) {
    if (!names.includes(required)) throw new Error(`Missing column: ${required}`);
  }
  const get = (row, name) => (names.includes(name) ? (row[names.indexOf(name)] ?? "").trim() : "");

  const errors = [];
  const entries = [];
  rows.forEach((row, index) => {
    const line = index + 2;
    const testId = get(row, "test_id");
    const email = get(row, "contact_email").toLowerCase();
    const template = get(row, "template");
    const status = get(row, "status") || "sent";
    const sentAt = Date.parse(get(row, "sent_at"));
    const before = errors.length;
    if (!TEST_ID.test(testId)) errors.push(`line ${line}: test_id "${testId}" should look like 2026-12-petsitter-waitlist`);
    if (!EMAIL.test(email)) errors.push(`line ${line}: contact_email is not an address`);
    if (!TEMPLATES.has(template)) errors.push(`line ${line}: template must be first or follow_up`);
    if (!STATUSES.has(status)) errors.push(`line ${line}: status must be sent or failed`);
    if (Number.isNaN(sentAt) || !/(?:[zZ]|[+-]\d{2}:?\d{2})$/.test(get(row, "sent_at"))) {
      errors.push(`line ${line}: sent_at needs an ISO date-time with an offset`);
    }
    if (errors.length === before) {
      entries.push({ line, testId, email, business: get(row, "business"), template, status, sentAt, messageId: get(row, "message_id") });
    }
  });
  numberFollowUps(entries, errors);
  if (errors.length > 0) throw new Error(`Fix these rows and run again:\n${errors.join("\n")}`);

  const touch = (e) => `${e.testId}\n${e.email}\n${e.stored}`;
  const sent = new Set(entries.filter((e) => e.stored && e.status === "sent").map(touch));
  const failed = new Set(entries.filter((e) => e.stored && e.status === "failed").map(touch));
  // A touch with a sent row stores that one, not the failed attempt.
  const statements = entries
    .filter((e) => e.stored && !(e.status === "failed" && sent.has(touch(e))))
    .map((e) => {
      // An earlier run may have stored the failed attempt: the sent row replaces it, and only it.
      const onConflict =
        e.status === "sent" && failed.has(touch(e))
          ? "DO UPDATE SET business = excluded.business, sent_at = excluded.sent_at, message_id = excluded.message_id, " +
            "status = excluded.status WHERE send.status = 'failed'"
          : "DO NOTHING";
      return (
        "INSERT INTO send (test_id, contact_email, business, template, sent_at, message_id, status, source) VALUES (" +
        [e.testId, e.email, e.business, e.stored].map(sqlString).join(", ") +
        `, ${e.sentAt}, ${sqlString(e.messageId)}, ${sqlString(e.status)}, 'manual')` +
        ` ON CONFLICT (test_id, contact_email, template) ${onConflict};`
      );
    });
  return `${statements.join("\n")}\n`;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const file = process.argv[2];
  if (!file) {
    console.error('Usage: cmd /c "node scripts\\record-sends.mjs <sends.csv> > sends-YYYY-MM-DD.sql"');
    process.exit(2);
  }
  try {
    process.stdout.write(toSql(readFileSync(file, "utf8")));
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

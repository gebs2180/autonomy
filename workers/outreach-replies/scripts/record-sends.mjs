#!/usr/bin/env node
/**
 * Turns Zach's private send log (CSV) into SQL rows for the `send` table, so the digest can count sends in O1.
 *
 *   node scripts/record-sends.mjs C:\path\to\sends.csv > sends-2027-01-05.sql
 *   npx.cmd wrangler d1 execute DB --remote --env production --file sends-2027-01-05.sql
 *
 * The CSV and the .sql file hold business contacts: keep both outside the repo or let .gitignore catch them
 * (*.csv and sends-*.sql are ignored in this folder). Re-running with the same rows is safe: a contact gets one
 * `first` and one `follow_up` row per test, and duplicates are skipped.
 *
 * CSV header (order free, extra columns ignored):
 *   test_id,contact_email,business,template,sent_at[,message_id][,status]
 * - template: first | follow_up
 * - sent_at: ISO date-time with an offset, e.g. 2027-01-05T09:30:00-05:00
 * - status: sent (default) | failed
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
  const statements = rows.map((row, index) => {
    const line = index + 2;
    const testId = get(row, "test_id");
    const email = get(row, "contact_email").toLowerCase();
    const template = get(row, "template");
    const status = get(row, "status") || "sent";
    const sentAt = Date.parse(get(row, "sent_at"));
    if (!TEST_ID.test(testId)) errors.push(`line ${line}: test_id "${testId}" should look like 2026-12-petsitter-waitlist`);
    if (!EMAIL.test(email)) errors.push(`line ${line}: contact_email is not an address`);
    if (!TEMPLATES.has(template)) errors.push(`line ${line}: template must be first or follow_up`);
    if (!STATUSES.has(status)) errors.push(`line ${line}: status must be sent or failed`);
    if (Number.isNaN(sentAt) || !/(?:[zZ]|[+-]\d{2}:?\d{2})$/.test(get(row, "sent_at"))) {
      errors.push(`line ${line}: sent_at needs an ISO date-time with an offset`);
    }
    return (
      "INSERT INTO send (test_id, contact_email, business, template, sent_at, message_id, status, source) VALUES (" +
      [testId, email, get(row, "business"), template].map(sqlString).join(", ") +
      `, ${sentAt}, ${sqlString(get(row, "message_id"))}, ${sqlString(status)}, 'manual')` +
      " ON CONFLICT (test_id, contact_email, template) DO NOTHING;"
    );
  });
  if (errors.length > 0) throw new Error(`Fix these rows and run again:\n${errors.join("\n")}`);
  return `${statements.join("\n")}\n`;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const file = process.argv[2];
  if (!file) {
    console.error("Usage: node scripts/record-sends.mjs <sends.csv> > sends-YYYY-MM-DD.sql");
    process.exit(2);
  }
  try {
    process.stdout.write(toSql(readFileSync(file, "utf8")));
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

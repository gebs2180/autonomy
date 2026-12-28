import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { describe, expect, it } from "vitest";

import { parseCsv, toSql } from "../../scripts/record-sends.mjs";

const HEADER = "test_id,contact_email,business,template,sent_at";
const SITTERS = "2026-12-petsitter-waitlist";
const ORGANIZERS = "2026-12-organizer-ledger";

/** A log row for one made-up contact; `day` is in January 2027. */
function row(template, day, { test = SITTERS, status = "sent", email = "owner@paws.example" } = {}) {
  return `${test},${email},Paws,${template},2027-01-${day}T09:30:00-05:00,${status}`;
}

const log = (...rows) => `${HEADER},status\n${rows.join("\n")}\n`;

/** The `send` table as the migrations build it, so the script's SQL runs against the real unique index. */
function database() {
  const db = new DatabaseSync(":memory:");
  for (const file of ["0000_init.sql", "0001_sender_verified.sql"]) {
    db.exec(readFileSync(new URL(`../../migrations/${file}`, import.meta.url), "utf8"));
  }
  return db;
}

const stored = (db) =>
  db
    .prepare("SELECT test_id, template, status, sent_at FROM send ORDER BY test_id, sent_at, template")
    .all()
    .map((r) => [r.test_id, r.template, r.status, new Date(r.sent_at).toISOString().slice(8, 10)]);

/** What D1 would hold after running the script's output for each log in turn. */
function record(...logs) {
  const db = database();
  for (const csv of logs) db.exec(toSql(csv));
  return stored(db);
}

const THREE = [row("first", "05"), row("follow_up", "08"), row("follow_up", "15")];
const THREE_STORED = [
  [SITTERS, "first", "sent", "05"],
  [SITTERS, "follow_up", "sent", "08"],
  [SITTERS, "follow_up_2", "sent", "15"],
];

describe("record-sends: the second follow-up", () => {
  it("stores first, follow_up and follow_up_2", () => {
    expect(record(log(...THREE))).toEqual(THREE_STORED);
  });

  it("numbers by sent_at, not by place in the file", () => {
    expect(record(log(THREE[2], THREE[0], THREE[1]))).toEqual(THREE_STORED);
  });

  it("keeps three rows when the output is run twice", () => {
    expect(record(log(...THREE), log(...THREE))).toEqual(THREE_STORED);
  });

  it("adds the second follow-up next week and leaves the first two rows as they were", () => {
    const db = database();
    db.exec(toSql(log(THREE[0], THREE[1])));
    const before = db.prepare("SELECT * FROM send ORDER BY id").all();
    db.exec(toSql(log(...THREE)));
    expect(db.prepare("SELECT * FROM send ORDER BY id").all().slice(0, 2)).toEqual(before);
    expect(stored(db)).toEqual(THREE_STORED);
  });

  it("refuses a third sent follow-up, naming its line, and writes no SQL", () => {
    // By date the third follow-up is the row on line 3.
    const csv = log(row("first", "05"), row("follow_up", "22"), row("follow_up", "08"), row("follow_up", "15"));
    let sql;
    expect(() => (sql = toSql(csv))).toThrow(/line 3: .*more than two/);
    expect(sql).toBeUndefined();
  });

  it("numbers each test separately", () => {
    const csv = log(
      ...THREE,
      row("first", "06", { test: ORGANIZERS }),
      row("follow_up", "11", { test: ORGANIZERS }),
      row("follow_up", "19", { test: ORGANIZERS }),
    );
    expect(record(csv)).toEqual([
      [ORGANIZERS, "first", "sent", "06"],
      [ORGANIZERS, "follow_up", "sent", "11"],
      [ORGANIZERS, "follow_up_2", "sent", "19"],
      ...THREE_STORED,
    ]);
  });

  const failed = row("follow_up", "07", { status: "failed" });

  it("gives a failed follow-up no number when the same touch was then sent", () => {
    expect(record(log(THREE[0], failed, THREE[1], THREE[2]))).toEqual(THREE_STORED);
  });

  it("replaces a failed row recorded earlier once the same touch is sent", () => {
    expect(record(log(THREE[0], failed), log(THREE[0], failed, THREE[1], THREE[2]))).toEqual(THREE_STORED);
  });

  it("replaces a failed first note recorded earlier once it is sent", () => {
    const bounced = row("first", "04", { status: "failed" });
    expect(record(log(bounced), log(bounced, THREE[0]))).toEqual([THREE_STORED[0]]);
  });

  it("replaces a failed note recorded earlier once its own row is corrected to sent", () => {
    expect(record(log(row("first", "04", { status: "failed" })), log(row("first", "04")))).toEqual([[SITTERS, "first", "sent", "04"]]);
  });

  it("stores a failed follow-up under the touch it was attempting", () => {
    const retry = row("follow_up", "14", { status: "failed" });
    expect(record(log(THREE[0], THREE[1], retry))).toEqual([
      THREE_STORED[0],
      THREE_STORED[1],
      [SITTERS, "follow_up_2", "failed", "14"],
    ]);
  });

  it("counts a row copied twice in the log once", () => {
    expect(record(log(THREE[0], THREE[1], THREE[1], THREE[2]))).toEqual(THREE_STORED);
  });

  it("accepts a stand-in address for a contact form", () => {
    expect(record(log(row("first", "05", { email: "form@org-012.invalid" })))).toEqual([THREE_STORED[0]]);
  });
});

describe("record-sends", () => {
  it("parses quoted fields with commas and quotes", () => {
    expect(parseCsv('a,"b, ""c""",d\r\n1,2,3\n')).toEqual([
      ["a", 'b, "c"', "d"],
      ["1", "2", "3"],
    ]);
  });

  it("writes one idempotent insert per row, lowercasing the address and escaping quotes", () => {
    const sql = toSql(`${HEADER}\n2026-12-petsitter-waitlist,Owner@Paws.Example,"Pat's Paws, LLC",first,2027-01-05T09:30:00-05:00\n`);
    expect(sql).toBe(
      "INSERT INTO send (test_id, contact_email, business, template, sent_at, message_id, status, source) VALUES " +
        "('2026-12-petsitter-waitlist', 'owner@paws.example', 'Pat''s Paws, LLC', 'first', 1799159400000, NULL, 'sent', 'manual')" +
        " ON CONFLICT (test_id, contact_email, template) DO UPDATE SET business = excluded.business, sent_at = excluded.sent_at, " +
        "message_id = excluded.message_id, status = excluded.status WHERE send.status = 'failed';\n",
    );
  });

  it("rejects bad rows and names every one", () => {
    const csv = `${HEADER}\npetsitters,not-an-email,,second,yesterday\n2026-12-petsitter-waitlist,a@b.example,,first,2027-01-05T09:30:00\n`;
    expect(() => toSql(csv)).toThrow(/line 2: test_id[\s\S]*line 2: contact_email[\s\S]*line 2: template[\s\S]*line 3: sent_at/);
  });

  it("needs the required columns", () => {
    expect(() => toSql("test_id,contact_email\n")).toThrow(/Missing column: template/);
  });
});

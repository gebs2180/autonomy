import { describe, expect, it } from "vitest";

import { parseCsv, toSql } from "../../scripts/record-sends.mjs";

const HEADER = "test_id,contact_email,business,template,sent_at";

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
        " ON CONFLICT (test_id, contact_email, template) DO NOTHING;\n",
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

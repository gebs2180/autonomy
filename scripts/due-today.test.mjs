// Tests for due-today.mjs. Run: node --test scripts/due-today.test.mjs
// Fixture logs in scripts/fixtures/due-today/ and the inline logs below use made-up businesses on .example domains.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { addBusinessDays, dueToday, federalHolidays, formatDue, isBusinessDay, main } from "./due-today.mjs";

const fixtures = join(dirname(fileURLToPath(import.meta.url)), "fixtures", "due-today");
const fixturePath = (name) => join(fixtures, name);
const fixture = (name) => readFileSync(fixturePath(name), "utf8");

const HEADER = "test_id,contact_email,business,template,sent_at,edited,notes,channel,reply_class";
const log = (...rows) => `${HEADER}\n${rows.join("\n")}\n`;

test("business days skip weekends and US federal holidays, MLK Day included", () => {
  assert.equal(isBusinessDay("2027-01-18"), false); // MLK Day, third Monday of January
  assert.equal(isBusinessDay("2027-01-16"), false); // Saturday
  assert.equal(isBusinessDay("2027-01-19"), true);
  assert.equal(addBusinessDays("2027-01-13", 3), "2027-01-19");
  assert.equal(addBusinessDays("2027-01-07", 3), "2027-01-12");
  assert.equal(addBusinessDays("2027-01-12", 5), "2027-01-20");
  // 2027: July 4 is a Sunday (observed Monday July 5); Christmas a Saturday (observed Friday Dec 24).
  const h2027 = federalHolidays(2027);
  for (const day of ["2027-01-01", "2027-01-18", "2027-02-15", "2027-05-31", "2027-06-18", "2027-07-05", "2027-09-06", "2027-10-11", "2027-11-11", "2027-11-25", "2027-12-24"]) {
    assert.ok(h2027.has(day), `${day} should be a 2027 federal holiday`);
  }
  // New Year's Day 2028 is a Saturday, observed Friday Dec 31, 2027.
  assert.equal(isBusinessDay("2027-12-31"), false);
});

test("on a day with 20 follow-ups due there is room for 10 first notes", () => {
  const result = dueToday(fixture("send-log-20-due.csv"), "2027-01-12");
  assert.equal(result.followUps.length, 20);
  assert.equal(result.carried.length, 0);
  assert.equal(result.firstNoteRoom, 10);
  assert.ok(result.followUps.every((f) => f.touch === 1 && f.due === "2027-01-12"));
});

test("on a day with 35 due, 30 follow-ups are listed, 5 carry to the next business day, 0 first notes", () => {
  const result = dueToday(fixture("send-log-35-due.csv"), "2027-01-19");
  assert.equal(result.followUps.length, 30);
  assert.equal(result.carried.length, 5);
  assert.equal(result.carriedTo, "2027-01-20");
  assert.equal(result.firstNoteRoom, 0);
  const text = formatDue(result);
  assert.match(text, /5 carried to 2027-01-20/);
  assert.match(text, /First notes: 0/);
});

test("an opted-out contact never appears as due, in its own test or any other", () => {
  for (const [name, date] of [["send-log-20-due.csv", "2027-01-12"], ["send-log-35-due.csv", "2027-01-19"]]) {
    const result = dueToday(fixture(name), date);
    const due = [...result.followUps, ...result.carried].map((f) => f.email);
    assert.ok(!due.includes("owner21@carpet21.example"), `${name}: opted-out contact listed as due`);
    assert.ok(result.ended.some((e) => e.email === "owner21@carpet21.example" && /opt-out/.test(e.reason)));
  }
});

test("a weekend or holiday has nothing due and no first notes", () => {
  const result = dueToday(fixture("send-log-35-due.csv"), "2027-01-18");
  assert.equal(result.businessDay, false);
  assert.equal(result.followUps.length, 0);
  assert.equal(result.firstNoteRoom, 0);
  assert.match(formatDue(result), /not a business day/i);
});

test("follow-up 2 is due five business days after follow-up 1, then the contact is done", () => {
  const text = log(
    "2027-01-fixture-c,a@one.example,One Example,first,2027-01-05T09:00:00-05:00,none,,cold email,none",
    "2027-01-fixture-c,a@one.example,One Example,follow_up,2027-01-08T10:00:00-05:00,none,,cold email,none",
    "2027-01-fixture-c,b@two.example,Two Example,first,2027-01-05T09:00:00-05:00,none,,cold email,none",
    "2027-01-fixture-c,b@two.example,Two Example,follow_up,2027-01-08T10:00:00-05:00,none,,cold email,none",
    "2027-01-fixture-c,b@two.example,Two Example,follow_up,2027-01-15T10:00:00-05:00,none,,cold email,none",
  );
  assert.deepEqual(dueToday(text, "2027-01-14").followUps, []);
  const due = dueToday(text, "2027-01-15").followUps;
  assert.deepEqual(due.map((f) => [f.email, f.touch]), [["a@one.example", 2]]);
});

test("an overdue follow-up stays due, oldest first", () => {
  const text = log(
    "2027-01-fixture-c,late@one.example,One Example,first,2027-01-05T09:00:00-05:00,none,,cold email,none",
    "2027-01-fixture-c,new@two.example,Two Example,first,2027-01-07T09:00:00-05:00,none,,cold email,none",
  );
  const due = dueToday(text, "2027-01-12").followUps;
  assert.deepEqual(due.map((f) => [f.email, f.due]), [["late@one.example", "2027-01-08"], ["new@two.example", "2027-01-12"]]);
});

test("sends already logged today count against both caps", () => {
  const rows = [];
  for (let i = 0; i < 12; i++) {
    rows.push(`2027-01-fixture-c,p${i}@t${i}.example,T${i},first,2027-01-12T09:${String(10 + i)}:00-05:00,none,,cold email,none`);
  }
  const result = dueToday(log(...rows), "2027-01-12");
  assert.equal(result.sentToday.first, 12);
  assert.equal(result.firstNoteRoom, 3);
});

test("first notes go Tuesday to Thursday only", () => {
  const result = dueToday(log(), "2027-01-11"); // a Monday
  assert.equal(result.firstNoteRoom, 0);
  assert.match(formatDue(result), /Tuesday to Thursday/);
  assert.equal(dueToday(log(), "2027-01-13").firstNoteRoom, 15);
});

test("a reply, bounce or complaint ends the contact; an opt-out or complaint ends it in every test", () => {
  const text = log(
    "2027-01-fixture-c,r@one.example,One,first,2027-01-07T09:00:00-05:00,none,,cold email,answer",
    "2027-01-fixture-c,x@two.example,Two,first,2027-01-07T09:00:00-05:00,none,,cold email,complaint",
    "2027-01-fixture-d,x@two.example,Two,first,2027-01-07T09:05:00-05:00,none,,cold email,none",
    "2027-01-fixture-c,k@three.example,Three,first,2027-01-07T09:00:00-05:00,none,,cold email,none",
  );
  const result = dueToday(text, "2027-01-12");
  assert.deepEqual(result.followUps.map((f) => f.email), ["k@three.example"]);
  assert.deepEqual(result.ended.map((e) => `${e.test_id} ${e.email}`).sort(), [
    "2027-01-fixture-c r@one.example",
    "2027-01-fixture-c x@two.example",
    "2027-01-fixture-d x@two.example",
  ]);
});

// N1 (Zach, 2026-12-21; envelope template stop rules): auto-replies and out-of-office notices don't end a contact.
test("an auto reply leaves the contact due on its normal next touch", () => {
  const text = log("2027-01-fixture-c,a@one.example,One,first,2027-01-07T09:00:00-05:00,none,,cold email,auto");
  assert.deepEqual(dueToday(text, "2027-01-12").followUps.map((f) => [f.email, f.touch, f.due]), [["a@one.example", 1, "2027-01-12"]]);
  assert.deepEqual(dueToday(text, "2027-01-12").ended, []);
});

test("a return date in notes moves the next touch to the first business day on or after it", () => {
  // Back Sunday Jan 17; Monday Jan 18 is MLK Day, so the touch moves to Tuesday Jan 19.
  const ooo = log("2027-01-fixture-c,a@one.example,One,first,2027-01-07T09:00:00-05:00,none,away until 2027-01-17,cold email,ooo");
  assert.deepEqual(dueToday(ooo, "2027-01-12").followUps, []);
  assert.deepEqual(dueToday(ooo, "2027-01-18").followUps, []);
  assert.deepEqual(dueToday(ooo, "2027-01-19").followUps.map((f) => [f.email, f.due]), [["a@one.example", "2027-01-19"]]);
  // An auto reply with a return date moves too; a return date before the normal due date changes nothing.
  const auto = log("2027-01-fixture-c,b@two.example,Two,first,2027-01-07T09:00:00-05:00,none,back 2027-01-13,cold email,auto");
  assert.deepEqual(dueToday(auto, "2027-01-13").followUps.map((f) => f.due), ["2027-01-13"]);
  const early = log("2027-01-fixture-c,c@three.example,Three,first,2027-01-07T09:00:00-05:00,none,back 2027-01-08,cold email,ooo");
  assert.deepEqual(dueToday(early, "2027-01-12").followUps.map((f) => f.due), ["2027-01-12"]);
});

test("with several dates in notes, the latest counts as the return date", () => {
  const text = log("2027-01-fixture-c,a@one.example,One,first,2027-01-07T09:00:00-05:00,none,ooo received 2027-01-08 back 2027-01-20,cold email,ooo");
  assert.deepEqual(dueToday(text, "2027-01-19").followUps, []);
  assert.deepEqual(dueToday(text, "2027-01-20").followUps.map((f) => f.due), ["2027-01-20"]);
});

test("the same-business stop also matches by email domain, but never by a free-mail domain", () => {
  const text = log(
    "2027-01-fixture-c,owner@one.example,One Example,first,2027-01-07T09:00:00-05:00,none,,cold email,answer",
    "2027-01-fixture-c,office@one.example,One Example LLC,first,2027-01-07T09:01:00-05:00,none,,cold email,none",
    "2027-01-fixture-c,books@one.example,,first,2027-01-07T09:02:00-05:00,none,,cold email,none",
    "2027-01-fixture-c,sitter1@gmail.com,Paws Example,first,2027-01-07T09:03:00-05:00,none,,cold email,answer",
    "2027-01-fixture-c,sitter2@gmail.com,Tails Example,first,2027-01-07T09:04:00-05:00,none,,cold email,none",
  );
  assert.deepEqual(dueToday(text, "2027-01-12").followUps.map((f) => f.email), ["sitter2@gmail.com"]);
});

test("an out-of-office with no return date keeps its date and says so", () => {
  const text = log("2027-01-fixture-c,a@one.example,One,first,2027-01-07T09:00:00-05:00,none,,cold email,ooo");
  const result = dueToday(text, "2027-01-12");
  assert.equal(result.followUps.length, 1);
  assert.ok(result.warnings.some((w) => /no return date/.test(w)));
});

test("a referral ends the contact", () => {
  const text = log("2027-01-fixture-c,a@one.example,One,first,2027-01-07T09:00:00-05:00,none,,cold email,referral");
  const result = dueToday(text, "2027-01-12");
  assert.deepEqual(result.followUps, []);
  assert.deepEqual(result.ended.map((e) => e.reason), ["referral"]);
});

test("a reply from anyone at the business ends every contact there for that test", () => {
  const text = log(
    "2027-01-fixture-c,owner@one.example,One Example,first,2027-01-07T09:00:00-05:00,none,,cold email,answer",
    "2027-01-fixture-c,office@one.example,one example,first,2027-01-07T09:01:00-05:00,none,,cold email,none",
    "2027-01-fixture-d,office@one.example,One Example,first,2027-01-07T09:02:00-05:00,none,,cold email,none",
    "2027-01-fixture-c,info@two.example,Two Example,first,2027-01-07T09:03:00-05:00,none,,cold email,auto",
    "2027-01-fixture-c,sales@two.example,Two Example,first,2027-01-07T09:04:00-05:00,none,,cold email,none",
  );
  const result = dueToday(text, "2027-01-12");
  assert.deepEqual(result.followUps.map((f) => `${f.test_id} ${f.email}`), [
    "2027-01-fixture-d office@one.example",
    "2027-01-fixture-c info@two.example",
    "2027-01-fixture-c sales@two.example",
  ]);
  assert.ok(result.ended.some((e) => e.email === "office@one.example" && /answer from owner@one\.example/.test(e.reason)));
});

test("a test whose bounces pass 5% of first notes is stopped and lists no follow-ups", () => {
  const rows = (bounces, sent = 20) => {
    const out = [];
    for (let i = 0; i < sent; i++) {
      const reply = i < bounces ? "bounce" : "none";
      out.push(`2027-01-fixture-e,p${i}@t${i}.example,T${i},first,2027-01-07T09:${String(10 + i)}:00-05:00,none,,cold email,${reply}`);
    }
    return out;
  };
  const stopped = dueToday(log(...rows(2)), "2027-01-12"); // 10%
  assert.equal(stopped.followUps.length, 0);
  assert.deepEqual(stopped.testsStopped.map((t) => t.test_id), ["2027-01-fixture-e"]);
  const atFive = dueToday(log(...rows(1)), "2027-01-12"); // exactly 5%: not over
  assert.equal(atFive.followUps.length, 19);
  assert.deepEqual(atFive.testsStopped, []);
  // Before 20 notes the rate means little: one bounce doesn't stop a test, two do.
  for (const sent of [3, 19]) {
    const one = dueToday(log(...rows(1, sent)), "2027-01-12");
    assert.deepEqual(one.testsStopped, []);
    assert.equal(one.followUps.length, sent - 1);
    const two = dueToday(log(...rows(2, sent)), "2027-01-12");
    assert.deepEqual(two.testsStopped.map((t) => t.test_id), ["2027-01-fixture-e"]);
    assert.equal(two.followUps.length, 0);
  }
});

test("a form contact gets at most one follow-up", () => {
  const text = log(
    "2027-01-fixture-c,f@one.example,One,first,2027-01-05T09:00:00-05:00,none,,form,none",
    "2027-01-fixture-c,f@one.example,One,follow_up,2027-01-08T09:00:00-05:00,none,,cold email,none",
  );
  assert.deepEqual(dueToday(text, "2027-01-15").followUps, []);
});

test("rows dated after the given day and failed sends are ignored", () => {
  const text = log(
    "2027-01-fixture-c,a@one.example,One,first,2027-01-07T09:00:00-05:00,none,,cold email,none",
    "2027-01-fixture-c,a@one.example,One,follow_up,2027-01-13T09:00:00-05:00,none,,cold email,opt-out",
  );
  assert.equal(dueToday(text, "2027-01-12").followUps.length, 1);
  const failed = `${HEADER},status\n2027-01-fixture-c,b@two.example,Two,first,2027-01-07T09:00:00-05:00,none,,cold email,none,failed\n`;
  assert.equal(dueToday(failed, "2027-01-12").followUps.length, 0);
});

test("a reply or bounce on a failed row is an error: ignoring it would write to someone who said no", () => {
  const row = (reply, status) => `${HEADER},status\n2027-01-fixture-c,b@two.example,Two,first,2027-01-07T09:00:00-05:00,none,,cold email,${reply},${status}\n`;
  for (const reply of ["bounce", "opt-out", "complaint", "no", "auto"]) assert.throws(() => dueToday(row(reply, "failed"), "2027-01-12"), /line 2.*failed.*set status to sent/, reply);
  assert.ok(dueToday(row("none", "failed"), "2027-01-12"));
  assert.ok(dueToday(row("", "failed"), "2027-01-12"));
  assert.ok(dueToday(row("bounce", "sent"), "2027-01-12"));
});

test("two businesses on the same internet provider's mail aren't one business", () => {
  const text = log(
    "2027-01-fixture-c,a@wowway.com,One,first,2027-01-07T09:00:00-05:00,none,,cold email,no",
    "2027-01-fixture-c,b@wowway.com,Two,first,2027-01-07T09:30:00-05:00,none,,cold email,none",
  );
  assert.deepEqual(dueToday(text, "2027-01-12").followUps.map((f) => f.email), ["b@wowway.com"]);
});

test("an unknown template or reply_class is an error naming the line, not a guess", () => {
  assert.throws(() => dueToday(log("2027-01-fixture-c,a@one.example,One,first,2027-01-07T09:00:00-05:00,none,,cold email,maybe"), "2027-01-12"), /line 2.*reply_class/);
  assert.throws(() => dueToday(log("2027-01-fixture-c,a@one.example,One,second,2027-01-07T09:00:00-05:00,none,,cold email,none"), "2027-01-12"), /line 2.*template/);
});

test("main reads a log path and a date and prints the list", () => {
  const lines = [];
  const code = main([fixturePath("send-log-20-due.csv"), "2027-01-12"], { out: (l) => lines.push(l) });
  assert.equal(code, 0);
  const text = lines.join("\n");
  assert.match(text, /Follow-ups due: 20/);
  assert.match(text, /First notes: 10/);
  assert.match(text, /owner01@carpet01\.example/);
  assert.equal(main([fixturePath("send-log-20-due.csv")], { out: () => {} }), 2);
  assert.equal(main([fixturePath("send-log-20-due.csv"), "Jan 12"], { out: () => {} }), 2);
});

test("a contact form's stand-in address is accepted", () => {
  const text = log("2027-01-fixture-c,form@org-012.invalid,Org Twelve,first,2027-01-07T09:00:00-05:00,none,,form,none");
  assert.deepEqual(dueToday(text, "2027-01-12").followUps.map((f) => f.email), ["form@org-012.invalid"]);
});

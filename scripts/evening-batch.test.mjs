// Tests for evening-batch.mjs. Run: node --test scripts/evening-batch.test.mjs
// Every business here is made up, on .example domains. The live envelope is read only to check it still parses.
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { parseCsv } from "../workers/outreach-replies/scripts/record-sends.mjs";
import { EXPORT_SQL, eastern, main, parseEnvelope, planBatch, readExport, slots } from "./evening-batch.mjs";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..");
const LIVE = "docs/tests/2026-12-organizer-ledger-envelope.md";
const T = "2026-12-organizer-ledger";
const HEADER = "test_id,contact_email,business,template,sent_at,edited,notes,channel,route,subject,opener,send_slot,touch,reply_class,interest,answer_letter,signed_up,status";
const CONTACTS = "test_id,row,contact_email,business,city,first_name,opener,channel,approved";

const FOOTER = `Autoshed · [postal address]\nReply "no thanks" and I won't write again.`;
const ENVELOPE = `# Send envelope: made up

**Status: approved by Zach, 2026-12-21**

| Window | First notes Tue 2026-12-29 to Wed 2027-01-27; last follow-up 2 by Mon 2027-02-08; read later. |

Subjects, rotated in list order: \`first subject\` · \`second subject\` ·
\`third subject\`

### First note

\`\`\`text
Hi {first_name or "{business} team"},

{opener} How do you keep track of what you bought for which client, and what still has to go back? A notes app,
spreadsheet, memory?

{Zach's first and last name}
${FOOTER}
\`\`\`

### Follow-up 1

\`\`\`text
It's built. Your own invite link:
[invite link]

Zach
${FOOTER}
\`\`\`

Once ten organizers have accounts, send this instead:

\`\`\`text
The places are taken. The list is here:
https://bowerkeep.autoshed.app/?utm_source=direct-note

Zach
${FOOTER}
\`\`\`

### Follow-up 2

\`\`\`text
Last note from me.

A. One
B. Two

Zach
${FOOTER}
\`\`\`
`;

const SETTINGS = {
  sender: "Sam Sender",
  postal_address: "1 Made Up St, Columbus, OH 43000",
  tests: [{ test_id: T, envelope: LIVE, seed_test_passed: "2026-12-28", places_taken: false, checkpoint_cleared: null }],
  more_than_30_approved: null,
};
const ANSWERS = { logged: true, waiting: 0, oldest: null, angry: {} };

const contact = (n, over = {}) => ({ test_id: T, row: `${n}`, contact_email: `owner@org${n}.example`, business: `Org ${n}`, city: "Dayton", first_name: "", opener: "You organize homes around {city}.", channel: "email", approved: "yes", ...over });
const contactsCsv = (list) => `${CONTACTS}\n${list.map((c) => CONTACTS.split(",").map((k) => `"${c[k].replaceAll('"', '""')}"`).join(",")).join("\n")}\n`;
const range = (a, b, over) => Array.from({ length: b - a + 1 }, (_, i) => contact(a + i, over));
const sent = (n, at, over = {}) => ({ test_id: T, contact_email: `owner@org${n}.example`, business: `Org ${n}`, template: "first", sent_at: at, channel: "cold email", subject: "A", ...over });
const logCsv = (rows) => `${HEADER}\n${rows.map((r) => HEADER.split(",").map((k) => r[k] ?? "").join(",")).join("\n")}\n`;

/** Runs planBatch with sound defaults: Monday evening Jan 4, 2027, for Tuesday Jan 5. */
function plan(over = {}) {
  const now = new Date(over.now ?? "2027-01-04T19:00:00-05:00");
  const { now: _now, contacts = range(1, 40), log = [], exported = {}, settings = {}, answers = {}, planned = "", envelope = ENVELOPE, ...rest } = over;
  return planBatch({
    contactsCsv: contactsCsv(contacts),
    logCsv: logCsv(log),
    plannedCsv: planned,
    settings: { ...SETTINGS, ...settings },
    exported: { at: now.getTime() - 60_000, suppressed: new Map(), replies: [], ...exported },
    envelopes: { [T]: envelope },
    answers: { ...ANSWERS, ...answers },
    now,
    rng: () => 0,
    ...rest,
  });
}
const firsts = (r) => r.items.filter((i) => i.touch === 0);
const followUps = (r) => r.items.filter((i) => i.touch > 0);
const minutes = (item) => Number(item.sentAt.slice(11, 13)) * 60 + Number(item.sentAt.slice(14, 16));
const held = (r, email) => r.held.find((h) => h.email === email)?.reason ?? "";
/** Five notes in the warm-up week, so later days have the normal cap. All already followed up. */
const warmUp = (count = 5) => Array.from({ length: count }, (_, i) => [
  sent(100 + i, "2026-12-29T09:30:00-05:00", { reply_class: i === 0 ? "answer" : "" }),
  sent(100 + i, "2027-01-04T10:00:00-05:00", { template: "follow_up" }),
]).flat();

// ---- Day, hours and pace ----

test("the default day is the next business day, and holidays and weekends are skipped", () => {
  assert.equal(plan().date, "2027-01-05");
  assert.equal(plan({ now: "2026-12-31T19:00:00-05:00" }).date, "2027-01-04"); // Jan 1 is a holiday, then a weekend
  assert.equal(plan({ now: "2027-01-15T19:00:00-05:00" }).date, "2027-01-19"); // MLK Day
  assert.throws(() => plan({ date: "2027-01-18", now: "2027-01-15T19:00:00-05:00" }), /not a business day/i);
  assert.throws(() => plan({ date: "2027-01-02", now: "2026-12-31T19:00:00-05:00" }), /not a business day/i);
});

test("a past day, a day further on and a date that isn't one are refused", () => {
  assert.throws(() => plan({ date: "2026-12-30" }), /past/i);
  assert.throws(() => plan({ date: "2027-01-06" }), /too far ahead/i);
  assert.throws(() => plan({ date: "2027-02-31" }), /not a date/i);
});

test("the day comes from the Eastern clock, not the computer's or UTC's", () => {
  // 11 PM Eastern on Monday is already Tuesday in UTC.
  assert.equal(plan({ now: "2027-01-05T04:00:00Z" }).date, "2027-01-05");
});

test("first notes go Tuesday to Thursday only, from 9 AM to noon", () => {
  const settings = { more_than_30_approved: "2027-01-04" };
  assert.ok(firsts(plan({ now: "2027-01-06T19:00:00-05:00", settings })).length > 0); // for Thursday
  assert.equal(firsts(plan({ now: "2027-01-07T19:00:00-05:00", settings })).length, 0); // for Friday
  assert.equal(firsts(plan({ now: "2027-01-08T19:00:00-05:00", settings })).length, 0); // for Monday
  for (const r of [() => 0, () => 0.5, () => 0.999]) {
    const list = firsts(plan({ log: warmUp(), rng: r }));
    assert.ok(list.length >= 5);
    for (const item of list) assert.ok(minutes(item) >= 540 && minutes(item) <= 720, item.sentAt);
  }
});

test("a day of 15 first notes nearly fits by noon, 10 to 20 minutes apart", () => {
  for (const r of [() => 0, () => 0.5, () => 0.999]) {
    const times = slots(540, 720, 15, r);
    assert.ok(times.length >= 12, `${times.length} fit`);
    times.slice(1).forEach((m, i) => assert.ok(m - times[i] >= 10 && m - times[i] <= 20));
  }
  assert.equal(slots(540, 720, 15, () => 0.5).length, 14);
});

test("follow-ups stay between 9:00 and 16:00 and every gap is 10 to 20 minutes", () => {
  const log = Array.from({ length: 28 }, (_, i) => sent(200 + i, "2026-12-29T09:30:00-05:00", { notes: `https://bowerkeep.autoshed.app/invite/${i}` }));
  for (const r of [() => 0, () => 0.5, () => 0.999]) {
    const { items, carried } = plan({ log, contacts: range(1, 5), rng: r });
    items.forEach((item, i) => {
      assert.ok(minutes(item) >= 540 && minutes(item) <= 960, item.sentAt);
      if (i > 0) {
        const gap = minutes(item) - minutes(items[i - 1]);
        assert.ok(gap >= 10 && gap <= 20, `gap ${gap}`);
      }
    });
    assert.equal(followUps({ items }).length + carried.length, 28);
  }
});

test("slots never go past the end, and gaps vary", () => {
  let n = 0;
  const got = slots(540, 660, 50, () => ((n += 0.37) % 1));
  assert.ok(got.every((m) => m <= 660));
  assert.ok(new Set(got.slice(1).map((m, i) => m - got[i])).size > 1);
  assert.deepEqual(slots(700, 660, 5, () => 0), []);
});

test("times carry the Eastern offset on both sides of the March 14 clock change", () => {
  assert.equal(eastern("2027-03-12", 540), "2027-03-12T09:00:00-05:00");
  assert.equal(eastern("2027-03-15", 540), "2027-03-15T09:00:00-04:00");
  assert.equal(eastern("2027-11-08", 540), "2027-11-08T09:00:00-05:00");
});

test("a batch for today starts after now", () => {
  const r = plan({ log: warmUp(), now: "2027-01-05T09:40:00-05:00", date: "2027-01-05" });
  assert.ok(firsts(r).length > 0);
  assert.ok(firsts(r).every((i) => minutes(i) >= 595));
  assert.equal(plan({ log: warmUp(), now: "2027-01-05T17:00:00-05:00", date: "2027-01-05" }).items.length, 0);
});

// ---- Caps ----

test("the first sending week allows 5 first notes a day, hand-sent ones counted", () => {
  assert.equal(firsts(plan({ now: "2026-12-28T19:00:00-05:00" })).length, 5);
  const log = [sent(101, "2026-12-29T09:00:00-05:00"), sent(102, "2026-12-30T09:00:00-05:00"), sent(103, "2026-12-30T09:10:00-05:00")];
  assert.equal(firsts(plan({ log, now: "2026-12-30T09:15:00-05:00", date: "2026-12-30" })).length, 3);
  assert.ok(firsts(plan({ log: warmUp() })).length > 5);
});

test("at most 15 first notes a day, with hand-sent ones and every test's counted", () => {
  const today = Array.from({ length: 13 }, (_, i) => sent(300 + i, "2027-01-05T09:00:00-05:00", { test_id: "2026-12-petsitter-waitlist" }));
  const r = plan({ log: [...warmUp(), ...today], now: "2027-01-05T09:01:00-05:00", date: "2027-01-05" });
  assert.equal(firsts(r).length, 2);
});

test("at most 30 sends a day, follow-ups first, the rest carried", () => {
  const today = Array.from({ length: 26 }, (_, i) => sent(300 + i, "2027-01-05T09:00:00-05:00", { template: "follow_up" }));
  const due = Array.from({ length: 6 }, (_, i) => sent(200 + i, "2026-12-29T09:30:00-05:00", { notes: `https://bowerkeep.autoshed.app/invite/${i}` }));
  const r = plan({ log: [...due, ...today.flatMap((t, i) => [sent(300 + i, "2026-12-29T09:00:00-05:00"), t])], now: "2027-01-05T09:01:00-05:00", date: "2027-01-05" });
  assert.equal(followUps(r).length, 4);
  assert.equal(r.carried.length, 2);
  assert.equal(firsts(r).length, 0);
});

test("a form contact with no address never takes a follow-up's place", () => {
  const forms = Array.from({ length: 35 }, (_, i) => sent(200 + i, "2026-12-29T09:30:00-05:00", { contact_email: `form@org-${i}.invalid`, channel: "form" }));
  const r = plan({ log: [...forms, sent(400, "2026-12-29T09:30:00-05:00", { notes: "https://bowerkeep.autoshed.app/invite/x" })] });
  assert.deepEqual(followUps(r).map((i) => i.email), ["owner@org400.example"]);
  assert.equal(r.carried.length, 0);
});

test("only 30 first notes in all without a new yes, bounced ones counted", () => {
  const log = Array.from({ length: 28 }, (_, i) => [
    sent(100 + i, "2026-12-29T09:30:00-05:00", { reply_class: i === 0 ? "answer" : "" }),
    sent(100 + i, "2027-01-04T10:00:00-05:00", { template: "follow_up" }),
  ]).flat();
  assert.equal(firsts(plan({ log })).length, 2);
  log[2].reply_class = "bounce";
  assert.equal(firsts(plan({ log })).length, 2);
  assert.ok(firsts(plan({ log, settings: { more_than_30_approved: "2027-01-04" } })).length > 3);
});

test("first notes from Wed Jan 6 on need the new yes, however few have gone; follow-ups don't", () => {
  const now = "2027-01-05T19:00:00-05:00";
  const log = [...warmUp(), sent(200, "2026-12-29T09:30:00-05:00", { notes: "https://bowerkeep.autoshed.app/invite/1" })];
  const r = plan({ now, log });
  assert.equal(firsts(r).length, 0);
  assert.equal(followUps(r).length, 1);
  assert.match(r.pauses.join(" "), /new yes/);
  assert.ok(firsts(plan({ now, log, settings: { more_than_30_approved: "2027-01-05" } })).length > 0);
  assert.equal(firsts(plan({ now, log, settings: { more_than_30_approved: "2027-01-06" } })).length, 0); // not yet given
});

// ---- Who is written to ----

test("suppressed addresses get nothing, first notes and follow-ups alike", () => {
  const suppressed = new Map([["owner@org1.example", "manual"], ["owner@org200.example", "opt_out"]]);
  const r = plan({ log: [...warmUp(), sent(200, "2026-12-29T09:30:00-05:00", { notes: "https://bowerkeep.autoshed.app/invite/1" })], exported: { suppressed } });
  assert.ok(!r.items.some((i) => suppressed.has(i.email)));
  assert.match(held(r, "owner@org1.example"), /suppression/);
});

test("an opt-out holds the whole business, but not strangers on free mail, and a bounce only its address", () => {
  const list = [contact(1, { contact_email: "hello@biz.example" }), contact(2, { contact_email: "two@gmail.com" }), contact(3)];
  const to = (suppressed) => firsts(plan({ log: warmUp(), contacts: list, exported: { suppressed: new Map(suppressed) } })).map((i) => i.email);
  assert.deepEqual(to([["jane@biz.example", "opt_out"], ["one@gmail.com", "opt_out"]]), ["two@gmail.com", "owner@org3.example"]);
  assert.deepEqual(to([["jane@biz.example", "manual"]]), ["two@gmail.com", "owner@org3.example"]);
  assert.equal(to([["jane@biz.example", "bounce"]]).length, 3);
  // The log names the business behind a free-mail address, so its other address is held too.
  const log = [...warmUp(), sent(200, "2026-12-29T09:30:00-05:00", { contact_email: "shop@gmail.com", business: "Org 3", status: "failed" })];
  assert.ok(!firsts(plan({ log, contacts: list, exported: { suppressed: new Map([["shop@gmail.com", "opt_out"]]) } })).some((i) => i.email === "owner@org3.example"));
  // And the contacts list names it when the log doesn't.
  const other = sent(201, "2026-12-29T09:30:00-05:00", { business: "Org 2", notes: "https://bowerkeep.autoshed.app/invite/1" });
  assert.equal(followUps(plan({ log: [other], contacts: list })).length, 1);
  assert.equal(followUps(plan({ log: [other], contacts: list, exported: { suppressed: new Map([["two@gmail.com", "opt_out"]]) } })).length, 0);
});

test("a bounce of a logged note that the log doesn't show refuses the batch", () => {
  const log = warmUp();
  const at = Date.parse("2027-01-02T10:00:00Z");
  const bounce = { email: "owner@org101.example", label: "bounce", at };
  assert.throws(() => plan({ log, exported: { replies: [bounce] } }), /reply_class[\s\S]*owner@org101\.example/);
  assert.throws(() => plan({ log, exported: { suppressed: new Map([[bounce.email, "bounce"]]) } }), /owner@org101\.example/);
  assert.ok(plan({ log, exported: { replies: [{ ...bounce, email: "owner@org1.example" }] } })); // never written to
  log[2].reply_class = "bounce";
  assert.ok(plan({ log, exported: { replies: [bounce], suppressed: new Map([[bounce.email, "bounce"]]) } }));
});

test("a reply the log doesn't show yet holds everyone at that business", () => {
  const log = [sent(200, "2026-12-29T09:30:00-05:00", { notes: "https://bowerkeep.autoshed.app/invite/1" })];
  assert.equal(followUps(plan({ log })).length, 1);
  for (const [email, label] of [["owner@org200.example", "reply"], ["partner@org200.example", "reply"], ["owner@org200.example", "auto_reply"]]) {
    const r = plan({ log, exported: { replies: [{ email, label, at: Date.parse("2027-01-02T10:00:00Z") }] } });
    assert.equal(followUps(r).length, 0, `${email} ${label}`);
    assert.match(held(r, "owner@org200.example"), /log/);
  }
});

test("a colleague's free-mail or bounced address doesn't hold strangers", () => {
  const log = [sent(200, "2026-12-29T09:30:00-05:00", { contact_email: "a@gmail.com", notes: "https://bowerkeep.autoshed.app/invite/1" })];
  assert.equal(followUps(plan({ log, exported: { replies: [{ email: "b@gmail.com", label: "reply", at: 1 }] } })).length, 1);
});

test("a logged auto-reply moves the follow-up; a person's reply after it still holds", () => {
  const log = [sent(200, "2026-12-29T09:30:00-05:00", { reply_class: "ooo", notes: "back 2027-01-04 https://bowerkeep.autoshed.app/invite/1" })];
  const auto = { email: "owner@org200.example", label: "auto_reply", at: 1 };
  assert.equal(followUps(plan({ log, exported: { replies: [auto] } })).length, 1);
  assert.equal(followUps(plan({ log, exported: { replies: [auto, { ...auto, label: "reply" }] } })).length, 0);
});

test("an away message the Worker labelled a reply stops holding once it is logged, but a later message still holds", () => {
  const log = [sent(200, "2026-12-29T09:30:00-05:00", { reply_class: "ooo", notes: "back 2027-01-04 https://bowerkeep.autoshed.app/invite/1" })];
  const away = { email: "owner@org200.example", label: "reply", at: Date.parse("2026-12-29T15:00:00Z") };
  const later = { ...away, at: Date.parse("2027-01-02T15:00:00Z") };
  const count = (replies, rows = log) => followUps(plan({ log: rows, exported: { replies } })).length;
  assert.equal(count([away]), 1);
  assert.equal(count([{ ...away, email: "assistant@org200.example" }]), 1);
  assert.equal(count([away, later]), 0);
  assert.equal(count([away, { ...later, email: "partner@org200.example" }]), 0);
  assert.equal(count([{ ...away, label: "opt_out" }]), 0);
  assert.equal(count([later]), 0); // the away message never reached the Worker, so this one isn't it
  assert.equal(count([away, { ...away, at: away.at + 60_000 }]), 0); // two in a day: one may be a person's
  assert.match(plan({ log, exported: { replies: [away] } }).warnings.join("\n"), /owner@org200\.example.*away message/);
  // The notes say the away message came from another address, so this one is someone else's.
  assert.equal(count([away], [{ ...log[0], notes: `${log[0].notes} from desk@assistant.example` }]), 0);
  assert.equal(count([away], [{ ...log[0], notes: `${log[0].notes} from Owner@org200.example` }]), 1);
  // Not logged as away: it holds, as before.
  assert.equal(count([away], [{ ...log[0], reply_class: "" }]), 0);
  // One away message to each of two notes, each on its own row.
  const both = [log[0], sent(200, "2027-01-04T09:30:00-05:00", { template: "follow_up", reply_class: "auto" })];
  const again = { ...away, at: Date.parse("2027-01-04T16:00:00Z") };
  const second = (replies) => followUps(plan({ log: both, now: "2027-01-08T19:00:00-05:00", exported: { replies } })).length;
  assert.equal(second([away, again]), 1);
  assert.equal(second([away, again, later]), 0);
});

test("a later log row with no business name keeps the business an opt-out covers", () => {
  const shop = { contact_email: "shop@gmail.com", status: "failed" };
  const log = [...warmUp(), sent(200, "2026-12-29T09:30:00-05:00", { ...shop, business: "Org 3" }), sent(200, "2026-12-30T09:30:00-05:00", { ...shop, business: "" })];
  const r = plan({ log, contacts: [contact(3)], exported: { suppressed: new Map([["shop@gmail.com", "opt_out"]]) } });
  assert.equal(firsts(r).length, 0);
});

test("every name an address has had counts: other rows' and the contacts file's", () => {
  const link = { notes: "https://bowerkeep.autoshed.app/invite/1" };
  const shop = { contact_email: "shop@gmail.com" };
  const optOut = { suppressed: new Map([["shop@gmail.com", "opt_out"]]) };
  const at = "2026-12-29T09:30:00-05:00";
  const later = "2026-12-29T09:50:00-05:00";
  const due = (log, over = {}) => followUps(plan({ log, ...over })).map((i) => i.email);
  const org3 = sent(3, at, link);
  assert.deepEqual(due([org3]), ["owner@org3.example"]);
  // The name is spelled differently on a later row.
  const renamed = [org3, sent(3, at, { ...shop, status: "failed" }), sent(3, later, { ...shop, business: "Org 3 LLC", status: "failed" })];
  assert.deepEqual(due(renamed, { exported: optOut }), []);
  // The log never names it; the contacts file does.
  const contacts = [contact(4, { contact_email: "shop@gmail.com", business: "Org 3" })];
  assert.deepEqual(due([org3, sent(3, later, { ...shop, business: "", status: "failed" })], { contacts, exported: optOut }), []);
  // Their "no" is logged on a row with no name.
  assert.deepEqual(due([org3, sent(3, later, { ...shop, business: "", reply_class: "no" })], { contacts }), []);
  // The contact due a follow-up is the one with no name.
  const blankDue = [sent(3, at, { ...link, ...shop, business: "" }), sent(3, later, { contact_email: "b@gmail.com", reply_class: "no" })];
  assert.deepEqual(due(blankDue, { contacts }), []);
  assert.deepEqual(due(blankDue, { contacts: [contact(4)] }), ["shop@gmail.com"]);
});

test("an opt-out from an address named in an away row's notes holds that contact until it is logged", () => {
  const row = (over) => [sent(200, "2026-12-29T09:30:00-05:00", { reply_class: "ooo", notes: "back 2027-01-04 desk@assistant.example https://bowerkeep.autoshed.app/invite/1", ...over })];
  const r = (label) => ({ email: "desk@assistant.example", label, at: Date.parse("2026-12-30T20:00:00Z") });
  assert.match(held(plan({ log: row(), exported: { replies: [r("opt_out")] } }), "owner@org200.example"), /opt_out from desk@assistant\.example/);
  assert.equal(followUps(plan({ log: row(), exported: { replies: [r("auto_reply")] } })).length, 1);
  assert.equal(held(plan({ log: row({ reply_class: "opt-out" }), exported: { replies: [r("opt_out")] } }), "owner@org200.example"), "");
});

test("a person's logged reply ends the business; follow-ups stop after two", () => {
  const link = { notes: "https://bowerkeep.autoshed.app/invite/1" };
  const log = [sent(200, "2026-12-29T09:30:00-05:00", { ...link, business: "Same Co", reply_class: "no" }), sent(201, "2026-12-29T09:30:00-05:00", { business: "Same Co" })];
  assert.equal(followUps(plan({ log })).length, 0);
  const done = [sent(202, "2026-12-01T09:30:00-05:00", link), sent(202, "2026-12-04T09:30:00-05:00", { template: "follow_up" }), sent(202, "2026-12-11T09:30:00-05:00", { template: "follow_up" })];
  assert.equal(followUps(plan({ log: done })).length, 0);
});

test("no one contacted before, in any test, gets a first note: address, business name or domain", () => {
  const log = [
    ...warmUp(),
    sent(1, "2026-12-08T09:30:00-05:00", { test_id: "2026-11-other" }),
    sent(500, "2026-12-08T09:30:00-05:00", { test_id: "2026-11-other", business: "ORG 2" }),
    sent(501, "2026-12-08T09:30:00-05:00", { test_id: "2026-11-other", contact_email: "info@org3.example" }),
  ];
  const emails = firsts(plan({ log })).map((i) => i.email);
  assert.equal(emails[0], "owner@org4.example");
});

test("unapproved rows, bad addresses and empty openers are held; duplicates refuse the file", () => {
  const r = plan({ log: warmUp(), contacts: [contact(1, { approved: "" }), contact(2, { contact_email: "see site" }), contact(3, { opener: "" }), contact(4)] });
  assert.deepEqual(firsts(r).map((i) => i.email), ["owner@org4.example"]);
  assert.equal(r.held.length, 3);
  assert.throws(() => plan({ contacts: [contact(1), contact(1, { row: "9" })] }), /twice/);
  assert.throws(() => plan({ contacts: [contact(1), contact(2, { business: "org 1" })] }), /twice/);
});

test("forms are laid out for sending by hand, and stop at 15 with no reply", () => {
  const form = (n) => contact(n, { channel: "form", contact_email: `form@org-${n}.invalid` });
  const r = plan({ log: warmUp(), contacts: [form(1), contact(2)] });
  assert.equal(firsts(r)[0].channel, "form");
  const many = Array.from({ length: 14 }, (_, i) => sent(600 + i, "2027-01-04T09:30:00-05:00", { channel: "form", contact_email: `form@org-${600 + i}.invalid` }));
  const near = plan({ log: [...warmUp(1), ...many], contacts: [form(1), form(2), contact(3)], settings: { more_than_30_approved: "2027-01-04" } });
  assert.deepEqual(firsts(near).map((i) => i.row), ["1", "3"]);
});

test("a form contact with a real address gets one follow-up, as a new email", () => {
  const log = [sent(200, "2026-12-29T09:30:00-05:00", { channel: "form", subject: "B", notes: "https://bowerkeep.autoshed.app/invite/1" })];
  const [item] = followUps(plan({ log }));
  assert.equal(item.subject, "second subject");
  assert.equal(item.thread, false);
});

test("an organizer who signed up gets no more notes", () => {
  const log = [sent(200, "2026-12-22T09:30:00-05:00", { signed_up: "2026-12-29" }), sent(200, "2026-12-28T09:30:00-05:00", { template: "follow_up" })];
  assert.equal(followUps(plan({ log })).length, 0);
  log[0].signed_up = "";
  assert.equal(followUps(plan({ log })).length, 1);
});

// ---- Pauses and stops ----

test("the checkpoint holds first notes when the first 30 had follow-up 1 and nobody answered", () => {
  const thirty = (reply) => Array.from({ length: 30 }, (_, i) => [
    sent(100 + i, "2026-12-29T09:30:00-05:00", { reply_class: i === 0 ? reply : "" }),
    sent(100 + i, "2027-01-04T10:00:00-05:00", { template: "follow_up" }),
  ]).flat();
  const yes = { more_than_30_approved: "2027-01-04" };
  assert.equal(firsts(plan({ log: thirty(""), settings: yes })).length, 0);
  assert.equal(firsts(plan({ log: thirty("ooo"), settings: yes })).length, 0);
  assert.ok(firsts(plan({ log: thirty("no"), settings: yes })).length > 0);
  assert.ok(firsts(plan({ log: thirty("").slice(0, -1), settings: yes })).length > 0);
  const cleared = { ...yes, tests: [{ ...SETTINGS.tests[0], checkpoint_cleared: "2027-01-04" }] };
  assert.ok(firsts(plan({ log: thirty(""), settings: cleared })).length > 0);
});

test("two bounces before 20 notes, or two complaints, stop the test", () => {
  for (const reply_class of ["bounce", "complaint"]) {
    const log = warmUp();
    log[2].reply_class = log[4].reply_class = reply_class;
    log.push(sent(200, "2026-12-29T09:30:00-05:00", { notes: "https://bowerkeep.autoshed.app/invite/1" }));
    const r = plan({ log });
    assert.equal(r.items.length, 0, reply_class);
    assert.match(r.pauses.join(" "), /stopped/);
  }
});

test("waiting or angry replies pause first notes, not follow-ups", () => {
  const log = [...warmUp(), sent(200, "2026-12-29T09:30:00-05:00", { notes: "https://bowerkeep.autoshed.app/invite/1" })];
  for (const answers of [{ waiting: 6, oldest: "2027-01-04" }, { waiting: 1, oldest: "2026-12-31" }, { angry: { [T]: 2 } }]) {
    const r = plan({ log, answers });
    assert.equal(firsts(r).length, 0, JSON.stringify(answers));
    assert.equal(followUps(r).length, 1);
  }
  assert.ok(firsts(plan({ log, answers: { waiting: 5, oldest: "2027-01-04", angry: { [T]: 1 } } })).length > 0);
});

test("a draft envelope, a missing seed test or a day outside the window sends no first note", () => {
  assert.throws(() => plan({ envelope: ENVELOPE.replace("approved by Zach, 2026-12-21", "draft, awaiting Zach.") }), /not approved/);
  for (const seed_test_passed of [null, "", "2027-02-01"]) {
    assert.equal(plan({ settings: { tests: [{ ...SETTINGS.tests[0], seed_test_passed }] } }).items.length, 0);
  }
  const settings = { more_than_30_approved: "2027-01-04" };
  assert.ok(firsts(plan({ now: "2027-01-26T19:00:00-05:00", settings })).length > 0);
  assert.equal(firsts(plan({ now: "2027-01-27T19:00:00-05:00", settings })).length, 0);
  assert.equal(firsts(plan({ now: "2026-12-21T19:00:00-05:00", settings: { tests: [{ ...SETTINGS.tests[0], seed_test_passed: "2026-12-20" }] } })).length, 0);
});

test("a later test gets first notes only once the earlier one's list is laid out", () => {
  const P = "2026-12-petsitter-waitlist";
  const over = {
    log: warmUp(),
    settings: { tests: [...SETTINGS.tests, { ...SETTINGS.tests[0], test_id: P }] },
    envelopes: { [T]: ENVELOPE, [P]: ENVELOPE },
  };
  const pet = contact(50, { test_id: P });
  assert.ok(firsts(plan({ ...over, contacts: [pet, ...range(1, 40)] })).every((i) => i.test_id === T));
  // The day one list ends, the next begins (docs/tests/schedule.md, Wed Jan 27).
  assert.deepEqual(firsts(plan({ ...over, contacts: [pet, ...range(1, 2)] })).map((i) => i.test_id), [T, T, P]);
  assert.deepEqual(firsts(plan({ ...over, contacts: [pet] })).map((i) => i.test_id), [P]);
});

// ---- Never twice, and doubtful inputs ----

const PLANNED = "sent_at,test_id,contact_email,template";

test("a laid-out note that isn't in the log stops the next batch", () => {
  const planned = `${PLANNED}\n2027-01-04T09:30:00-05:00,${T},owner@org1.example,first\n`;
  assert.throws(() => plan({ planned }), /not in the log/);
  assert.throws(() => plan({ planned, replace: true }), /not in the log/);
  assert.ok(plan({ planned, log: [sent(1, "2027-01-04T09:30:00-05:00")] }).items.every((i) => i.email !== "owner@org1.example"));
  assert.ok(plan({ planned, log: [sent(1, "2027-01-04T09:30:00-05:00", { status: "failed" })] }));
});

test("a hand-sent follow-up 1 doesn't stand in for an unlogged follow-up 2", () => {
  const planned = `${PLANNED}\n2027-01-04T09:30:00-05:00,${T},owner@org1.example,follow_up\n`;
  const log = [sent(1, "2026-12-22T09:30:00-05:00"), sent(1, "2026-12-28T09:30:00-05:00", { template: "follow_up" })];
  assert.throws(() => plan({ planned, log }), /not in the log/);
});

test("a second run for the same day is refused unless it replaces the first", () => {
  const planned = `${PLANNED}\n2027-01-05T09:30:00-05:00,${T},owner@org1.example,first\n`;
  assert.throws(() => plan({ planned }), /already laid out/);
  const r = plan({ planned, replace: true });
  assert.ok(r.items.some((i) => i.email === "owner@org1.example"));
  assert.equal(parseCsv(r.plannedCsv).length, 1 + r.items.length);
});

test("an incomplete log, a future log row or a stale export is refused", () => {
  assert.throws(() => plan({ answers: { logged: false } }), /every send/);
  assert.throws(() => plan({ log: [sent(1, "2027-01-05T09:00:00-05:00")] }), /future/);
  assert.throws(() => plan({ exported: { at: Date.parse("2027-01-04T19:00:00-05:00") - 61 * 60_000 } }), /old/);
  assert.throws(() => plan({ exported: { at: Date.parse("2027-01-04T19:00:00-05:00") + 10 * 60_000 } }), /clock/);
});

test("the export is read whatever PowerShell encoded it as, and a failed one is refused", () => {
  const rows = [{ kind: "exported", email: "", detail: "", at: 5 }, { kind: "suppression", email: "A@b.example", detail: "manual", at: 1 }, { kind: "reply", email: "c@d.example", detail: "reply", at: 2 }];
  const good = JSON.stringify([{ results: rows, success: true }]);
  for (const bytes of [Buffer.from(good), Buffer.from(`\uFEFF${good}`), Buffer.from(`\uFEFF${good}`, "utf16le")]) {
    const got = readExport(bytes);
    assert.equal(got.at, 5);
    assert.ok(got.suppressed.has("a@b.example"));
    assert.equal(got.replies[0].label, "reply");
  }
  assert.throws(() => readExport(Buffer.from(JSON.stringify([{ results: rows, success: false }]))), /export/);
  assert.throws(() => readExport(Buffer.from(JSON.stringify([{ results: [], success: true }]))), /export/);
  assert.throws(() => readExport(Buffer.from("")), /export/);
});

// ---- Text ----

test("every field is filled, wrapped lines are joined and the subject rotates in list order", () => {
  const [a, b, , d] = firsts(plan({ log: warmUp(), contacts: [contact(1, { first_name: "Ana" }), ...range(2, 5)] }));
  assert.ok(a.body.startsWith("Hi Ana,\n\nYou organize homes around Dayton. How do you keep track"));
  assert.match(a.body, /A notes app, spreadsheet, memory\?\n\nSam Sender\nAutoshed · 1 Made Up St, Columbus, OH 43000\nReply "no thanks"/);
  assert.ok(b.body.startsWith("Hi Org 2 team,"));
  assert.deepEqual([a.subject, b.subject, d.subject], ["first subject", "second subject", "first subject"]);
  assert.equal(b.subjectLetter, "B");
});

test("a placeholder left over, in a field or the envelope, holds the note", () => {
  const r = plan({ log: warmUp(), contacts: [contact(1, { opener: "Saw your {signal}." }), contact(2, { business: "[name]" }), contact(3)] });
  assert.deepEqual(firsts(r).map((i) => i.row), ["3"]);
});

test("no postal address, or an unfinished one, refuses the batch", () => {
  for (const postal_address of ["", "[postal address]", "Columbus"]) assert.throws(() => plan({ settings: { postal_address } }), /postal address/);
  assert.throws(() => plan({ settings: { sender: "" } }), /sender/);
  assert.throws(() => plan({ envelope: ENVELOPE.replaceAll("[postal address]", "") }), /footer/);
});

test("links: none in a first note, one per follow-up 1, on autoshed.app and nobody else's", () => {
  const r = plan({ log: warmUp(), contacts: [contact(1, { opener: "See www.other.example." }), contact(2, { opener: "See https://bowerkeep.autoshed.app." })] });
  assert.equal(firsts(r).length, 0);
  const at = "2026-12-29T09:30:00-05:00";
  const go = (...notes) => followUps(plan({ log: notes.map((n, i) => sent(200 + i, at, { notes: n })) }));
  const link = "https://bowerkeep.autoshed.app/invite/abc";
  assert.match(go(link)[0].body, /Your own invite link:\nhttps:\/\/bowerkeep\.autoshed\.app\/invite\/abc\n\nZach\n/);
  assert.equal(go(link)[0].subject, "Re: first subject");
  assert.equal(go("").length, 0);
  assert.equal(go(link, link).length, 0);
  assert.equal(go(`${link} https://bowerkeep.autoshed.app/invite/def`).length, 0);
  for (const bad of ["https://autoshed.app.evil.example/x", "http://bowerkeep.autoshed.app/x", "https://evilautoshed.app/x"]) assert.equal(go(bad).length, 0, bad);
});

test("once the ten places are taken, follow-up 1 carries the page link and needs no invite", () => {
  const settings = { tests: [{ ...SETTINGS.tests[0], places_taken: true }] };
  const [item] = followUps(plan({ log: [sent(200, "2026-12-29T09:30:00-05:00")], settings }));
  assert.match(item.body, /The places are taken/);
});

test("the live Bowerkeep envelope still parses, with nothing left to fill but the known fields", () => {
  const env = parseEnvelope(readFileSync(join(repo, LIVE), "utf8"));
  assert.equal(env.subjects.length, 3);
  assert.deepEqual([env.firstFrom, env.firstTo, env.lastFollowUp], ["2026-12-29", "2027-01-27", "2027-02-08"]);
  const r = plan({ log: warmUp(), envelope: readFileSync(join(repo, LIVE), "utf8") });
  const paragraphs = firsts(r)[0].body.split("\n\n");
  assert.equal(paragraphs.length, 4);
  assert.ok(paragraphs.slice(0, 3).every((p) => !p.includes("\n")), "a wrapped line was not joined");
  const link = "https://bowerkeep.autoshed.app/invite/abc";
  const [f1] = followUps(plan({ envelope: readFileSync(join(repo, LIVE), "utf8"), log: [sent(200, "2026-12-29T09:30:00-05:00", { notes: link })] }));
  assert.ok(f1.body.split("\n").includes(link));
});

test("one log row answers for one laid-out note, not two", () => {
  const line = `2027-01-04T09:30:00-05:00,${T},owner@org1.example,follow_up`;
  const log = [sent(1, "2026-12-22T09:30:00-05:00"), sent(1, "2027-01-04T09:30:00-05:00", { template: "follow_up" })];
  assert.ok(plan({ planned: `${PLANNED}\n${line}\n`, log }));
  assert.throws(() => plan({ planned: `${PLANNED}\n${line}\n${line}\n`, log }), /not in the log/);
});

test("a bounce holds its own address, not a colleague's", () => {
  const log = [sent(200, "2026-12-29T09:30:00-05:00", { notes: "https://bowerkeep.autoshed.app/invite/1" })];
  assert.equal(followUps(plan({ log, exported: { replies: [{ email: "old@org200.example", label: "bounce", at: 1 }] } })).length, 1);
});

test("a form with no address isn't listed as held; it has no follow-up at all", () => {
  const r = plan({ log: [sent(200, "2026-12-29T09:30:00-05:00", { contact_email: "form@org-200.invalid", channel: "form" })] });
  assert.equal(r.held.length, 0);
});

test("no follow-up goes after the envelope's last day", () => {
  const log = [sent(200, "2027-02-03T09:30:00-05:00", { notes: "https://bowerkeep.autoshed.app/invite/1" })];
  assert.equal(followUps(plan({ log, now: "2027-02-05T19:00:00-05:00" })).length, 1); // Feb 8, the last day
  const late = plan({ log, now: "2027-02-08T19:00:00-05:00" });
  assert.equal(followUps(late).length, 0);
  assert.match(held(late, "owner@org200.example"), /last day/);
});

test("a paused test holds the tests after it too", () => {
  const P = "2026-12-petsitter-waitlist";
  const r = plan({
    log: warmUp(),
    contacts: [contact(1), contact(50, { test_id: P })],
    settings: { tests: [{ ...SETTINGS.tests[0], seed_test_passed: null }, { ...SETTINGS.tests[0], test_id: P }] },
    envelopes: { [T]: ENVELOPE, [P]: ENVELOPE },
  });
  assert.equal(r.items.length, 0);
});

test("a paused test with nobody left to write to doesn't hold the next one", () => {
  const P = "2026-12-petsitter-waitlist";
  const r = plan({
    log: [...warmUp(), sent(1, "2026-12-29T09:30:00-05:00")],
    contacts: [contact(1), contact(50, { test_id: P })],
    settings: { tests: [{ ...SETTINGS.tests[0], seed_test_passed: null }, { ...SETTINGS.tests[0], test_id: P }] },
    envelopes: { [T]: ENVELOPE, [P]: ENVELOPE },
  });
  assert.deepEqual(firsts(r).map((i) => i.row), ["50"]);
});

test("a wrong channel, a stand-in address for email and a line break in a field are held", () => {
  const contacts = [contact(1, { channel: "facebook" }), contact(2, { contact_email: "x@org-2.invalid" }), contact(3, { opener: "You organize\nhomes." }), contact(4)];
  const r = plan({ log: warmUp(), contacts });
  assert.deepEqual(firsts(r).map((i) => i.row), ["4"]);
  assert.equal(r.held.length, 3);
});

test("forms carry on past 15 once one has been answered", () => {
  const forms = Array.from({ length: 15 }, (_, i) => sent(600 + i, "2027-01-04T09:30:00-05:00", { channel: "form", contact_email: `form@org-${600 + i}.invalid` }));
  const over = { contacts: [contact(1, { channel: "form", contact_email: "form@org-1.invalid" })], settings: { more_than_30_approved: "2027-01-04" } };
  assert.equal(firsts(plan({ ...over, log: [...warmUp(1), ...forms] })).length, 0);
  forms[0].reply_class = "no";
  assert.equal(firsts(plan({ ...over, log: [...warmUp(1), ...forms] })).length, 1);
});

test("two addresses at one business don't both get a first note in one batch", () => {
  const r = plan({ log: warmUp(), contacts: [contact(1), contact(2, { contact_email: "info@org1.example" }), contact(3)] });
  assert.deepEqual(firsts(r).map((i) => i.row), ["1", "3"]);
});

test("a first note may not carry even our own link, and a follow-up 1 may not carry two", () => {
  const r = plan({ log: warmUp(), contacts: [contact(1, { opener: "See https://bowerkeep.autoshed.app/ today." })] });
  assert.match(held(r, "owner@org1.example"), /has a link/);
  const two = ENVELOPE.replace("[invite link]\n", "[invite link]\nhttps://bowerkeep.autoshed.app/two\n");
  const log = [sent(200, "2026-12-29T09:30:00-05:00", { notes: "https://bowerkeep.autoshed.app/invite/1" })];
  assert.match(held(plan({ log, envelope: two }), "owner@org200.example"), /exactly one link/);
});

test("long notes, a second try and a stranger's reply are pointed out", () => {
  const long = plan({ log: warmUp(), contacts: [contact(1, { opener: "word ".repeat(80).trim() })] });
  assert.match(long.warnings.join(" "), /under 80/);
  const retry = plan({ log: [...warmUp(), sent(1, "2027-01-04T09:30:00-05:00", { status: "failed" })], contacts: [contact(1), contact(2)] });
  assert.deepEqual(firsts(retry).map((i) => i.retry), [true, false]);
});

test("a reply or opt-out that matches no contact is shown until the log names it", () => {
  const log = warmUp();
  const from = (label, at, over = {}) => plan({ log, exported: { replies: [{ email: "jane@gmail.com", label, at: Date.parse(at) }] }, ...over }).warnings.join(" ");
  assert.match(from("reply", "2027-01-04T10:00:00Z"), /jane@gmail\.com matches no contact/);
  // Over a holiday weekend the next run is four days later.
  assert.match(from("opt_out", "2027-01-01T01:00:00Z"), /opt_out from jane@gmail\.com matches no contact/);
  const later = { now: "2027-02-01T19:00:00-05:00" };
  assert.match(from("opt_out", "2027-01-01T01:00:00Z", later), /jane@gmail/);
  assert.equal(from("reply", "2027-01-01T01:00:00Z", later), "");
  assert.match(from("reply", "2027-01-15T01:00:00Z", later), /jane@gmail/);
  // Before the first note there was nothing to answer: the seed test's own replies stay out of it.
  assert.equal(from("opt_out", "2026-12-28T15:00:00Z"), "");
  log[2] = { ...log[2], notes: "from Jane@gmail.com" };
  assert.match(from("opt_out", "2027-01-01T01:00:00Z"), /jane@gmail/); // named, but no reply logged
  log[2].reply_class = "opt-out";
  assert.equal(from("opt_out", "2027-01-01T01:00:00Z"), "");
  // A bounce that names no address has no sender either; an empty address must not count as named in the log.
  assert.match(plan({ log, exported: { replies: [{ email: "", label: "bounce", at: Date.parse("2027-01-01T01:00:00Z") }] } }).warnings.join(" "), /no address/);
});

// ---- The command ----

function folder(over = {}) {
  const dir = mkdtempSync(join(tmpdir(), "evening-batch-"));
  const now = new Date("2027-01-04T19:00:00-05:00");
  const files = {
    "sends.csv": logCsv(warmUp()),
    "outreach-contacts.csv": contactsCsv([contact(1, { business: "Org <b>1</b>" }), contact(2)]),
    "outreach-settings.json": JSON.stringify(SETTINGS),
    "suppression.json": JSON.stringify([{ success: true, results: [{ kind: "exported", email: "", detail: "", at: now.getTime() }] }]),
    ...over,
  };
  for (const [name, text] of Object.entries(files)) if (text !== null) writeFileSync(join(dir, name), text);
  return { dir, now };
}
/** Git as it answers on an up-to-date main; `show` prints the merged copy of a file. */
const onMain = (args) => (args[0] === "show" && args[1] === `origin/main:${LIVE}` ? { status: 0, stdout: ENVELOPE } : { status: args[0] === "show" ? 128 : 0, stdout: "" });
async function run(dir, now, { answers = ["yes", "0", "0"], argv = [], git = onMain } = {}) {
  const lines = [];
  const queue = [...answers];
  const code = await main([dir, ...argv], { now: () => now, rng: () => 0, git, ask: async () => queue.shift() ?? null, out: (l) => lines.push(l), err: (l) => lines.push(l) });
  return { code, text: lines.join("\n") };
}

test("the command writes the sheet and the ledger, and won't run twice", async (t) => {
  const { dir, now } = folder();
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const { code, text } = await run(dir, now);
  assert.equal(code, 0, text);
  const sheet = readFileSync(join(dir, "batch-2027-01-05.html"), "utf8");
  assert.ok(sheet.includes("Org &lt;b&gt;1&lt;/b&gt;"), "a business name was not escaped");
  assert.match(sheet, /owner@org2\.example/);
  assert.equal(parseCsv(readFileSync(join(dir, "planned.csv"), "utf8")).length, 3);
  const again = await run(dir, now);
  assert.equal(again.code, 1);
  assert.match(again.text, /already laid out/);
  assert.equal((await run(dir, now, { argv: ["--replace"], answers: ["no"] })).code, 1);
  assert.equal((await run(dir, now, { argv: ["--replace"], answers: ["yes", "yes", "0", "0"] })).code, 0);
});

test("the text comes from main, not from the working copy", async (t) => {
  const { dir, now } = folder();
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const git = (args) => (args[0] === "show" ? { status: 0, stdout: ENVELOPE.replace("first subject", "merged subject") } : onMain(args));
  assert.equal((await run(dir, now, { git })).code, 0);
  assert.match(readFileSync(join(dir, "batch-2027-01-05.html"), "utf8"), /merged subject/);
});

test("--check shows the batch and saves nothing", async (t) => {
  const { dir, now } = folder();
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const r = await run(dir, now, { argv: ["--check"] });
  assert.equal(r.code, 0);
  assert.match(r.text, /owner@org1\.example[\s\S]*nothing was saved/);
  assert.ok(!existsSync(join(dir, "planned.csv")) && !existsSync(join(dir, "batch-2027-01-05.html")));
});

test("the rows to paste into the log are read back as sent", async (t) => {
  const { dir, now } = folder({ "outreach-contacts.csv": contactsCsv([contact(1, { business: 'Org, "One"' })]) });
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  await run(dir, now);
  const sheet = readFileSync(join(dir, "batch-2027-01-05.html"), "utf8");
  const rows = /<textarea id="log"[^>]*>([\s\S]*?)<\/textarea>/.exec(sheet)[1].replaceAll("&quot;", '"').replaceAll("&#39;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
  writeFileSync(join(dir, "sends.csv"), `${readFileSync(join(dir, "sends.csv"), "utf8")}${rows}\n`);
  const [header, ...all] = parseCsv(readFileSync(join(dir, "sends.csv"), "utf8"));
  assert.equal(all.at(-1).length, header.length);
  assert.equal(all.at(-1)[header.indexOf("business")], 'Org, "One"');
  const next = await run(dir, new Date("2027-01-05T19:00:00-05:00"));
  assert.match(next.text, /old/); // the ledger is satisfied; only the export needs refreshing
});

test("missing files, no answers, a changed envelope and a folder in this repo are all refused", async (t) => {
  for (const missing of ["sends.csv", "outreach-contacts.csv", "outreach-settings.json", "suppression.json"]) {
    const { dir, now } = folder({ [missing]: null });
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const r = await run(dir, now);
    assert.equal(r.code, 1, missing);
    assert.match(r.text, new RegExp(missing.replace(".", "\\.")));
  }
  const { dir, now } = folder();
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const answers of [[], ["no"], ["yes", "some"], ["yes", "1", "yesterday"]]) assert.equal((await run(dir, now, { answers })).code, 1);
  // An envelope that was never merged: git diff would call an untracked file unchanged.
  const unmerged = await run(dir, now, { git: (args) => ({ status: args[0] === "show" ? 128 : 0, stdout: "" }) });
  assert.match(unmerged.text, /isn't on main/);
  assert.ok(!existsSync(join(dir, "planned.csv")));
  assert.match((await run(join(repo, "docs"), now, { git: () => ({ status: 0, stdout: "" }) })).text, /public/);
  assert.match((await run(repo, now, { git: () => ({ status: 0, stdout: "" }) })).text, /public/);
  const clone = await run(dir, now, { git: () => ({ status: 0, stdout: "https://github.com/gebs2180/autonomy.git\n" }) });
  assert.match(clone.text, /public/);
});

test("the how-to page has the exact export query", () => {
  assert.ok(readFileSync(join(repo, "docs/tests/evening-batch.md"), "utf8").includes(EXPORT_SQL));
});

test("the evening steps record the sends and check the domains before the export", () => {
  const page = readFileSync(join(repo, "docs/tests/evening-batch.md"), "utf8");
  const order = ["record-sends.mjs", "--file sends-batch.sql", "check-domains.mjs", "--json --command", "--check\n"].map((s) => page.indexOf(s));
  assert.ok(order.every((at, i) => at > (order[i - 1] ?? 0)), order.join(" "));
});

test("the checker has no way to send or to reach Gmail", () => {
  const source = readFileSync(join(repo, "scripts/evening-batch.mjs"), "utf8");
  assert.ok(!/fetch\(|node:(http|https|net|tls)|googleapis|nodemailer|smtp/i.test(source));
});

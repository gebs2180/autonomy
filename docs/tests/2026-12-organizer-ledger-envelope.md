# Send envelope: Bowerkeep, organizer purchase ledger

**Status: approved by Zach, 2026-12-21** ([queue](../zach-queue.md) C20), with Bowerkeep from Jan 5. Written
2026-12-21 by a docs session from the [envelope template](envelope-template.md), for the
[test plan](2026-12-organizer-ledger-test-plan.md), whose step 8 ("Before anything is sent") requires an approved
envelope before any cold send. Row N3 of the
[outreach comparison](../research/2026-12-outreach-comparison.md#what-to-adopt). Nothing is sent from it before the
seed test (N7). The notes, size, prediction and pass mark are the test plan's, unchanged; the caps, follow-ups
and stop rules are the template's defaults (D2 and G10, Zach, 2026-12-15) with the rules adopted on 2026-12-21
(`decisions.md`, "Outreach rules before the first send").

**D1 answered for this test** (`decisions.md`, 2026-12-18): Bowerkeep has a working first version, so the notes below
are the test plan's "If D1 builds first" set. Its "not built yet" set doesn't apply and isn't copied here.

**The window moved the other two tests.** Under the mailbox cap, with follow-ups first and Martin Luther King Jr. Day
not a business day, Bowerkeep sending from Jan 5 (as the [January runbook](../revenue/january-runbook.md) step 5
plans) moves the pet-sitter and cleaners' first notes later. Zach chose that over sending Bowerkeep last (2026-12-21;
[The window and the mailbox cap](#the-window-and-the-mailbox-cap)).

## Fields

| Field | Value |
| --- | --- |
| Test | `2026-12-organizer-ledger` |
| Brief and test plan | [brief](../../briefs/2026-12-08-organizer-client-purchase-ledger.md), [test plan](2026-12-organizer-ledger-test-plan.md) |
| From | `zach@hello.autoshed.app` (the Google Workspace mailbox), display name Zach's first and last name (D2) |
| Reply-to | `zach@hello.autoshed.app` |
| Templates | First note, follow-up 1 and follow-up 2, below, word for word, plain text. Only `{first_name}`, `{business}`, `{city}`, `{opener}` and the organizer's own invite link in follow-up 1 are filled in. Anything else changed counts as an edit. |
| Merge fields | As in the template: `{first_name}` only where the organizer's own site gives the owner's first name in plain view as the contact; otherwise "Hi {business} team". First names stay in the private send log. |
| Openers | One line per organizer from the organizer's own site, approved by Zach with the list (queue C11, 2026-12-20). Plain opener for rows with no signal: `You organize homes around {city}.` No opener states something the site doesn't say. |
| Attachments | None. No pictures; the mockup stays on the page. |
| Link | Follow-up 1 only: the organizer's own invite link to `bowerkeep.autoshed.app` (accounts are invite-only, and each opens with sample data; `decisions.md`, 2026-12-19). It is made for that organizer and recorded with their row in the private send log, which is how the account is tied to the list channel. Make each invite the morning its follow-up goes: label it `org-` and the list row number, one use, 60 days, and paste the link straight into the send log's `notes`, because `/admin` shows it once. Once ten places are taken, follow-up 1 carries the page link instead (below). A reply that asks for the page gets `https://bowerkeep.autoshed.app/?utm_source=direct-note` (test plan, "Form text"). No shorteners, no open or click tracking. |
| Channels | Cold email and contact forms, under this envelope. The warm channels (the podcast host on Jan 4, the YouTube coach, NAPO-Ohio) are Zach's own messages from his own accounts and are in the test plan, not sent under the envelope. |
| List rules | Business addresses published on the organizer's own site; professional organizers who show residential work, Columbus first, then Cleveland and Cincinnati, then the other cities on the approved list; no personal webmail unless it is the business's listed contact; no one already contacted for any test; no one on the suppression list. No NAPO or other directory as a list source, and no group's member list (test plan, "How organizers are reached"). No social routes (card shops only, D2). |
| List | `lists/2026-12-organizer-outreach-list-ohio.md` in the private `gebs2180/autoshed-private` repo (117 rows, 113 ready to send), approved with its openers by Zach on 2026-12-20 (queue C11). Never in this public repo. |
| Size | 100 to 120 organizers (Zach, 2026-12-15); the approved list has 117. The prediction and pass mark are judged on the **first 30 contacted** (test plan, "Size"): the first 30 in send order that didn't bounce, forms included. The report says how many of them never had a link. |
| Caps | First notes Tuesday to Thursday only, 9 to 11 AM Eastern. Follow-ups any business day, 9:00–16:00 Eastern. At most 15 first notes and 30 sends in all a day **per mailbox**, across every test sending from it that day (main session, 2026-12-21, `decisions.md`, "One mailbox cap across tests"): Bowerkeep's sends count inside those numbers, never beside them. **Follow-ups first:** on each sending day the follow-ups due (every test's) go first, and first notes fill what's left. |
| Warm-up | The mailbox's first sending week, Tue Jan 5 to Thu Jan 7, 2027, allows 5 first notes a day **across the mailbox**, not per test. Bowerkeep's share: 2, 3 and 2 (7 in all); the pet-sitter test takes the other 3, 2 and 3. |
| Order | Each sending day's first notes alternate Bowerkeep and pet-sitter rows while both have rows left. |
| Follow-ups | Two, in the same thread, only if there's no reply: follow-up 1 three business days after the first note, with the invite link; follow-up 2 five business days after that, the last touch. Then never again for this test. Business days are Monday to Friday except US federal holidays: Martin Luther King Jr. Day (Mon Jan 18) and Presidents' Day (Mon Feb 15) don't count, and nothing is sent on them. A form contact gets at most one follow-up, by email, and only if the site publishes an address. |
| Stop rules | The template's table (with N1), plus this test's additions below |
| Window | First notes Tue 2027-01-05 to Thu 2027-02-25; last follow-up 2 by Tue 2027-03-09; the result read about Tue 2027-03-23 (14 days after, test plan "When to read the result"). Zach, 2026-12-21 (queue C20). The first 30 are contacted by Thu Jan 14. |
| Seed test | Before the first batch, once A1's postal address is in the footer (N7, below) |
| Kill switch | Zach stops sending. There is no sending Worker in O1. |
| Footer | The CAN-SPAM footer below, under every email |

**Stop rules this test adds** to the [template's table](envelope-template.md#stop-rules):

- **Cold-email checkpoint:** Bowerkeep's first 30 first notes go Jan 5 to Jan 14, so their follow-up 1s are done on Wed
  Jan 20. If no organizer has replied at all by then, Bowerkeep's next first notes (Thu Jan 21) wait for Zach.
- **An account counts as an answer for the touches:** an organizer who creates an account from their invite link gets
  no follow-up 2. They are counted at "signed up" (test plan, "The test"), and a "last note from me" to someone who is
  using it would read wrong.
- **"Yes" to follow-up 1** ("If you'd rather I set it up with you, just reply 'yes'") is a reply and an interest:
  Zach answers it himself; no further touch.
- **The first ten** (Zach, 2026-12-21): the first note promises Bowerkeep free "for the first ten organizers"
  ("Ohio" dropped by Zach, 2026-12-22: 51 of the 117 rows are outside it), and that means ten free accounts. Once
  ten organizers have accounts from this list, the eleventh and later who want in are told the ten free places are
  taken and go on the waitlist, invited as places open. The first note says so itself since 2026-12-21: "if those
  places are gone, I'll put you on the list for the next ones" (Zach, 2026-12-21, `decisions.md`).
- **When the tenth account opens** (main session, 2026-12-22): Zach revokes every unused invite on `/admin` the same
  day, and follow-up 1 switches to its "places taken" version.
- **When a place opens** (Zach, 2026-12-21): when one of the ten buys, or has been inactive for 30 days. Count it from
  the admin page: places taken are the accounts active in the last 30 days, less the founding members. An inactive
  organizer keeps the account and the data. Six founding members is the number that brings in double Bowerkeep's cost.

## The window and the mailbox cap

The plan before this envelope, at the per-mailbox cap: the pet-sitter test's first notes Jan 5–21 (105 notes), the
cleaners' test's Jan 26–Feb 11 (120), and no Bowerkeep cold sends set. Two things the 2026-12-21 rules changed make
that plan not fit, even before Bowerkeep is added:

- **Follow-ups first (N4).** A Thursday's first notes have follow-up 1 on the next Tuesday and follow-up 2 on the
  Tuesday after, so once both are 15, a Tuesday holds 30 follow-ups and no first notes. In steady state the mailbox
  sends about 30 first notes a week, not 45.
- **MLK Day isn't a business day.** Wednesday Jan 13's follow-up 1s move to Tue Jan 19, and Thursday Jan 14's to Wed
  Jan 20, so those two days have 20 follow-ups each and room for only 10 first notes.

With those alone, the pet-sitter test reaches 105 first notes on Thu Jan 28, not Jan 21, and the cleaners' test
starts Wed Jan 27 and ends its first notes Feb 25.

**Zach's choice (2026-12-21): Bowerkeep from Jan 5, beside the pet-sitter test**, because the
[January runbook](../revenue/january-runbook.md) (step 5, "First Bowerkeep sends", Tue Jan 5 onward) and its founding
offers from about Jan 22 depend on it, and Bowerkeep is the only test with a working app. The two tests share each
day's first notes, alternating rows. The cleaners' test starts once the pet-sitter test's first notes are done, so at
most two tests send first notes at once (Zach's hours, G9's reasoning).

| Test | First notes | Last follow-up 2 | Read about |
|---|---|---|---|
| Pet sitters (105) | Tue Jan 5 – Wed Feb 24 (was Jan 5–21) | Mon Mar 8 (was Feb 2) | Mon Mar 22 (was Feb 16) |
| Bowerkeep (117) | Tue Jan 5 – Thu Feb 25 | Tue Mar 9 | First 30, the pass mark: Wed Feb 10. Whole list: Tue Mar 23 |
| Cleaners (120) | Thu Feb 25 – Thu Mar 25 (was Jan 26 – Feb 11) | Tue Apr 6 (was Feb 24) | Tue Apr 20 (was Mar 10) |

**The alternative, not chosen: Bowerkeep last.** The pet-sitter test runs alone, then shares with the cleaners from
Jan 27: pet sitters Jan 5–28 (last follow-up 2 Feb 9), cleaners Jan 27–Feb 25 (Mar 9), and Bowerkeep's first notes Mar 2–25
(Apr 6). The last send is Apr 6 either way; the choice is which tests read first. It keeps the pet-sitter and cleaners'
dates closer to what Zach set, but Bowerkeep's cold notes, and with them the runbook's founding offers, wait until
March.

### Combined daily sends

Every sending day from Mon Jan 4 to the last follow-up, under Zach's choice. Counted with no replies, bounces or
stops, so it is the most the mailbox could have to send: every reply, opt-out or bounce removes later follow-ups,
which leaves room for more first notes and ends each test a little sooner. FN is first notes, FU1 and FU2 are
follow-ups 1 and 2. No day has more than 15 first notes or 30 sends, and no follow-up waits past its due day, so the
+3 and +8 business-day spacing holds throughout. Days not listed send nothing (weekends, Jan 18, Feb 15, and
weekdays with nothing due). Mon Jan 4 has no cold sends; the organizer podcast host's note that day is Zach's own
warm message (queue C12).

| Day | Pet sitters | Bowerkeep | Cleaners | First notes | Sends |
|---|---|---|---|---|---|
| Mon Jan 4 | — | — | — | 0 | 0 |
| Tue Jan 5 | 3 FN | 2 FN | — | 5 | 5 |
| Wed Jan 6 | 2 FN | 3 FN | — | 5 | 5 |
| Thu Jan 7 | 3 FN | 2 FN | — | 5 | 5 |
| Fri Jan 8 | 3 FU1 | 2 FU1 | — | 0 | 5 |
| Mon Jan 11 | 2 FU1 | 3 FU1 | — | 0 | 5 |
| Tue Jan 12 | 7 FN, 3 FU1 | 8 FN, 2 FU1 | — | 15 | 20 |
| Wed Jan 13 | 8 FN | 7 FN | — | 15 | 15 |
| Thu Jan 14 | 7 FN | 8 FN | — | 15 | 15 |
| Fri Jan 15 | 7 FU1, 3 FU2 | 8 FU1, 2 FU2 | — | 0 | 20 |
| Tue Jan 19 | 5 FN, 8 FU1, 2 FU2 | 5 FN, 7 FU1, 3 FU2 | — | 10 | 30 |
| Wed Jan 20 | 5 FN, 7 FU1, 3 FU2 | 5 FN, 8 FU1, 2 FU2 | — | 10 | 30 |
| Thu Jan 21 | 8 FN | 7 FN | — | 15 | 15 |
| Fri Jan 22 | 5 FU1 | 5 FU1 | — | 0 | 10 |
| Mon Jan 25 | 5 FU1, 7 FU2 | 5 FU1, 8 FU2 | — | 0 | 25 |
| Tue Jan 26 | 8 FU1, 8 FU2 | 7 FU1, 7 FU2 | — | 0 | 30 |
| Wed Jan 27 | 7 FN, 7 FU2 | 8 FN, 8 FU2 | — | 15 | 30 |
| Thu Jan 28 | 8 FN | 7 FN | — | 15 | 15 |
| Fri Jan 29 | 5 FU2 | 5 FU2 | — | 0 | 10 |
| Mon Feb 1 | 7 FU1, 5 FU2 | 8 FU1, 5 FU2 | — | 0 | 25 |
| Tue Feb 2 | 8 FU1, 8 FU2 | 7 FU1, 7 FU2 | — | 0 | 30 |
| Wed Feb 3 | 7 FN | 8 FN | — | 15 | 15 |
| Thu Feb 4 | 8 FN | 7 FN | — | 15 | 15 |
| Mon Feb 8 | 7 FU1, 7 FU2 | 8 FU1, 8 FU2 | — | 0 | 30 |
| Tue Feb 9 | 8 FU1, 8 FU2 | 7 FU1, 7 FU2 | — | 0 | 30 |
| Wed Feb 10 | 7 FN | 8 FN | — | 15 | 15 |
| Thu Feb 11 | 8 FN | 7 FN | — | 15 | 15 |
| Tue Feb 16 | 7 FU1, 7 FU2 | 8 FU1, 8 FU2 | — | 0 | 30 |
| Wed Feb 17 | 8 FU1, 8 FU2 | 7 FU1, 7 FU2 | — | 0 | 30 |
| Thu Feb 18 | 7 FN | 8 FN | — | 15 | 15 |
| Tue Feb 23 | 7 FU1, 7 FU2 | 8 FU1, 8 FU2 | — | 0 | 30 |
| Wed Feb 24 | 5 FN, 8 FU2 | 10 FN, 7 FU2 | — | 15 | 30 |
| Thu Feb 25 | — | 7 FN | 8 FN | 15 | 15 |
| Mon Mar 1 | 5 FU1 | 10 FU1 | — | 0 | 15 |
| Tue Mar 2 | 7 FU2 | 7 FU1, 8 FU2 | 8 FU1 | 0 | 30 |
| Wed Mar 3 | — | — | 15 FN | 15 | 15 |
| Thu Mar 4 | — | — | 15 FN | 15 | 15 |
| Mon Mar 8 | 5 FU2 | 10 FU2 | 15 FU1 | 0 | 30 |
| Tue Mar 9 | — | 7 FU2 | 15 FU1, 8 FU2 | 0 | 30 |
| Wed Mar 10 | — | — | 15 FN | 15 | 15 |
| Thu Mar 11 | — | — | 15 FN | 15 | 15 |
| Mon Mar 15 | — | — | 15 FU1, 15 FU2 | 0 | 30 |
| Tue Mar 16 | — | — | 15 FU1, 15 FU2 | 0 | 30 |
| Wed Mar 17 | — | — | 15 FN | 15 | 15 |
| Thu Mar 18 | — | — | 15 FN | 15 | 15 |
| Mon Mar 22 | — | — | 15 FU1, 15 FU2 | 0 | 30 |
| Tue Mar 23 | — | — | 15 FU1, 15 FU2 | 0 | 30 |
| Wed Mar 24 | — | — | 15 FN | 15 | 15 |
| Thu Mar 25 | — | — | 7 FN | 7 | 7 |
| Mon Mar 29 | — | — | 15 FU1, 15 FU2 | 0 | 30 |
| Tue Mar 30 | — | — | 7 FU1, 15 FU2 | 0 | 22 |
| Mon Apr 5 | — | — | 15 FU2 | 0 | 15 |
| Tue Apr 6 | — | — | 7 FU2 | 0 | 7 |

**How Zach uses it:** the table is the plan, not a quota. Each sending day the follow-ups actually due go first; then
first notes up to 15, and up to 30 sends in all, alternating the open tests' rows. When replies have removed
follow-ups, the extra room goes to first notes, and the dates above move earlier, never later. The daily due list
(row L2 of the comparison, being built in a separate PR) will print these counts from the send log.

## Contact forms (N6)

Same first note, same length; the sender's own name, email and phone go in the form's own fields, and the opt-out
line stays. If the form has a subject field, use the note's subject. A form's message box often strips line breaks;
the text reads fine as one block (test plan, "Form text"). A form can't thread: one follow-up by email if the site
publishes an address, or none. Forms count toward the size and the daily caps, and are recorded with
`channel = form`.

- **Zach submits every form by hand.** No agent fills in or submits a form.
- **Skip a form on a site that says it accepts no solicitations** (or no sales, vendor or marketing messages). Write
  to the site's published business address instead if there is one and the site doesn't bar that too; otherwise
  skip the row and record it in the send log's `notes` as `form-skipped`.
- **Never solve a captcha for an agent.** A form behind a captcha is sent by Zach himself, or not at all.

## Seed test (N7)

Before Bowerkeep's first batch, once A1's postal address is written into the footer below: send Bowerkeep's real first
note (merge fields filled with a made-up business, footer complete) from the mailbox to the four seed mailboxes, as
in the [setup checklist](outreach-o1-setup-checklist.md#10-seed-test-four-mailboxes), step 10. Record the four
folders in the private send log. Inbox (or Outlook's "Other" tab) in all four, and SPF, DKIM and DMARC passing, or no
batch goes. The pet-sitter test seeds its own first note the same way; both can go the same morning.

If A1 isn't done by Mon Jan 4, the Jan 5 sends wait, for this test and every other: no note goes without the postal
address the law requires, and no batch goes before its seed test. The warm-up week then starts on the first Tuesday
after A1 lands, and every date in this envelope moves by the same number of weeks.

## Footer (CAN-SPAM)

From the template. Zach confirms the wording before the first send.

```text
{Zach's first and last name}
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

## Notes: working first version

From the [test plan](2026-12-organizer-ledger-test-plan.md#if-d1-builds-first-a-working-first-version), "If D1
builds first: a working first version", word for word, with the first note's first-ten clause Zach approved on
2026-12-21 and the follow-up 1 wording he approved on 2026-12-22. Follow-up 2 is the plan's "same three letters as above",
written out from its "not built yet" follow-up 2. The review's "good luck with the January rush" stays dropped: the
plan's text doesn't carry it.

Subjects, rotated in list order: `product returns for clients` · `a returns tracker for organizers` ·
`question from a Columbus developer`

### First note

```text
Hi {first_name or "{business} team"},

{opener} How do you keep track of what you bought for which client, and what still has to go back? Notes app,
spreadsheet, memory?

I'm a software developer in Columbus and I built a small tracker for exactly that. It's new and rough, and it's free
for the first ten organizers who'll tell me what's wrong with it; if those places are gone, I'll put you on the
list for the next ones.

{Zach's first and last name}
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

### Follow-up 1

Three business days after the first note, in the same thread. `[invite link]` is the organizer's own invite link.

```text
It's built, and free for the first ten organizers. There's still a place as I write this. Your own invite link (sample
data is already in, so you can look around first):
[invite link]

If you'd rather I set it up with you, just reply "yes".

Zach
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

Once ten organizers have accounts, send this instead (Zach, 2026-12-22):

```text
It's built, but the first ten free places are taken. If you'd like the next one, the list is here:
https://bowerkeep.autoshed.app/?utm_source=direct-note

Zach
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

### Follow-up 2

Five business days after follow-up 1, in the same thread, then stop. Not sent to an organizer who has created an
account (stop rules above).

```text
Last note from me. If it's quicker, reply with one letter:

A. A notes app or spreadsheet handles it fine
B. It's a nuisance, but not one I'd pay to fix
C. I'd try a tool for it

Thanks either way.

Zach
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

## Open before approval

Zach decides each of these in the main session; the session that relays the answers updates this file. They are
tracked in [Zach's queue](../zach-queue.md).

1. ~~**Approve this envelope**~~ (N3; queue C20). Approved by Zach, 2026-12-21, with its stop rules.
2. ~~**The window.**~~ Bowerkeep from Jan 5 beside the pet-sitter test (Zach, 2026-12-21; queue C20).
3. **Postal address** (queue A1): written into the footer once Form 1583 is approved; the seed test (N7) follows.
4. ~~**The first ten.**~~ Ten free accounts; the eleventh and later are told the places are taken and go on the
   waitlist, invited as places open (Zach, 2026-12-21; queue C20).
5. **The six Columbus drafts** in Zach's Gmail follow the December note and are redrafted from these notes before
   anything goes (queue A2).

Already settled: the list and openers (queue C11, 2026-12-20), the prediction and pass mark (2026-12-18), the mailbox
(A4, 2026-12-15), D1 (2026-12-18).

## Draft log

Per the [template](envelope-template.md#draft-log-o1-gate): each draft is marked `none`, `greeting`, `beyond` or
`error` in the private send log; a rewritten opener is `beyond`, an opener the site doesn't support is `error`, and a
follow-up 1 sent with another organizer's invite link is `error`.

# Send envelope: Bowerkeep, organizer purchase ledger

**Status: approved by Zach, 2026-12-21** ([queue](../zach-queue.md) C20). **Window moved up by Zach, 2026-12-23**, with
Bowerkeep's first 30 before any pet-sitter note. Written 2026-12-21 by a docs session from the
[envelope template](envelope-template.md), for the
[test plan](2026-12-organizer-ledger-test-plan.md), whose "Before anything is sent" list requires an approved
envelope before any cold send. Row N3 of the
[outreach comparison](../research/2026-12-outreach-comparison.md#what-to-adopt). Nothing is sent from it before the
seed test (N7). The size, prediction and pass mark are the test plan's, unchanged; the caps, follow-ups
and stop rules are the template's defaults (D2 and G10, Zach, 2026-12-15) with the rules adopted on 2026-12-21
(`decisions.md`, "Outreach rules before the first send").

**D1 answered for this test** (`decisions.md`, 2026-12-18): Bowerkeep has a working first version, so the notes below
are the "If D1 builds first" set.

**All three tests share one mailbox's cap,** so this window sets the others. All their dates, and every day's sends, are
in the [send schedule](schedule.md).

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
| Channels | Cold email and contact forms, under this envelope. The warm channels (the podcast host, the YouTube coach, NAPO-Ohio) are Zach's own messages from his own accounts and are in the test plan, not sent under the envelope. |
| List rules | Business addresses published on the organizer's own site; professional organizers who show residential work, Columbus first, then Cleveland and Cincinnati, then the other cities on the approved list; no personal webmail unless it is the business's listed contact; no one already contacted for any test; no one on the suppression list. No NAPO or other directory as a list source, and no group's member list (test plan, "How organizers are reached"). No social routes (card shops only, D2). |
| List | `lists/2026-12-organizer-outreach-list-ohio.md` in the private `gebs2180/autoshed-private` repo (117 rows, 113 ready to send), approved with its openers by Zach on 2026-12-20 (queue C11). Never in this public repo. |
| Size | 100 to 120 organizers (Zach, 2026-12-15); the approved list has 117. The prediction and pass mark are judged on the **first 30 contacted** (test plan, "Size"): the first 30 in send order that didn't bounce, forms included. The report says how many of them never had a link. |
| Caps | First notes Tuesday to Thursday only, 9 AM to noon Eastern. Follow-ups any business day, 9:00–16:00 Eastern. At most 15 first notes and 30 sends in all a day **per mailbox**, every test's sends counted. **Follow-ups first.** As in the [template](envelope-template.md#fields). |
| Warm-up | No slower first week: the cap is 15 first notes from the first day ([schedule](schedule.md#warm-up-week); Zach, 2027-01-01). |
| Order | All of Bowerkeep's first notes go before any pet-sitter first note (Zach, 2026-12-23). |
| Follow-ups | Two, in the same thread, only if there's no reply: follow-up 1 three business days after the first note, with the invite link, follow-up 2 five business days after that, the last touch. A form contact gets at most one, by email, if the site publishes an address. Business days, [holidays](schedule.md#holidays) and the rest as in the [template](envelope-template.md#fields). |
| Stop rules | The template's table (with N1), plus this test's additions below |
| Window | First notes Tue 2027-01-05 to Wed 2027-01-27, those after the first 30 from Tue Jan 12 (Zach, 2027-01-01); last follow-up 2 by Mon 2027-02-08; the whole list read about Mon 2027-02-22 (14 days after, test plan "When to read the result"). The first 30, which decide the pass mark, are contacted by Wed Jan 6 and read about Tue Feb 2. Zach, 2026-12-23 and 2027-01-01. Day by day: [schedule](schedule.md#combined-daily-sends). |
| Seed test | Before the first batch, once A1's postal address is in the footer (N7, below) |
| Kill switch | Zach stops sending. There is no sending Worker in O1. |
| Footer | The CAN-SPAM footer below, under every email |

**Stop rules this test adds** to the [template's table](envelope-template.md#stop-rules):

- **Cold-email checkpoint:** if no organizer has replied at all once Bowerkeep's first 30 have had follow-up 1,
  Bowerkeep's next first notes wait for Zach. The date, and the 15 first notes sent before it, are in the
  [schedule](schedule.md#checkpoints).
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

## Contact forms (N6)

Same first note, same length; the sender's own name, email and phone go in the form's own fields, and the opt-out
line stays. If the form has a subject field, use the note's subject. A form's message box often strips line breaks;
the text reads fine as one block (test plan, "Form text"). A form can't thread: one follow-up by email if the site
publishes an address, or none. Forms count toward the size and the daily caps, and are recorded with
`channel = form`.

Zach submits every form by hand, skips sites that say they accept no solicitations, and no captcha is solved for an
agent: the [template's form rules](envelope-template.md#contact-forms) (N6, Zach, 2026-12-21).

## Seed test (N7)

Before Bowerkeep's first batch, once A1's postal address is written into the footer below: send Bowerkeep's real first
note (merge fields filled with a made-up business, footer complete) from the mailbox to the four seed mailboxes, as
in the [setup checklist](outreach-o1-setup-checklist.md#10-seed-test-four-mailboxes), step 10. Record the four
folders in the private send log. Inbox (or Outlook's "Other" tab) in all four, and SPF, DKIM and DMARC passing, or no
batch goes. The pet-sitter test seeds its own first note the same way; both can go the same morning.

**Passed for this test in Gmail only** (2026-12-27). Zach accepted that for the first sends on 2026-12-28; Outlook, Yahoo
and iCloud weren't tried ([decisions](../decisions.md)).

If A1 isn't approved in time, the first sends wait, for this test and every other: no note goes without the postal
address the law requires, and no batch goes before its seed test. The deadline and the dates for a later start are in the
[schedule](schedule.md#windows-and-read-dates).

## Footer (CAN-SPAM)

From the template. Zach confirms the wording before the first send.

```text
{Zach's first and last name}
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

## Notes: working first version

This is the one copy of the approved texts; the
[test plan](2026-12-organizer-ledger-test-plan.md#if-d1-builds-first-a-working-first-version) links here. The first note
has the first-ten clause Zach approved on 2026-12-21, and follow-up 1 the wording he approved on 2026-12-22. The review's
"good luck with the January rush" stays dropped.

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

The envelope, its window and the first ten are approved (queue C20). Still open:

1. **Postal address** (queue A1): written into the footer once Form 1583 is approved; the seed test (N7) follows.
2. **The six Columbus drafts** in Zach's Gmail follow the December note and are redrafted from these notes before
   anything goes (queue A2).

## Draft log

Per the [template](envelope-template.md#draft-log-o1-gate): each draft is marked `none`, `greeting`, `beyond` or
`error` in the private send log; a rewritten opener is `beyond`, an opener the site doesn't support is `error`, and a
follow-up 1 sent with another organizer's invite link is `error`.

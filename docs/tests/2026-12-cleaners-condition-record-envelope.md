# Send envelope: cleaners' condition record waitlist

**Status: draft, awaiting Zach.** Written 2026-12-21 by a research session from the
[envelope template](envelope-template.md), for the
[test plan](2026-12-cleaners-condition-record-test-plan.md). Nothing is sent from it until Zach approves it in a PR.
The size and window were set by Zach on 2026-12-21 with the test plan; the rest follow the template's defaults (D2
and G10, Zach, 2026-12-15).

**A waitlist test by design** (`decisions.md`, 2026-12-21): cleaners get an accurate preview page, not a working
app, so there is one set of notes, the page version.

## Fields

| Field | Value |
| --- | --- |
| Test | `2026-12-cleaners-condition-record` |
| Brief and test plan | [carpet brief](../../briefs/2026-12-21-carpet-preclean-condition-record.md), [window brief](../../briefs/2026-12-21-window-cleaner-glass-condition-record.md), [test plan](2026-12-cleaners-condition-record-test-plan.md) |
| From | `zach@hello.autoshed.app` (the Google Workspace mailbox), display name Zach's first and last name |
| Reply-to | `zach@hello.autoshed.app` |
| Templates | First note (one per trade), follow-up 1 and follow-up 2, below, word for word, plain text. Only `{first_name}`, `{business}`, `{city}`, `{opener}` and `{page link}` (one of the two links below, by the row's trade) are filled in. Anything else changed counts as an edit. |
| Merge fields | As in the template: `{first_name}` only where the business's own site gives the owner's first name in plain view as the contact; otherwise "Hi {business} team". First names stay in the private send log. |
| Openers | One line per cleaner from the business's own site (pet-stain or upholstery work, a pre-inspection or walk-through it mentions, older or specialty glass, screens, hard-water stains, years in business), drafted by an agent and approved with the list by the main session (Zach, 2026-12-21). Plain opener for rows with no signal: `You clean carpets around {city}.` or `You clean windows around {city}.` No opener states something the site doesn't say, and none uses a word from the test plan's banned list. |
| Attachments | None. Any mockup is on the page follow-up 1 links to. |
| Link | Follow-up 1 only, by trade: `https://beforecard.autoshed.app/carpet?utm_source=direct-note` or `https://beforecard.autoshed.app/windows?utm_source=direct-note` (or the lab's tracked-link form, if settled for cold mail before approval). No shorteners, no open or click tracking. |
| Channels | Cold email and contact forms only. No warm channel (test plan, "Channels"). |
| List rules | Business addresses published on the business's own site; owner-run residential carpet and upholstery cleaners, and residential window cleaners, Ohio first, as the test plan says; no franchise locations of national brands, commercial-only, restoration-only or janitorial firms; no personal webmail unless it is the business's listed contact; no one already contacted for any test; no one on the suppression list. No marketplaces, Facebook groups, Nextdoor or unread association directories as a list source. No social routes (card shops only, D2). |
| List | Built 2026-12-21, awaiting the main session's approval (Zach, 2026-12-21): `lists/2026-12-cleaners-outreach-list-ohio.md` in the private `gebs2180/autoshed-private` repo, never in this public one (lists rule, Zach and the main session, 2026-12-20). 60 sendable rows a trade, with reserves, each with `trade`, kind of buyer, contact route and opener set from the business's own site. |
| Size | 120 contacts: 60 carpet and upholstery, 60 window (Zach, 2026-12-21). |
| Caps | First notes Tuesday to Thursday only, 9 to 11 AM Eastern. Follow-ups any weekday, 9:00–16:00 Eastern. At most 15 first notes and 30 sends in all a day **per mailbox**, across every test sending from it that day (main session, 2026-12-21, `decisions.md`, "One mailbox cap across tests"). **Follow-ups first** (N4, main session, 2026-12-21): on each sending day the follow-ups due, every test's, go first, and first notes fill what's left. Before each batch Zach counts the day's sends for every test, Bowerkeep's and the pet-sitter test's included. |
| Warm-up | None: the mailbox's warm-up week is Dec 29–31, before this test. |
| Order | Each day's first notes alternate carpet and window rows, so both trades get the same days and slots. |
| Follow-ups | Two, in the same thread, only if there's no reply: follow-up 1 three business days after the first note, follow-up 2 five business days after that, the last touch. Business days are Monday to Friday except US federal holidays: Martin Luther King Jr. Day (Mon Jan 18) and **Presidents' Day (Mon Feb 15) don't count**, and nothing is sent on them. A form contact gets one follow-up by email if the site publishes an address, or none. |
| Stop rules | The template's table (with N1, Zach, 2026-12-21), plus this test's additions below |
| Window | First notes Wed 2027-02-24 to Wed 2027-03-24, once the pet-sitter test's are done (Zach, 2026-12-21, queue C20; a day earlier since his 2026-12-23 change); last follow-up 2 Mon 2027-04-05; result read about Mon 2027-04-19. Was Jan 26 to Feb 11, Feb 24 and Mar 10 (main session, 2026-12-21), before follow-ups first and MLK Day. |
| Seed test | Before the first batch, once A1's postal address is in the footer (N7, [Open before approval](#open-before-approval)) |
| Kill switch | Zach stops sending. `OUTREACH_ENABLED` stays `"false"`; there is no sending Worker in O1. |
| Footer | The CAN-SPAM footer below, under every email |

**The schedule at these caps** (recomputed 2026-12-21): 45 first notes a week no longer fits once follow-ups go
first. A Thursday's 15 first notes put 15 follow-up 1s and then 15 follow-up 2s on the following Tuesdays, so in
steady state a Tuesday holds 30 follow-ups and no first notes, and the mailbox sends about 30 first notes a week.
The pet-sitter test, slowed the same way (and by MLK Day) and sharing first notes with Bowerkeep from Jan 6 (Zach,
2026-12-23), finishes its first notes on Wed Feb 24. This test starts when the pet-sitter test's first notes are
done, so at most two tests send first notes at once. Every sending day of all three tests is in the combined table in
[Bowerkeep's envelope](2026-12-organizer-ledger-envelope.md#combined-daily-sends), which counts no replies, so it is
the latest each date can be.

**Stop rules this test adds** to the [template's table](envelope-template.md#stop-rules):

- **Per trade cold-email checkpoint:** once the first 30 first notes in a trade have had follow-up 1, if no cleaner
  in that trade has replied at all, new first notes in that trade wait for Zach. The other trade carries on.
- **Read as legal cover:** a reply that asks whether the record would hold up, or calls it a waiver, gets an honest
  answer from Zach (it's a record of what was seen, nothing more) and is flagged to the main session. Two such
  replies pause new first notes until Zach has reread the page and notes.
- A cleaner who answers letter D ("only inside the software I already use") is a reply, not an opt-out: no further
  touch, no stop.

## Footer (CAN-SPAM)

From the template. Zach confirms the wording before the first send.

```text
{Zach's first and last name}
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

## Notes: not built yet

Written to the outreach review's rules
([section 3](../reviews/2026-12-14-outreach-effectiveness.md#3-rewrites)) and the pet-sitter notes' pattern. No
note calls the record a waiver, protection, proof or evidence.

Subjects, rotated in list order within each trade:

- Carpet: `spots that were there before` · `a question about pre-inspections` · `question from a Columbus developer`
- Window: `scratches that were there before` · `a question about walkarounds` · `question from a Columbus developer`

### First note: carpet and upholstery

```text
Hi {first_name or "{business} team"},

{opener} A question: the last time a customer said a spot or a faded patch wasn't there before you cleaned, what
did you have to show them?

I'm a software developer in Columbus, deciding whether to build a small phone app for this: photos of what's
already there before you start, kept by address. Nothing exists yet and there's nothing to buy. A one-line answer
would really help.

{Zach's first and last name}
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

### First note: window

```text
Hi {first_name or "{business} team"},

{opener} A question: the last time a customer blamed you for a scratch or a crack that was already there, what did
you have to show them?

I'm a software developer in Columbus, deciding whether to build a small phone app for this: photos of what's
already there before you start, kept by address. Nothing exists yet and there's nothing to buy. A one-line answer
would really help.

{Zach's first and last name}
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

### Follow-up 1: both trades

Three business days later, same thread. `{page link}` is the row's trade link from the Fields table.

```text
In case something concrete is easier to react to, this is what I'd build:
{page link}

It isn't built, and it would sit beside whatever you use for booking and invoices. The page has an early-access
list. Would you want the customer to sign off on what you found, or is sending them a copy enough?

Zach
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

### Follow-up 2: both trades

Five business days after follow-up 1, same thread, then stop.

```text
Last note from me. If it's quicker, reply with one letter:

A. It almost never happens to me
B. It happens, but phone photos or a paper form are enough
C. I'd try an app for it, if it were quick on the job
D. Only if it were built into the software I already use

Thanks either way.

Zach
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

How the letters read (test plan, "Reading replies"): A contradicts belief 1; B contradicts belief 2; C supports
belief 2; D contradicts belief 2 for a stand-alone app. A letter alone is never "their own".

## Contact-form cleaners

Same note, same length, for the row's trade; the sender's own name, email and phone go in the form's own fields, and
the opt-out line stays. If the form has a subject field, use the note's subject. On a quote or booking form, use it
only if it has a free-text message field; answer only the fields that fit, and never invent a job, address or
measurement. A form can't thread: one follow-up by email if the site publishes an address, or none. Forms count
toward the size and the daily caps, and are recorded with `channel = form`.

Form rules (N6, Zach, 2026-12-21; [template](envelope-template.md#contact-forms)):

- **Zach submits every form by hand.** No agent fills in or submits a form.
- **Skip a form on a site that says it accepts no solicitations** (or no sales, vendor or marketing messages). Write
  to the site's published business address instead if there is one and the site doesn't bar that too; otherwise skip
  the row and record `form-skipped` in the send log's `notes`.
- **Never solve a captcha for an agent.** A form behind a captcha is sent by Zach himself, or not at all.

## Open before approval

Zach decides each of these in the main session; the session that relays the answers updates this file. They are
tracked in [Zach's queue](../zach-queue.md), section C.

1. ~~**The test plan approved.**~~ Approved as written (Zach, 2026-12-21).
2. ~~**B1 for this page.**~~ Answered yes (Zach, 2026-12-21): the page carries a disclosed price click (test plan,
   "Price click"). It changes the page, not these notes.
3. ~~**The legal question.**~~ Version B on the page (Zach, 2026-12-21). Follow-up 1 asks cleaners whether they'd
   want a customer sign-off; no note offers one.
4. **The page:** `beforecard.autoshed.app` live, page-checked ([page-check.md](page-check.md)) and matching the
   notes; Zach's USPTO search on Beforecard done (queue C19).
5. **The list and openers:** built 2026-12-21 in `autoshed-private` (`lists/2026-12-cleaners-outreach-list-ohio.md`);
   awaiting the main session's approval (Zach, 2026-12-21).
6. **Postal address** (queue A1): written into the footer once Form 1583 is approved. Then the **seed test** (N7,
   Zach, 2026-12-21): this test's real first notes, one per trade, to the four seed mailboxes
   ([checklist](outreach-o1-setup-checklist.md#10-seed-test-four-mailboxes), step 10) before the first batch; any
   spam folder or authentication fail, and no batch goes.
7. ~~**The window.**~~ Feb 24 to Mar 24, set with Bowerkeep's envelope (Zach, 2026-12-21 and 2026-12-23; queue C20; [Window](#fields)).

## Draft log

Per the [template](envelope-template.md#draft-log-o1-gate): each draft is marked `none`, `greeting`, `beyond` or
`error` in the private send log; a rewritten opener is `beyond`, an opener the site doesn't support is `error`, and a
note sent with the wrong trade's first note or link is `error`.

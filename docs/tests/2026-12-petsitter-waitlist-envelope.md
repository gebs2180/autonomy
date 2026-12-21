# Send envelope: pet-sitter holiday waitlist

**Status: draft, awaiting Zach.** Written 2026-12-10 by a build session from the
[envelope template](envelope-template.md); rewritten 2026-12-15 for D2 (`decisions.md`, Zach, 2026-12-15): the
mailbox, the outreach review's notes, two follow-ups, `{opener}`, 100 to 120 contacts and stop rules per channel.
Nothing is sent from it until Zach approves it in a PR. The first test under O1 of the
[outreach autonomy plan](../outreach-autonomy.md) (Zach, 2026-12-10).

**D1 answered for this test** (main session, 2026-12-20, `decisions.md`): sitters get an accurate preview page, not a
working app. The notes below come in both versions from the
[outreach review](../reviews/2026-12-14-outreach-effectiveness.md), section 3; the page version is the one that
applies, and the working-first-version set is deleted before approval.

## Fields

| Field | Value |
| --- | --- |
| Test | `2026-12-petsitter-waitlist` |
| Brief and test plan | [brief](../../briefs/2026-12-09-petsitter-holiday-waitlist.md), [test plan](2026-12-petsitter-waitlist-test-plan.md) |
| From | `zach@hello.autoshed.app` (the Google Workspace mailbox, [queue](../zach-queue.md) A4), display name Zach's first and last name |
| Reply-to | `zach@hello.autoshed.app` |
| Templates | First note, follow-up 1 and follow-up 2, below, word for word, plain text. Only `{first_name}`, `{business}`, `{city}` and `{opener}` are filled in. Anything else changed counts as an edit. |
| Openers | One line per sitter from the sitter's own site (holiday policy, regulars first, capacity, cancellations), drafted by an agent and approved by Zach with the list. Plain opener for rows with no signal: `You look after pets around {city}.` No opener states something the site doesn't say. |
| Attachments | None. The mockup is on the page follow-up 1 links to. |
| Link | Follow-up 1 only: the test plan's page link, recording `direct-note` as the source |
| Channels | Cold email and contact forms, under this envelope. The warm channels (the sitter podcast's guest form, the dog-walker group's admin) are Zach's own messages and are in the test plan. |
| List rules | Business addresses published on the sitter's own site; independent in-home pet sitters in Columbus, then Cleveland, Cincinnati and Dayton, as the test plan says; no personal webmail unless it is the business's listed contact; no one already contacted for any test; no one on the suppression list. No marketplaces, Facebook groups, Nextdoor or association directories as a list source. No social routes (card shops only, D2). |
| List | [2026-12-petsitter-outreach-list-columbus.md](2026-12-petsitter-outreach-list-columbus.md) (32 rows), plus rows from the other cities to reach 100 to 120, all approved by Zach |
| Size | 100 to 120 contacts (D2) |
| Caps | First notes Tuesday to Thursday only, 9 to 11 AM Eastern. Follow-ups any weekday, 9:00–16:00 Eastern. At most 15 first notes and 30 sends in all a day, set by Zach on 2026-12-15; since 2026-12-21 the cap is **per mailbox**, across every test sending from it that day (main session, `decisions.md`, "One mailbox cap across tests"): Tallybin's and the cleaners' sends count inside it. **Follow-ups first** (N4, main session, 2026-12-21): on each sending day the follow-ups due, every test's, go first, and first notes fill what's left. |
| Warm-up | 5 first notes a day **across the mailbox** in its first sending week (Tue Jan 5 to Thu Jan 7, 2027), not per test (N3). This test's share: 3, 2 and 3 (8) if Tallybin's [envelope](2026-12-organizer-ledger-envelope.md) is approved as drafted; all 5 a day if Tallybin sends later. |
| Follow-ups | Two, in the same thread, only if there's no reply: follow-up 1 three business days after the first note, follow-up 2 five business days after that, the last touch. Business days are Monday to Friday except US federal holidays: **Martin Luther King Jr. Day (Mon Jan 18) doesn't count**, and nothing is sent on it, so Wed Jan 13's follow-up 1s go Tue Jan 19 and Thu Jan 14's go Wed Jan 20. A form sitter gets one follow-up by email if the site publishes an address, or none. |
| Stop rules | The template's table (with N1, Zach, 2026-12-21), plus the test plan's two additions (below) |
| Window | Depends on Tallybin's envelope (queue C20). As Tallybin's is drafted (both from Jan 5): first notes Tue 2027-01-05 to Wed 2027-02-24, last follow-up 2 Mon 2027-03-08. If Tallybin sends after this test and the cleaners': first notes Jan 5 to Thu 2027-01-28, last follow-up 2 Tue 2027-02-09. Was Jan 5–21 and Feb 2, before follow-ups first and MLK Day. |
| Seed test | Before the first batch, once A1's postal address is in the footer (N7, [Open before approval](#open-before-approval)) |
| Kill switch | Zach stops sending. `OUTREACH_ENABLED` stays `"false"`; there is no sending Worker in O1. |
| Footer | The CAN-SPAM footer below, under every email |

**The schedule at these caps** (105 first notes, accepted by Zach, 2026-12-15; recomputed 2026-12-21): the 2026-12-15
schedule (5 a day Jan 5–7, then 15 a day to Jan 21) no longer fits the mailbox cap once follow-ups go first and MLK
Day isn't a business day: Tue Jan 19 and Wed Jan 20 carry 20 follow-ups each, and Tue Jan 26 carries 30, so they take
10, 10 and 0 first notes. On its own this test reaches 105 on Thu Jan 28. With Tallybin beside it from Jan 5 (the two
tests alternate each day's first notes), it reaches 105 on Wed Feb 24. Every sending day of all three tests is in
the combined table in [Tallybin's envelope](2026-12-organizer-ledger-envelope.md#combined-daily-sends), which counts
no replies, so it is the latest each date can be. Reaching 120 adds about a week.

**Stop rules this test adds** to the [template's table](envelope-template.md#stop-rules):

- The cold-email checkpoint falls when the first 30 first notes have had follow-up 1: Wed Jan 20 with Tallybin
  beside this test (the 30th note goes Thu Jan 14), or Fri Jan 15 alone (the 30th goes Tue Jan 12). If no sitter has
  replied at all by then, this test's next first notes wait for Zach.
- A sitter who answers letter D ("only inside the tool I already use") is a reply, not an opt-out: no further touch,
  no stop.

## Footer (CAN-SPAM)

From the plan's Compliance section; full name per D2. Zach confirms the wording before the first O1 send.

```text
{Zach's first and last name}
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

## Notes: not built yet (if D1 keeps a page)

From the outreach review, section 3, "Pet sitters, not built yet (January)", word for word except the footer lines
written out and the link named.

Subjects, rotated in list order: `holiday cancellations` · `who got your freed Christmas slots` ·
`question from a Columbus developer`

### First note: page

```text
Hi {first_name or "{business} team"},

{opener} A question now that the rush is over: when someone cancelled over Christmas, how did you decide who got
the slot? A list, texts, whoever asked first?

I'm a software developer in Columbus, deciding whether to build a small holiday waitlist for sitters: regulars first,
and a freed slot offered to the next client automatically. Nothing exists yet and there's nothing to buy. A one-line
answer would really help.

{Zach's first and last name}
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

### Follow-up 1: page

Three business days later, same thread.

```text
In case something concrete is easier to react to, this is what I'd build:
[page link from the test plan]

It isn't built, and it would sit beside your booking tool, not replace it. The page has an early-access list. Which
booking tool do you use? That decides what I'd build first.

Zach
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

### Follow-up 2: page

Five business days after follow-up 1, same thread, then stop.

```text
Last note from me. If it's quicker, reply with one letter:

A. First come, first served works fine for me
B. It's a headache at the holidays, but not one I'd pay to fix
C. I'd try a waitlist tool, if it worked beside my booking tool
D. Only if it were built into the tool I already use

Thanks either way.

Zach
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

## Notes: working first version (if D1 builds first)

From the review, "Pet sitters, if a working first version exists". Only once it's true: "the first ten" must be a real
limit, and the demo must open without an account.

Subjects: `holiday cancellations` · `a holiday waitlist for sitters` · `question from a Columbus developer`

### First note: first version

```text
Hi {first_name or "{business} team"},

{opener} When someone cancelled over Christmas, how did you decide who got the slot?

I'm a software developer in Columbus and I built a small holiday waitlist for sitters: regulars first, and a freed
slot offered to the next client automatically. It's new, and free through spring break for the first ten Ohio
sitters who'll tell me what's wrong with it.

{Zach's first and last name}
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

### Follow-up 1: first version

```text
Here it is, with sample data and no sign-up needed to look around: [demo link from the test plan]

If you'd try it for spring break, reply "yes" and I'll set up your list with you.

Zach
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

### Follow-up 2: first version

The same letters as the page version above.

## Contact-form sitters

A form goes straight to the owner at most solo businesses, so it is often the better route, not the fallback. Same
note, same length, from the version D1 picks; the sender's own name, email and phone go in the form's own fields, and
the opt-out line stays. A form can't thread: one follow-up by email if the site publishes an address, or none. Forms
count toward the size and the daily caps, and are recorded with `channel = form`.

Form rules (N6, Zach, 2026-12-21; [template](envelope-template.md#contact-forms)):

- **Zach submits every form by hand.** No agent fills in or submits a form.
- **Skip a form on a site that says it accepts no solicitations** (or no sales, vendor or marketing messages). Write
  to the site's published business address instead if there is one and the site doesn't bar that too; otherwise skip
  the row and record `form-skipped` in the send log's `notes`.
- **Never solve a captcha for an agent.** A form behind a captcha is sent by Zach himself, or not at all.

## Open before approval

Zach decides each of these in the main session; the session that relays the answers updates this file. They are
tracked in [Zach's queue](../zach-queue.md).

1. ~~**D1:** page or working first version.~~ The page (2026-12-20); delete the working-first-version set of notes.
2. **Postal address** (A1): written into the footer once Form 1583 is approved. Then the **seed test** (N7, Zach,
   2026-12-21): this test's real first note to the four seed mailboxes
   ([checklist](outreach-o1-setup-checklist.md#10-seed-test-four-mailboxes), step 10) before the first batch; any
   spam folder or authentication fail, and no batch goes. If A1 isn't done by Mon Jan 4, the Jan 5 sends wait.
3. ~~**The mailbox** (A4).~~ Set up 2026-12-15; the seed test waits on A1.
4. ~~**Prediction and pass mark** (C3).~~ Set 2026-12-15 in the test plan, as counts at this size.
5. **App name and the page or demo:** live, page-checked ([page-check.md](page-check.md)) and matching the notes.
6. ~~**The list and openers.**~~ Approved with the widest net (Zach, 2026-12-20, queue C5).
7. ~~**Caps and window.**~~ Set 2026-12-15: 15 first notes and 30 sends a day. The window now depends on whether
   Tallybin sends from Jan 5 beside this test (queue C20, [Window](#fields)).

Answered: the test plan's status line (2026-12-14); the follow-up greeting and footer wording, superseded by the
rewritten notes (D2, 2026-12-15).

## Draft log

Per the [template](envelope-template.md#draft-log-o1-gate): each draft is marked `none`, `greeting`, `beyond` or
`error` in the private send log; a rewritten opener is `beyond`, an opener the site doesn't support is `error`. This
test is the first of the two O1 needs for its gate.

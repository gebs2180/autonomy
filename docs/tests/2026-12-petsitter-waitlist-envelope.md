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
| Caps | First notes Tuesday to Thursday only, 9 to 11 AM Eastern. Follow-ups any weekday, 9:00–16:00 Eastern. At most 15 first notes and 30 sends in all a day, set by Zach on 2026-12-15; since 2026-12-21 the cap is **per mailbox**, across every test sending from it that day (main session, `decisions.md`, "One mailbox cap across tests"). The cleaners' test sends no first notes until Jan 26; if this test needs its fourth block (Jan 26–28), the two share those days' 15 first notes. |
| Warm-up | 5 first notes a day in the mailbox's first sending week (Tue Jan 5 to Thu Jan 7, 2027) |
| Follow-ups | Two, in the same thread, only if there's no reply: follow-up 1 three business days after the first note, follow-up 2 five business days after that, the last touch. A form sitter gets one follow-up by email if the site publishes an address, or none. |
| Stop rules | The template's table, unchanged, plus the test plan's two additions (below) |
| Window | First notes Tue 2027-01-05 to Thu 2027-01-21; last follow-up 2 by Tue 2027-02-02 |
| Kill switch | Zach stops sending. `OUTREACH_ENABLED` stays `"false"`; there is no sending Worker in O1. |
| Footer | The CAN-SPAM footer below, under every email |

**The schedule at these caps** (accepted by Zach, 2026-12-15): first notes 15 in the warm-up week (5 a day, Jan
5–7), 45 the week of Jan 12 (15 a day) and up to 45 the week of Jan 19 (15 a day), 105 in all. The last first notes
(Thu Jan 21) get follow-up 1 on Tue Jan 26 and follow-up 2 on Tue Feb 2. Reaching 120 needs a fourth
Tuesday-to-Thursday block (Jan 26–28), which moves the last follow-up 2 to Feb 9.

**Stop rules this test adds** to the [template's table](envelope-template.md#stop-rules):

- The cold-email checkpoint falls around Jan 15 (the first 30 first notes have had follow-up 1). If no sitter has
  replied at all by then, the Jan 19 block waits for Zach.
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

## Open before approval

Zach decides each of these in the main session; the session that relays the answers updates this file. They are
tracked in [Zach's queue](../zach-queue.md).

1. ~~**D1:** page or working first version.~~ The page (2026-12-20); delete the working-first-version set of notes.
2. **Postal address** (A1): written into the footer once Form 1583 is approved.
3. ~~**The mailbox** (A4).~~ Set up 2026-12-15; the seed test waits on A1.
4. ~~**Prediction and pass mark** (C3).~~ Set 2026-12-15 in the test plan, as counts at this size.
5. **App name and the page or demo:** live, page-checked ([page-check.md](page-check.md)) and matching the notes.
6. ~~**The list and openers.**~~ Approved with the widest net (Zach, 2026-12-20, queue C5).
7. ~~**Caps and window.**~~ Set 2026-12-15: 15 first notes and 30 sends a day, and the dates above.

Answered: the test plan's status line (2026-12-14); the follow-up greeting and footer wording, superseded by the
rewritten notes (D2, 2026-12-15).

## Draft log

Per the [template](envelope-template.md#draft-log-o1-gate): each draft is marked `none`, `greeting`, `beyond` or
`error` in the private send log; a rewritten opener is `beyond`, an opener the site doesn't support is `error`. This
test is the first of the two O1 needs for its gate.

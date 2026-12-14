# Send envelope: pet-sitter holiday waitlist

**Status: draft, awaiting Zach.** Written 2026-12-10 by a build session from the
[envelope template](envelope-template.md). Nothing is sent from it until Zach approves it in a PR. The first test
under O1 of the [outreach autonomy plan](../outreach-autonomy.md) (Zach, 2026-12-10).

## Fields

| Field | Value |
| --- | --- |
| Test | `2026-12-petsitter-waitlist` |
| Brief and test plan | [brief](../../briefs/2026-12-09-petsitter-holiday-waitlist.md), [test plan](2026-12-petsitter-waitlist-test-plan.md) |
| From | `zach@hello.autoshed.app`, display name "Zach" |
| Reply-to | `zach@hello.autoshed.app` |
| Templates | First note and one follow-up, below: the test plan's January version, word for word. Only `{business}` is filled in. Anything else changed counts as an edit. |
| Attachments | Two pictures embedded in the first note: the mockup ([assets/2026-12-petsitter-app-mockup.html](assets/2026-12-petsitter-app-mockup.html), rendered at 1040×720 and labelled "not built yet, sample data") and a screenshot of the landing page. No link. |
| List rules | Business addresses published on the sitter's own site; independent in-home pet sitters in Columbus, then Cleveland or Cincinnati, as the test plan says; no personal webmail unless it is the business's listed contact; no one already contacted for any test; no one on the suppression list. No marketplaces, Facebook groups, Nextdoor or association directories. |
| List | [2026-12-petsitter-outreach-list-columbus.md](2026-12-petsitter-outreach-list-columbus.md) (32 rows), plus Cleveland or Cincinnati rows to reach 40, all approved by Zach |
| Caps | 40 contacts. 10 sends a day, follow-ups included. Weekdays only, 9:00–16:00 Eastern. |
| Warm-up | 5 sends a day in the first week from the new subdomain (Tue Jan 5 to Fri Jan 8, 2027) |
| Follow-up | One, 5 business days after the first note, only if no reply, in the same thread. A follow-up that would push a day over its cap waits for the next weekday. |
| Stop rules | Stop for a contact on any reply, opt-out, bounce or complaint. Stop the test at 2 complaints or a 5% bounce rate (2 bounces at 40 contacts). |
| Window | Tue 2027-01-05 to Fri 2027-01-22 |
| Kill switch | Zach stops sending. `OUTREACH_ENABLED` stays `"false"`; there is no sending Worker in O1. |
| Footer | The CAN-SPAM footer below, under both emails |

At these caps the 40 first notes take 6 weekdays (20 in the warm-up week, then 10 a day) and the follow-ups follow
5 business days behind, inside the window.

## Footer (CAN-SPAM)

From the plan's Compliance section. Zach confirms the wording before the first O1 send.

```text
Zach
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

## First note

Subject: `When a holiday booking cancels, who gets the slot?`

```text
Hi {business},

I'm Zach, and I'm building a small tool for pet sitters.

One question, if you have a minute: over the holidays, how did you decide who got a slot when someone cancelled, and
where did you keep the list?

The tool would keep a holiday waitlist for you: regulars first, then by when they asked, and when a slot frees it
emails the next client an offer. It would sit beside whatever booking tool you use now. It isn't built yet. Here's a
mockup of what it would look like:

[Mockup of the app screen, labelled "not built yet, sample data"]

And the early-access page:

[Screenshot of the landing page, no link]

If you'd like early access, just reply and I'll send you the page. If it's not for you, no worries.

Zach
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

How this was put together from the test plan's "The note", with nothing else changed:

- The Zach sender line, not the agent one: Zach sends in O1.
- The January version: the question is the plan's look-back wording ("Over the holidays, how did you decide who got a
  slot when someone cancelled, and where did you keep the list?"), with its first letter lowercased after the colon,
  and "and good luck with the holiday rush" dropped.
- `[business name]` became `{business}`.
- The signature block (`[Name]`, `[Reply-to address]`, `[Postal address]`) became the footer. The reply-to address is
  the From address, so it isn't repeated.

## Follow-up

Subject: `Re: When a holiday booking cancels, who gets the slot?`, in the same thread.

```text
Following up once, no need to reply if it isn't for you. Still curious how you decide who gets a freed holiday slot.

Zach
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

The test plan's follow-up, word for word, plus the footer. It has no greeting; adding `Hi {business},` is Zach's
call (decision 6 below).

## Contact-form sitters

Some rows are reachable only by a contact form. A form isn't email: it isn't sent from the subdomain, the reply Worker
never sees the form, and replies come to whatever address Zach types in the form's own fields. In O1 Zach submits
these by hand with the test plan's "Form text", adding the January question and the opt-out line. They count toward
the 40 contacts and the daily cap, and he records them in the send log with `notes = form`.

## Open before approval

Zach decides each of these in the main session; the session that relays the answers updates this file. They are
tracked in [Zach's queue](../zach-queue.md): 1 is A1, 2 is C3, 3 is C4, 4 is C5.

1. **Postal address:** the virtual mailbox from the setup checklist (step 8). Written into the footer above.
2. **Prediction and pass mark:** still "proposed, awaiting Zach" in the test plan. They are set before any note goes
   out, and restated as rates for 40 contacts if he wants (the plan's "Larger samples").
3. **App name and landing page:** the page must be live, page-checked ([page-check.md](page-check.md)) and match the
   note before the first send. The screenshot is taken from it.
4. **The list:** approve the Columbus rows and add Cleveland or Cincinnati rows to reach 40.
5. ~~**The test plan's status line** still says "Not chosen" and "No session drafts or sends".~~ Updated
   2026-12-14: it now says the 2026-12-10 decision made this the first O1 test.
6. ~~**Follow-up greeting:** keep the plan's text as is, or add `Hi {business},`.~~ Superseded by the outreach
   review's rewritten notes (queue D2).
7. ~~**Footer wording:** as in the plan, or changed before the first send.~~ Same.

## Draft log

Per the [template](envelope-template.md#draft-log-o1-gate): each draft is marked `none`, `greeting`, `beyond` or
`error` in the private send log. This test is the first of the two O1 needs for its gate.

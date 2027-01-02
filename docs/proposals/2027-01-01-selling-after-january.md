# Selling Bowerkeep to the organizers January can't reach

Proposal, 2027-01-01, from the "free hand" session. The text below is as written, before Zach decided.

> **Decided (Zach, 2027-01-01, [`decisions.md`](../decisions.md)):** decision 1 is **yes, option A**: each organizer gets
> 14 days from when the offer first appears. Decision 2: **the offer still appears on day 7**; day 3 wasn't taken up.
> Decision 3 is **open** and goes to him about Jan 10.

## The problem

The $99 price ends Sun Jan 31 for everyone, and the offer needs an account at least 7 days old with a real purchase.
First notes, though, run to Jan 27. From the [send schedule](../tests/schedule.md#combined-daily-sends), if every
organizer signs up the day the invite link arrives:

| First notes | Organizers | Invite link (follow-up 1) | Earliest offer | Days to buy before Jan 31 ends |
|---|---|---|---|---|
| Jan 5–6 | 30 | Jan 8 and 11 | Jan 15 and 18 | 13 to 17 |
| Jan 12–14 | 45 | Jan 15, 19 and 20 | Jan 22, 26 and 27 | 4 to 10 |
| Jan 20–21 | 30 | Jan 25 and 26 | Feb 1 and 2 | **None** |
| Jan 27 | 12 | Feb 1 | Feb 8 | **None** |

- **42 of the 117 can't get the offer**, unless they reply to the first note and get a link sooner. Of the 45 before
  them, 30 lose it too if they sign up a week after the link arrives.
- **From Feb 1 there is nothing to buy.** No $120 link exists, checkout is off, and the terms describe only the
  founding year.
- The [forecast](../research/2027-01-first-revenue-plan.md) expects 0.4 to 1.2 payers from the first 30 and 1.5 to 4
  from the whole list. Most of the expected payers come after the first 30, which is where the deadline cuts.

## Decisions for Zach

### 1. When the $99 price ends

| Option | For | Against |
|---|---|---|
| **A. Each organizer gets 14 days from the day the offer opens to their account** (recommended) | Everyone gets the same true deadline. The first 30 still feel it in January: an account opened Jan 8 has until Jan 29. No cliff on Jan 31, and nothing to switch off that night. | Accounts opened after Jan 10 have a deadline in February, so less push to pay before Feb 1. The link stays live longer, so the evening look at Payments continues. |
| B. Keep Jan 31 and sell a $120 year from Feb 1 | Keeps the 2026-12-23 decision | Needs a second Stripe product, new terms and new app text, for a higher price nobody has tested |
| C. Move the date for everyone to Sun Feb 28 | One line of code | Removes the January push for the first 30, and a second fixed date invites a second extension |

The 20-payment limit stays in all three. **Option A replaces part of Zach's 2026-12-23 decision** ("The $99 price ends
Sun Jan 31"), so only he can make it. The terms page needs no change: it gives no date. What does change: the offer
card's two mentions of January 31 and the date check behind it, one line of the Payment Link settings, two messages in
the private sales kit, and runbook steps 13 and 14.

### 2. How soon the offer appears

Recommended: **day 3 instead of day 7**, still only after a real purchase. It gives the Jan 20–21 group a chance
before Feb 1, and the offer arrives while the organizer still remembers signing up. The pass mark isn't affected: it counts
purchases entered, not payments. **I'm less sure of this one.** The note promises a free place, and a price three days
later may feel abrupt. If Zach takes only one change, it should be the first.

### 3. What happens if nobody has paid by Mon Feb 1 (queue D17)

Written now so the day isn't an argument. Look at how far people got, and do the matching thing:

| On Feb 1 | It means | Do |
|---|---|---|
| Fewer than 2 accounts | The note or the list isn't working; the app hasn't been judged | Let the whole list finish and read it Mon Feb 22, as planned. Spend no more on the app. |
| 2 or more accounts, nobody with a real purchase | They looked and didn't need it, or got stuck | Zach asks each one a single question: what stopped you? |
| Real purchases, offer seen, nobody paid | They use it but won't pay $99 a year up front | Ask those organizers what they'd pay, before any price change or paywall work |

In all three cases pet-sitter sends go on as scheduled, and the February paywall work waits for a first payment.
Recommended for the hold on new apps: it stays until someone pays, but **doesn't cover the cleaners' page**, because
Gate 1 needs that third test and the page is only a waitlist.

## If Zach says yes

One small Bowerkeep change, tested at the exact start and end of each account's 14 days, plus the text edits above.
It must be merged before the offer is switched on. Offers already shown keep the date they were shown with.

## What this doesn't show

- The forecast's rates come from trial-conversion articles about other products, not from organizers.
- The table assumes no replies, bounces or stops, and sign-up on the day the link arrives. Real dates will be later.

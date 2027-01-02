# January 2027 runbook: Bowerkeep's first real payment

**The goal: a first payment before Mon Feb 1, 2027** (Zach, 2026-12-23).

Zach's one checklist, in date order. Where a step needs more, it links the doc with the detail. Rehearsed on paper and
against a local database on 2026-12-28. Everything not listed here is the main session's.

**Your total: about 2¼ hours**, plus a minute a day while the link is live, 5 minutes a week for the numbers and
10 minutes for each payment. If Stripe refuses Managed Payments, add about 70 minutes.

## The steps

| # | When | Step | Time |
|---|---|---|---|
| 1 | **Done** (2026-12-31) | Form 1583 is approved ([queue A1](../zach-queue.md#a-sends-to-buyers)), so Stripe can show buyers the mailbox address. | |
| 2 | **Now** | **Gather what Stripe asks for** ([list](stripe-live-checklist.md#before-you-start)). | 10 min |
| 3 | Same sitting | **Activate Stripe live mode** ([field by field](stripe-live-checklist.md#1-activate-the-account)), in the lab's own Stripe account. | 30–45 min |
| 4 | Same sitting | **Turn on Managed Payments** ([how](stripe-live-checklist.md#2-turn-on-managed-payments)). Tell the main session "Stripe live: activated, review pending". Stripe doesn't say how long the review takes. | 10 min |
| 5 | Any day before step 8 | **Restore drill** (queue G5), on the template's database, so you have practised restoring before strangers pay. | 30 min |
| 6 | **By Fri Jan 8** | **Approve the new privacy wording** the main session shows you. The live page says payment records are kept outside Bowerkeep. Until it changes, you can't show the offer in the app or run the command in [When someone pays](#when-someone-pays). A session puts it live. | 10 min |
| 7 | **Fri Jan 8** | **Only if Stripe is live but Managed Payments is refused or still pending: choose the fallback.** Follow [If Stripe refuses](managed-payments-refused.md#steps-for-the-recommended-option) in place of step 9. | 10 min |
| 8 | **Sun Jan 10** | **Confirm the launch**, and say whether the offer shows in the app. You approved charging through a link on 2026-12-19 once the terms page was live, and [it is](https://bowerkeep.autoshed.app/terms). That was for Jan 17; you moved the offers up to about Jan 11 on 2026-12-23. | 5 min |
| 9 | Same sitting | **Make the Payment Link** ([settings](payment-link-settings.md#the-settings)). Open it in a private window, check it, and don't pay. Send the URL to the main session. A session then puts it in the app; merging that change deploys it. | 20 min |
| 10 | Same sitting | **Get the payment command ready** ([below](#get-the-command-ready)). | 5 min |
| 11 | From Mon Jan 11, each evening while the link is live | **Look at the Dashboard's Payments list** for new payments and refunds. Bowerkeep isn't told about either. For each, see [below](#when-someone-pays). | 1 min |
| 12 | Each Sunday | **Give the main session one line:** payments, refunds, cash in. | 5 min |
| 13 | **No date yet: when the main session says no offer is open** | **Deactivate the link** ([how the offer ends](#ending-the-offer)): Payment Links, the link's ⋯ menu, Deactivate. Keep the closing message already set. Don't close it early: organizers may still have days left, and Stripe describes reopening a link only through its API. Nothing to do on Jan 31. | 2 min |
| 14 | The day after step 13 | **Check Payments once more**, for one that finished as you closed the link. Stripe says a closed link can't be used to pay, but not what happens to a checkout already open. If there is one, record nothing and refund nothing: tell the main session. | 5 min |

Optional, 10 minutes, between steps 4 and 9: the [test-mode dry run](payment-link-settings.md#dry-run-first-optional-10-minutes).

**If step 1 slips**, everything from step 2 slips with it: no route can take money before Stripe is live. Stripe has
to be live by [Wed Jan 20](managed-payments-refused.md#dates) for the fallback to leave buyers a week before Feb 1.

**The offer reaches organizers through the app.** The client list shows it from day 7 to accounts with a real purchase
and no founding year. `/admin` counts those accounts but doesn't name them, so an offer by email can only go to people
who have told you they use it. Each organizer then has 14 days from the first time it appears, and their client list
shows the exact date and time it closes (Zach, 2027-01-01).

**If the link closes early** (20 payments reached), tell the main session the same day: the app keeps showing the offer
until a session empties `FOUNDING_OFFER_URL`, and its button opens Stripe's "ended" message.

### Ending the offer

No date is set. To end it without cutting anyone's 14 days short, in this order:

1. You tell the main session to end the offer.
2. A session sets `FOUNDING_OFFER_CLOSING` to `"true"`. The offer appears to nobody new; anyone who has it keeps their
   days.
3. When `/admin` shows 0 for "Founding offers open now", at most 14 days later, the main session tells you.
4. You do steps 13 and 14, and a session empties `FOUNDING_OFFER_URL`.

## Get the command ready

The command that records a payment is newer than the copy of Bowerkeep's code on your computer. Update it once:

```powershell
Set-Location "$HOME\projects\tallybin"; git pull --ff-only
```

```powershell
Set-Location "$HOME\projects\tallybin"; npm.cmd ci
```

## When someone pays

About 10 minutes, the same evening if you can. Until step 3 is done, the app still shows them the "Pay $99" button.

1. **Open the payment** in the Dashboard. Check that it succeeded for $99 plus any tax, and look down the list for a
   second payment by the same person. Note the payment id that starts with `pi_`; the command refuses a `cs_` one.
2. **Find the account's email:** the buyer's answer to "Email you use for Bowerkeep", or the payer's email if there is
   no answer. **Read it twice.** A payment on the wrong account can be moved, but until then the wrong person is a
   founding member.
3. **Record it**, once the privacy wording from step 6 is live. The command asks for that email, then the payment id.
   Wrangler then warns that the database will be unavailable for a moment and asks "Ok to proceed?": answer `y`.

   ```powershell
   Set-Location "$HOME\projects\tallybin"; npm.cmd run purchase:grant -- --env preview
   ```

4. **Tell the main session:** both emails, amount, date, payment id and what the command printed. It keeps the record
   in `autoshed-private` and drafts a thank-you for you to send. **Send it:** the app says they're a founding
   member at the top of their client list, but emails them nothing.

| What you see | What to do |
|---|---|
| "Recorded: this account has a paid founding year." | Done. Running it twice for one payment is harmless. |
| "This account now has 2 paid founding years" | They paid twice. Refund the second payment, then revoke that payment's id (below). If you have just moved a payment, check first that you moved it to the right account. |
| "Nothing recorded: no account has that email address" | Run it again, checking the spelling and answering `y`. Then try the payer's own email if it differs. If that fails too, tell the main session, which drafts a note asking the buyer. |
| "couldn't read the result", or "wrangler d1 execute failed" | Run the same command again: that is safe. If it fails twice, send the main session the error. |
| "already recorded for another account or product" | If you typed the wrong account the first time, [move it](#move-a-payment-to-the-right-account). Otherwise stop and tell the main session. |
| "already recorded as refunded" | Stop and tell the main session. |
| It's recorded on the wrong account | **Don't revoke it:** that is permanent, and the payment could never be recorded again. [Move it](#move-a-payment-to-the-right-account). |
| The app still offers the year to them | Ask them to reload the page. If it stays, tell the main session. |

**Mail from Stripe or a buyer:** answer Stripe within 48 hours, or it may refund the buyer
([checklist](stripe-live-checklist.md#2-turn-on-managed-payments)). If a payment is disputed, don't revoke anything:
tell the main session the same day. The first payout usually lands 7–14 days after the first payment. The payment
counts as first revenue on its date, provisional until its 30 days for a refund end
([plan](../research/2027-01-first-revenue-plan.md#what-counts-as-first-revenue)).

### Move a payment to the right account

The command asks for the wrong account's email, the right account's email, then the payment id. It changes nothing unless
all three match.

```powershell
Set-Location "$HOME\projects\tallybin"; npm.cmd run purchase:grant -- --env preview --move
```

"Done" means it is on the right account and only there. Anything else starts with "Nothing changed" and says why. An
error means the same as in the table above.

## Refunds

Within 30 days, refund in full, no questions asked: Payments, the payment's ⋯ menu, Refund payment. The buyer gets it
in 5–10 business days and Stripe keeps its fees. Early on, your Stripe balance may not cover it: a card refund then
waits as pending, and fails after 45 days if the balance never covers it. If it says pending, tell the main session.
With Managed Payments, Link may already have refunded it without asking you, up to 60 days after the payment.

Then mark it refunded, whoever refunded it. This is permanent, so wait until Stripe shows the refund as succeeded, not
pending. The command asks for the payment id:

```powershell
Set-Location "$HOME\projects\tallybin"; npm.cmd run purchase:grant -- --env preview --revoke
```

If you refunded a payment before recording it, record it first, then run this: that stops the app offering them the year.
"No founding year is recorded for that payment" means the same, unless it says Stripe already reported the refund. Then
it can't be recorded, and the app offers them the year until their 14 days end. "Still paid" means Wrangler's question
wasn't answered `y`: run it again. Tell the main session either way. The buyer keeps free early access.

## After January

What the [live terms](https://bowerkeep.autoshed.app/terms) promise each founding member. **Nothing in Bowerkeep does
any of it yet**: the main session schedules the build before the paywall.

| When | What is owed |
|---|---|
| At least 30 days before Bowerkeep becomes paid | An email giving the day |
| The day it becomes paid | Everyone's 12 months start, whenever they paid. The end date is known only then. |
| A month before the 12 months end | An email with the renewal price, $99. Nothing renews by itself. |
| Dec 31, 2027, if the 12 months haven't started | Money back to anyone who asks |
| If Bowerkeep stops | 30 days' notice, and a refund of the months not delivered |

After their 14 days, a year costs an organizer $120. No link for that exists; you make one once someone wants it.

# January 2027 runbook: Bowerkeep's first real payment

**The goal: a first payment before Mon Feb 1, 2027** (Zach, 2026-12-23).

Prepared 2026-12-20; dates moved up 2026-12-23 (Zach). Zach's steps for January, in order: from Stripe activation to
what happens when someone pays. Each step says when, how long it takes, what must be true first, and which doc has the
detail. Everything else (drafts, records, the queue) is a session's or the main session's.

**Zach's total: about 2¼ to 2½ hours** (steps 2–4 and 6–10, the restore drill and dry run included), plus 2 minutes
for each offer and 5 minutes for each payment. The plan estimated about 2½ hours ([first-revenue plan](../research/2027-01-first-revenue-plan.md#4-the-fastest-legitimate-path-dated-from-saturday-2027-01-02)).

The docs:

- [Stripe live-mode checklist](stripe-live-checklist.md): activation field by field, then Managed Payments.
- [Payment Link settings](payment-link-settings.md): the founding-year link, and what to do after a payment.
- [Terms and privacy draft](terms-draft.md): for your approval (legal).

## The steps

| # | When | Step | Time | What must be true first | Detail |
|---|---|---|---|---|---|
| 1 | **Approved before the first sends** ([deadline](../tests/schedule.md#if-the-start-is-later)) | **Finish Form 1583** (queue A1). Its approval gives the postal mailbox address that Stripe shows buyers as the support address, and the footer address every send needs. | as A1 says | A second ID with the home address | [Queue A1](../zach-queue.md#a-sends-to-buyers) |
| 2 | Before step 3 | Read this runbook and the checklist's "Before you start". Get the SSN, the payout bank account's numbers, a public phone number and an authenticator app ready. | 10 min | — | [Checklist](stripe-live-checklist.md#before-you-start) |
| 3 | **As soon as the address is approved** (step 1) | **Activate Stripe live mode** as a sole proprietor: business type, you as representative, business details, public details (`Autoshed`, `AUTOSHED BOWERKEEP`, `AUTOSHED`, `support@autoshed.app`, the mailbox address), bank account, two-step sign-in. | 30–45 min | Step 1 (the mailbox address). Use the lab's own Stripe account. | [Checklist, section 1](stripe-live-checklist.md#1-activate-the-account) |
| 4 | Same sitting as 3 | **Turn on Managed Payments** (Settings, Managed Payments). Leave refund auto-approve on. Its eligibility review starts; Stripe doesn't say how long it takes. Send the main session one line: "Stripe live: activated, review pending". | 10 min, then waiting | Step 3 | [Checklist, section 2](stripe-live-checklist.md#2-turn-on-managed-payments) |
| 5 | On the [send schedule](../tests/schedule.md) | **First Bowerkeep sends** from the Workspace mailbox: sessions draft, you read and send. Invite links go out in replies and follow-up 1. | Counted in the test | A1 approved (step 1); the list and openers approved (queue C11); the mailbox connected (queue A5) | [Test plan](../tests/2026-12-organizer-ledger-test-plan.md); queue A2 |
| 6 | Any time before step 9 | **Restore drill** on the template's database (queue G5). The plan asks for it before anyone pays, since paying users' data sits on `preview`. | 30 min | — | Queue G5 |
| 7 | **Before the first sends** ([queue](../zach-queue.md#this-sitting) D13) | **Read and approve the terms and privacy wording.** Answer its [Zach] marks: your legal name and the mailbox on the live page or not; "US only" kept or not; the 30 days' notice and the latest start date for the paid year. A Bowerkeep session then puts it live; CI deploys `preview` on merge. It should be live before the [first invites](../tests/schedule.md#windows-and-read-dates). | 20 min | — | [Terms draft](terms-draft.md) |
| 8 | Between steps 4 and 10 | Optional **dry run**: make the same Payment Link in test mode and pay it with a Stripe test card. Check which buyer fields the payment shows against the privacy wording. | 10 min | Step 4 | [Payment Link settings](payment-link-settings.md#dry-run-first-optional-10-minutes) |
| 9 | **When step 4's review passes, by Sun Jan 10** | **Launch approval** for "charge through a Payment Link while Bowerkeep stays on `preview`, capped at 20 payments". You gave it ahead on 2026-12-19, conditional on the terms page being live: confirm the condition holds and tell the main session. | 5 min | Step 7 live on `bowerkeep.autoshed.app/terms` | `decisions.md`, 2026-12-19, call 5 |
| 10 | **Same sitting as 9** | **Make the Payment Link** in live mode: Managed Payments on, $99 one time, `txcd_10103001`, limit 20, promotion codes off, confirmation message. Send its URL to the main session. **Deactivate it on the night of Sun Jan 31**: the $99 price ends then. | 15 min | Steps 4 (Managed Payments approved), 7 and 9; the terms URL set in Public details | [Payment Link settings](payment-link-settings.md#the-settings) |
| 11 | From about Mon Jan 11 to Sun Jan 31 | **Send the founding offers.** Each account that entered a real purchase is offered the year on day 7; the main session drafts the offer in the Workspace mailbox with the link and the Jan 31 deadline; you read and send. Ask payers to pay with the email they use for Bowerkeep. | 2 min each | Step 10 | [Plan, section 1](../research/2027-01-first-revenue-plan.md#recommendation-option-c-as-a-founding-member-year) |
| 12 | **When someone pays** | See [below](#when-someone-pays). | 5 min | — | [Payment Link settings](payment-link-settings.md#what-zach-does-after-a-payment-about-5-minutes) |
| 13 | Weekly (Sunday) | Give the main session one line from the Stripe Dashboard: payments, refunds, cash in. It updates `metrics.md`. | 5 min | — | [Plan, section 5](../research/2027-01-first-revenue-plan.md#5-what-to-measure) |

**If Stripe refuses Managed Payments:** make no Payment Link. The main session brings you options, and early access
stays free meanwhile.

If step 1 slips, steps 3, 4 and 5 slip with it. Stripe doesn't say how long the Managed Payments review takes, so
starting step 3 the day the address is approved leaves the most room before the first offers, about Jan 11.

**The $99 price ends Sun Jan 31** (Zach, 2026-12-23). An account opened after Jan 24 reaches day 7 too late for it. From
Feb 1 a year costs the list price, $120. No $120 link exists yet: making one is Zach's step, once someone wants it.

## When someone pays

1. **Check the payment** in the Dashboard's Payments list (Stripe also emails you).
2. **One line to the main session:** buyer's email (and the "Email you use for Bowerkeep" answer if it differs),
   amount, date, payment id. Nothing else to do in Bowerkeep: there is nothing to unlock while early access is free,
   and no command to run ([why](payment-link-settings.md#how-a-paying-buyer-gets-founding-member-access-today)).
3. **Send the thank-you** the main session drafts in the Workspace mailbox.
4. **Watch the support inbox.** If a buyer contacts Link and you don't answer Stripe within 48 hours, Stripe may
   refund them ([checklist](stripe-live-checklist.md#2-turn-on-managed-payments)).
5. **A refund request within 30 days:** refund in full, from the Dashboard: Payments, the payment's ⋯ menu, Refund
   payment. Link may already have done it (auto-approve). Tell the main session.
6. **The first payout** typically lands 7–14 days after the first payment
   ([checklist](stripe-live-checklist.md#15-bank-account-for-payouts)).

The first payment counts as first revenue on its date, provisional until its 30-day refund window closes
([plan, section 1](../research/2027-01-first-revenue-plan.md#what-counts-as-first-revenue)).

## Before the paywall (February, not January)

Bowerkeep keeps no record of founding members. Before a paywall or production, a build session adds an owner script
to grant founding access (queue D14, [the gap](payment-link-settings.md#the-gap)). You then run it once for each
founding member recorded in January.

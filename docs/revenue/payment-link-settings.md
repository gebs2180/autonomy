# Bowerkeep founding-member year: Payment Link settings

Prepared 2026-12-20 for item 6 of the
[first-revenue plan](../research/2027-01-first-revenue-plan.md#3-what-must-be-true-before-charging). Zach makes the
link himself in the Dashboard (money), after the launch approval and with the terms page live, by the date in
the [runbook](january-runbook.md#the-steps). About 15 minutes.

Every Stripe claim cites a page [read on 2026-12-20](#sources); none shows a "last updated" date. Where Stripe's docs
don't say, the line says so.

**What must be true first:** Stripe live mode is active and Managed Payments is approved
([checklist](stripe-live-checklist.md)); the terms and privacy wording in [terms-draft.md](terms-draft.md) is
approved and live on `bowerkeep.autoshed.app`; the terms URL is set in Public details; launch approval is given
(decision 5, 2026-12-19).

## Dry run first (optional, 10 minutes)

The 2026-12-05 decision asks for a test-mode checkout with Managed Payments on before the first live sale. Make the
same link in test mode (or a sandbox) and pay it with one of Stripe's test cards. If the Dashboard doesn't offer
Managed Payments in test mode, skip this and note it to the main session. Test payments send no receipt emails
([receipts][receipts]).

## The settings

On the Payment Links page, click **+ New** ([create][pl-create]). Don't use the Stripe iOS app: it can't make links
with Managed Payments ([Payment Links with Managed Payments][mp-links]).

| Setting | Value | Why, and source |
|---|---|---|
| **Enable Managed Payments** | **Selected.** Check it before you click Create link. | It can't be turned on or off on an existing link ([Payment Links with Managed Payments][mp-links]). If you forget, deactivate the link and make a new one. |
| Product | **+ Add a new product** ([create][pl-create]) | The lab has no Bowerkeep product in Stripe: in-app checkout builds prices from code |
| Product name | `Bowerkeep founding-member year` | Shown on the checkout page and Link's receipt |
| Description | `Bowerkeep, the purchase ledger for professional organizers: 12 months at the founding price, starting the day Bowerkeep becomes a paid app. Free until then. Paid once; nothing renews by itself.` | Keep it in step with the [terms draft](terms-draft.md), point 3 |
| Image | None, or the Bowerkeep logo if one exists | Optional |
| Price | **$99.00 USD, one time** (not recurring) | Decision 3 (Zach, 2026-12-19). Recurring would make it a subscription and add Billing's 0.7% ([pricing][mp-pricing]). |
| Product tax code | `txcd_10103001`, "Software as a service (SaaS) - business use" | Bowerkeep is bought by organizing businesses for their work ([tax codes][tax-codes]). Eligible codes are labelled "Eligible for Managed Payments" in the product form ([set up][mp-setup]); every product on the link must be eligible ([Payment Links with Managed Payments][mp-links]). |
| Tax behavior | Leave unset (the default) | Managed Payments then adds tax on top of the $99 ([set up][mp-setup]). Don't turn on "Collect tax automatically": that is Stripe Tax, which Managed Payments replaces, and automatic tax isn't supported with it ([Payment Links with Managed Payments][mp-links]). |
| Let customers adjust quantity | **Off** | One user, one year (decision, 2026-12-19). Stripe's docs don't say whether it's off by default ([customize][pl-custom]): check. |
| **Limit the number of payments** | **Selected, 20** | Decided by the main session, 2026-12-19. At 20 completed payments the link deactivates by itself ([customize][pl-custom]). |
| **Last day** | **Sun Jan 31, 2027.** Deactivate the link by hand that night. | The $99 price ends then (Zach, 2026-12-23). Stripe's page describes a payment limit and deactivating by hand, not an end date ([customize][pl-custom], read 2026-12-23). |
| Deactivation message | `The founding-member price has ended. Thank you for your interest: email support@autoshed.app and we'll tell you when Bowerkeep opens to everyone.` | Shown once the link is deactivated ([customize][pl-custom]) |
| Collect customer names | **Selected, individual name, required** | Helps match the payer to a Bowerkeep account ([customize][pl-custom]) |
| Business name | Add it if the name option offers business names too (mark it optional) | Same section ([customize][pl-custom]) |
| Email | Nothing to set. Link sends the receipt by email, so checkout asks for one. | Receipts come from Link ([how it works][mp-how]). Stripe's Payment Link pages don't say outright that email is always collected. |
| Collect customer addresses | **Off** | Not needed for a digital product. Turning on shipping isn't supported with Managed Payments ([Payment Links with Managed Payments][mp-links]). Whatever Link needs for tax, its standard checkout asks for. |
| Require a phone number | **Off** | Not needed ([customize][pl-custom]) |
| Tax IDs | **Off** (unavailable) | Tax ID collection isn't supported with Managed Payments ([Payment Links with Managed Payments][mp-links]) |
| Custom fields | **One text field, required:** label `Email you use for Bowerkeep` | Matches the payer to the account when they pay with another address. Custom fields are a Payment Link option ([customize][pl-custom]); the Managed Payments page doesn't list them as unsupported ([Payment Links with Managed Payments][mp-links]). If the Dashboard refuses it with Managed Payments on, skip it: the offer email asks them to pay with their Bowerkeep address. |
| Custom text | None (unavailable) | Managed Payments' standard checkout doesn't support custom text ([Payment Links with Managed Payments][mp-links]) |
| Require terms of service agreement | **On**, if the Dashboard offers it with Managed Payments | Needs the terms URL in Public details ([customize][pl-custom]). The checkout footer already shows Link's standard payment terms ([how it works][mp-how]). |
| **Allow promotion codes** | **Off** | One founding price, no discounts. The docs don't give the default ([promotions][pl-promo]): check it's off. |
| Save payment details for future use | **Off** | Nothing renews, and no card is stored for later (decision 3). Under Advanced options ([customize][pl-custom]). |
| Create an invoice PDF | Off (unavailable) | Invoice creation isn't supported with Managed Payments ([Payment Links with Managed Payments][mp-links]). Link sends its own receipts and invoices ([how it works][mp-how]). |
| **After the payment** | **Show confirmation page**, custom message below. **Don't redirect** to Bowerkeep. | Choices are a custom confirmation message or a redirect ([after payment][pl-post]). Bowerkeep's `/checkout/success` asks the buyer to sign in, then finds only purchases the app created, so a redirect there would find nothing. |
| Confirmation message | `Thank you for becoming a Bowerkeep founding member. Your 12 months start the day Bowerkeep becomes a paid app; it's free until then, and we'll email you before that day. Nothing renews by itself. Keep using Bowerkeep as you do now: there's nothing else to do. Link has emailed your receipt. Questions or a refund within 30 days: support@autoshed.app. Terms: bowerkeep.autoshed.app/terms` | Keep in step with the terms draft |

Then click **Create link** ([create][pl-create]) and send the URL to the main session. The URL isn't secret, but
it's only sent in offers.

### Receipts

Nothing to set. With Managed Payments the receipts, invoices and refund notices come from Link, and the account's
receipt settings don't affect them ([how it works][mp-how]). Buyers see "Sold through Link" at checkout and
`LINK.COM* AUTOSHED BOWERKEEP` on their statement ([how it works][mp-how]).

### Not used

- **`client_reference_id` in the link's URL.** Stripe lets a link carry a reference to its Checkout Session
  ([track a payment link][pl-track]), so each offer could carry the buyer's Bowerkeep account id. Nothing reads it
  today (below), and the email match is enough for 20 payments. Revisit with the build task below.
- **Metadata.** The Payment Link pages read don't say whether Dashboard links can set metadata or copy it to the
  payment.

## How a paying buyer gets founding-member access today

Read from `gebs2180/tallybin` `main` (`56b5f75`, 2026-12-20).

**There's nothing to unlock.** No page checks for a payment: `hasPaidPurchase` (`app/lib/payments.server.ts`) is
defined but nothing calls it. Every early-access account has the whole app, free until the paywall ships (Zach, 2026-12-21).
A founding member keeps using the same account on `preview`, unchanged.

**And Bowerkeep never hears about the payment:**

- Preview runs Stripe **test** keys: `config.server.ts` refuses a live key unless `APP_ENV` is `production` and
  `STRIPE_ALLOW_LIVE_KEYS` is `true`, and `wrangler.jsonc` keeps both off on preview. Live payments' webhook events
  never reach it.
- Even in production, the webhook ignores a Checkout Session without its own `metadata.appUrl`
  (`effectsFor`, logged as `stripe.webhook.other_app`). A Dashboard Payment Link's sessions carry none, so they
  would be skipped, and a refund of one would only log `stripe.webhook.revocation_unmatched`.
- `app/lib/products.ts` has only the template's example product; there is no founding-year product.
- `CHECKOUT_ENABLED` is `"false"` in every environment.

### What Zach does after a payment (about 5 minutes)

1. Stripe emails you about the payment, or you see it in the Dashboard's Payments list.
2. Send the main session one line: the buyer's email (and the "Email you use for Bowerkeep" answer if it differs),
   the amount, the date and the payment's id (`pi_…` or `cs_live_…`). This goes to the main session, not the public
   repo.
3. The main session matches the email to a Bowerkeep account, records the founding member in `autoshed-private`
   (email, payment date, payment id, year end 2028-03-31), updates `metrics.md` with counts only, and drafts a short
   thank-you in the Workspace mailbox for you to send.
4. **No command to run, no change in Bowerkeep.**

**If they ask for a refund within 30 days:** refund it in the Dashboard: Payments, the payment's ⋯ menu, Refund
payment ([after payment][pl-post]). With auto-approve on, Link may already have refunded it ([how it works][mp-how]).
Tell the main session, which removes the record. The account stays as it is: early access is free anyway.

### The gap

Bowerkeep keeps **no record of who is a founding member, or until when**. Today that costs nothing, because nothing
is paid for in the app. It matters the day a paywall arrives (planned for February, with production): founding
members would be locked out unless they are carried over by hand, and refunds of Payment Link sales would never
revoke anything.

**Smallest fix, as a future build task (not built here).** Due before the paywall or production, whichever comes
first. The main session schedules it; it's queue D14.

- A `founding-year-2027` product in `app/lib/products.ts`, never offered at checkout.
- An owner script, `npm.cmd run purchase:grant -- --env preview` (or `--env production`), modelled on
  `admin:create`. It asks in the terminal for the account's email and the Stripe payment id, and inserts a `paid`
  `purchase` row for that product (9900 cents). `--revoke` marks it `refunded`. Nothing typed goes into the command
  line, so the command Zach runs has no values to fill in.
- The paywall then grants access on `hasPaidPurchase(db, userId, "founding-year-2027")` until 2028-03-31.
- Tests first: the grant is idempotent per payment id, refuses an unknown email, and `--revoke` is final, as the
  webhook's statuses are.

The founding members recorded in `autoshed-private` in January are then granted with the script once it exists.

## Sources

All read on 2026-12-20 through web fetch. None shows a "last updated" date.

- Stripe: [Create a payment link][pl-create]
- Stripe: [Customize Payment Links][pl-custom]
- Stripe: [After the payment][pl-post]
- Stripe: [Promotion codes on Payment Links][pl-promo]
- Stripe: [Track a payment link][pl-track]
- Stripe: [Receipts][receipts]
- Stripe: [Use Payment Links with Managed Payments][mp-links]
- Stripe: [How Managed Payments works][mp-how]
- Stripe: [Set up Managed Payments][mp-setup]
- Stripe Support: [Managed Payments pricing][mp-pricing]
- Stripe: [Tax codes][tax-codes]

[pl-create]: https://docs.stripe.com/payment-links/create
[pl-custom]: https://docs.stripe.com/payment-links/customize
[pl-post]: https://docs.stripe.com/payment-links/post-payment
[pl-promo]: https://docs.stripe.com/payment-links/promotions
[pl-track]: https://docs.stripe.com/payment-links/url-parameters
[receipts]: https://docs.stripe.com/receipts
[mp-links]: https://docs.stripe.com/payments/managed-payments/use-payment-links
[mp-how]: https://docs.stripe.com/payments/managed-payments/how-it-works
[mp-setup]: https://docs.stripe.com/payments/managed-payments/set-up
[mp-pricing]: https://support.stripe.com/questions/managed-payments-pricing
[tax-codes]: https://docs.stripe.com/tax/tax-codes

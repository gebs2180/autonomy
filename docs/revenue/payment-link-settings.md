# Bowerkeep founding-member year: Payment Link settings

Prepared 2026-12-20 for item 6 of the
[first-revenue plan](../research/2027-01-first-revenue-plan.md#3-what-must-be-true-before-charging). Zach makes the
link himself in the Dashboard (money), after the launch approval and with the terms page live, by the date in
the [runbook](january-runbook.md#the-steps). About 15 minutes.

Every Stripe claim cites a page [read on 2026-12-20](#sources); none shows a "last updated" date. Where Stripe's docs
don't say, the line says so.

**What must be true first:** Stripe live mode is active and Managed Payments is approved
([checklist](stripe-live-checklist.md)); the terms URL is set in Public details; you have confirmed the launch
([runbook](january-runbook.md#the-steps), step 8). If Managed Payments isn't approved, use these settings with the
[fallback's changes](managed-payments-refused.md#changes-to-the-link-settings).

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
| Product | **Choose the existing `Bowerkeep founding-member year`** | Added 2027-01-01 to get Managed Payments ready. Check it against the rows below. |
| Product name | `Bowerkeep founding-member year` | Shown on the checkout page and Link's receipt |
| Description | `Bowerkeep, the purchase ledger for professional organizers: 12 months at the founding price, starting the day Bowerkeep becomes a paid app. Free until then. Paid once; nothing renews by itself.` | Keep it in step with the [terms draft](terms-draft.md), point 3 |
| Image | None, or the Bowerkeep logo if one exists | Optional |
| Price | **$99.00 USD, one time** (not recurring) | Decision 3 (Zach, 2026-12-19). Recurring would make it a subscription and add Billing's 0.7% ([pricing][mp-pricing]). |
| Product tax code | `txcd_10103001`, "Software as a service (SaaS) - business use" | Bowerkeep is bought by organizing businesses for their work ([tax codes][tax-codes]). Eligible codes are labelled "Eligible for Managed Payments" in the product form ([set up][mp-setup]); every product on the link must be eligible ([Payment Links with Managed Payments][mp-links]). |
| Tax behavior | Leave unset (the default) | Managed Payments then adds tax on top of the $99 ([set up][mp-setup]). Don't turn on "Collect tax automatically": that is Stripe Tax, which Managed Payments replaces, and automatic tax isn't supported with it ([Payment Links with Managed Payments][mp-links]). |
| Let customers adjust quantity | **Off** | One user, one year (decision, 2026-12-19). Stripe's docs don't say whether it's off by default ([customize][pl-custom]): check. |
| **Limit the number of payments** | **Selected, 20** | Decided by the main session, 2026-12-19. At 20 completed payments the link deactivates by itself ([customize][pl-custom]). |
| **Last day** | **None.** Deactivate the link by hand only when the main session says no offer is open ([how the offer ends](january-runbook.md#ending-the-offer)). | Each organizer's $99 price ends 14 days after the offer first appears to them (Zach, 2027-01-01). The app shows each their own date; the link is the same for everyone and knows no dates. |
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

Then click **Create link** ([create][pl-create]). Open the link in a private window and check the $99, the tax line, the
"Email you use for Bowerkeep" field and "Sold through Link", without paying. Send the URL to the main session: it must
start with `https://buy.stripe.com/`, or Bowerkeep refuses it. It isn't secret, but it's only shown in offers.

### Receipts

Nothing to set. With Managed Payments the receipts, invoices and refund notices come from Link, and the account's
receipt settings don't affect them ([how it works][mp-how]). Buyers see "Sold through Link" at checkout and
`LINK.COM* AUTOSHED BOWERKEEP` on their statement ([how it works][mp-how]).

### Not used

- **`client_reference_id` in the link's URL.** Stripe lets a link carry a reference to its Checkout Session
  ([track a payment link][pl-track]), so each offer could carry the buyer's Bowerkeep account id. Nothing reads it
  today, and the email match is enough for 20 payments.
- **Metadata.** The Payment Link pages read don't say whether Dashboard links can set metadata or copy it to the
  payment.

## What a payment changes in Bowerkeep

Nothing by itself, and nothing is locked: every early-access account has the whole app free until the paywall ships
(Zach, 2026-12-21). Bowerkeep never hears about a live payment or refund, because it runs Stripe's test keys.

So you record each payment with `purchase:grant`, and each refund with `--revoke`. The steps, and what each message
means, are in the [runbook](january-runbook.md#when-someone-pays). Recording a payment hides the offer from that
account and adds the payment to its data download.

### The gap

No page checks for a founding year yet, and nothing stores when one starts or ends. Before the paywall, a build session
adds both, with the emails [the terms promise](january-runbook.md#after-january). The 12 months start the day Bowerkeep
becomes a paid app, so no end date can be written down before then.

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

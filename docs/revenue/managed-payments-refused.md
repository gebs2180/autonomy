# If Stripe refuses Managed Payments

Prepared 2026-12-24. Use it if Stripe says no, or hasn't answered by **Fri Jan 8, 2027**. Every provider or state page
linked here was read on 2026-12-24. These are sourced facts, not tax or legal advice.

**Recommendation: sell through an ordinary Stripe Payment Link, with an Ohio vendor's license.** It costs the least
($3.17 of each $99), keeps the 20-sale limit and the checkout already prepared, and can take a payment the day the
license, tax setting and page wording are done. The price is paperwork: you become the seller, collect Ohio sales tax
from Ohio buyers and file Ohio returns, even for periods with no sales.

- **Your time:** about 85 minutes, 15 of them the link-making already in the [runbook](january-runbook.md). Then
  about 10 minutes per tax return.
- **Switch by:** Fri Jan 8 keeps the Mon Jan 11 start. **Wed Jan 20 is the last workable day** ([why](#dates)).
- **Why not Polar**, which the [options research](../research/2026-12-24-revenue-options.md) suggested: its rules list
  "Pre-orders and paid waitlists" among things that "may not be accepted" ([acceptable use][po-aup]). The founding year
  is paid for before its 12 months start, so Polar could refuse it too.
- **This needs the Stripe account itself live.** If Stripe refuses the whole account, try Polar and tell it plainly
  about the delayed start.

## The options

| | Ordinary Stripe link + Ohio license | Polar | Paddle |
|---|---|---|---|
| Accepts this product and seller? | Yes to a sole proprietor once the account is live. Pre-orders aren't on its [restricted list][st-restricted], and it has [pre-order guidance][st-preorder]. | US individuals [yes][po-countries]; business software yes; a year paid in advance [may be refused][po-aup] | Sole traders [yes][pa-verify]; business software [yes][pa-allowed]; paying in advance isn't mentioned |
| Fee on \$99 | **\$3.17** ([2.9% + 30¢][st-pricing]). An Ohio sale is about \$3.90: [0.5% more][st-taxprice], plus the card fee on the tax (8% tax assumed). | **\$5.45** ([5% + 50¢][po-fees], also charged on the tax), plus payout fees | **\$5.45** ([5% + 50¢][pa-pricing]) |
| Who owes sales tax: Ohio | **You.** Business use of an "electronic information service" is taxable and its seller [needs a license][oh-46]. Whether Bowerkeep is one: *ask a professional*. | [Polar][po-mor] | [Paddle][pa-terms] |
| Who owes sales tax: other states | **You**, once you pass a state's limit. Ohio's own for outside sellers is [$100,000 or 200 sales][st-ohio]; 20 sales is far below that. Other states' limits: *unverified*. | [Polar][po-mor] | [Paddle][pa-terms] |
| Time to first payment | Same day once set up: the license is [immediate online][oh-fairfield] in one county that states it (yours: *unverified*) | Automatic check [1–2 minutes][po-review]; if a person must look, 1–2 business days, with one appeal | Identity check often instant, manual checks [1–3 business days][pa-verify], **plus a build session**: checkout is [code on our site][pa-checkout] |
| Money in your bank | First payout usually 7–14 days after the first payment ([checklist](stripe-live-checklist.md)) | [7-day hold][po-payouts], then 4–7 business days | [By the 15th of the next month][pa-terms], only above $100, so one sale isn't enough |
| Refunds | You, in the Dashboard; Stripe [keeps its fee][st-refunds] ($3.17) | You; Polar may also refund [up to 60 days][po-fees] and keeps its fee | [Paddle decides][pa-refund]; it also makes the refunds you agree to |
| Buyer sees at checkout | Autoshed, on Stripe's page | Polar as reseller | Paddle as reseller |
| Card statement | `AUTOSHED BOWERKEEP` ([the account's own text][st-descriptor]) | *Unverified*: not stated | *Unverified*: not stated |
| Stops at 20 sales? | [Yes][st-links] | [No link setting][po-links]; only a [discount][po-discounts] can be capped | No; a [discount cap][pa-discounts] can be passed |
| Collects the Bowerkeep email? | [Yes][st-links], a required field | [Yes][po-fields], a required field | Only [through code][pa-data] |
| Renewal | Same for all three: nothing renews by itself. You email a new $99 link a month before the year ends. | Same | Same |

## Steps for the recommended option

Minutes are estimates. Stripe must be live first (runbook step 3).

1. **Decide and approve the wording below (10 min).** Tell the main session "switch to the ordinary link". It has a
   build session change `/terms` and `/privacy`.
2. **Get the vendor's license (30 min, $50 once).** Apply on the Ohio Business Gateway for a *county* vendor's license
   (not a transient one), in the county you work from. You need your name, the business address and what you sell; a
   part-filled form or wrong fee is [rejected][oh-fee]. **Your name and address may become public:** auditors
   [may disclose them][oh-hamilton]. Ask the auditor's office whether the mailbox address is accepted before you apply
   (*unverified*; the license is for a "[fixed place of business][oh-17]").
3. **Turn on Stripe Tax (15 min), after the license and before the link:** existing links
   [don't pick it up][st-taxsetup]. Check the head office address, then add **Ohio only** as a registration. With no
   registration in a buyer's state, Stripe [charges no tax][st-taxlinks] there.
4. **Turn on receipts (5 min).** Settings, Business, Customer emails: tick Successful payments and Refunds
   ([receipts][st-receipts]). Link would have sent these.
5. **Check the new wording is live (5 min).** Merging it deploys it. Read both pages before you make the link.
6. **Make the link (15 min, already planned).** Follow [payment-link-settings.md](payment-link-settings.md) with the
   changes in the next section. Send the URL to the main session, but wait for step 7 before it goes in the
   app.
7. **Check it without paying (5 min).** Open the link and enter an Ohio address: tax should appear. Enter one in
   another state: none should. If Ohio shows none, stop and tell the main session.

**Afterwards:** file every return through the Gateway. They are [monthly, by the 23rd][oh-12], until the state allows
twice a year, which it may when tax averages [under \$200 a month][oh-13]. A return is due
[even when no tax is owed][oh-13]; a late one can cost [up to \$50, or 10% of the tax if that is more][oh-12].
January's is due **Tue Feb 23**. Follow the schedule on your registration notice if it differs.

**Don't sell first and license later.** Taxable sales [need the license][oh-17], and selling without one is an
[offense with a fine][oh-99] of $25–$100 the first time, more serious if repeated. The 2026-12-19 note that the license
is "cheap to fix later" was written for Managed Payments, where Link collects the tax. It doesn't cover this route.

## Changes to the link settings

| Setting | Planned | Use instead |
|---|---|---|
| Enable Managed Payments | Selected | **Not selected** |
| Collect tax automatically | Off | **On.** Tax is added on top of $99, and Stripe asks for the [full address][st-links]. |
| Confirmation message | "Link has emailed your receipt." | "Stripe has emailed your receipt." |

Everything else stays: product, description, $99 once, tax code, limit of 20, required email field, promotion codes
off, and [how the offer ends](january-runbook.md#ending-the-offer).

## Replacement wording

Every sentence on the two live pages that names Stripe or Link (read from `gebs2180/tallybin` `main`, 2026-12-24).
Change the "Last changed" date on both pages. No lawyer has read the new text.

### `/terms`

| Now | Replace with |
|---|---|
| Payment is taken on Stripe's checkout page. | **Stays** |
| Sold through Link, a Stripe company, is the merchant of record: it charges your card, works out and collects any sales tax, and emails your receipt, under its own customer terms shown at checkout. | We are the seller. Stripe processes your card payment for us, adds any sales tax we have to collect, and emails your receipt. |
| Your card statement shows LINK.COM* AUTOSHED BOWERKEEP. | Your card statement shows AUTOSHED BOWERKEEP. |
| Link's own refund policy also applies, and Link may refund some requests by itself, up to 60 days after you pay. | The refund includes any sales tax you paid and goes back to the card you used, usually within 10 business days. |

The rest stays, including "$99, once, plus any sales tax", the 30-day refund and the renewal price.

### `/privacy`

| Now | Replace with |
|---|---|
| Nobody else, apart from Stripe if you pay. | **Stays** |
| If you buy a founding-member year, you pay on Stripe's checkout page. | **Stays** |
| Sold through Link, a Stripe company, is the merchant of record and handles your card and billing details under its own privacy terms; we never see your card number. | Stripe processes the payment for us and handles your card and billing details under its own privacy policy; we never see your card number. |
| Stripe tells us what we need to match your payment to your account: your name, email address, the amount and the date. | Stripe tells us what we need to match your payment to your account and to work out sales tax: your name, email address, billing address, the amount, any sales tax and the date. |
| We keep a short record of each founding member, outside Bowerkeep: your email address, the date you paid, Stripe's reference for the payment, and when your year ends. | Changes on both routes: use the wording approved in the [runbook](january-runbook.md#the-steps), step 6 |

## Dates

- **Fri Jan 8: decide.** The license, tax setting and wording fit into Fri–Sun, so the link is ready by Sun Jan 10 and
  offers start Mon Jan 11 as planned.
- **Wed Jan 20: the last workable day.** Thu and Fri cover the license (including a trip to the auditor's office if the
  Gateway fails), tax and wording; the weekend is slack; the link is ready by Mon Jan 25. That leaves a week for offers
  and for buyers to answer before Mon Feb 1, the goal's date.
- **Later than Jan 20:** possible in a day if everything works first time, but don't plan on it.
- **If Managed Payments is approved after you switch:** keep the ordinary link for this offer. It
  [can't be turned on](payment-link-settings.md) for an existing link.

## For a professional, and unverified

- Whether Bowerkeep is a taxable "electronic information service" in Ohio. This page assumes yes, the cautious reading.
- Which Ohio rate applies. The law uses [where the buyer receives a service][oh-033]; Stripe's
  [Ohio page][st-ohio] says it uses the seller's head office for Ohio buyers, depending on the product, while its
  [US page][st-us] says services use the buyer's address.
- Your county's own process and speed, and other states' rules. The Ohio tax department's site couldn't be read
  (its pages returned "not found"), so the state's rules here come from the Ohio code and a state bulletin.
- Stripe publishes no review time or appeal for Managed Payments ([eligibility][st-elig]). Its pre-order guidance was
  read as a search summary only.

[st-elig]: https://docs.stripe.com/payments/managed-payments/eligibility
[st-restricted]: https://stripe.com/legal/restricted-businesses
[st-preorder]: https://support.stripe.com/questions/accepting-payments-for-pre-orders
[st-pricing]: https://stripe.com/pricing
[st-taxprice]: https://stripe.com/tax/pricing
[st-ohio]: https://docs.stripe.com/tax/supported-countries/united-states/ohio
[st-us]: https://docs.stripe.com/tax/supported-countries/united-states
[st-refunds]: https://docs.stripe.com/refunds
[st-descriptor]: https://docs.stripe.com/get-started/account/statement-descriptors
[st-links]: https://docs.stripe.com/payment-links/customize
[st-taxsetup]: https://docs.stripe.com/tax/set-up
[st-taxlinks]: https://docs.stripe.com/tax/payment-links
[st-receipts]: https://docs.stripe.com/receipts
[po-aup]: https://polar.sh/docs/merchant-of-record/acceptable-use
[po-countries]: https://polar.sh/docs/merchant-of-record/supported-countries
[po-fees]: https://polar.sh/docs/merchant-of-record/fees
[po-mor]: https://polar.sh/docs/merchant-of-record/introduction
[po-review]: https://polar.sh/docs/merchant-of-record/account-reviews
[po-payouts]: https://polar.sh/docs/features/finance/payouts
[po-links]: https://polar.sh/docs/features/checkout/links
[po-discounts]: https://polar.sh/docs/features/discounts
[po-fields]: https://polar.sh/docs/features/custom-fields
[pa-verify]: https://www.paddle.com/help/start/account-verification
[pa-allowed]: https://www.paddle.com/help/start/intro-to-paddle/what-am-i-not-allowed-to-sell-on-paddle
[pa-pricing]: https://www.paddle.com/pricing
[pa-terms]: https://www.paddle.com/legal/terms
[pa-refund]: https://www.paddle.com/legal/refund-policy
[pa-checkout]: https://developer.paddle.com/concepts/sell/self-serve-checkout
[pa-discounts]: https://developer.paddle.com/build/products/offer-discounts-promotions-coupons.md
[pa-data]: https://developer.paddle.com/build/transactions/custom-data.md
[oh-46]: https://codes.ohio.gov/ohio-administrative-code/rule-5703-9-46
[oh-13]: https://codes.ohio.gov/ohio-administrative-code/rule-5703-9-13
[oh-17]: https://codes.ohio.gov/ohio-revised-code/section-5739.17
[oh-12]: https://codes.ohio.gov/ohio-revised-code/section-5739.12
[oh-033]: https://codes.ohio.gov/ohio-revised-code/section-5739.033
[oh-99]: https://codes.ohio.gov/ohio-revised-code/section-5739.99
[oh-fee]: https://content.govdelivery.com/accounts/OHTAX/bulletins/3d99d29
[oh-fairfield]: https://fairfieldcountyohio.gov/auditor/fc-vendors-licenses.html
[oh-hamilton]: https://hcauditor.org/vendors.asp

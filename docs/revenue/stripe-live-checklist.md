# Stripe live mode and Managed Payments: Zach's checklist

Prepared 2026-12-20 for queue D13 and item 1 of the
[first-revenue plan](../research/2027-01-first-revenue-plan.md#3-what-must-be-true-before-charging). Zach does every
step himself: money and accounts are his. A session never sees the values you type here, and none are written in
this file. The repo is public, so it has no names, addresses or numbers.

Every Stripe claim cites a page [read on 2026-12-20](#sources). None of those pages shows a "last updated" date.
Where Stripe's docs don't say something, this file says so, and that line comes from the plan or the lab's own
decisions instead.

**Time:** 30–45 minutes for activation, 10 minutes for Managed Payments, then a wait for Stripe's eligibility review.
Its length isn't published ([eligibility][mp-elig]).

## Before you start

- [ ] **A1 is cleared:** the postal mailbox's Form 1583 is approved. Its address goes in the public support address
  below, and it is in `autoshed-private/outreach-postal-address.md`. Don't activate with the home address as the
  support address: Stripe shows the support address to customers ([activate][activate]).
- [ ] Use **the lab's own Stripe account**, the one whose test keys Bowerkeep's preview uses. Never Rawmark's or
  Combpatible's.
- [ ] To hand: your SSN, a bank account's routing and account number for payouts, a phone number you're happy for
  buyers to see, and an authenticator app or passkey for two-step sign-in.
- [x] Bowerkeep's [terms page](https://bowerkeep.autoshed.app/terms) is live with the refund rule.

## 1. Activate the account

Open the Dashboard's activation form ([activate][activate]). Stripe's docs don't publish the form's field order, only
that it asks for "information about your business, product, and relationship to the business"
([activate][activate]). The sections below follow the form as it is usually laid out. If the screen differs, go by
the field names. **Public** marks what buyers see.

### 1.1 Where and what kind of business

| Field | Enter | Public? | Source |
|---|---|---|---|
| Country | United States. **It can't be changed** once a live service is active: changing it means a new account. | No | [activate][activate] |
| Business type | Sole proprietorship (or Individual if that's how the form words it). Decided: sole proprietor now (Zach, 2026-12-19). | No | [`decisions.md`](../decisions.md), first-revenue entry, call 1 |
| EIN | Choose the option that says your business **has no EIN**. | No | [sole proprietor without an EIN][no-ein] |

### 1.2 You, as the business representative

Private: these are for Stripe's identity check, not shown to buyers.

| Field | Enter | Public? | Source |
|---|---|---|---|
| Legal name | Your legal name, as on your Social Security card | No | [rep tax ID][rep-tax] (the representative "must be a US individual") |
| Date of birth, home address, phone | Your own. The home address here is private and used only to verify you. | No | Not listed field by field in Stripe's docs; the activation page says it asks about your "relationship to the business" ([activate][activate]) |
| Tax ID | Your SSN, as issued by the Social Security Administration. If the form takes only the last 4 digits now, Stripe asks for all 9 at $500,000 of lifetime volume. | No | [rep tax ID][rep-tax] |

### 1.3 Business details

| Field | Enter | Public? | Source |
|---|---|---|---|
| Industry | The closest software choice, such as "Software as a service" | No | Not in the docs read; pick what the list offers |
| Website | `https://autoshed.app` (the lab's site). If the form asks for the product's page, `https://bowerkeep.autoshed.app`. | **Yes** | [activate][activate]: customers see "Business name and website URL" |
| Product description | *Autoshed makes small web apps for small businesses. The first, Bowerkeep, is a purchase ledger for professional organizers: they record what they buy for clients, what was returned, and what to invoice. Access is online and immediate, and free for now. Early customers can prepay once for 12 months of the paid version, which start the day it becomes a paid app. No physical goods or services.* | No | Matches Managed Payments' "fully automated digital product" ([eligibility][mp-elig]) |

### 1.4 Public details

All of these are shown on card statements or email receipts ([activate][activate]), and can be changed later under
Settings, Public details ([activate][activate]).

| Field | Enter | Public? | Source |
|---|---|---|---|
| Public business name | `Autoshed` | **Yes** | [activate][activate] |
| Statement descriptor | `AUTOSHED BOWERKEEP` (18 characters). Rules: 5–22 Latin characters, at least one letter, none of `<` `>` `\` `'` `"` `*`, and it must reflect the business name. | **Yes** (card statement) | [statement descriptors][descriptor]; descriptor decided by the main session, 2026-12-19, with the app's name then |
| Shortened descriptor (prefix) | `AUTOSHED` (8 characters; the limit is 2–10). Without one, Stripe cuts the full descriptor to 10 characters for the card prefix: `AUTOSHED B`. | **Yes** | [statement descriptors][descriptor] |
| Support email | `support@autoshed.app` (already forwards to your inbox, queue G3) | **Yes** | [activate][activate]; Managed Payments asks you to keep it accurate ([how it works][mp-how]) |
| Support phone | A number you're happy for buyers to see. Not your home line unless you're fine with that. | **Yes** | [activate][activate] |
| Support address | The postal mailbox address from `autoshed-private/outreach-postal-address.md` (needs A1). Never the home address. | **Yes** | [activate][activate]; [receipts][receipts] list a support address among the public details receipts need |
| Support site URL | `https://autoshed.app`, or leave it empty if optional | **Yes** | [activate][activate] |
| Privacy policy URL | `https://bowerkeep.autoshed.app/privacy` | **Yes** (linked from checkout) | [customize Payment Links][pl-custom]; [receipts][receipts] |
| Terms of service URL | `https://bowerkeep.autoshed.app/terms`. Needed before a Payment Link can ask buyers to accept your terms. | **Yes** | [customize Payment Links][pl-custom] |

**One account for every app.** The descriptor names Bowerkeep, and Managed Payments doesn't allow a per-payment
descriptor suffix ([Payment Links with Managed Payments][mp-links]). When a second app sells, change the descriptor
to something like `AUTOSHED APPS`. With Managed Payments, the statement reads `LINK.COM* AUTOSHED BOWERKEEP`
([how it works][mp-how]).

### 1.5 Bank account for payouts

| Field | Enter | Public? | Source |
|---|---|---|---|
| Routing number | 9 digits, from your bank. You type it; it never goes to a session or a doc. | No | [payouts][payouts] |
| Account number | From your bank | No | [payouts][payouts] |
| Payout schedule | Leave the default. It can be changed at any time. | No | [payouts][payouts] |

The first payout "typically" completes 7–14 days after the first live payment ([payouts][payouts]).

### 1.6 Two-step sign-in, then submit

- [ ] Turn on two-step authentication with a passkey, security key or authenticator app. Stripe treats SMS as a last
  resort ([activate][activate]). Stripe recommends it rather than requiring it, but this account will hold money.
- [ ] Review and submit. Stripe may ask for more verification later: answer it promptly.

## 2. Turn on Managed Payments

**State (Zach, 2027-01-01):** the product is added and the Dashboard says "Ready to use". It turns active after the
first Managed Payments transaction. The page offered no activate button: adding an eligible product was the step.

Stripe, as Link, becomes the merchant of record: it collects and remits sales tax, sends the receipts, and handles
disputes ([how it works][mp-how]). Decided for every paid digital app (Zach, 2026-12-05).

- [ ] **Open Settings, Managed Payments** (`dashboard.stripe.com/settings/managed-payments`) and activate it
  ([set up][mp-setup]). Stripe runs an eligibility review whose length isn't published. US businesses are eligible,
  but the docs don't mention sole proprietors one way or the other ([eligibility][mp-elig]). Start it the same sitting
  as activation, so the review runs while outreach starts.
- [ ] **Eligibility, for reference.** A fully automated digital product, sold directly, not through a marketplace;
  no physical goods, professional services or live events; a direct integration, not Connect; a low dispute rate
  ([eligibility][mp-elig]). Bowerkeep fits.
- [ ] **Refund setting:** in the same Managed Payments settings. By default "eligible refund requests are
  automatically approved without contacting you" ([how it works][mp-how]). **Leave it on.** It matches the 30-day,
  no-questions refund rule in the [terms draft](terms-draft.md). Either way, Stripe may refund within 60 days of the
  purchase in certain cases ([how it works][mp-how], [eligibility][mp-elig]).
- [ ] **Answer Stripe within 48 hours.** If a buyer contacts Stripe and you don't answer within 48 hours, Stripe may
  refund them ([how it works][mp-how]). Mail from Stripe arrives at your account email; buyers' mail at
  `support@autoshed.app`.
- [ ] **Payment methods aren't yours to set.** Cards, Apple Pay, Google Pay and Link are always on; other methods
  change only through Stripe Support ([pricing][mp-pricing]).
- [ ] **Tax code for business SaaS:** `txcd_10103001`, "Software as a service (SaaS) - business use": cloud software
  bought "for use by a commercial enterprise" ([tax codes][tax-codes]). It is marked eligible for Managed Payments
  ([eligibility][mp-elig]). You choose it on the product when you make the Payment Link: see
  [Payment Link settings](payment-link-settings.md). In the product form, eligible codes are labelled "Eligible for
  Managed Payments" ([set up][mp-setup]).
- [ ] **Tax on top of the price:** leave the account's tax behavior unset. Managed Payments then adds tax on top of
  the $99 by default ([set up][mp-setup]), as the plan says.

**What it costs:** the card fee plus 3.5% of the full amount, tax included; a received dispute costs $15
([pricing][mp-pricing]). On a $99 sale with a US card and no tax, that is about $6.64
([plan](../research/2027-01-first-revenue-plan.md#recommendation)).

## 3. When it's done

Send the main session one line: "Stripe live: activated, Managed Payments review pending" (or approved). No keys, no
screenshots of the bank section. The main session moves D13 on. The next step is the
[Payment Link](payment-link-settings.md) by the [runbook](january-runbook.md)'s date.

## Needs a professional's look

- Using **"Autoshed"** as the public business name while selling as a sole proprietor. Our reading of Ohio's law
  (2027-01-01, not legal advice): register it as a trade name, or report it as a fictitious name within 30 days of
  first use ([ORC 1329.01](https://codes.ohio.gov/ohio-revised-code/section-1329.01)). Either costs $39 and lasts
  [five years](https://codes.ohio.gov/ohio-revised-code/section-1329.04). Until it's filed, you can't
  [sue over contracts made in that name](https://codes.ohio.gov/ohio-revised-code/section-1329.10). None of the Stripe
  pages we read asks for it. Recommended: the trade name, with the mailbox as business address. Not confirmed: that
  the state accepts a mailbox, how long approval takes, and that the name is free.
- The accountant hour is skipped for now (Zach, 2026-12-19). Revisit at tax time, at $200 a month, or with Ohio's free
  Small Business Development Center.

## Sources

All read on 2026-12-20 through web fetch. None shows a "last updated" date.

- Stripe: [Activate your account][activate]
- Stripe: [Statement descriptors][descriptor]
- Stripe Support: [Signing up as a sole proprietor without an EIN][no-ein]
- Stripe Support: [Tax ID requirements for US sole proprietorship accounts][rep-tax]
- Stripe: [Payouts][payouts]
- Stripe: [Receipts][receipts]
- Stripe: [Customize Payment Links][pl-custom]
- Stripe: [Set up Managed Payments][mp-setup]
- Stripe: [Managed Payments eligibility][mp-elig]
- Stripe: [How Managed Payments works][mp-how]
- Stripe: [Use Payment Links with Managed Payments][mp-links]
- Stripe Support: [Managed Payments pricing][mp-pricing]
- Stripe: [Tax codes][tax-codes]

[activate]: https://docs.stripe.com/get-started/account/activate
[descriptor]: https://docs.stripe.com/get-started/account/statement-descriptors
[no-ein]: https://support.stripe.com/questions/signing-up-for-stripe-as-a-sole-proprietor-without-employer-id-number
[rep-tax]: https://support.stripe.com/questions/business-rep-owner-tax-id-requirements-for-us-companies-sole-proprietorship-accounts
[payouts]: https://docs.stripe.com/payouts
[receipts]: https://docs.stripe.com/receipts
[pl-custom]: https://docs.stripe.com/payment-links/customize
[mp-setup]: https://docs.stripe.com/payments/managed-payments/set-up
[mp-elig]: https://docs.stripe.com/payments/managed-payments/eligibility
[mp-how]: https://docs.stripe.com/payments/managed-payments/how-it-works
[mp-links]: https://docs.stripe.com/payments/managed-payments/use-payment-links
[mp-pricing]: https://support.stripe.com/questions/managed-payments-pricing
[tax-codes]: https://docs.stripe.com/tax/tax-codes

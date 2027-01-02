# First revenue: from no revenue to the first paying customer, January 2027

Research session, 2026-12-18, for Zach's "I want to move towards monetization starting in jan" (2026-12-18). Every
web source below was read on **2026-12-18** unless a line says otherwise. This is a plan, not legal or tax advice:
the [short list](#confirm-with-a-professional) at the end says where Zach should check with a professional.

> **Changed (Zach):** the offer goes out on day 7, not day 14 (2026-12-23), and each organizer has 14 days from when it
> first appears to them (2027-01-01). The current steps and dates are in the
> [January runbook](../revenue/january-runbook.md); the text below is as written.

**The plan in one paragraph.** Keep early access free and keep the test as it is. On day 14 of each early-access
account that has entered a real client purchase (the same window as Tallybin's pass mark), offer that organizer a
**founding-member year at $99, paid once, with no auto-renewal**, through a Stripe **Payment Link** that Zach makes
in the Dashboard with **Managed Payments** on. No code, no production deploy and no new account type are needed for
the first dollar; Stripe, as merchant of record, collects and remits any sales tax. Zach sells as a **sole
proprietor** for now. His total time in January is about **2½ hours**, most of it activating Stripe live mode. The
first dollar is likely in late January or February, and it may not come at all from the first 30 contacts: that is
an answer too.

## Where things stand

- No app has charged anyone. Tallybin gets a working first version before outreach; early access is free,
  invite-only accounts on `preview`, and isn't a launch. Launch approval applies at `production` **or when an app
  charges money** ([`decisions.md`](../decisions.md), 2026-12-18).
- Tallybin's pass mark is use-based: at least 2 organizers enter a real client purchase within 14 days of their
  account, and at least 2 replies describe the problem
  ([test plan](../tests/2026-12-organizer-ledger-test-plan.md#first-version-prediction-and-pass-mark-set-by-zach-2026-12-18)).
  The prediction for the first 30 contacts: about 6 replies, 3 accounts, 2 users with a real entry.
- Sends can't start before **Tuesday 2027-01-05** (Form 1583 pending, mailbox warming up; [queue](../zach-queue.md)
  A1, A2). Gate 1 is an event, about Apr 20 at the earliest ([`plan.md`](../plan.md)).
- Already decided: **Stripe Managed Payments** for every digital app that takes real payments, with tax code
  `txcd_10103001` for software bought by a business (Zach, 2026-12-05). Agent runs move from the Max plan back to the
  API at **$200 of real revenue in one calendar month** (Zach, 2026-12-18).
- **What the template can sell today** (`gebs2180/app-template`, read with `gh` on 2026-12-18):
  - `app/lib/payments.server.ts` creates Checkout Sessions in `mode: "payment"` only: one-time purchases, built from
    `price_data` in `app/lib/products.ts`, with `managed_payments` set on every session. There is **no subscription
    support**: no recurring prices, no `customer.subscription.*` events, no billing portal.
  - The webhook handles checkout, full refunds and lost disputes, and revokes access on both
    (`app/lib/stripe-events.ts`).
  - `app/lib/config.server.ts` refuses a live key unless `APP_ENV` is `production` **and** `STRIPE_ALLOW_LIVE_KEYS`
    is `true`. So in-app checkout with real money needs the production environment.
  - Tallybin's `wrangler.jsonc` has `CHECKOUT_ENABLED: "false"` in every environment, and its production D1 database
    doesn't exist yet (`"database_id": "REPLACE_WITH_PRODUCTION_DATABASE_ID"`). Tallybin has no terms page.

## 1. When to ask for money

### The options

| Option | For | Against |
|---|---|---|
| **A. Paid from day one** (card before first use, or a card-required trial) | Card-required trials convert far better once started: First Page Sage puts opt-out trials at 48.8% against 18.2% for opt-in ([Userpilot, citing First Page Sage and ChartMogul](https://userpilot.com/blog/free-trial-conversion-rate/)); Baremetrics gives 50–60% against about 25% ([Baremetrics](https://baremetrics.com/blog/trial-conversion-rate-metrics-explained)). | Fewer people start at all, and the test is tiny: about 3 accounts expected from 30 contacts. A card wall would leave nothing to read for the use-based pass mark. It also needs production, live keys and in-app checkout before Jan 5, and contradicts the decided "free early access". |
| **B. After the pass mark is read for the whole test** | Clean test result first. | Waits for the last of the first 30 accounts to reach day 14, likely mid-February, then a decision, then an offer. Early users who would have paid in week 3 cool off. |
| **C. Per account, on day 14, to users who entered a real purchase** (recommended) | The ask comes at the moment each user has shown use, on the same 14-day clock as the pass mark, so it adds no new waiting. It doesn't touch the test: the pass mark counts entries, not payments. Asking a user who has used it is the strongest evidence the lab can collect. | A payment offer could make a user stop entering data. Low risk: the offer goes out only after day 14, when that user's pass-mark window has closed. |

### Recommendation: option C, as a founding-member year

> **Changed 2026-12-21 (Zach):** there is no fixed end date. Early access stays free until the paywall ships, and the
> paid 12 months start then. This replaces 2027-03-31 below ([`decisions.md`](../decisions.md)).

- **Who gets the offer:** an early-access account that has entered at least one real client purchase, on day 14 of
  the account (or the next business day). Users who never entered anything get no offer, only the usual follow-up.
- **What it says:** early access stays free until a date Zach picks (suggested **2027-03-31**); founding members pay
  $99 once for 12 months from that date, and keep that price for as long as they renew. No card is stored for later,
  nothing renews by itself, and a renewal is an email a month before the year ends.
- **Why paid once, not a subscription:**
  - It is what the template and Payment Links already do. A subscription would mean new template work (recurring
    prices, subscription events, cancellation) before anyone has paid, and Stripe Billing adds 0.7% of subscription
    volume ([Stripe pricing](https://stripe.com/pricing)).
  - Nothing auto-renews, so there is no negative-option exposure. The FTC's 2024 click-to-cancel rule was vacated
    and the FTC restarted rulemaking with an advance notice in March 2026
    ([FTC rule page](https://www.ftc.gov/legal-library/browse/rules/negative-option-rule),
    [FTC press release, 2026-03-11](https://www.ftc.gov/news-events/news/press-releases/2026/03/ftc-seeks-public-comment-response-advance-notice-proposed-rulemaking-regarding-negative-option)),
    and it still brings hard-to-cancel cases under existing law
    ([Rocket Money action, 2026-12-10](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-states-take-action-against-rocket-money-over-deceptive-savings-claims-hard-cancel-subscriptions)).
    No general Ohio automatic-renewal statute turned up in a search (the Ohio Attorney General's
    [business guide](https://ohioattorneygeneral.gov/Files/Publications-Files/Publications-for-Business/Complying-With-Ohio-Consumer-Law-A-Guide-for-Busin),
    a download, points to the Consumer Sales Practices Act instead); a one-time payment makes the question moot.
  - The first payment is $99, not $12, and fixed fees weigh less (see [price](#2-price)).
- **Where it's sent:** as a reply from the Workspace mailbox, drafted by a session and sent by Zach, like every other
  note (queue A5). The ops agent never sends it: it is about money.

### What counts as "first revenue"

Decided here (main session can overturn): **a live-mode payment through Stripe, for an app's own product, from a
buyer who isn't Zach or someone he knows personally, that isn't refunded within the refund window (30 days).** It
counts on the payment date, marked "provisional" in [`metrics.md`](../metrics.md) until the window closes. Test-mode
payments, payments by friends and family, and a payment refunded in the window don't count. This matches the existing
metric "live apps with at least one real (not test-mode) payment".

## 2. Price

### What organizers pay for nearby tools today

All read 2026-12-18 on each vendor's pricing page; promotional prices noted.

| Tool | What it does for an organizer | Price |
|---|---|---|
| [Project 2 Payment](https://project2payment.com/pricing/) | Estimates and invoices, built for organizers | $20 a month, unlimited users; 30-day free trial |
| [Dubsado](https://www.dubsado.com/pricing) | Client CRM and invoices | Starter $335 a year, Premier $525 a year; 21-day trial |
| [HoneyBook](https://www.honeybook.com/pricing) | Client CRM and invoices | Starter from $29 a month billed yearly; Essentials and Premium higher (the page's monthly and yearly labels are unclear) |
| [QuoteIQ](https://myquoteiq.com/pricing/) | Field-service CRM with a home-organization edition | Essentials $29.99 a month (1 user) up to Elite $299.99; 14-day trial |
| [Shoeboxed](https://www.shoeboxed.com/pricing/) | Receipt scanning and expense records | Starter $9 a month or **$97 a year**; Pro $29 a month or $297 a year |
| [QuickBooks Online](https://quickbooks.intuit.com/pricing/) | Bookkeeping; one organizing firm tracks stock in it | Simple Start $38 a month list ($19 for 3 months on promotion) |
| [Sortly](https://www.sortly.com/pricing/) | Inventory app organizers mention using | Free tier; Advanced $49 a month list, $288 for the first year on promotion |
| Scanlily | Home-inventory app organizers mention using | Pro $9 a month, Ultra $35 (from Scanlily's own [plans article](https://www.scanlily.com/pricing); the pricing table itself wasn't read) |

StashDog, cited in Tallybin's brief at $4.99, now redirects to a domain-sale page, so it is left out. Three patterns
hold across the list: organizer-specific admin tools sit at **$20–$40 a month**; general receipt and inventory tools
start at **$9**; and annual plans are sold as "two months free" (Dubsado, HoneyBook, QuoteIQ, Scanlily).

### Recommendation

- **List price: $12 a month or $120 a year**, the brief's guess, now backed by the table: under Project 2 Payment's
  $20, above the $9 receipt and inventory tools, and the year at "two months free" like the rest of the market. The
  list price is shown on the page but isn't sold until the app is in production.
- **Founding-member price: $99 a year, paid once**, kept at renewal for as long as they stay. About $8.25 a month,
  close to Shoeboxed Starter's $97 a year, a tool organizers will see as similar.
- **One plan, one user, no tiers.** A team plan waits for a team that asks.
- **Tax on top.** Prices are shown before tax; Stripe adds any sales tax at checkout (see section 3).

What Stripe keeps, with Managed Payments on, a US card and no tax: 2.9% + $0.30 processing
([Stripe pricing](https://stripe.com/pricing)) plus 3.5% on the full amount including tax
([Stripe support](https://support.stripe.com/questions/managed-payments-pricing)).

| Sale | Stripe keeps | Net to Zach | Share kept by Stripe |
|---|---|---|---|
| $99 founding year | $6.64 | $92.36 | 6.7% |
| $120 list year | $7.98 | $112.02 | 6.7% |
| $12 list month | $1.07 | $10.93 | 8.9% |

Stripe doesn't return its fees on a refund ([Stripe support](https://support.stripe.com/questions/understanding-fees-for-refunded-payments)),
and a dispute costs a further $15 under Managed Payments (same pricing page).

## 3. What must be true before charging

| # | Item | What it takes | Whose step | Zach's time |
|---|---|---|---|---|
| 1 | **Stripe live mode** | Activate the lab's Stripe account: business type, personal details, bank account for payouts, public business name, website, support email (`support@autoshed.app`) and statement descriptor. Use the lab's own account, never Rawmark's or Combpatible's. | **Zach** (account, money). A session prepares the field-by-field checklist. | 30–45 min |
| 2 | **Managed Payments on** | Turn it on in Dashboard settings; Stripe runs an eligibility review whose length isn't published; confirm the refund setting (eligible requests are auto-approved by default) | **Zach** | 10 min, plus waiting |
| 3 | **Legal entity** | Sole proprietor: nothing to file. LLC: Articles of Organization, an EIN, a business bank account, and the Stripe business type changed | **Zach** (legal). Recommendation below. | 0 now |
| 4 | **Ohio sales tax** | Handled by Stripe as merchant of record while Managed Payments is on | **Zach** confirms with a professional once (below); nothing to file | 0 |
| 5 | **Terms, refunds, privacy** | A short terms page with the refund rule, and Stripe named on the privacy note | **Session drafts; Zach approves** (legal) | 15 min to read |
| 6 | **The sale itself** | A Payment Link, not in-app checkout, for the founding year | **Zach** makes it (money); a session writes the exact settings | 10 min |
| 7 | **Launch approval** | Charging money is a launch by the 2026-12-18 rule, even on `preview` | **Zach** | 5 min |
| 8 | **Production deploy** | Not needed for the Payment Link path. Needed before in-app checkout or a paywall | **Zach** applies and deploys; a session prepares | 0 in January |
| 9 | **Support** | The 2-business-day promise already covers paying users; billing and refund mail goes to Zach | **Zach** answers until the ops agent; money stays his after it | minutes a week |

### Stripe live mode (items 1, 2)

- A US sole proprietor can activate with a Social Security number and no EIN: Stripe collects the personal tax ID
  (SSN or ITIN) for the business types individual, sole proprietor and single-member LLC
  ([Stripe support](https://support.stripe.com/questions/business-rep-owner-tax-id-requirements-for-us-companies-sole-proprietorship-accounts),
  [sole proprietor without an EIN](https://support.stripe.com/questions/signing-up-for-stripe-as-a-sole-proprietor-without-employer-id-number)).
- Verification asks for "information about your business, product, and relationship to the business", plus public
  details customers see: business name, website, support email, phone, address and the statement descriptor. The
  business country can't be changed once live
  ([activate your account](https://docs.stripe.com/get-started/account/activate)). The descriptor is 5–22 Latin
  characters and must reflect the business name
  ([statement descriptors](https://docs.stripe.com/get-started/account/statement-descriptors)); with Managed Payments
  the card statement reads `LINK.COM*` plus the descriptor (Zach's 2026-12-05 research). Suggested descriptor:
  `AUTOSHED TALLYBIN`.
- **The phone and address are public.** Use the iPostal1 mailbox address once Form 1583 is approved (queue A1), not
  the home address, and a number Zach is happy to show.
- First payout "typically" completes 7–14 days after the first live payment
  ([payouts](https://docs.stripe.com/payouts)). Payouts don't gate "first revenue".
- Managed Payments works with Payment Links as well as Checkout. It is chosen per link when the link is created and
  can't be added to an existing link or removed later. Access depends on an eligibility review that considers
  "business type and geography"; the product must be a fully automated digital product with an eligible tax code
  ([how it works](https://docs.stripe.com/payments/managed-payments/how-it-works),
  [Payment Links](https://docs.stripe.com/payments/managed-payments/use-payment-links),
  [eligibility](https://docs.stripe.com/payments/managed-payments/eligibility)). Tallybin qualifies as business SaaS.
- A Payment Link can be limited to a number of payments, after which it switches off by itself
  ([customize Payment Links](https://docs.stripe.com/payment-links/customize)). Set **20**: enough for the whole
  list, and a cap on how many people can pay for something still on `preview`.

### Legal entity (item 3)

| | Sole proprietor | Ohio LLC |
|---|---|---|
| Filing | None | Articles of Organization, **$99** ([Ohio Legislative Service Commission fee table](https://lsc.ohio.gov/assets/organizations/legislative-service-commission/files/2021-state-agency-fees-sos.pdf), a PDF cited from search; several guides agree, e.g. [NerdWallet](https://www.nerdwallet.com/article/small-business/llc-ohio)) |
| Time | None | Commonly 1–7 business days online; paid expedite to 2 business days, 1 business day or 4 hours ([Ohio Adm.Code 111:1-2-01](https://codes.ohio.gov/ohio-administrative-code/rule-111:1-2-01)) |
| EIN | Optional (Stripe takes an SSN) | Needed for the bank account; free and issued "immediately online" ([IRS](https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number), page updated 2026-10-16) |
| Other steps | A trade-name filing if selling as "Autoshed" may be wise: reported as $39 on Form 534A ([NerdWallet](https://www.nerdwallet.com/article/small-business/llc-ohio)); the Secretary of State's site refuses automated reading, so this fee is unverified | A business bank account; Stripe re-verification as an LLC |
| Liability | Personal | Separated, if the money and accounts are kept apart |
| Zach's time | 0 | About 2–4 hours across the steps |

The Ohio Commercial Activity Tax doesn't bite at this size: the exclusion is $6 million of gross receipts from 2025
and the annual minimum tax ended in 2024 (Ohio Department of Taxation information release
[CAT 2023-01](https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/commercial_activities/information_releases/CAT_2023-01_info_release.pdf),
a PDF cited from search).

**Recommendation: sole proprietor for the first dollar; revisit an LLC** at the first of: $200 of revenue in a
month, a second paid app, or a contract someone else asks Zach to sign (Counterlot's shop terms, queue C10). An LLC
before the first dollar costs hours and $99 to protect revenue that doesn't exist yet. Stripe allows changing the
business type later, though the payout bank account and tax ID change with it.

### Ohio sales tax (item 4)

- Ohio taxes "automatic data processing, computer services, or electronic information services" when provided "for
  use in business" ([R.C. 5739.01(B)(3)(e)](https://codes.ohio.gov/ohio-revised-code/section-5739.01), effective
  2025-09-30). The Department of Taxation's rule says the same, includes "providing access to database information",
  and says sellers of these services for business use must be licensed
  ([Ohio Adm.Code 5703-9-46](https://codes.ohio.gov/ohio-administrative-code/rule-5703-9-46)). Tallybin is sold to
  businesses for business use, so a sale to an Ohio organizer is likely taxable. Consumer use isn't in that
  division.
- **With Managed Payments, Stripe (Sold through Link) is the merchant of record** (corrected 2026-12-20: Stripe's
  [service terms](https://stripe.com/legal/managed-payments), section 2.1, say it "is not the seller of record"; the
  user is the seller, which bears on the vendor's-license question below) and is "directly responsible for registering,
  collecting, filing, and remitting sales tax" ([how it works](https://docs.stripe.com/payments/managed-payments/how-it-works),
  [Payment Links](https://docs.stripe.com/payments/managed-payments/use-payment-links)). Stripe computes the
  state and county rate at checkout, so this plan doesn't state a rate.
- **Inference to confirm:** because Stripe, not Zach, makes the taxable sale, Zach needs no Ohio vendor's license
  for these sales. That is the one tax question for a professional.
- Without Managed Payments, Zach would register in Ohio for business SaaS, and Stripe Tax doesn't monitor the home
  state's threshold ([Stripe Tax monitoring](https://docs.stripe.com/tax/monitoring)); the 2026-12-05 decision
  already avoids that.
- Income tax on the profit is Zach's as usual, on his own return as a sole proprietor.

### Terms, refunds and privacy (item 5)

A session drafts, Zach approves (legal), before the first offer:

- **Terms page** on `tallybin.autoshed.app/terms`: who runs it (Zach, as Autoshed), what the founding year buys,
  early access "as is" while it's new, the 2-business-day support promise, data export and deletion (already built
  in template addition 3), and the refund rule.
- **Refunds: full refund on request within 30 days, no questions.** Stripe may refund Managed Payments sales within
  60 days whatever the seller's policy (Zach's 2026-12-05 research of the
  [Managed Payments terms](https://stripe.com/legal/managed-payments)), so a generous rule costs little more and is
  easy to state. After 30 days: pro-rata on request if the app is shut down, which the teardown notice rule (a
  promise to users, still Zach's, queue G9) must match.
- **Privacy note:** name Stripe (as Link) as the payment processor and merchant of record. Tallybin never sees card
  details: the Payment Link is Stripe's page.

### Production and launch (items 7, 8)

The first sale doesn't need `production`. The Payment Link is Stripe's page; paying users keep using the same
`preview` account. Zach's launch approval is still needed, because the 2026-12-18 rule makes charging money a launch
wherever the app runs. Production (a production D1 database, live keys, `CHECKOUT_ENABLED`, a paywall that checks
`hasPaidPurchase`) belongs to the "Grow" step after Zach's build decision, and is planned for February below.

**Risk named plainly:** paying users' data sits in the `preview` database. It already holds real early-access data,
it is backed up the same way, and the app is the same code, so the risk is the name, not the data. Before anyone
pays, the restore drill (queue G5) should have run once.

## 4. The fastest legitimate path, dated from Saturday 2027-01-02

Zach's minutes are in bold. Everything else is a session or the main session.

| When | Step | Who | Zach |
|---|---|---|---|
| Dec 21 – Jan 1 | Sessions draft: the Stripe activation checklist (each field, what to enter, which address and phone); the Payment Link settings; the terms page and refund wording; the privacy-note diff; the founding-offer reply text; the `metrics.md` additions in section 5 | Sessions, main session | 0 |
| **Sun Jan 3** | Weekly sitting: answer the [Decisions for Zach](#decisions-for-zach) below | Zach | **15 min** |
| Mon Jan 4 – Fri Jan 8 | Activate Stripe live mode as a sole proprietor and turn on Managed Payments, so the eligibility review runs while outreach starts | Zach | **45 min** |
| Tue Jan 5 → | Tallybin sends start once Form 1583 is approved (A1, A2); invite links go out in replies and follow-up 1 | Zach sends, sessions draft | (already counted in the test) |
| Jan 8 – 15 | First early-access accounts. Main session watches admin counts for the first real entry | Main session | 0 |
| **Sun Jan 3** (moved from Jan 10, 2026-12-21) | Read and approve the terms page, refund rule and privacy diff; a session merges; `preview` redeploys by CI on merge, or by Zach's usual command (G13) until that is live | Zach | **20 min** |
| Fri Jan 15 | Gate 1 progress check (the gate itself is about Apr 20 at the earliest) | — | — |
| **Sun Jan 17** | Launch approval for "charge through a Payment Link on `preview`"; make the Payment Link ($99, Managed Payments on, limit 20, tax code business SaaS, confirmation message pointing to the terms) and send its URL to the main session | Zach | **15 min** |
| From about Jan 22 | Each account that entered a real purchase reaches day 14: the main session drafts the founding offer in the Workspace mailbox; Zach sends it | Main session drafts; Zach sends | **2 min each** |
| Weekly | Zach reads the Stripe payments list and gives the main session one line: payments, refunds, cash in. The main session matches each payer to an account by email and updates `metrics.md` | Zach, main session | **5 min a week** |
| Late Jan – Feb | **First dollar**, if any active user takes the offer | — | — |
| Feb, after a payment and Zach's grow decision | Production for Tallybin: production database by Terraform, live keys, in-app checkout and the paywall from the template, then founding members carried over by email. Prepared by a build session; applied and deployed by Zach | Build session, Zach | about 1 hour, in February |

**Zach's January total: about 2½ hours** (15 + 45 + 20 + 15 minutes, plus a few offers at 2 minutes and 5 minutes a
week). An optional hour with an accountant (below) would bring it to 3½.

**What to expect.** The prediction gives 2 active users from the first 30 contacts. At the 18–25% to 50–60% trial
conversion range above, that is 0.4 to 1.2 payers from the first 30, and roughly 1.5 to 4 from the full list of 100
to 120. One paying customer by the end of February is a fair target; none is possible and would be worth knowing.

**What could make it faster:** offering the founding year in the same reply as the invite link (option A-lite, paying
before use). It shortens the path by two weeks but asks for money before any use, and the test would read sign-ups
against a paywall. Not recommended for Tallybin; worth trying on the next app if Tallybin's users pay readily.

**What could make it slower:** Form 1583 (every send waits on it), the Managed Payments eligibility review (start it
the week of Jan 4), and Stripe asking for more verification.

## 5. What to measure

Add to [`metrics.md`](../metrics.md) (decided here; main session can overturn), in the PR that records the first
offer:

- **A "Revenue" section, one row per app:**

  | App | Price | Offers made | Paid | Offer-to-paid | Refunded | Cash in this month (USD) | Cash in to date (USD) | Paying customers | Monthly equivalent (USD) |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

  - **Offers made:** accounts sent the founding offer (day 14, with a real entry).
  - **Offer-to-paid (the trial-to-paid rate):** accounts that paid within 14 days of the offer, divided by offers
    made. The free early access is the trial, but only active users get an offer, so this is not comparable with
    published opt-in trial rates, which count every sign-up. Report the funnel too: contacted → account → real entry
    → offered → paid.
  - **Cash in:** live-mode payments minus refunds, before Stripe's fees; Stripe's fees in a note. Provisional until
    the 30-day refund window closes.
  - **Monthly equivalent:** a $99 year counts as $8.25 a month. Reported beside cash, never instead of it.
- **Revenue per app:** cash in to date per app, and the existing "share of apps with any revenue" (`n of m`), now
  counted with the definition of first revenue in section 1.
- **The weekly row** (weak points 8) already has "cash out"; add **"cash in"** beside it.
- Source of the numbers: Zach's weekly line from the Stripe Dashboard (sessions never hold a Stripe key) and the
  admin page's counts. When production and the webhook carry payments, the `purchase` table replaces Zach's line.

## 6. Gate check

`plan.md` says don't build automation for a later phase early; money, accounts, legal and launch are always Zach's.

| Part of this plan | Conflict? | How it stays inside the rules |
|---|---|---|
| Founding offer by email, Payment Link by hand | No | Nothing automated. Zach makes the link and sends each offer; sessions draft. |
| Stripe live mode, Managed Payments, the entity, terms | No | All Zach's steps; sessions only write checklists and drafts. |
| Charging while on `preview` | No, with approval | The 2026-12-18 rule makes it a launch: Zach's launch approval is its own decision below. |
| Production, in-app checkout, paywall | Would be, in January | Left out of January. It is the "Grow" step after Zach's build decision, planned for February, and still built by sessions and deployed by Zach, not by agents. |
| Subscription billing in the template, dunning, a billing portal | Would be | Not built. Revisited only when a paid app needs renewals, after Gate 1. |
| The ops agent answering billing mail | Would be | Not built (Hosting autonomy step 3), and money stays Zach's even then. |
| Moving agent runs back to the API at $200 a month | Possible early trigger | An annual payment lands as cash in one month: two founding years and a bit already pass $200. Whether that counts is Zach's call (below). |
| Gate 1 | No | The pass mark counts entries, not payments, and the offer goes out only after a user's 14-day window closes. Payments are recorded beside the result, not in it. |

## Confirm with a professional

Short on purpose; one hour with an Ohio accountant covers all three:

1. With Managed Payments as merchant of record, does Zach need an Ohio vendor's license or any Ohio sales-tax filing
   for Tallybin's sales to Ohio businesses?
2. Sole proprietor now and an LLC later: any reason to form the LLC before the first sale, and is a trade-name filing
   for "Autoshed" needed?
3. How to report Stripe income and fees on a sole proprietor's return (and whether Stripe issues a 1099-K at this
   volume, since Link is the seller).

## Decided here (main session can overturn)

- The definition of first revenue (section 1).
- Who gets the offer: accounts with a real entry, on day 14; no offer to inactive accounts.
- The Payment Link payment limit of 20, and the suggested descriptor `AUTOSHED TALLYBIN`
  (now `AUTOSHED BOWERKEEP`, after the 2026-12-21 rename).
- Payers matched to accounts by email, by the main session, from Zach's weekly line.
- The `metrics.md` additions in section 5, and counting a $99 year as $8.25 a month beside cash.
- One plan, one user, no tiers.

These need recording in [`decisions.md`](../decisions.md); this PR adds only this file and one queue line, so the main
session records them when it reads this.

## Decisions for Zach

Only calls the rules keep his. Each has a recommendation; one sitting covers them all (about 15 minutes).

1. **Entity:** sell as a sole proprietor now; revisit an Ohio LLC at $200 a month, a second paid app or a contract to
   sign. *Recommended: yes.*
2. **Stripe:** activate the lab's own Stripe account in live mode (sole proprietor, SSN, the postal mailbox address
   once A1 clears) and turn on Managed Payments the week of Jan 4. *Recommended: yes.*
3. **Price:** list $12 a month or $120 a year; founding members $99 a year, paid once, no auto-renewal, kept at
   renewal. *Recommended: yes.*
4. **When to ask:** offer the founding year on day 14 to each account that entered a real purchase; early access stays
   free until 2027-03-31. *Recommended: yes, option C.*
5. **Launch approval:** charging through a Payment Link while Tallybin stays on `preview`, capped at 20 payments,
   with production planned for February after a payment and your grow decision. *Recommended: yes, given on Jan 17
   once the terms page is live.*
6. **Terms and refunds:** a short terms page and a 30-day full refund on request, drafted by a session for your read
   on Jan 10. *Recommended: yes.*
7. **The $200 rule:** count annual payments at one-twelfth a month toward the "$200 of real revenue in one calendar
   month" that moves agent runs back to the API, so two founding years don't trigger it. *Recommended: yes.*
8. **Accountant:** one hour with an Ohio accountant on the three questions above, before the first sale.
   *Recommended: yes, if it can be booked by mid-January; otherwise before the second paid app.*

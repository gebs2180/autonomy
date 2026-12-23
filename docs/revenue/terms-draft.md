# Bowerkeep terms and privacy: draft for the founding-member year

> **Draft for Zach's approval (legal). Not live.** Prepared 2026-12-20 for item 5 of the
> [first-revenue plan](../research/2027-01-first-revenue-plan.md#terms-refunds-and-privacy-item-5), for his read
> before the first sends ([queue](../zach-queue.md#this-sitting) D13): the first invites go out days
> later, and nobody should join on terms about to change. It builds on Bowerkeep's current `/terms` and `/privacy`
> (`gebs2180/tallybin` `main`, `56b5f75`, both "Last changed December 19, 2026"), whose wording is already waiting
> for his approval (`decisions.md`, 2026-12-19). It doesn't fork them: approving this approves those pages with these
> changes. Once approved, a Bowerkeep build session puts the text into `app/routes/terms.tsx` and
> `app/routes/privacy.tsx` and updates their content tests; CI deploys `preview` on merge.

Plain English, no legal claims beyond what the lab does. Marks: **[Professional]** means worth a lawyer's or
accountant's look; **[Zach]** means a choice only he can make. Stripe facts cite pages [read on 2026-12-20](#sources).

## The open questions this answers

From the 2026-12-19 entries in `decisions.md` and the operations review (`reviews/2026-12-14-live-app-ops.md`,
section 8):

1. **30 days' notice before Bowerkeep stops.** Kept as it is, and tied to the refund rule: a founding member whose year
   is cut short gets the unused months back (point 7).
2. **Who is the business behind it.** The draft says "Autoshed, run by one developer". **[Zach]** Whether the live
   page also gives your legal name and the postal mailbox address. They aren't written here because this repo is
   public. Stripe's receipts already show the public business name and support address
   ([activate][activate]).
3. **US only.** The operations review suggested saying the service is offered in the US. Managed Payments sells to
   buyers in more than 195 countries and territories ([eligibility][mp-elig]), so the page should say who it's for.
   Draft: point 1. **[Zach]** Keep or drop.
4. **The 15-character password minimum** isn't terms wording; it stays a separate open call.

## Terms: proposed text

The current six points become nine. New or changed text is in **bold** in the summary column.

| # | Current | Proposed |
|---|---|---|
| — | "The short version, for early access. Last changed December 19, 2026." | "The short version. Last changed [the date it goes live]." |
| 1 | — | **New: who runs it** |
| 2 | Early access is free | **Changed: free until Bowerkeep becomes a paid app, with 30 days' notice** |
| 3 | — | **New: the founding-member year** |
| 4 | — | **New: paying through Stripe** |
| 5 | — | **New: refunds** |
| 6 | It's new and may break | Unchanged |
| 7 | We may end early access | **Changed: notice, and refunds if we stop** |
| 8 | Your data is yours | Unchanged |
| 9 | Enter only what you need; questions | Unchanged, questions folded in |

The full text, as it would read on the page:

> **Terms**
>
> The short version. Last changed [date].
>
> 1. **Who runs it.** Bowerkeep is made by Autoshed, run by one developer in Ohio, for organizing businesses in the
>    United States.
> 2. **Early access is free until Bowerkeep becomes a paid app.** We'll email you at least 30 days before that day.
>    There's nothing to pay to use it until then, and no card is asked for. Nothing is ever charged unless you choose
>    to pay.
> 3. **The founding-member year.** If we offer it to you, you can pay $99, once, plus any sales tax, for 12
>    months of Bowerkeep. The 12 months start on the day it becomes a paid app, not the day you pay. It doesn't
>    renew by itself and no card is kept for later. A month before it
>    ends, we email you the price to renew; founding members keep the $99 price for as long as they renew each year.
> 4. **Paying.** Payment is taken on Stripe's checkout page. Sold through Link, a Stripe company, is the merchant of
>    record: it charges your card, works out and collects any sales tax, and emails your receipt, under its own
>    customer terms shown at checkout. Your card statement shows `LINK.COM* AUTOSHED BOWERKEEP`. We never see your
>    card number.
> 5. **Refunds.** Changed your mind? Email the help address within 30 days of paying and we refund the full amount, no
>    questions asked. Link's own refund policy also applies, and Link may refund some requests by itself, up to 60
>    days after you pay.
> 6. **It's new and may break.** Bowerkeep is a first version, run by one developer. It comes as it is, without a
>    promise that it is always up or free of mistakes. Keep your own receipts, and check totals before you bill a
>    client.
> 7. **If we stop.** If we stop running Bowerkeep, we email you at least 30 days before, and you can download your data
>    until then. If you paid for a year that we cut short, we refund the months you didn't get. We may close an
>    account that is used to harm the service or other people.
> 8. **Your data is yours.** You can download it or delete your account at any time from your account page. The
>    privacy page says what we store. Deleting your account doesn't refund a payment by itself: ask us within the
>    30 days.
> 9. **Enter only what you need.** Nicknames for clients, names for cards, never card numbers, passwords or clients'
>    home addresses. One account is for one organizing business. Questions go to the help address at the bottom of
>    every page.

### Notes on the terms

- **Point 3, "for as long as they renew".** A promise about future prices. Decision 3 (2026-12-19) says founding
  members keep the price at renewal. **[Professional]** Whether an open-ended price promise is wise in a terms page,
  or should say "for at least the next renewal".
- **Points 2 and 3, when the year starts.** Zach, 2026-12-21: when the paywall ships, with access free until then, in
  place of the fixed 2027-03-31. The Payment Link's description and confirmation message say the same. The 30 days'
  notice is the drafter's addition, to match point 7. **[Zach]** Keep it or drop it.
- **Point 3, no latest date.** Someone could pay in January and wait months for the year to start, past the 30-day
  refund. **[Zach]** The main session suggests adding: "If it hasn't started by December 31, 2027, you can have your
  money back."
- **Point 4: merchant of record, not seller of record.** Stripe's service terms say Sold through Link, LLC is "the
  merchant of record" and "is not the seller of record": Zach, as the user, is the seller ([Managed Payments
  terms][mp-terms], section 2.1). The [first-revenue plan](../research/2027-01-first-revenue-plan.md) calls Stripe
  the seller of record in one place; this draft follows the terms. Customers see "Sold through Link", Link sends the
  receipts, and statements read `LINK.COM*` plus the descriptor ([how it works][mp-how]).
- **Points 4 and 5: Link's customer terms.** The service terms require the seller's customer agreements to include
  "all necessary disclosures and links" to Stripe's or its affiliate's customer terms, and say the seller's refund
  policy stays subject to Link's, which controls where the seller's is stricter ([Managed Payments terms][mp-terms],
  sections 3.3 and 7). Ours (30 days, no questions) sits inside Link's 60-day right; where the two differ, Link's
  applies. The live page should link Link's refund policy, which the terms link at
  `https://support.link.com/questions/sold-through-link-refunds` (not read today: check the link works before it goes
  on the page). **[Professional]** Whether these two sentences are the disclosure section 7 asks for.
- **Who pays refunds.** Zach, as the seller, is liable for the full amount of refunds and disputes, and Stripe debits
  them from the balance or bank account ([Managed Payments terms][mp-terms], section 3.3). Stripe keeps its fees on a
  refund (plan, section 2).
- **Point 5, refunds.** The 30-day, no-questions rule is decision 6 (2026-12-19). Stripe "can issue refunds within
  60 days" in certain cases ([how it works][mp-how]). With the auto-approve setting left on
  ([checklist](stripe-live-checklist.md#2-turn-on-managed-payments)), eligible requests to Link are approved without
  asking Zach.
- **Point 6, "as it is".** Plain words, not a formal warranty disclaimer. **[Professional]** Whether paid users need
  standard disclaimer and liability-limit wording, and whether a $99 cap on liability is worth adding.
- **Point 7, pro-rata refund if we stop.** From the plan. It must match the teardown notice rule, still Zach's (queue
  G9). Month-by-month is the simplest count: $8.25 for each whole month not delivered.

## Privacy: proposed changes

Two changes to `/privacy`; the rest stays as it is.

**1. "Who else handles it": add one paragraph after the Cloudflare, Resend and Sentry paragraph.**

> If you buy a founding-member year, you pay on Stripe's checkout page. Sold through Link, a Stripe company, is the
> merchant of record and handles your card and billing details under its own privacy terms; we never see your card
> number. Stripe tells us what we need to match your payment to your account: your name, email address, the amount
> and the date.

And in the existing paragraph, "Nobody else." becomes "Nobody else, apart from Stripe if you pay."

**2. A new section, "If you pay", after "If you joined the early-access list".**

> We keep a short record of each founding member, outside Bowerkeep: your email address, the date you paid, Stripe's
> reference for the payment, and when your year ends. We use it to honor your year and your price, and to answer
> questions about your payment. We keep it while your year runs and afterwards for as long as tax rules require
> records of sales.

### Notes on privacy

- **What Stripe passes on.** The fields the Dashboard shows for a Managed Payments sale weren't in the pages read
  today. The paragraph says only what the lab uses to match a payer (name, email, amount, date). If the Dashboard
  shows more, such as country or the card's last four digits, the lab still uses only those, and the sentence stays
  true. **[Zach]** Check one payment in test mode and tell the main session if the list should change.
- **Where the record lives.** `autoshed-private`, kept by the main session. When the grant script exists
  ([payment-link-settings.md](payment-link-settings.md#the-gap)), the record moves into Bowerkeep's `purchase`
  table; then this section says so, and the account download includes it.
- **How long.** **[Professional]** How long a sole proprietor must keep sales records. The draft says "as long as tax
  rules require" rather than a number nobody has checked.
- **Deleting an account** doesn't delete the payment record (it's a sales record). The new section says why.
  `USER_OWNED_TABLES` doesn't change, because the record isn't in Bowerkeep's database yet.
- **The home page's privacy note** covers the early-access form only and needs no change.

## For a professional, in one list

1. Point 3: an open-ended "keep the price for as long as you renew" promise.
2. Points 4 and 5: the disclosure of Link's customer terms and refund policy that the service terms ask for.
3. Point 6: whether paid users need formal disclaimer and liability wording.
4. Privacy: how long sales records must be kept.
5. Using "Autoshed" as a business name without a trade-name filing (also in the
   [checklist](stripe-live-checklist.md#needs-a-professionals-look)).

The accountant hour is skipped for now (Zach, 2026-12-19). Ohio's free Small Business Development Center advising is
the cheap route the decision names.

## Sources

Read on 2026-12-20 through web fetch unless marked. None shows a "last updated" date.

- Stripe: [How Managed Payments works][mp-how]
- Stripe: [Managed Payments eligibility][mp-elig]
- Stripe: [Activate your account][activate]
- Stripe: [Stripe Services Agreement, Service Terms: Stripe Managed Payments][mp-terms] (section last modified
  2026-09-28)

[mp-how]: https://docs.stripe.com/payments/managed-payments/how-it-works
[mp-elig]: https://docs.stripe.com/payments/managed-payments/eligibility
[activate]: https://docs.stripe.com/get-started/account/activate
[mp-terms]: https://stripe.com/legal/managed-payments

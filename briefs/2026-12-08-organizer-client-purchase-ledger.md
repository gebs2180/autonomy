---
id: 2026-12-08-organizer-client-purchase-ledger
scout: main-session deep check
niche: professional-organizers
status: testing
filed: 2026-12-08
---

# Professional organizers lose track of the product they buy for each client, what it cost and what to return

## Problem

Residential organizers buy bins, shelving and other product for clients, often from several stores and before the
client has agreed to all of it. They then have to remember what was bought for whom, what it cost, which card paid,
and what still has to go back, sometimes after the job ends. The cost is the organizer's money and time: returns
credited to the wrong card, product carried back to the store, and receipts matched by hand. No source puts a number on
it.

Built from [`docs/research/niches/professional-organizers.md`](../docs/research/niches/professional-organizers.md),
gap 1 and its `## Deep check (2026-12-08)`. Reddit wasn't read (see `docs/scout-brief.md`).

## Evidence

Pages re-read on 2026-12-08. The three podcast episodes show a month and day but no year; their footer says 2026.

| Source | Date | What it shows |
|---|---|---|
| <https://proorganizerstudio.com/podcast/227-wellness-for-professional-organizers-on-jobs> | date not shown (© 2026) | An organizer on a coaching call, about product bought ahead: "I would forget what was in there and how much I paid". Organizers on the call log purchases in the Notes app, Google Keep, Sortly and Scanlily. |
| <https://proorganizerstudio.com/podcast/249-container-store-sold-professional-organizers-supplies> | date not shown (© 2026) | A host on members' trouble with store returns: "money going back on the wrong card". |
| <https://proorganizerstudio.com/podcast/256-hiring-a-teenager-for-your-professional-organizing-business> | date not shown (© 2026) | A team owner whose client backed out: "go pick up all $2,000 worth of product, return it all". |
| <https://the-orderly-space.squarespace.com/blog-archive/how-we-handle-inventory-at-the-orderly-space> | date not shown (© 2020–2025) | An organizing firm built its own system: "we created simple spreadsheets of all the frequently used items". |
| <https://www.theorderlyspace.com/blog-archive/running-your-own-organizing-business> | date not shown (© 2020–2025) | The same firm tracks stock in QuickBooks and gives each client an itemized list of what went in. |
| <https://yourorganizingbusiness.com/shopping-research/> | 2025-10-02 (comment 2025-10-06) | A reader comment, not the author: marking up product would create "a bookkeeping nightmare". About markup, not lost receipts. |

**How often does it come up?** Rarely, in public. The pain is voiced in one outlet only: three speakers on one
coach-run podcast. The Orderly Space shows an organizer building a fix (spreadsheets, then QuickBooks), and other
operator pages show the practice (reimbursed at cost, keep receipts, return the extra) without calling it a pain. No
search volume or thread count was found. Nobody in this buyer group was found asking for a tool or paying for one. That
is why the deep check said hold, and why this test exists.

## Who pays

- **Buyer:** a residential professional organizer, solo or with a small team, who buys product for clients on their
  own card and bills it back.
- **What they pay for it now:** time, and notes apps or general inventory apps (Episode 227). Organizers already pay
  for admin tools: [Project 2 Payment](https://project2payment.com/pricing/) at $20 a month for estimates and
  invoices, Dubsado and HoneyBook for CRM. None tracks product bought for each client, its receipts and its returns.
- **Price guess:** subscription, $12 a month. It sits between the client-inventory apps organizers use (Scanlily Pro
  $8.99, StashDog Plus $4.99) and Project 2 Payment's $20, per the deep check. Nothing shows an organizer paying for
  this job, so it is a guess.

## Revenue potential

- **Niche buyers:** NAPO, "approximately 3,500 members" per the
  [NAPO-St. Louis FAQ](https://napostlouis.wildapricot.org/faq). NAPO's own undated getting-started PDF says about
  4,000; the lower figure is used.
- **Share with this problem:** 50%, a guess. Residential organizers buy product for clients; productivity consultants
  and business organizers mostly don't. No survey was found.
- **App buyers:** 3,500 × 50% = 1,750.
- **Price:** $12 a month.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 8 | $96 | $1,152 |
| Medium | 2% | 35 | $420 | $5,040 |
| High | 5% | 87 | $1,044 | $12,528 |

## What exists today

| Option | What it does | Where it falls short for this buyer |
|---|---|---|
| Notes app, Google Keep, Sortly, Scanlily | Organizers log purchases in them (Episode 227). | General notes or inventory tools: no client, card or return fields. |
| [Project 2 Payment](https://project2payment.com/get-organized/) | Estimates, invoices, deposits for organizers; $20 a month. | Its organizer page lists customers, estimates, invoices and payments; nothing on expenses, receipts or returns. |
| [QuoteIQ Elite](https://myquoteiq.com/home-organization-business-crm/) | Home-organization CRM; inventory of the organizer's own stock; $299.99 a month. | Tracks the organizer's stock, not client purchases or returns, and costs far more. |
| Spreadsheets and QuickBooks | [The Orderly Space](https://the-orderly-space.squarespace.com/blog-archive/how-we-handle-inventory-at-the-orderly-space) built its own. | Works for a firm with an inventory manager; needs upkeep. |

**Who already builds here:**

- **Free or hobbyist tools:** none found for the business side. Free tiers of client home-inventory apps
  (Everspruce, Bins & Boxes, Scanlily) do a different job.
- **Funded industry software:** Project 2 Payment ($20), Dubsado ($335–525 a year), HoneyBook ($29–109 a month) and
  QuoteIQ ($29.99–299.99) cover invoices and CRM; none ties a purchase to a client and a return to a card.

**New entrants:**

- **Count:** 0 for organizers since 2024-12, across the first pass and the deep check.
- **Who built them:** the only organizer-built system found is The Orderly Space's spreadsheets (date not shown).
  General receipt and return trackers keep appearing, all for consumers (SpendFlow, ReturnTrack and nine GitHub repos
  created in 2026; listed in the research file). None has clients.
- **Searched:** GitHub, Product Hunt and Indie Hackers, "Project 2 Payment alternatives", App Store and Google Play,
  and forums and blogs for "spreadsheet", "I built" and AI builder names. Details and counts are in the research
  file's gap 1 and deep check.

## Smallest test

- **Headline (draft):** "Every bin you buy for a client, tracked: what, where, which card, and what goes back."
- **Page:** what the ledger does (log a purchase against a client, snap the receipt, mark what's kept and what's
  returned, see what each client owes), the planned $12 a month, and a plain note that it isn't built yet. Built from
  `gebs2180/app-template` in Phase 2, after Zach's go-ahead and a name.
- **One action:** join the early list with a business email, and answer one question: "When you buy product for a
  client, how do you keep track of what was bought, what was returned, and to which card?"
- **Traffic:** no ads. One-to-one notes to organizers at their public business email, with no link in the first note;
  the link goes to those who reply. Plan: [`docs/tests/2026-12-organizer-ledger-test-plan.md`](../docs/tests/2026-12-organizer-ledger-test-plan.md).

## Prediction

Set by Zach (2026-12-07) as proposed, before any note was sent. Never edited after this.

- **Signup rate expected:** 10% of organizers contacted join the early list (counted by contact, not by page visitor,
  because there are no ads). About 20% reply at all.
- **Visitors needed:** 30 organizers contacted, about 3 sign-ups at the expected rate. Under 20 contacted, the result
  means nothing.
- **Confidence:** low. The pain is voiced by one podcast's coaching group only, nobody was found paying for this job,
  and a cold note from a stranger draws few replies. One organizer moves the rate by over 3 points.

## Flags

- [ ] **Trademark:** uses Pokémon names, logos, card images or set art in the product or its marketing.
- [ ] **Rawmark overlap:** touches card grading, pricing or anything Rawmark already does.
- [ ] **Legal or terms of service:** scrapes a site, handles money between users, or depends on a platform's API.
- [x] **Personal data:** stores anything beyond an email address.

- **Trademark (not ticked):** no Pokémon content. The app is named **Tallybin** (Zach, 2026-12-07). The name was
  checked only by web search and RDAP, not in USPTO's own database; see the test plan's name section.
- **Rawmark overlap (not ticked):** none.
- **Legal (not ticked):** no money moves between users; the organizer records their own purchases. Store a card
  nickname ("Amex ending 1234" as typed), never card numbers. Filter F (no financial services) doesn't apply: the
  buyers are organizers, not financial firms.
- **Personal data:** clients' names and home addresses, what was bought for their homes, and receipt photos, which can
  show the organizer's card details and the client's address. The landing page itself collects only a business email
  and one free-text answer.

## Critic

Filled in by the critic only.

Scored by the critic agent, run critic-api2, 2026-12-18.

- **Score:** evidence 3, willingness to pay 3, ease of building from the template 6, risk 6.
  - Evidence: the pain is voiced in one outlet only (three Pro Organizer Studio episodes; the quotes are exact), The
    Orderly Space shows a firm tracking its own stock rather than client purchases, and the third source is a comment
    about markup; nobody asks for a tool. Episode 227 is overstated: only one speaker logs bought products (in
    Scanlily), the others use Notes, Keep and Sortly for client notes and moves.
  - Willingness to pay: Project 2 Payment ($20 a month, checked), Scanlily and StashDog are general tools not built
    for this job, so 3 at most; the $12 price is admitted to be a guess; New entrants count 0.
  - Ease: accounts, a client ledger and email are routine, but "snap the receipt" means photo upload and storage.
  - Risk: one flag, personal data: clients' names, home addresses and receipt photos that can show card digits and
    addresses; storing a card nickname is a guardrail, but nothing is said about photos. The Tallybin name was checked
    by web search and RDAP only, not USPTO.
- **Rank:** 2 of 2.
- **Verdict:** drop. Evidence 3: the pain comes from one podcast's coaching group, and nobody is shown wanting or paying
  for a tool; Zach has already chosen to test it, and the outreach result will settle it.

## Results

Filled in after the test.

- **Dates run:**
- **Visitors / signups / rate:**
- **Matched prediction?** yes | no, and by how much.
- **Decision (Zach, YYYY-MM-DD):** build | drop | retest.

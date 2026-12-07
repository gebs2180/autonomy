---
id: 2026-12-06-small-card-show-table-waitlist
scout: hand-researched, Claude Code session, 2026-12-06
niche: pokemon-collecting
status: new
filed: 2026-12-06
---

# Organizers of small, recurring card shows run dealer applications and table sales on forms and spreadsheets

## Problem

People who run small card shows (a hall, a few dozen tables, a few shows a year) take dealer applications on a generic
form, hold tables for dealers who pay, and decline or waitlist the rest by hand. The failure modes the forms
themselves guard against are unpaid or unconfirmed tables and double bookings. The cost is organizer time and empty
tables when a dealer drops out. I found no source that puts a number on either.

## Evidence

| Source | Date | What it shows |
|---|---|---|
| <https://form.jotform.com/262795990158070> | read 2026-12-05 | A US show's dealer form for a March 2027 event on a generic form builder: tables at $75 and $100; "A table is reserved only when Organizer confirms it in writing and the Vendor has paid in full"; "Organizer may decline or waitlist any application"; a follow-up email to "review the floor plan". Waitlisting is a sentence in the terms. |
| <https://sites.google.com/view/utahvalleycardexpo/vendor-faq> | read 2026-12-05 | Another show's FAQ page: "Space is limited and tables are first-come, first-served" and "Vendor table pricing will be provided during the application process". No tool named. |
| <https://cardseeker.vercel.app/blog/how-to-organise-a-trading-card-show-uk> | 2026-06-15 | A platform vendor's guide (weigh as marketing): "Spreadsheets work for small events but quickly become unwieldy"; tables "£20 to £80" in the UK; "many vendors pay on the day. Have a simple way to record who has paid." |
| <https://www.ontreasure.com/discover/best-card-show-management-software> | 2026-09-02 | A competitor's own comparison, ranking itself first (marketing): sells replacing "forms, spreadsheets, payment links" and "prevent double-booking, track unpaid balances". |
| <https://www.ontreasure.com/discover/best-vendor-management-platforms-collectible-events> | 2026-09-02 | Same author: simple registration and table sales suffice for a small local show. |

**How often does it come up?** Two real shows' own pages (one Jotform form, one site page) plus three vendor
articles. There is no count of shows. The sources that describe the pain are all sellers of the fix, so the evidence
that organizers feel it is thin.

## Who pays

- **Buyer:** the organizer of a recurring small card show who sells tables, not the big promoters.
- **What they pay for it now:** a form builder and email; other tools are said to be free (below).
- **Price guess:** $10 a month, or $5 a show. A guess; it sits below what a table brings in ($75 to $100 in the one US
  example). The weakest number in the brief, because rivals advertise free plans.

## What exists today

| Option | What it does | Where it falls short for this buyer |
|---|---|---|
| Treasure | Applications, approvals, payments, table assignment, booth maps, waitlists (its own claims). | Pricing not found. Marketing page only. |
| ShowUp | Applications, live table selection, online payments, simple ticketing; "without paying a monthly organizer subscription" (per Treasure's page). | Listed as free, so a paid rival must offer something it doesn't. |
| Seen Markets and CardSeeker | Free organizer tools (their own pages, per a search result). | Same. |
| Jotform plus a spreadsheet | What the real shows above use. | Manual waitlist, payment tracking and floor plan. |

The market already has free, purpose-built tools. The only opening is a shop-owner-sized organizer who doesn't want
to learn a platform; I found nothing showing that segment exists.

## Smallest test

- **Headline:** "Run your card show's dealer list in one page: apply, pay, waitlist, table map."
- **Page:** three steps (dealers apply, you accept or waitlist, the next dealer is notified when a table frees up),
  the planned price and a plain note that the product isn't built yet. Say "trading card shows".
- **One action:** join the waitlist with an email, plus one question: "How do you take dealer applications now?"
- **Traffic:** a small search ad on "card show vendor registration" and direct notes from Zach to organizers who
  publish forms like the one above. Spend and outreach are Zach's call. Search volume is unchecked.

## Prediction

Written before the test and never edited after it.

- **Signup rate expected:** 1.5% of visitors from the ad.
- **Visitors needed:** 400 ad visitors, about 6 signups. Under 200 the result means nothing.
- **Confidence:** low. Free competitors are named in the sources, and the organizers who would care are few.

## Flags

- [ ] **Trademark:** uses Pokémon names, logos, card images or set art in the product or its marketing.
- [ ] **Rawmark overlap:** touches card grading, pricing or anything Rawmark already does.
- [x] **Legal or terms of service:** scrapes a site, handles money between users, or depends on a platform's API.
- [x] **Personal data:** stores anything beyond an email address.

- **Trademark (not ticked):** "trading card shows" only.
- **Rawmark overlap (not ticked):** no grading, pricing or card data.
- **Legal:** the first version only records who has paid (the organizer collects outside the product), so it moves no
  money. Collecting table fees through the product would put the product between dealers and organizers. That is a
  separate decision for Zach. Counterlot: no overlap.
- **Personal data:** dealers' business names and contact details, maybe a sales-tax ID or a signed agreement; keep
  both out of the first version.

## Critic

Hand-scored by Zach (2026-12-06) in a blind calibration run; see `agents/critic.md`, Calibration.

- **Score:** evidence 1, willingness to pay 1, ease of building from the template 8, risk 6.
- **Rank:** 3 of 3.
- **Verdict:** drop. Free tools built for organizers already exist, and the only sources describing the pain are
  vendors selling a fix.
- **Critic agent, blind, old rubric:** 4 / 2 / 7 / 8, hold, rank 2. Zach's risk 6 weighed competition; under the
  agreed rubric competition scores under willingness to pay, and this brief's risk would be about 8.

## Results

Filled in after the test.

- **Dates run:**
- **Visitors / signups / rate:**
- **Matched prediction?** yes | no, and by how much.
- **Decision (Zach, YYYY-MM-DD):** build | drop | retest.

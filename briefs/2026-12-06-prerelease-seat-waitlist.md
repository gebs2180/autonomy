---
id: 2026-12-06-prerelease-seat-waitlist
scout: hand-researched, Claude Code session, 2026-12-06
niche: pokemon-collecting
status: new
filed: 2026-12-06
---

# Card shops running capped release-event nights lose seats to no-shows and refill them by hand

## Problem

Independent card shops that host prerelease and release-week events have a fixed number of seats (the kits are
limited), take registrations on a generic form or ticket page, and then police late arrivals and cancellations
themselves. A seat that goes unclaimed is lost revenue and a turned-away regular. The likely costs are staff time,
empty seats and disputes over refunds, but I found no source that puts a number on any of them.

## Evidence

Read-status matters here. The fetch tool could not open the shop pages (blocked by a domain check), so every row below
comes from what a search result showed on 2026-12-05, not from a page I read in full. The quotes are as the search
result gave them. Verify before relying on them.

| Source | Date | What it shows |
|---|---|---|
| <https://www.jotform.com/260522794391057> | seen 2026-12-05 | A shop's preregistration form for a prerelease: "If you have not been checked in by that time, you will FORFEIT your reservation and it will be given away to someone in the store." The form is a generic Jotform. |
| <https://form.jotform.com/261156145871155> | seen 2026-12-05 | A second shop's preregistration form for the next set's event, also a generic Jotform. |
| <https://www.tickettailor.com/events/thedeckdepottradingcardlounge/2253104> | seen 2026-12-05 | A card lounge sells event seats through a general ticket seller; the result showed a $25 registration fee and "the only way to guarantee your seat". |
| <https://www.raincity.games/pokemon-pitch-black-prerelease-events-new-west.html> | seen 2026-12-05 | A shop's own event page with a seat cap; its sister listing for the previous set shows "Out of stock", so seats are sold like products. |
| <https://labyrinthdc.com/event-pokemon-prerelease.html> | seen 2026-12-05 | A shop states "Product will not be held for absent players" and a 24-hour cancellation cutoff for refunds. |
| <https://support.play.pokemon.com/hc/en-us/articles/33928526648340-Prerelease-Kit-Reservation> | seen 2026-12-05 | The publisher's own page on reserving prerelease kits, which is why seat counts are capped (kits are limited). Not opened. |

**How often does it come up?** Seven results in one search were shops or the publisher's pages on this exact topic,
and all of them handled seats with a form, a ticket page or a rule on the page. That shows the practice is common. It
does not show anyone is unhappy with it: I found no shop owner complaining about no-shows or asking for a tool.

## Who pays

- **Buyer:** the owner or event organizer of an independent card or hobby shop that runs capped events (prereleases,
  release-week nights, league cups) with more interested players than seats.
- **What they pay for it now:** a generic form or ticket page (free to roughly the price of a form-builder plan; I did
  not check any price) plus staff time at the counter. No source gives hours.
- **Price guess:** $15 a month per shop, with the first event free. It is a guess set near the price of a small
  scheduling tool and well under one filled seat's fee ($25 in the example above). Nothing shows a card shop paying
  for anything like this.

## What exists today

| Option | What it does | Where it falls short for this buyer |
|---|---|---|
| Generic form builders (Jotform) | Collect names and a signature-style agreement. | No seat cap that closes itself, no check-in, no waitlist that moves up when a seat is freed. The shop does the forfeit rule by hand. |
| Ticket sellers (Ticket Tailor and similar) | Sell capped seats and refund by cutoff. | Built for any event, so no waitlist promotion at the door and per-ticket fees. Not checked. |
| Tournament software (Play! Pokémon's own tools, Limitless, Melee) | Run pairings and report results. | Start after the player list exists; not a seat or check-in tool. I did not check whether they take registrations. |
| Shop's own method | Seat cap in the listing, forfeit rule, refund cutoff. | Manual, and fair only if the owner enforces it. |

I did not search for a purpose-built seat and waitlist tool for game stores beyond these results, and one more search
for it should come before the critic ranks this.

## Smallest test

- **Headline:** "Fill every seat at your next release night: the cap closes itself, no-shows free their seat, the
  waitlist moves up."
- **Page:** three steps (share a link, players check in, unclaimed seats go to the waitlist), the planned price and a
  plain note that the product isn't built yet. No Pokémon names, art or logos; say "trading card release events".
- **One action:** join the waitlist with a shop email, plus one question: "How do you take registrations for your
  release events today?"
- **Traffic:** a small search ad on phrases such as "game store event registration" and "tournament check-in for card
  shops", plus direct notes from Zach to nearby shops, tracked separately. Spend and outreach are Zach's call. Search
  volume for those phrases is unchecked.

## Prediction

Written before the test and never edited after it.

- **Signup rate expected:** 2% of visitors from the ad. Direct notes don't count toward it.
- **Visitors needed:** 300 ad visitors, about 6 signups. Under 150 the result means nothing.
- **Confidence:** low. The practice is common, but nobody was found complaining, free forms and ticket pages do the
  basics, and shop events cluster around a few release weeks a year.

## Flags

- [ ] **Trademark:** uses Pokémon names, logos, card images or set art in the product or its marketing.
- [ ] **Rawmark overlap:** touches card grading, pricing or anything Rawmark already does.
- [x] **Legal or terms of service:** scrapes a site, handles money between users, or depends on a platform's API.
- [x] **Personal data:** stores anything beyond an email address.

- **Trademark (not ticked):** the product and page say "trading card release events". Naming a set or the publisher's
  event program in ads or on the page would trigger it. Shops will want to type set names in event titles, so the
  product should let them without supplying names or art itself.
- **Rawmark overlap (not ticked):** no grading, pricing or card data.
- **Legal:** the first version takes no payments, so it handles no money. Taking entry fees for a shop would be money
  handling and is a separate decision for Zach. Overlap with Counterlot (release drawings for card shops): none in
  function, since this is seats at an event, not a drawing for stock, but the buyer is the same, so the two pages
  could share a mailing list.
- **Personal data:** player names and contact details, and some players are children (parent contact).

## Critic

Hand-scored by Zach (2026-12-06) in a blind calibration run; see `agents/critic.md`, Calibration.

- **Score:** evidence 2, willingness to pay 2, ease of building from the template 8, risk 9.
- **Rank:** 2 of 3.
- **Verdict:** drop. The evidence came from search snippets only, and the critic's spot-checks found claims that aren't
  on the live pages.
- **Critic agent, blind, old rubric:** 2 / 3 / 7 / 6, drop, rank 3. Its spot-checks: the Deck Depot page has no $25 fee
  and does have a waitlist button. The Labyrinth "not held for absent players" quote isn't on the page. The first
  Jotform is unavailable, and Rain City returns 404. Zach's risk 9 weighed competition; under the agreed rubric,
  children's data puts it at about 6.

## Results

Filled in after the test.

- **Dates run:**
- **Visitors / signups / rate:**
- **Matched prediction?** yes | no, and by how much.
- **Decision (Zach, YYYY-MM-DD):** build | drop | retest.

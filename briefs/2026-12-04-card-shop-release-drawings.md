---
id: 2026-12-04-card-shop-release-drawings
scout: hand-written example, Claude Code build session, 2026-12-04
niche: pokemon-collecting
status: new
filed: 2026-12-04
---

# Small card shops have no easy, fair way to sell scarce releases to real customers instead of scalpers

## Problem

Independent card and hobby shops that sell new Pokémon releases below resale price get more demand than stock, and
scalpers go after that gap ([lines of 60–150 at one shop][wtap], [repeat buying across accounts online][dash]). Shops
improvise: [opening the packaging before sale or delaying the release][spokesman], [charging more for sealed
product][vice], or [running their own pre-order raffle][zephyr]. The likely costs are staff time, crowding and upset
regulars, but I found no source that puts a number on any of them.

[wtap]: https://www.wtap.com/2026/06/08/hobby-shop-turns-pokmon-release-night-into-community-event/
[dash]: https://www.dashcheckout.io/how-to-stop-scalpers-trading-card-shop-purchase-limits-shopify/
[spokesman]: https://www.spokesman.com/stories/2026/oct/04/inland-northwest-card-collectors-players-hard-pres/
[vice]: https://www.vice.com/en/article/pokemon-card-shop-uses-genius-idea-to-stop-scalpers/
[zephyr]: https://www.threads.com/@zephyrepic/post/DdKfzjOnzJL/epic-pre-order-raffle-a-whopping-years-of-pokemon-tcg-deserves-a-bigggg/

## Evidence

All pages were read on 2026-12-04.

| Source | Date | What it shows |
|---|---|---|
| <https://www.spokesman.com/stories/2026/oct/04/inland-northwest-card-collectors-players-hard-pres/> | 2026-10-04 | A shop manager in Spokane Valley: "There’s a healthy fear of scalping." That shop alters every pack so it can't be resold as sealed. Another local chain delayed and scheduled its release; one location still drew nearly 200 people. |
| <https://www.wtap.com/2026/06/08/hobby-shop-turns-pokmon-release-night-into-community-event/> | 2026-06-06 | An Ohio shop owner on "curbing some of the scalping that's going on by making product limits". 60–70 people came to a release night, some hours early; a main set can draw 100–150. |
| <https://www.threads.com/@zephyrepic/post/DdKfzjOnzJL/epic-pre-order-raffle-a-whopping-years-of-pokemon-tcg-deserves-a-bigggg/> | 2026-09-11 | A card shop runs a pre-order raffle on its own site for anniversary-set products: "Raffle closes Sept 14th @ 11:45pm PT". |
| <https://www.vice.com/en/article/pokemon-card-shop-uses-genius-idea-to-stop-scalpers/> | 2025-06-26 | A UK shop priced a bundle at £25 if opened in store and £45 if kept sealed, one per person, to put resellers off. |
| <https://www.dashcheckout.io/how-to-stop-scalpers-trading-card-shop-purchase-limits-shopify/> | 2026-07-17 | Written by a vendor of a paid limits app, so weigh it as marketing. Scalpers use several accounts and addresses; "Shopify’s native add-to-cart limit resets with every completed order." |
| <https://apps.shopify.com/panagora-raffle/reviews> | 2026-10-30 | A UK merchant (shop type not stated) praises a paid raffle app as "a fair system to handle in-demand product drops". |
| <https://kotaku.com/pokemon-tcg-30th-celebration-target-best-buy-scalpers-lines-fights-2000736414> | 2026-09-22 | Fights, arrests and overnight camping around the anniversary release. This is about big retailers, not independent shops, and shows the pressure on release day. |

**How often does it come up?** I found no search volume or thread count. About 40 web searches turned up the shop
cases above, but only one independent shop's own raffle announcement, and no shop owner asking for a drawing tool.
Several news and forum sites refused automated reading, and nothing from Reddit was read directly. The evidence that
scalpers trouble small shops is good; the evidence that shops want software for it is thin.

## Who pays

- **Buyer:** the owner or manager of an independent card or hobby shop that sells hot sealed releases below resale
  price, has far more buyers than stock, and hands the product over in the shop. Shops that sell only through a
  Shopify storefront already have apps for this.
- **What they pay for it now:** staff time and workarounds ([altering packs, delaying releases][spokesman],
  [two-tier pricing][vice]); no source gives hours. Online sellers can pay for apps: a [limits app][dash-price] at
  $14 a month, a [raffle app][panagora-price] billed per signup whose example table starts at $69 a raffle, or
  [another][fpd] taking a 3% transaction fee. No review I read on the raffle apps names a card shop.
- **Price guess:** subscription, $19 a month, with the first drawing free. It sits just above the
  [$14 limits plan][dash-price] and well under [one $69 raffle][panagora-price]. Nothing shows a card shop paying
  either, so this is the weakest number in the brief.

[dash-price]: https://www.dashcheckout.io/pricing
[panagora-price]: https://panagora.agency/page/raffle-app-pricing/
[fpd]: https://apps.shopify.com/raffle-315

## What exists today

| Option | What it does | Where it falls short for this buyer |
|---|---|---|
| [Panagora Raffle](https://apps.shopify.com/panagora-raffle) | Shopify raffles with payment pre-authorization and random winners; 3 reviews. | Needs a Shopify store. The listing doesn't mention detecting one person entering twice, or in-store pickup. |
| [SuperSwipe](https://apps.shopify.com/super-swipe) | Free Shopify draws on the product page, claims bot detection, names trading cards; 2 reviews. | Built around a Shopify storefront. No mention of in-store pickup. No evidence of how well detection works. |
| [Fair Product Drops](https://apps.shopify.com/raffle-315) | Shopify raffle where only winners pay; random or manual winners; 2 reviews. | Same storefront limit; 3% fee; no duplicate-person detection listed. |
| [Dash Checkout](https://www.dashcheckout.io/pricing) | Per-customer purchase limits on Shopify; $14 a month. | Limits online checkout; it isn't a drawing and doesn't cover the counter. |
| [TCG Party](https://tcgparty.com/) and [Cloora](https://cloora.com/raffle/) | Raffles for people attending card shows and events; TCG Party has free to $29.99 a month tiers. | Aimed at event hosts and attendees, not a shop allocating limited stock. |
| Shop's own methods | [Raffle on its own site][zephyr], [altered packs or a delayed release][spokesman], [product limits][wtap], [sealed-price premium][vice]. | Each is the shop's own workaround. Altering packs shuts out buyers who want sealed product; limits don't decide who gets served. |

A general web form plus a spreadsheet is the obvious free route. I found no source showing how many shops use one.
Large retailers run [their own drawings](https://gamerant.com/target-pokemon-tcg-lottery-drawing-system-explained/),
which a small shop can't use. Searches for drawing or raffle software built for local game stores found only the
Shopify and event tools above.

## Smallest test

- **Headline:** "Sell your next hot release by fair drawing: one entry per person, pickup at your counter."
- **Page:** three steps (share a link, entries close, winners get a pickup code), the planned price, and a plain
  note that the product isn't built yet. No Pokémon names, art or logos; say "trading card releases".
- **One action:** join the waitlist with a shop email, plus one question: "How did you sell your last hot release?"
- **Traffic:** a small search ad on phrases such as "card shop raffle app" and "stop scalpers card shop", and direct
  notes from Zach to nearby shops, tracked separately from the ad. Ad spend and any outreach or posting are Zach's
  call. Search volume for those phrases is unchecked and may be too low to deliver the visitors below.

## Prediction

Written before the test and never edited after it.

- **Signup rate expected:** 3% of visitors from the search ad join the waitlist. Direct notes don't count toward it.
- **Visitors needed:** 200 ad visitors, about 6 signups at the expected rate. Under 100, the result means nothing.
- **Confidence:** low. The scalper problem is well reported, but I found no shop asking for software, free
  workarounds exist, and some ad clicks will be collectors looking for raffles to enter rather than shop owners.

## Flags

- [ ] **Trademark:** uses Pokémon names, logos, card images or set art in the product or its marketing.
- [ ] **Rawmark overlap:** touches card grading, pricing or anything Rawmark already does.
- [x] **Legal or terms of service:** scrapes a site, handles money between users, or depends on a platform's API.
- [x] **Personal data:** stores anything beyond an email address.

- **Trademark (not ticked):** the product and page as described say "trading cards" only. Bidding on ad keywords that
  contain "Pokémon", or letting shops upload set art, would trigger it.
- **Rawmark overlap (not ticked):** no grading, pricing or card data.
- **Legal:** a drawing for the right to buy may fall under raffle, lottery or sweepstakes law, which differs by
  place, especially if entry ever costs money or requires a purchase. The first version should take no entry fee or
  payment, but that doesn't settle the question. Ad platforms may also have rules about drawings. Follow-up research
  (2026-12-05) found the free model very likely lawful in the US, and listed guardrails and questions for a lawyer:
  [counterlot-drawing-law.md](../docs/research/counterlot-drawing-law.md).
- **Personal data:** entrants' names and contact details, probably a phone number to limit duplicates, and possibly
  an ID check at pickup. Some entrants will be children.

## Critic

Hand-scored by Zach (2026-12-05) as the reference for calibrating the critic agent.

- **Score:** evidence 5, willingness to pay 3, ease of building from the template 8, risk 7.
  - Evidence: the scalper problem is well reported, but no shop has asked for software.
  - Willingness to pay: nothing shows a card shop paying for a tool like this.
  - Ease: a form, a random draw and an admin page.
  - Risk: assumes the free model only, with the guardrails in
    [counterlot-drawing-law.md](../docs/research/counterlot-drawing-law.md).
- **Rank:** 1 of 1 (no batch yet).
- **Verdict:** test. It's cheap to check, and the waitlist page is already built.

## Results

Filled in after the test.

- **Dates run:**
- **Visitors / signups / rate:**
- **Matched prediction?** yes | no, and by how much.
- **Decision (Zach, YYYY-MM-DD):** build | drop | retest.

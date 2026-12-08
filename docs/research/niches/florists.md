# Independent florists: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter applies: florists don't need a lawyer, and nothing here moves money
between users.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | The quick score's gap is crowded with small builders: a florist sells a per-stem calculator, a florist blog sells $12 recipe worksheets, Curate gives away a recipe spreadsheet, and GitHub has at least three recipe-costing apps for florists started since 2025. | [Stem calculator](https://stan.store/plantitaco/p/get-my-stem-calculator-now), [Flirty Fleurs](https://flirtyfleurs.com/recipe-pricing-guide-florists), [Curate spreadsheet](https://curate.co/resources/wedding-florist-excel-spreadsheet/) |
| Funded software | 2 | Curate, Details Flowers and FlowerBuddy all build recipes with stem counts and markup. FlowerBuddy has a $0 plan (2% booking fee) and also tracks hard goods and waste. | [FlowerBuddy](https://flowerbuddy.co/), [Details plans](https://info.detailsflowers.com/), [Curate](https://curate.co/details-flowers-alternative) |
| Buyers pay | 4 | Florists buy pricing aids at every level: $12 worksheets, a $17–35 calculator, FlowerBuddy at $150–300 a month, and POS products (Floranext). No review site could be read to confirm what owners pay. | [FlowerBuddy](https://flowerbuddy.co/), [Floranext](https://www.floranext.com/pricing) |
| Reach | 4 | SAF counts 11,744 retail florist shops (latest data 2024) and says its membership "exceeds 6,000". A coach says florists' Facebook groups ask about pricing more than anything. | [SAF facts](https://safnow.org/?p=1739), [SAF join](https://safnow.org/join-saf), [Floral CEO](https://share.transistor.fm/s/3998dd7e) |
| Risk | 5 | Couples' names, wedding dates and venues are personal data, but ordinary. No legal blocker. | |
| **Total** | **17** | The quick score was 19, so the change is **−2**: builder density came in two points lower. The New entrants pass below is what moved it. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer):

- [Stem Cost Calculator](https://stan.store/plantitaco/p/get-my-stem-calculator-now), sold by a florist's studio:
  per-stem cost sheet, a web calculator with markup buttons (2.5×–5×) and a PDF recipe and order form. Shows $17 and
  $35 (likely sale and list price; the page doesn't say). Date not shown.
- [Flirty Fleurs Recipe and Pricing Guides](https://flirtyfleurs.com/recipe-pricing-guide-florists): $12 PDF
  worksheets by a florist blogger. Date not shown.
- [Curate's recipe spreadsheet](https://curate.co/resources/wedding-florist-excel-spreadsheet/): free Excel or Google
  Sheets file behind an email form; a vendor lead magnet.
- [Whop rental return kit](https://whop.com/clipping-468f/bring-the-vases-home-wedding-florist-rental-return-kit/): a
  $9, 24-page printable for tracking rented hard goods; the seller says it is AI-assisted and untested at real events.
- GitHub repos (see Gap 1): a Flask recipe-costing app for retail florists, with a SaaS version (2026), and a
  bouquet-pricing app built for one shop's staff (2025).

**Funded industry software** (prices read from pricing pages where shown):

| Product | Price | Fit |
|---|---|---|
| [FlowerBuddy](https://flowerbuddy.co/) | Starter $0 + 2% booking fee; $150 a month ($1,800 a year); $300 a month for retail + events; Enterprise by quote | Recipes with markup and profit per line, proposals, inventory of hard goods, waste before ordering. Promoted by the wholesaler Kennicott with "special pricing" ([page](https://www.kennicott.com/meet-flowerbuddy)). |
| [Details Flowers](https://info.detailsflowers.com/) | No prices on the plans page; a pricing PDF (not read). Capterra's pricing page refused (403). | Stem counter, automated pricing and markup, recipe storage, inventory and order generation. |
| [Curate](https://curate.co/pricing) | "Growth" and "Partnership" plans, no prices shown ("Let's Chat") | Recipes, stem counting, wholesaler shopping lists, purchase orders; rental inventory as an add-on. |
| [Floranext](https://www.floranext.com/pricing) | No prices shown ("Start for free") | Shop POS, website, wedding proposals, shopping lists, costs and profitability. |

Not read: RoseCore and Lobiloo (Capterra 403), StemCounter (connection refused; GetApp lists its domain under Curate,
found in a search result only).

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Per-stem wedding recipe costing (the quick score's gap) | 3 (filling), plus a funded free tier | $42,120 |
| 2. Rental hard goods out to events and back | 1 (a paper kit) | $21,120 |
| 3. Cooler shrink: stems bought vs sold vs thrown out | 1 (a student-style POS repo) | $26,280 |

The high case is largest for Gap 1 only because its share guess is largest; it is also the gap with the most
competition. Gap 2 is the best candidate: least served, though its evidence is thin.

**Niche buyers for all three gaps:** SAF's floral industry facts page lists 11,744 retail florist shops ("latest
available data 2024", citing Department of Commerce and Sundale Research)
([SAF](https://safnow.org/?p=1739)). Home-based wedding studios are likely not all counted. SAF's join page says its
membership "exceeds 6,000" and, in boilerplate on the same page, "more than 2,500 members"
([SAF join](https://safnow.org/join-saf)); the shop count is used below.

### Gap 1: per-stem recipe costing for wedding and event quotes

**Problem:** florists price each arrangement from stem costs, markup and labor, rebuild quotes by hand, and either
undercharge or spend hours on proposals.

**Evidence:**

- A wedding florist and coach: "In the Facebook groups I am in- pricing is the most asked questions."
  ([Floral CEO, 2023-03-22](https://share.transistor.fm/s/3998dd7e); auto transcript).
- The same host: "you're pricing everything from the ground up like that is painful"
  ([Floral CEO, 2025-09-17](https://share.transistor.fm/s/5c019232)).
- The same host: "I feel like so many florists are spinning their wheels"
  ([Floral CEO, 2025-03-26](https://share.transistor.fm/s/80ef400c)).
- A florist blogger on pricing: "One of the most common questions we receive here"
  ([Flirty Fleurs](https://flirtyfleurs.com/recipe-pricing-guide-florists), date not shown).

Three of four are one host who sells a paid mastermind; Flirty Fleurs sells worksheets. A trade article on recipes
([Florists' Review](https://floristsreview.com/?p=887616), date not shown) quotes the founder of Details Flowers, so
it doesn't count. Critic cap: evidence 3–4.

**What they use today:** spreadsheets (Curate's free one, paid Etsy and Stan sheets), PDF worksheets, and Curate,
Details or FlowerBuddy.

**Willingness to pay:** florists pay, but FlowerBuddy's $0 plan covers recipes with markup per line, and several
cheap one-time tools exist. Critic band: 1–2 (free tool built for this buyer and this job, plus 3 new entrants).

**New entrants**

- **Count: 3 since 2024-12, so the gap is filling.**
  - [floral-recipe-app-saas](https://github.com/allenrrob/floral-recipe-app-saas) (created 2026-10-12, active to
    2026-12-02; earlier [floral-recipe-app-2](https://github.com/allenrrob/floral-recipe-app-2), 2026-09-07): Flask app
    "for retail florists" for stem inventory, recipes, wholesale cost, markups, labor and suggested retail; the SaaS
    version adds workspaces and subscription status. Individual developer.
  - [Bouquet-Builder](https://github.com/AceLake/Bouquet-Builder) (2025-02-10): built after a shop's workers described
    pricing bouquets on paper with a phone calculator. Individual developer for one shop.
  - [Stem Cost Calculator](https://stan.store/plantitaco/p/get-my-stem-calculator-now): sold by a florist's own
    studio, date not shown. Owner-built.
  - Not counted: [floral-design-kit](https://github.com/junci003/floral-design-kit) (2026-10-30), a Chinese-language
    AI recipe skill for consumers; [floral-recipe-ai](https://github.com/niravchahwala/floral-recipe-ai)
    (2026-05-15), no README.
- **Who built them:** one florist's studio, and individual developers building for florists. FlowerBuddy (funded) has
  a free plan; its launch date isn't shown.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "florist" (2,638, nearly all shop websites; 1 POS app), "floral recipe" (8,
    4 relevant), "stem count" (52, none for florists).
  - Product Hunt "florist": flower delivery products only.
  - "Details Flowers alternatives": Curate's own comparison page; Capterra comparison and review pages refused (403).
  - Google Play "florist recipe": shop apps and games, none for costing. App Store: Details Flowers listing 404.
  - Forums and blogs for "spreadsheet": Curate's free sheet, Flirty Fleurs worksheets, Stan calculator; Etsy listings
    refused (403). "I built" with AI builder names: nothing from a florist.

**Revenue potential**

- **Niche buyers:** 11,744 retail florist shops (SAF, 2024 data).
- **Share with this problem:** 40%, a guess: shops that quote weddings and events. App buyers: 4,697.
- **Price:** $15 a month, a guess below FlowerBuddy's $150 and above the one-time calculators.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 23 | $345 | $4,140 |
| Medium | 2% | 93 | $1,395 | $16,740 |
| High | 5% | 234 | $3,510 | $42,120 |

The high case is unlikely: FlowerBuddy's $0 plan and three new entrants do this job.

### Gap 2: rental hard goods out to events and back

**Problem:** wedding florists lend vases, candleholders and arches to events; pieces don't come back, come back
damaged, or get double-booked.

**Evidence:**

- A florist and trade writer: "Sometimes rentals 'walk away' or get damaged"
  ([Florists' Review, Event Rentals](https://floristsreview.com/?p=883700), date not shown).
- A seller of a $9 printable kit for this job: "Print and write; fields are not interactively fillable."
  ([Whop kit](https://whop.com/clipping-468f/bring-the-vases-home-wedding-florist-rental-return-kit/)). That someone
  sells a paper system shows the job; it isn't a florist's voice.
- Vendors sell to it: FlowerBuddy's inventory page warns before "promising the same vessel or rental item"
  ([FlowerBuddy inventory](https://www.flowerbuddy.co/features/inventory)); a rental-software blog says items
  accumulate until owners forget what they have ([RW Elephant](https://rwelephant.com/blog/inventory-management-for-non-rental-event-businesses/)).

Only one independent source, and nobody calls it a pain in their own words. Critic cap: evidence 3.

**What they use today:** deposits in rental agreements (Florists' Review), paper checklists, Curate's rental add-on,
FlowerBuddy's Enterprise "rental coordination".

**Willingness to pay:** weak. The funded tools that do it sit at $150 a month or on quote. Critic band: 3–4.

**New entrants**

- **Count: 1, date not shown.** The [Whop kit](https://whop.com/clipping-468f/bring-the-vases-home-wedding-florist-rental-return-kit/)
  (paper, AI-assisted, by a creator storefront). Not filling.
- **Who built it:** a creator selling printables, not a florist.
- **Searched:** GitHub since 2024-12-01: "florist" (no rental tool), "floral recipe" (none); web search for florist
  rental tracking (the pages above, wedding-forum threads from couples, not read as evidence); Product Hunt "florist"
  (none); Google Play "florist recipe" (none). Funded: Curate add-on, FlowerBuddy Enterprise, RW Elephant (general).

**Revenue potential**

- **Niche buyers:** 11,744 retail florist shops (SAF, 2024 data).
- **Share with this problem:** 30%, a guess: shops that lend hard goods to events. App buyers: 3,523.
- **Price:** $10 a month, a guess; the paper kit is $9 once.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 17 | $170 | $2,040 |
| Medium | 2% | 70 | $700 | $8,400 |
| High | 5% | 176 | $1,760 | $21,120 |

### Gap 3: cooler shrink: stems bought, sold and thrown out

**Problem:** shops lose stems that die in the cooler and over-order for the next week, without numbers for which
varieties waste most.

**Evidence:**

- SAF on a shop owner who "tracks product freshness with a dating system"
  ([SAF, 2025-10-29](https://safnow.org/?p=86722)).
- An educator quoted by SAF on cost review: "just clip your invoices together and add them up,"
  ([SAF, 2021-12-01](https://safnow.org/?p=56115)).
- A florist and trade writer: "Identify Waste Patterns: Track and analyze inventory losses"
  ([Florists' Review](https://floristsreview.com/?p=886238), date not shown).

These show the practice and advice to track it; no owner calls it a pain. No page gave a shrink percentage. Critic
cap: evidence 3.

**What they use today:** dating systems, invoices and sales reports, POS inventory; FlowerBuddy offers "See the waste
before you place the order."

**Willingness to pay:** unproven for a separate tool. Critic band: 3.

**New entrants**

- **Count: 1.** [Flowershop-Smart-Management-System](https://github.com/hammond022/Flowershop-Smart-Management-System-FSMS)
  (created 2025-09-22): POS and inventory for retail florists with real-time stock. Individual developer; reads like a
  course project. Not filling.
- **Searched:** GitHub since 2024-12-01 ("florist", "floral recipe"); web search for florist shrink tracking (SAF,
  Florists' Review, extension sheets on produce shrink, not cited); Product Hunt and Google Play (nothing for this
  job).

**Revenue potential**

- **Niche buyers:** 11,744 retail florist shops (SAF, 2024 data).
- **Share with this problem:** 25%, a guess: walk-in shops with a cooler and weekly orders that don't already use POS
  inventory. App buyers: 2,936.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 14 | $210 | $2,520 |
| Medium | 2% | 58 | $870 | $10,440 |
| High | 5% | 146 | $2,190 | $26,280 |

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://curate.co/pricing | vendor page | yes (no prices) | no |
| https://curate.co/details-flowers-alternative | vendor page | yes | no |
| https://curate.co/blog/wedding-florist-pricing/ | vendor blog | no (vendor claims only) | no |
| https://curate.co/resources/wedding-florist-excel-spreadsheet/ | vendor page | yes | no |
| https://www.stemcounter.com/pricing | vendor page | no | yes (connection refused) |
| https://www.detailsflowers.com/pricing | vendor page | no | yes (404 after redirect) |
| https://info.detailsflowers.com/ and /plans | vendor page | yes | no |
| https://www.capterra.com/p/175475/Details-Flowers-Software/pricing/ | review site | no | yes (403) |
| https://www.softwareadvice.com/retail/curate-profile | review site | no | yes (403) |
| https://www.capterra.co.uk/software/1203041/RoseCore | review site | no | yes (403) |
| https://www.capterra.com/p/177022/Lobiloo-Floral-Design-Estimates/ | review site | no | yes (403) |
| https://flowerbuddy.co/ | vendor page | yes | no |
| https://www.flowerbuddy.co/features/inventory | vendor page | yes | no |
| https://www.kennicott.com/meet-flowerbuddy | wholesaler page | yes | no |
| https://www.floranext.com/pricing | vendor page | yes | no |
| https://bloomboard.app | vendor page | no (not floral software) | no |
| https://stan.store/plantitaco/p/get-my-stem-calculator-now | product listing (florist) | yes | no |
| https://www.etsy.com/listing/4600785949 | product listing | no | yes (403) |
| https://safnow.org/?p=1739 | association | yes | no |
| https://safnow.org/join-saf | association | yes | no |
| https://safnow.org/?p=86722 | association | yes | no |
| https://safnow.org/?p=56115 | association | yes | no |
| https://flirtyfleurs.com/recipe-pricing-guide-florists | blog (florist) | yes | no |
| https://share.transistor.fm/s/3998dd7e | podcast transcript (coach) | yes | no |
| https://share.transistor.fm/s/5c019232 | podcast transcript (coach) | yes | no |
| https://share.transistor.fm/s/80ef400c | podcast transcript (coach) | yes | no |
| https://floristsreview.com/?p=887616 | trade magazine (vendor-quoting) | no (vendor voice) | no |
| https://floristsreview.com/?p=883700 | trade magazine | yes | no |
| https://floristsreview.com/?p=886238 | trade magazine | yes | no |
| https://www.floristrytradeclub.co.uk/post/essential-tips-for-minimising-waste-in-your-shop | trade club | no (body not returned) | no |
| https://whop.com/clipping-468f/bring-the-vases-home-wedding-florist-rental-return-kit/ | product listing | yes | no |
| https://rwelephant.com/blog/inventory-management-for-non-rental-event-businesses/ | vendor blog | no (vendor) | no |

**Totals:** 32 URLs; 20 gave evidence, 5 loaded without evidence, 7 refused or failed. By type: 12 vendor pages or
blogs, 1 wholesaler page, 4 review sites (all refused), 4 associations, 3 podcast transcripts, 3 trade-magazine
articles, 3 product listings, 1 blog, 1 trade club.

**New entrants pass, 2026-12-07.** GitHub was searched through its API (repos created since 2024-12-01) and the repos
above were read. Product Hunt "florist" and Google Play "florist recipe" search pages were read; the Details Flowers
App Store listing returned 404.

**Bias note:** the operator voices are mostly one wedding-florist coach's podcast, and she sells a mastermind on
pricing. Review sites (Capterra, Software Advice, GetApp), Etsy and Reddit were not read, so no owner's complaint about
the funded tools is in this file.

## 5. Reach notes

- **SAF:** 11,744 retail shops nationally (2024 data); members over 6,000 (also stated as 2,500+ on the same page).
- **Wholesalers:** Kennicott promotes FlowerBuddy to its customers, so wholesalers are a channel the funded tools
  already use.
- **Facebook groups:** a coach says pricing is their most asked question; not read.
- **Wedding directories** (The Knot, WeddingWire) list event florists by city; not read for counts.
- **Ten in a week?** Yes: shops have public websites and phone numbers in every town. Zach contacts them himself.

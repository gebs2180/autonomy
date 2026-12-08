# Tile setters: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only; no Reddit, no browser and no accounts. Every quote below was
read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies: nothing here needs a lawyer, moves money
between users or serves financial services.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | Tile calculators are a favorite hobby build: 257 GitHub repos match "tile calculator" since 2024-12, with at least eight aimed at estimating or takeoff, plus two 2026 App Store apps with layout, cut plans and waste. | [TileWright](https://apps.apple.com/app/id6785787624), [TilePlan](https://apps.apple.com/us/app/id6757448714), [tile-takeoff](https://github.com/hanysyria/tile-takeoff) |
| Funded software | 3 | MeasureSquare's stone and tile edition is $1,790 a year on Windows; general contractor tools cover quotes. Nothing found for a solo setter's material check-in or extra-work log. | [MeasureSquare](https://measuresquare.com/product/stone-tile) |
| Buyers pay | 2 | The tile apps charge $3.99 a month or are free. No readable page shows a setter naming a paid tool; the setters' forums refused or didn't resolve. | [TileWright](https://apps.apple.com/app/id6785787624) |
| Reach | 3 | 10,685 tile and terrazzo contractor establishments (Census CBP 2023, via a data page). NTCA "has over 1200 members" (undated). The John Bridge forum didn't resolve. | [VantaInsights 238340](https://vantainsights.com/industry/238340-tile-terrazzo-contractors), [CTEF board page](https://www.ceramictilefoundation.org/ctef-board-members) |
| Risk | 5 | Job addresses, photos and material lists. No legal blocker. | |
| **Total** | **15** | The quick score was 17, so the change is **−2**: builder density (−1) and buyers pay (−1) came in lower. | |

## 2. Who already builds here

**Free or hobbyist tools** (searched GitHub, the App Store and Product Hunt):

- [TileWright](https://apps.apple.com/app/id6785787624) (seller ADVEMA, © 2026, 1.0 dated "Jul 2" with no year, 1
  rating): "Scan the room, calculate materials, send the invoice." Free; Pro $3.99 a month, $22.99 a year or $89.99
  once.
- [TilePlan](https://apps.apple.com/us/app/id6757448714) (an individual developer, © 2026, 2 ratings, free): "See
  exactly where every tile and cut lands before installation begins." Waste factor 10–25%, box quantities.
- GitHub, since 2024-12: [tile-takeoff](https://github.com/hanysyria/tile-takeoff) (2026-08-29: "Tile quantities
  computed from a floor plan, not guessed."), [tile-estimator](https://github.com/alizia-dev/tile-estimator)
  (2026-09-27, a SaaS for "U.S. tile contractors"), and listing-only repos: Elegant Tile, a Flutter contractor
  estimating app (2026-09-25); tile-hero (2026-11-03); tileplan (2026-12-06); a pre-start tile estimating SPA
  (2026-09-05).

**Funded industry software** (prices read from vendor pages):

| Product | Price | Fit |
|---|---|---|
| [MeasureSquare Stone Edition](https://measuresquare.com/product/stone-tile) | $1,790 a year, 1 user, Windows | "Automatically estimate product usage quantities and linear lengths"; layouts |
| [Cyncly Measure](https://www.cyncly.com/products/measure-desktop/measure-mobile) | $83 a month (Mobile) | Flooring and tile measure and estimate, aimed at dealers and contractors |
| Houzz Pro, Procore | Not read | General contractor estimating; Houzz Pro has a tile estimating page (not read) |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Material check-in per job: lot and shade numbers, box counts, customer-supplied tile | 0 | $19,200 |
| 2. Extra work and change orders signed on site | 0 for tile; general job tools cover it | $23,040 |
| 3. Tile layout and material takeoff per room (the quick score's gap) | 8 or more: filling | $20,448 |

**Niche buyers for all three gaps:** 10,685 tile and terrazzo contractor establishments, Census County Business
Patterns 2023, as printed on [VantaInsights](https://vantainsights.com/industry/238340-tile-terrazzo-contractors)
(AI-drafted data page, updated 2026-09-17). NTCA "has over 1200 members and represents thousands of installers"
([CTEF board page](https://www.ceramictilefoundation.org/ctef-board-members), undated). Use 10,685; many setters work
alone or as subcontractors and may not appear as establishments, so the true count is likely higher.

A fourth gap was considered and not sourced: a flood-test and waterproofing photo record per shower. The threads that
discuss it are on the John Bridge forum, which didn't resolve (DNS failure), so it isn't scored. Zach can skim it by
hand.

### Gap 1: material check-in per job, with lot and shade numbers and customer-supplied tile

**Problem:** the tile arrives short, mixed lots, or chosen and bought by the customer. When the setter runs out
mid-job, a reorder may not match, and no one recorded the lot number or how many boxes came.

**Evidence:**

- A homeowner whose installer measured the delivery: "He measure and he told me I was short"
  ([CBS Sacramento, 2010-12-24](https://www.cbsnews.com/sacramento/news/call-kurtis-floor-unfinished)). The store:
  "We're short, but we don't know how that happened".
- A homeowner whose contractor ran out: "Our contractor ran out of tile."
  ([Brownstoner, about 13 years old](https://www.brownstoner.com/forum/flooring/bathroom-floor-tile-cannot-match)).
  The retailer needed a lot number that wasn't on the receipt.
- A homeowner reordering: "my newly purchased tiles must be from a darker batch"
  ([Houzz, about 18 years old](https://www.houzz.com/discussions/2395932/rialto-beige-tiles-do-not-match-from-different-lot-numbers)).
- A contracts article for installers, by Houzz's associate general counsel: clauses should "limit the installer's
  liability for product defects, shade variations, or delays" with customer-supplied tile
  ([Tile Letter, 2026-03-06](https://www.tileletter.com/?p=54469)).

The problem is shown from the homeowner side in three old stories; no setter was read describing it or asking for a
tool. Critic band: 3–4.

**What they use today:** photos of box ends and labels, contract clauses, and the overage rule of thumb ("Always
include an overage of 10 – 15%", a Brownstoner reply).

**Willingness to pay:** weak. This would be a small feature, not a product, unless bundled with the takeoff. $8–10 a
month is a guess. Critic band: 3.

**New entrants**

- **Count: 0 since 2024-12.** None found that records lot numbers, box counts or customer-supplied material per job.
- **Who built them:** not applicable.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "tile setter" (4: an AR experiment, a document-collection repo, a theme
    tool and an occupation blueprint), "tile estimate" (59), "tile takeoff" (4). None track lots or deliveries.
  - Product Hunt and Indie Hackers by web search: nothing for this job.
  - "Alternatives" pages: not searched for this job.
  - App Store: TileWright (photos and notes per job, no lot tracking), TilePlan. Two more tile apps returned 404.
  - Forums: John Bridge didn't resolve; Tilers Forums (UK) refused (403).

**Revenue potential**

- **Niche buyers:** 10,685 establishments (see above).
- **Share with this problem:** 30%, a guess: residential setters who install tile the customer or a dealer supplies.
  App buyers: 3,205.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 16 | $160 | $1,920 |
| Medium | 2% | 64 | $640 | $7,680 |
| High | 5% | 160 | $1,600 | $19,200 |

### Gap 2: extra work and change orders signed on site

**Problem:** tear-out, backer board, niches and benches get added once walls are open. Setters who start before a
signed change order risk not being paid for it.

**Evidence:**

- CTEF's academic director: "have a signed change order in hand from the general contractor"
  ([Stone World, 2015-01-19](https://www.stoneworld.com/articles/95197-ctef-tile-tip-fix-your-ceramic-tile-installation-or-you-may-not-get-paid)).
- The contracts article: "This ensures tile installers are paid for extra work"
  ([Tile Letter, 2026-03-06](https://www.tileletter.com/?p=54469)).
- A commercial flooring contractor: "Do not rely on verbal approvals"
  ([FloorDaily, July 2025](https://floordaily.net/?p=22309)).

All three are advice columns, one about flooring, and one from a lawyer at a software company. No setter was read
describing a loss. Critic band: 3–4.

**What they use today:** paper change orders, contract clauses, general contractor apps.

**Willingness to pay:** low as a stand-alone; change orders are a feature of general job tools. Critic band: 3.

**New entrants**

- **Count: 0 for tile since 2024-12.**
- **Who built them:** not applicable.
- **Searched:**
  - GitHub: the tile searches above; "Elegant Tile" (2026-09-25) is a contractor estimating and business app by
    listing only, not read. A general "change order" search was not run because of API rate limits.
  - Product Hunt, App Store and Google Play: nothing tile-specific found.
  - Forums: unreadable (see above).

**Revenue potential**

- **Niche buyers:** 10,685 establishments.
- **Share with this problem:** 30%, a guess: setters on remodels, where hidden conditions show up. App buyers: 3,205.
- **Price:** $12 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 16 | $192 | $2,304 |
| Medium | 2% | 64 | $768 | $9,216 |
| High | 5% | 160 | $1,920 | $23,040 |

### Gap 3: tile layout and material takeoff per room (the quick score's gap)

**Problem:** work out the layout, cuts, waste, boxes, thinset and grout for each room before ordering.

**Evidence:**

- An app reviewer: "Recently redid my kitchen and found this app." (TilePlan; a homeowner, not a setter).
- MeasureSquare sells "Automatically estimate product usage quantities and linear lengths" at $1,790 a year.
- The tile-takeoff repo's README: "Never guess a dimension." (a developer, not a setter).

The setters' own threads on layout software (John Bridge, found by search) couldn't be read. This is a
practice with tools for sale, not a pain shown by setters. Critic cap: 3.

**What they use today:** MeasureSquare, free calculators, SketchUp, paper.

**Willingness to pay:** free and $3.99-a-month apps already do layout and cuts. Critic band: 1–2.

**New entrants**

- **Count: 8 or more since 2024-12, so filling.**
  - App Store: [TileWright](https://apps.apple.com/app/id6785787624) (© 2026) and
    [TilePlan](https://apps.apple.com/us/app/id6757448714) (© 2026).
  - GitHub: [tile-takeoff](https://github.com/hanysyria/tile-takeoff) (2026-08-29),
    [tile-estimator](https://github.com/alizia-dev/tile-estimator) (2026-09-27), and by listing only: Elegant Tile
    (2026-09-25), tile-hero (2026-11-03), tileplan (2026-12-06), tile-estimate SPA (2026-09-05).
- **Who built them:** individual developers and one small company. No setter-built tool was found.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "tile calculator" (257, mostly student and consumer calculators), "tile
    takeoff" (4), "tile estimate" (59), "tile layout" (587, almost all window-manager tiling).
  - Product Hunt and Indie Hackers by web search: nothing tile-specific.
  - "MeasureSquare alternatives": review sites refused (403).
  - App Store: TileWright, TilePlan; two listings returned 404. Google Play: not searched.

**Revenue potential**

- **Niche buyers:** 10,685 establishments.
- **Share with this problem:** 40%, a guess: setters who order their own tile and setting materials. App buyers: 4,274.
- **Price:** $8 a month, a guess between TileWright's $3.99 and MeasureSquare's $149 a month equivalent.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 21 | $168 | $2,016 |
| Medium | 2% | 85 | $680 | $8,160 |
| High | 5% | 213 | $1,704 | $20,448 |

The high case is unlikely: free and $3.99 apps for this exact job launched in 2026.

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://measuresquare.com/product/stone-tile | vendor page | yes | no |
| https://www.cyncly.com/products/measure-desktop/measure-mobile | vendor page | yes | no |
| https://apps.apple.com/app/id6785787624 | app listing | yes | no |
| https://apps.apple.com/us/app/id6757448714 | app listing | yes | no |
| https://www.ceramictilefoundation.org/ctef-board-members | association | yes | no |
| https://vantainsights.com/industry/238340-tile-terrazzo-contractors | data page (AI-drafted, Census figures) | yes | no |
| https://www.tileletter.com/?p=54469 | trade magazine | yes | no |
| https://www.stoneworld.com/articles/95197-ctef-tile-tip-fix-your-ceramic-tile-installation-or-you-may-not-get-paid | trade column | yes | no |
| https://www.cbsnews.com/sacramento/news/call-kurtis-floor-unfinished | news | yes | no |
| https://floordaily.net/?p=22309 | trade column | yes | no |
| https://www.houzz.com/discussions/2395932/rialto-beige-tiles-do-not-match-from-different-lot-numbers | forum (homeowner) | yes | no |
| https://www.brownstoner.com/forum/flooring/bathroom-floor-tile-cannot-match | forum (homeowners) | yes | no |
| https://github.com/hanysyria/tile-takeoff | repo | yes | no |
| https://github.com/alizia-dev/tile-estimator | repo | yes | no |
| https://www.johnbridge.com/vbulletin/showthread.php?t=86881 | forum | no | yes (DNS failure) |
| https://www.johnbridge.com/vbulletin/showthread.php?t=98517 | forum | no | yes (DNS failure) |
| https://www.mobile.johnbridge.com/vbulletin/showthread.php?t=131170 | forum | no | yes (DNS failure) |
| https://www.mobile.johnbridge.com/vbulletin/printthread.php?t=134344 | forum | no | yes (DNS failure) |
| https://www.johnbridge.com/vbulletin/archive/index.php/t-114769.html | forum | no | yes (DNS failure) |
| https://www.johnbridge.com/vbulletin/showthread.php?t=129472 | forum | no | yes (DNS failure) |
| https://www.johnbridge.com/vbulletin/archive/index.php/t-89432.html | forum | no | yes (DNS failure) |
| https://tilersforums.com/threads/i-will-run-out-of-discontinued-tiles.102972 | forum | no | yes (403) |
| https://www.builderonline.com/?p=171516 | trade magazine | no | yes (403) |
| https://apps.apple.com/app/id6760247361 | app listing | no | yes (404) |
| https://apps.apple.com/rs/app/tile-projects/id6748366209 | app listing | no | yes (404) |

**Totals:** 25 URLs; 14 gave evidence, 11 refused or failed. By type: 10 forums (8 failed), 4 app listings (2
failed), 4 trade magazines or columns (1 refused), 2 vendor pages, 2 repos, 1 association, 1 data page, 1 news story.

**Bias note:** no tile setter's own words were readable. The John Bridge forum, the main setters' forum, didn't
resolve, and Tilers Forums refused. The problem evidence comes from homeowners, columnists and app makers. Treat every
evidence band here as provisional until Zach skims the setters' forums and Reddit by hand.

## 5. Reach notes

- **NTCA:** over 1,200 members (undated) and a public "Find a Tile Contractor" listing, not read.
- **CTEF:** runs the Certified Tile Installer program; no current count found.
- **Coverings and NTCA regional workshops:** in-person events, not checked for 2027 dates.
- **Ten in a week?** Probably, through local setters' websites and maps listings. Zach contacts them himself.

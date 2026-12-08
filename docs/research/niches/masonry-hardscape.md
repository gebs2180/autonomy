# Masonry and hardscape contractors: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only; no Reddit, no browser and no accounts. Every quote below was
read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies: nothing here needs a lawyer, moves money
between users or serves financial services. Retaining walls above a code height need an engineer; an estimating app
must not size or design them.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | Paver, wall and masonry calculators keep appearing: 21 "paver calculator" and 9 "masonry estimate" repos since 2024-12, an owner-built proposal app for a paver company, a masonry firm's invoice app, and four retaining-wall material calculators. | [Artistry Pavers proposal app](https://github.com/Artistry-Suite/artistry-estimates) |
| Funded software | 2 | Paver and base takeoff is a stated feature of cheap and mid-priced tools: QuoteIQ $29.99 a month, Jobber $49, Projul from $2,388 a year ("Tons of gravel based on area and compacted depth"), Builder Prime. | [QuoteIQ roundup](https://myquoteiq.com/top-10-paver-installation-estimating-software-in-2026/), [Projul](https://projul.com/industries/hardscaper-business), [Builder Prime](https://www.builderprime.com/estimating-software/masonry-hardscape) |
| Buyers pay | 3 | Tools sit at $30–200 a month, but no readable page shows a contractor naming what they pay; LawnSite refused. | [QuoteIQ roundup](https://myquoteiq.com/top-10-paver-installation-estimating-software-in-2026/) |
| Reach | 3 | 18,258 masonry contractor establishments (Census CBP 2023, via a data page). ICPI's site now redirects to the merged Concrete Masonry and Hardscapes Association; its installer count wasn't readable. LawnSite redirects bots to a paid host. | [VantaInsights 238140](https://vantainsights.com/industry/238140-masonry-contractors) |
| Risk | 4 | Customer addresses and site photos. No legal blocker if the app doesn't design walls. | |
| **Total** | **14** | The quick score was 17, so the change is **−3**: builder density (−2) and buyers pay (−1) came in lower. | |

## 2. Who already builds here

**Free or hobbyist tools** (searched GitHub, Product Hunt and the App Store):

- Free web calculators for pavers and base are common (Angi, Inch Calculator, HomeAdvisor and paver makers; found by
  search, not read).
- GitHub since 2024-12, by listing: paver calculators that round to pallets and layers (2026-06-19), a
  paver-and-hardscape material calculator (2026-08-05), a paver and tile layout calculator (2026-10-18), a
  "Mason's Mate" masonry takeoff and estimate app (2026-11-24), an embeddable instant-estimate widget for paver
  companies (2026-07-10), and retaining-wall material calculators (2026-03-08, 2026-06-14, 2026-10-13, 2026-12-03).

**Funded industry software** (prices as printed; the QuoteIQ page is a rival's own ranking):

| Product | Price | Fit |
|---|---|---|
| [QuoteIQ](https://myquoteiq.com/top-10-paver-installation-estimating-software-in-2026/) | Essentials $29.99/mo (1 user) up to Max $699.99/mo | Home-service quoting; ranks itself first |
| Jobber | Core $49/mo, 1 user (per the QuoteIQ page) | General field service |
| SynkedUP | $199/mo (per the QuoteIQ page) | Landscape and hardscape estimating |
| [Projul](https://projul.com/industries/hardscaper-business) | $2,388 a year; Core $4,788 a year for up to 10 users | Hardscape takeoff: gravel tons, pavers to pallets with waste |
| [Builder Prime](https://www.builderprime.com/estimating-software/masonry-hardscape) | Not printed; 14-day trial | "cubic yards of base material", waste factors |
| LMN (Granum) | Not read (redirect) | Landscape estimating for larger firms |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Material price changes between bid and install | 0 | $32,760 |
| 2. Paver and base takeoff quotes (the quick score's gap) | 6 or more: filling | $65,520 |
| 3. Retaining wall block, base and drainage stone takeoff | 4: filling | $21,840 |

**Niche buyers for all three gaps:** 18,258 masonry contractor establishments, Census County Business Patterns 2023,
as printed on [VantaInsights](https://vantainsights.com/industry/238140-masonry-contractors) (AI-drafted data page,
updated 2026-09-17). The code covers bricklaying and stone setting, including commercial masons, and leaves out many
landscapers who install pavers. Use 18,258 and read the shares as guesses about the residential hardscape part.

### Gap 1: material price changes between bid and install

**Problem:** pavers, base aggregate and sand change price between the quote and the order, and patio jobs are often
quoted months ahead. The contractor eats the difference unless the quote expires or allows a change.

**Evidence:**

- A rival vendor's guide: "Pavers, base aggregate and sand change in price between bid and install."
  ([QuoteIQ, updated 2026-12-03](https://myquoteiq.com/top-10-paver-installation-estimating-software-in-2026/)).
- NALP's blog, quoting a consultant: contracts should allow "change orders as material prices shift", and
  "Make sure you're getting written quotations from your vendors in advance"
  ([NALP, 2022-08-15](https://blog.landscapeprofessionals.org/?p=16411)).
- Projul's hardscape page: "When material prices change between the estimate and the order date"
  ([Projul](https://projul.com/industries/hardscaper-business), date not shown).

Two vendors and an association blog; no contractor was read describing a loss. Critic band: 3–4.

**What they use today:** quote expiry dates, escalation clauses, supplier quotes, and re-pricing by hand.

**Willingness to pay:** weak as a stand-alone. Price updates are a feature of the estimating tools above. A tool that
re-prices open quotes from a supplier's sheet, $10 a month, is a guess. Critic band: 3.

**New entrants**

- **Count: 0 since 2024-12.** None found that tracks open quotes against supplier price changes for this trade.
- **Who built them:** not applicable.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "paver estimate" (8), "hardscape estimate" (3), "hardscape" (129, mostly
    marketing sites), "masonry estimate" (9). None tracks price changes.
  - Product Hunt and Indie Hackers by web search: nothing.
  - "Alternatives" pages: the QuoteIQ roundup names Jobber, SynkedUP, Contractor Foreman, Scope Takeoff, PRO
    Landscape, OneCrew, ServiceTitan and STACK; none names this job.
  - App Store and Google Play: not searched for this job.
  - Forums: LawnSite threads found by search; the site redirects bots to a paid-access host, not followed.

**Revenue potential**

- **Niche buyers:** 18,258 establishments (see above).
- **Share with this problem:** 30%, a guess: residential hardscape firms quoting weeks or months ahead. App buyers:
  5,477.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 27 | $270 | $3,240 |
| Medium | 2% | 109 | $1,090 | $13,080 |
| High | 5% | 273 | $2,730 | $32,760 |

### Gap 2: paver and base material takeoff quotes (the quick score's gap)

**Problem:** turn a patio's area and depth into pavers with waste, base tons, bedding sand, edge restraint and joint
sand, each as its own line, then a price.

**Evidence:**

- QuoteIQ: "A paver estimate stacks excavation, base aggregate, bedding sand, the paver" and "The software has to
  hold every layer as its own line".
- Projul: "Square footage plus waste factor, converted to pallets" and "Miss the edge restraint in your takeoff".
- Builder Prime: "Waste factors that impact stone, cuts, and materials".
- A paver company built its own proposal app: "Installable web app (PWA) for Artistry Pavers LLC that builds a client
  proposal" ([repo](https://github.com/Artistry-Suite/artistry-estimates)).

Three vendors and one owner build. The vendors show the job is sold, not that contractors want another tool. Critic
band: 3–4.

**What they use today:** spreadsheets, free calculators, QuoteIQ, Projul, SynkedUP, LMN, and their own builds.

**Willingness to pay:** tools for this exact job sit at $29.99 and up, and owners build their own. Critic band: 2.

**New entrants**

- **Count: 6 or more since 2024-12, so filling.**
  - Owner-built: [Artistry Pavers proposal app](https://github.com/Artistry-Suite/artistry-estimates) (date not shown);
    a masonry firm's estimates and invoices PWA (2026-07-06, listing only).
  - By listing only: an instant-estimate widget for paver companies (2026-07-10), a patio paver CLI (2026-12-06), a
    paver-and-hardscape material calculator (2026-08-05), a pallets-and-layers calculator (2026-06-19), Mason's Mate
    (2026-11-24). [hardscape-pro-app](https://github.com/bostoncasey-cloud/hardscape-pro-app) (2026-09-04) is empty.
- **Who built them:** one paver company and one masonry firm for themselves, and individual developers.
- **Searched:** GitHub "paver calculator" (21), "paver estimate" (8), "hardscape estimate" (3), "masonry estimate"
  (9); Product Hunt by web search (nothing hardscape-specific); the QuoteIQ roundup's named rivals; App Store not
  searched.

**Revenue potential**

- **Niche buyers:** 18,258 establishments.
- **Share with this problem:** 30%, a guess: residential paver and patio installers. App buyers: 5,477.
- **Price:** $20 a month, a guess below SynkedUP and near QuoteIQ.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 27 | $540 | $6,480 |
| Medium | 2% | 109 | $2,180 | $26,160 |
| High | 5% | 273 | $5,460 | $65,520 |

The high case is clearly wrong for a new app: QuoteIQ and Projul sell this job now, and owners build their own.

### Gap 3: retaining wall block, base and drainage stone takeoff

**Problem:** count courses, caps, base stone, drainage stone and core fill for a segmental wall, and order enough
stone without a second truck.

**Evidence:** the contractors' threads on this (LawnSite, found by search: methods for figuring stone behind walls,
estimating base material) couldn't be read. What could be read is builders building: four wall calculators since
2024-12, one counting "#57 drainage stone, geotextile & geogrid" (repo description). Evidence from readable pages is
only vendor and builder output. Critic band: 1–2.

**What they use today:** block makers' calculators and rules of thumb.

**Willingness to pay:** free calculators cover the math. Critic band: 1–2.

**New entrants**

- **Count: 4 since 2024-12, so filling.** By listing only: a free retaining wall calculator with materials list
  (2026-03-08), slopeify, a design, cost and permit calculator (2026-06-14), retaining-wall-materials (2026-10-13), and
  retaining-wall-srw-math (2026-12-03). None was read beyond its listing.
- **Who built them:** individual developers; no contractor-built wall tool found.
- **Searched:** GitHub "retaining wall calculator" (16, the rest for structural engineers); Product Hunt and the App
  Store not searched for this job.

**Revenue potential**

- **Niche buyers:** 18,258 establishments.
- **Share with this problem:** 20%, a guess: firms that build segmental walls. App buyers: 3,651.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 18 | $180 | $2,160 |
| Medium | 2% | 73 | $730 | $8,760 |
| High | 5% | 182 | $1,820 | $21,840 |

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://myquoteiq.com/top-10-paver-installation-estimating-software-in-2026/ | vendor roundup (partly read) | yes | no |
| https://www.builderprime.com/estimating-software/masonry-hardscape | vendor page | yes | no |
| https://projul.com/industries/hardscaper-business | vendor page (partly read) | yes | no |
| https://blog.landscapeprofessionals.org/?p=16411 | association blog | yes | no |
| https://vantainsights.com/industry/238140-masonry-contractors | data page (AI-drafted, Census figures) | yes | no |
| https://github.com/Artistry-Suite/artistry-estimates | repo | yes | no |
| https://github.com/bostoncasey-cloud/hardscape-pro-app | repo | yes (empty) | no |
| https://www.lawnsite.com/threads/excel-sheet-for-estimating.362386/ | forum | no | yes (redirect to a bot-access host, not followed) |
| https://www.lawnsite.com/threads/paver-patio-estimate.414305/ | forum | no | yes (same) |
| https://www.lawnsite.com/threads/estimating-base-material.208629/ | forum | no | yes (same) |
| https://www.lawnsite.com/threads/what-methods-do-you-use-to-figure-how-much-stone-is-needed-behind-retaining-walls.451922/ | forum | no | yes (same) |
| https://www.lawnsite.com/threads/my-first-patio-proposal-please-critique.354943/ | forum | no | yes (same) |
| https://www.lawnsite.com/threads/how-to-design-paver-patio-walkway.463842/ | forum | no | yes (same) |
| https://www.lawnsite.com/threads/landscape-management-network.432995/ | forum | no | yes (same) |
| https://www.lawnsite.com/threads/150sqft-paver-patio-what-would-you-charge.460706/ | forum | no | yes (same) |
| https://golmn.com/pricing/ | vendor page | no | yes (cross-host redirect, not followed) |
| https://icpi.org/learning-center | association | no | yes (redirect to masonryandhardscapes.org, then cmha.org; not followed) |
| https://www.masonryandhardscapes.org/ | association | no | yes (redirect to cmha.org, not followed) |
| https://www.lawnandlandscape.com/article/common-bidding-mistakes | trade magazine | no | yes (empty body) |
| https://www.lawnandlandscape.com/news/ll-040918-finish-hardscpae-jobs-precision | trade magazine | no | yes (empty body) |

**Totals:** 20 URLs; 7 gave evidence, 13 refused or failed. By type: 8 forum threads (all refused), 4 vendor pages
(1 refused), 2 repos, 2 associations (refused) plus 1 association blog, 2 trade magazine pages (empty), 1 data page.

**Bias note:** no contractor's own words were readable. LawnSite, the main forum for this trade, redirects bots to a
paid-access host, and Lawn & Landscape returned empty pages. The evidence is vendors describing their own features,
one association blog and the builds themselves. Every evidence band is provisional until Zach skims LawnSite and
Reddit by hand.

## 5. Reach notes

- **CMHA** (formerly ICPI and NCMA): installer training; ICPI's own site now redirects to it. Not read.
- **NALP:** landscape professionals' association with an active blog; many hardscape installers are landscapers.
- **Hardscape North America:** a trade show, not checked for 2027 dates.
- **Ten in a week?** Probably, through local patio and paver installers' websites and maps listings, and paver
  makers' contractor locators. Zach contacts them himself.

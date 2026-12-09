# Wedding decor rentals: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter applies.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | GitHub has 36 event-rental inventory repos created since 2024-12, two of them for decor or wedding rentals; most are student or single-business builds. A free general rental app for Shopify launched in May 2026. | [Events decor system](https://github.com/userwizzie/Events-decor-inventory-and-management-system), [Rentshelf](https://apps.shopify.com/rentshelf-product-rentals) |
| Funded software | 2 | Per-piece availability is the core of cheap tools: Booqable from $29 a month with unlimited inventory and a plan "for solo operators", and Reservety $59 a month built for decor and linens. Only post-event return counts are still "In beta testing" at Reservety. | [Booqable](https://booqable.com/pricing), [Reservety decor](https://reservety.com/solutions/decor-rental-software.html) |
| Buyers pay | 4 | Decor rental owners appear in Booqable customer stories paying for it, and Reservety lists Goodshuffle, ERS ($79.95+), Booqable and others as paid alternatives. | [Old Oaks story](https://booqable.com/customer-stories/old-oaks-event-rentals/), [Reservety comparison](https://reservety.com/compare/goodshuffle-alternatives.html) |
| Reach | 4 | WeddingWire lists 3,405 "Event Rentals" vendors in the US with public profiles; that includes tents, chairs and AV, not only decor. | [WeddingWire](https://www.weddingwire.com/c/oh-ohio/wedding-vendors/605-sca.html) |
| Risk | 5 | Item lists, dates and client delivery addresses. No legal blocker. | — |
| **Total** | **18** | The quick score was 18, so the change is **0**: builder density (−1) came in lower and buyers pay (+1) higher. The quick score's gap, though, is already sold at $29 a month. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [Rentshelf](https://apps.shopify.com/rentshelf-product-rentals) (Shopify app launched 2026-05-11, Skytech Services
  LTD): free plan, then $9.99–49.99 a month; for dresses, bikes, "party supplies" and more; 8 reviews.
- [ClickUp decor rental template](https://clickup.com/p/templates/inventory/decor-rental-inventory-management-template):
  free; a list of items with quantity and cost fields, not a date calendar.
- An Etsy "Event Decor Rental Tracker" Google Sheets template was found by search; the listing refused reading (403).
- GitHub: [Events-decor-inventory-and-management-system](https://github.com/userwizzie/Events-decor-inventory-and-management-system)
  (2026-08-03) and [EverGlow Event Rental System](https://github.com/devindivishoda1231-collab/EverGlow-Event-Rental-System)
  (2026-07-14, PHP and MySQL); both without a README beyond the description.

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [Booqable](https://booqable.com/pricing) | Start $29–35, Grow $69–87, Scale $149–187 a month (yearly vs monthly) | General rental; unlimited inventory and orders; availability per item |
| [Reservety](https://reservety.com/pricing) | Starter $59, Professional $99 a month | Built for decor: linens by colour, table bundles, delivery by mile |
| Goodshuffle Pro | Not readable (page renders in script); Reservety says its widget is $79–89 a month | Event and decor rental |
| Event Rental Systems | From $79.95 a month ([ERS guide](https://eventrentalsystems.com/software-for-wedding-businesses/)) | Party, tent and linen rental |
| TapGoods | Pricing page returned 502 twice | Event rental |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Per-piece availability calendar | 3 (filling), on top of $29 incumbents | $15,300 |
| 2. Post-event return count and damage check | 0; Reservety's version is in beta | $12,240 |
| 3. Quotes from table counts and bundles | 0; Reservety and Booqable already do it | $9,180 |

**Niche buyers for all three gaps:** WeddingWire's US vendor index shows "Event Rentals 3,405 vendors" (read
2026-12-07; the URL names Ohio, but listings and the country selector are US-wide). Use 3,405. Many are tent, chair or
equipment firms rather than decor. The Knot refused (403), IBISWorld's party-rental count returned an empty page, and
the American Rental Association's home page shows no readable member count.

### Gap 1: per-piece availability calendar

**Problem:** a decor rental owner books arches, centerpieces and linens for many weddings on the same Saturday. Kept
in a spreadsheet or Google Docs, items get double-booked.

**Evidence:**

- A UK prop-hire company ran "a custom Google Sheets solution for booking and inventory management", per its Booqable
  story ([Rustic Wedding Company](https://cdn1.booqable.com/customer-stories/the-rustic-wedding-company/), 2026-06-05).
- An Illinois arch and decor business's previous owners "managed everything through Google Docs"
  ([Old Oaks](https://booqable.com/customer-stories/old-oaks-event-rentals/), 2026-04-27).
- A Lithuanian wedding decor owner: "If we couldn't use Booqable, we couldn't manage the order quantity"
  ([Velvet Decor](https://booqable.com/customer-stories/velvet-decor-rental/), 2021-10-25).
- Two more stories describe double-booked items before software
  ([Timeless Celebrations](https://booqable.com/customer-stories/timeless-celebrations/), 2024-11-15;
  [Love Club Hire](https://booqable.com/customer-stories/love-club-hire/), 2024-04-22).

Five owners, one outlet, and the outlet sells the fix. By the critic's rule these don't count as independent. Critic
cap: evidence 3–4. They do show owners paying once they switch.

**What they use today:** Google Sheets and Docs until they grow, then Booqable, Reservety, Goodshuffle or ERS.

**Willingness to pay:** shown, but captured. Booqable's $29 plan for solo operators does exactly this job. Critic
band: 1–2.

**New entrants**

- **Count: 3 since 2024-12, so the gap is filling** (and was already served):
  - [Rentshelf](https://apps.shopify.com/rentshelf-product-rentals) (2026-05-11, company): rental booking calendar on
    Shopify, free plan.
  - [Events-decor-inventory-and-management-system](https://github.com/userwizzie/Events-decor-inventory-and-management-system)
    (2026-08-03, individual): "track stock, avoid double-bookings".
  - [EverGlow Event Rental System](https://github.com/devindivishoda1231-collab/EverGlow-Event-Rental-System)
    (2026-07-14, individual): weddings and celebrations, booking and inventory.
- **Who built them:** one company and two individual developers; no owner-built tool found.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "decor rental inventory" (5, 1 relevant), "event rental inventory" (36,
    about 6 for event companies, 1 for weddings), "party rental booking" (49, mostly single-business booking sites).
  - Product Hunt and Indie Hackers by web search: nothing for decor rental.
  - "Goodshuffle alternatives": Reservety's comparison names Reservety, ERS, InflatableOffice, Bouncy Castle Network,
    Booqable, RentalTrax and IntelliEvent. "Booqable alternatives" pages (Capterra, G2) were found, not read.
  - App and plugin stores: Rentshelf, RentBase and Rental Radar on Shopify (the last two not read); App Store "Rental
    Planner" found, not read.
  - Forums for "spreadsheet" and AI builder names: the Etsy spreadsheet (refused); no "I built" post found.

**Revenue potential**

- **Niche buyers:** 3,405 (WeddingWire).
- **Share with this problem:** 50%, a guess: the decor-focused share of event rental listings. App buyers: 1,702.
- **Price:** $15 a month, a guess: half of Booqable's entry plan, since it would compete with it.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 8 | $120 | $1,440 |
| Medium | 2% | 34 | $510 | $6,120 |
| High | 5% | 85 | $1,275 | $15,300 |

The high case is unlikely: a $29 tool for solo operators already does the job.

### Gap 2: post-event return count and damage check

**Problem:** after a wedding, pieces come back broken, short or dirty. The owner has to count every item against the
order and decide what to charge.

**Evidence:**

- Reservety lists the post-event count of returned items as "In beta testing"
  ([Reservety decor](https://reservety.com/solutions/decor-rental-software.html)). A vendor page, but it shows the
  decor-specific tool hasn't shipped it.
- The Velvet Decor story describes the manual process as "prone to human error"
  ([Velvet Decor](https://booqable.com/customer-stories/velvet-decor-rental/)). Narrative, not the owner's words.
- A film prop-rental warehouse manager values "being able to quickly scan in items"
  ([EZRentOut case study](https://ezo.io/ezrentout/case-studies/pickle-props-shop/), date not shown). Props, not
  wedding decor.

All three are vendor pages and one is a neighbouring buyer. Critic cap: evidence 2–3.

**What they use today:** paper pick lists, the rental tool's order screen, barcode add-ons (Booqable $9–12 per user).

**Willingness to pay:** likely as a feature of the rental tool, not alone. Critic band: 3.

**New entrants**

- **Count: 0 since 2024-12** for a return-count tool for decor rentals.
- **Who built them:** none found.
- **Searched:** as for gap 1. GitHub "event rental inventory" repos list returns as a field of the order, not a
  checking flow.

**Revenue potential**

- **Niche buyers:** 3,405.
- **Share with this problem:** 50%, a guess (same decor share). App buyers: 1,702.
- **Price:** $12 a month, a guess: an add-on beside an existing rental tool.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 8 | $96 | $1,152 |
| Medium | 2% | 34 | $408 | $4,896 |
| High | 5% | 85 | $1,020 | $12,240 |

The high case is unlikely: it needs integration with the owner's rental tool, and Reservety is building the same.

### Gap 3: quotes built from table counts and bundles

**Problem:** a couple wants 18 tables of the same tablescape. The owner multiplies linens, chargers and candles by hand
to quote and to check stock.

**Evidence:**

- The Old Oaks owner: "Building quotes is so much quicker" than with Google Docs
  ([Old Oaks](https://booqable.com/customer-stories/old-oaks-event-rentals/)).
- Reservety sells per-table bundles that multiply by table count
  ([Reservety decor](https://reservety.com/solutions/decor-rental-software.html)).

One owner on a vendor's page, and a vendor that already ships it. Critic cap: evidence 2.

**What they use today:** Google Docs and spreadsheets, then Booqable or Reservety bundles.

**Willingness to pay:** covered by the $29–59 tools. Critic band: 1–2.

**New entrants**

- **Count: 0 since 2024-12** for a standalone quote builder. The job is inside the funded tools.
- **Who built them:** none found.
- **Searched:** as for gap 1.

**Revenue potential**

- **Niche buyers:** 3,405.
- **Share with this problem:** 30%, a guess: owners who sell styled tablescapes. App buyers: 1,021.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 5 | $75 | $900 |
| Medium | 2% | 20 | $300 | $3,600 |
| High | 5% | 51 | $765 | $9,180 |

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.goodshuffle.com/pricing | vendor page | no (empty, script-rendered) | no |
| https://www.goodshuffle.com/pricing-plans and /pro | vendor page | no (empty) | no |
| https://booqable.com/pricing | vendor page | yes | no |
| https://www.tapgoods.com/pricing | vendor page | no | yes (502) |
| https://reservety.com/solutions/decor-rental-software.html | vendor page | yes | no |
| https://reservety.com/pricing | vendor page | yes | no |
| https://reservety.com/compare/goodshuffle-alternatives.html | vendor comparison | yes | no |
| https://booqable.com/customer-stories/old-oaks-event-rentals/ | vendor case study | yes | no |
| https://booqable.com/customer-stories/timeless-celebrations/ | vendor case study | yes | no |
| https://booqable.com/customer-stories/velvet-decor-rental/ | vendor case study | yes | no |
| https://cdn1.booqable.com/customer-stories/the-rustic-wedding-company/ | vendor case study | yes | no |
| https://booqable.com/customer-stories/love-club-hire/ | vendor case study | yes | no |
| https://www.etsy.com/listing/4543116470 | marketplace | no | yes (403) |
| https://eventrentalsystems.com/software-for-wedding-businesses/ | vendor guide | yes (prices) | no |
| https://www.honeybook.com/blog/party-rental-business-software | vendor blog | no (no prices) | no |
| https://www.theknot.com/marketplace/wedding-event-rentals | directory | no | yes (403) |
| https://www.weddingwire.com/wedding-rentals | directory | no | yes (404) |
| https://www.weddingwire.com/c/oh-ohio/wedding-vendors/605-sca.html | directory | yes | no |
| https://vev.co/blog/event-rental-software-for-small-businesses | vendor blog | no (not decor) | no |
| https://clickup.com/p/templates/inventory/decor-rental-inventory-management-template | vendor template | yes | no |
| https://www.ararental.org/ | association | no (counter not rendered) | no |
| https://www.ibisworld.com/united-states/number-of-businesses/party-supply-rental/ | market data | no | yes (empty page) |
| https://apps.shopify.com/rentshelf-product-rentals | app listing | yes | no |
| https://ezo.io/ezrentout/case-studies/pickle-props-shop/ | vendor case study | yes | no |

**Totals:** 24 URLs; 14 gave evidence, 5 loaded without evidence, 5 refused or failed. GitHub was searched through its
API, repos created since 2024-12-01.

**Bias note:** every owner voice comes from one vendor's customer stories (Booqable), written to sell Booqable, and
three of the five owners are outside the US. No independent owner voice was reachable; Reddit wasn't read.

## 5. Reach notes

- **WeddingWire and The Knot:** public vendor profiles; WeddingWire shows 3,405 event rental listings.
- **American Rental Association:** covers rental operators, manufacturers and suppliers; its member count wasn't
  readable.
- **Local clusters:** decor rental is local (delivery by the mile), so a test can target one metro.
- **Ten in a week?** Yes, from directory profiles and owners' own sites. Zach contacts them himself.

## Deep check (2026-12-09)

A second pass on one gap: gap 2, the post-event return count and damage check. It was picked over gap 1 because gap 1
has three new entrants on top of Booqable's $29 plan, so it is a drop on competition alone. Web search, the in-app
browser, web fetch and the GitHub API; Reddit wasn't read, and no account, download or contact was made. Every page
below was read on 2026-12-09 unless the source log says it was refused; quotes are under 15 words, with roles in
place of names.

### Verdict: drop

**What decided it:** evidence 2 and willingness to pay 2. No owner was read describing the return count as a pain;
the only pages on it are rental-software vendors. And the job is already inside the tool decor owners buy first:
Booqable's return screen checks off each item, keeps part of the deposit with a reason, and takes damaged stock out
of inventory or books it for repair. Reservety's decor-specific count is still "In beta testing".

**What would change it:** owners in their own words (a trade group, a podcast or a forum other than Reddit) describing
disputes over missing or damaged pieces that their rental tool didn't settle.

### What changed

| Question | Baseline (2026-12-07) | Deep check |
|---|---|---|
| Owners describing the problem | None; vendor narratives | Still none; RW Elephant's damage post asks readers for their challenges and quotes no owner |
| Incumbent coverage | Booqable barcode add-ons; Reservety's count in beta | Booqable's help (2026-08-19) covers per-item returns, deposit deductions and repair downtime; Reservety's count still in beta |
| New entrants since 2024-12 | 0 | 0 counted; one GitHub "event-rental operations platform" (2026-08-10) not read |
| Evidence score | Cap 2–3 | 2 |
| High-case yearly revenue | $12,240 | $12,240 (count re-read: 3,406, one more listing) |

### 1. Demand evidence

**(a) The problem exists.**

- RW Elephant, rental software built by rental owners: "Every event rental business deals with damages." The post
  ends by asking readers about their challenges with damaged or missing items
  ([RW Elephant](https://rwelephant.com/blog/dealing-with-damages-in-your-event-rental-business), © 2026, no date). A
  vendor, not counted.
- Booqable: owners know repairing or discarding returned products "is almost inevitable"
  ([Booqable help, 2026-08-19](https://help.booqable.com/en/articles/7978695-how-to-handle-security-deposits-and-damaged-products-on-orders)).
  A vendor, not counted.
- Decor rental policy pages (deposit deductions for missing or broken pieces) appeared in search results but weren't
  read, so they aren't cited. They would show a practice, not a pain.

**(b) People look for or build a fix.**

- Reservety's decor page still marks the count of returned items "In beta testing"; plans start at "$59/mo"
  ([Reservety](https://reservety.com/solutions/decor-rental-software.html), © 2026).
- TapGoods' guide to damaged-equipment reports tells owners to attach documents to the order
  ([TapGoods, 2026-01-16](https://www.tapgoods.com/pro/blog/tool-equipment-rental-software/equipment-rental-inventory-tracking/damaged-equipment-report/)).
  A vendor's guide, not a feature page.

**(c) Someone pays.** Owners pay Booqable ($29 and up) and Reservety ($59 and up), which include returns. Nobody is
shown paying for a return check alone.

Evidence 2: every source is a seller of a fix.

### 2. Competition and New entrants

**New entrants (since 2024-12)**

- **Count: 0 counted.** [Decora](https://github.com/Abdulhadiny/Decora) ("Event-Rental Operations Platform", repo
  created 2026-08-10) was found but not read, so it isn't counted.
- **Who built them:** funded rental tools cover it (Booqable, Reservety in beta, RW Elephant, TapGoods). No owner-built
  tool found.
- **Searched:** GitHub repos created since 2024-12-01 for "decor rental" (60: rental companies' websites and student
  projects) and "event rental return" (5, none for this job); web searches for Booqable and Goodshuffle return checks,
  owners on damaged returns and deposits, and rental damage-report software.

### 3. Buyer count and price

- **Niche buyers:** 3,406. WeddingWire's vendor index shows "Event Rentals 3,406 vendors"
  ([WeddingWire](https://www.weddingwire.com/wedding-vendors), re-read today; 3,405 on 2026-12-07). Many are tent,
  chair or equipment firms.
- **Share with the problem:** 50%, the baseline's guess: the decor-focused share. App buyers: 3,406 × 50% = 1,703.
- **Price:** $12 a month, the baseline's guess for an add-on.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 8 | $96 | $1,152 |
| Medium | 2% | 34 | $408 | $4,896 |
| High | 5% | 85 | $1,020 | $12,240 |

The high case is unlikely: the owners who'd pay already run a rental tool that does this.

### 4. Scores (critic-style)

| Factor | Score | Deciding fact |
|---|---|---|
| Evidence | 2 | Only vendor pages; no owner voice |
| Willingness to pay | 2 | Booqable's $29 plan already handles per-item returns and deposit deductions. New entrants: 0 counted |
| Ease | 7 | Orders with item counts, a check-in screen, photos, and a charge summary; it needs the owner's order data, so an import or an integration |
| Risk | 9 | Couples' contacts and order lines; the app records damage but takes no payment |

Hard filter F doesn't apply: the app records deductions and never holds or moves the deposit.

### 5. Reach

Unchanged from the baseline: WeddingWire and The Knot profiles and owners' own sites, by metro.

### Source log for this pass

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://help.booqable.com/en/articles/7978695-how-to-handle-security-deposits-and-damaged-products-on-orders | vendor help | yes (competition) | no |
| https://reservety.com/solutions/decor-rental-software.html | vendor | yes (still beta) | no |
| https://rwelephant.com/blog/dealing-with-damages-in-your-event-rental-business | vendor blog | yes (vendor) | no |
| https://www.tapgoods.com/pro/blog/tool-equipment-rental-software/equipment-rental-inventory-tracking/damaged-equipment-report/ | vendor blog | no (guide only) | no |
| https://www.weddingwire.com/wedding-vendors | directory | yes (count) | no |
| https://booqable.com/blog/batch-product-checks | vendor blog | no | yes (404) |
| https://booqable.com/blog/product-checks | vendor blog | no | yes (404) |

GitHub was searched through its API. **Bias note:** no source in this pass is independent of a rental-software seller.

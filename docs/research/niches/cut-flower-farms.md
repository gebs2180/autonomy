# Cut-flower farms: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`.

**Hard filter note:** the marketplaces here (Rooted Farmers, collectives) take orders and payments between farms and
florists, and charge transaction fees. A lab app must not: it may publish a farm's list and collect requests, but the
farm invoices and is paid in its own tools. That keeps it outside "money between users".

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | Growers build their own: an Airtable "fresh list" guide by a farmer-florist, an owner-style sales logger (2026), and a farm-math library behind a new product (2026). A farmer-florist also launched a florist-sourcing platform in 2026. | [Team Flower](https://education.teamflower.org/learn/growing/ssl/farmers-heres-how-to-easily-create-an-exceptional-product-availability-list), [Farmers to Florists](https://farmerstoflorists.com) |
| Funded software | 2 | The availability job is covered at every price: Tend (free plan; $30 Pro with availability calendars), Rooted Farmers ($174–375 a year plus fees), Farmers to Florists ($25 a month), Local Line ($87–399 a month). | [Tend pricing](https://tend.com/pricing), [Rooted pricing](https://www.rootedfarmers.com/pricing), [Local Line pricing](https://localline.co/pricing) |
| Buyers pay | 3 | Farms pay for Rooted and collective fees (the Maine collective charges $200 a year plus 25% of each sale, Rooted fees included). Testimonials name paid platforms. No independent review read. | [Maine Flower Collective](https://maine-flower-collective.squarespace.com/growers), [Rooted](https://www.rootedfarmers.com/) |
| Reach | 4 | ASCFG "represents more than 2,300 members" (Sept. 2026), runs farm tours and regional directors; hubs and collectives gather farms by region. | [Perishable News, 2026-09-17](https://perishablenews.com/floral/new-cut-flower-varieties-center-stage-in-association-of-specialty-cut-flower-growers-fall-cut-flower-quarterly/) |
| Risk | 4 | Little personal data, but the natural next step (orders, invoices, payouts) runs into the money-between-users filter; the app must stop at the list. | |
| **Total** | **16** | The quick score was 19, so the change is **−3**: builder density (−1), funded software (−1) and risk (−1). | |

## 2. Who already builds here

**Free or hobbyist tools:**

- Airtable, by a grower's own [guide](https://education.teamflower.org/learn/growing/ssl/farmers-heres-how-to-easily-create-an-exceptional-product-availability-list)
  on Team Flower (dated "Jun 17", year not shown): "a basic Airtable account is free", and florists need no account.
- Tend's free plan ([pricing](https://tend.com/pricing)), one user.
- [fantasy-farm-flowers](https://github.com/jwesleyc123/fantasy-farm-flowers) (2026-11-28): a sales logger for one
  farm's holiday markets and farm stand, stored in the browser.
- [flower-farm-math](https://github.com/SaschaHeyer/flower-farm-math) (2026-06-13): an open-source library for stem
  counts, CSA pricing and weekly bloom-to-sales reconciliation; the README markets a product called Stemwise.
- [bloom-and-grow](https://github.com/falufox/bloom-and-grow) (2025-07-30): flower-farm planning app, individual.

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [Local Line](https://localline.co/pricing) | Core $109 a month ($87 annual), Premium $199 ($159), Ultimate $399 ($319); card fees 2.5–2.9% + $0.30 | Farm e-commerce with wholesale price lists, invoicing and a wholesale marketplace; not flower-specific. |
| [Rooted Farmers](https://www.rootedfarmers.com/pricing) | Farm Essentials $174 a year, Farm Pro $375; hubs $369–699; plus 7.9% + $0.30 on card sales (5.5% + $0.30 off-platform) | Flower-first marketplace: inventory, availability, pre-orders, invoicing and payouts. |
| [Tend](https://tend.com/pricing) | Free; Pro $30 a month; Ultimate $75; Enterprise from $400 | Crop planning, harvest planning, availability calendars for florists, orders and invoicing. Says "Tend is in Beta". |
| [Farmers to Florists](https://farmerstoflorists.com) | Farmer $25 a month ($300 a year); florists free or $17 Pro | Crop plan to projected availability; florists browse and order. Podcast season 1 ran March–June 2026. |

Farmbrite's flower page returned 404 and wasn't read.

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Weekly availability list sent to florists (the quick score's gap) | 2 (filling): Farmers to Florists, Tend | $10,260 |
| 2. Delivery runs and shared pickups for florist orders | 0 | $5,520 |
| 3. Weekly reconciliation: stems cut, sold and dumped | 2 (filling): Stemwise library, one farm's sales logger | $6,624 |

Gap 1 has the best evidence, including measured florist demand, but the market already has a free plan and a
2026 entrant built for exactly this.

**Niche buyers for all three gaps:** ASCFG "represents more than 2,300 members"
([Perishable News, 2026-09-17](https://perishablenews.com/floral/new-cut-flower-varieties-center-stage-in-association-of-specialty-cut-flower-growers-fall-cut-flower-quarterly/)).
Members include growers in Canada and hobby-scale farms.

### Gap 1: weekly availability list sent to florists

**Problem:** each week a farm tells florists what is ready, in what quantity and when; lists go out as PDFs, emails
or website edits, and availability changes overnight.

**Evidence:**

- A farmer-florist on lists: "Better to underestimate than be unable to deliver what you promised."
  The same guide describes sending PDFs, editing a website weekly and typing long email lists
  ([Team Flower](https://education.teamflower.org/learn/growing/ssl/farmers-heres-how-to-easily-create-an-exceptional-product-availability-list),
  year not shown).
- A university survey of 170 florists (January 2024): florists suggested "a website or weekly email featuring
  pictures", and half needed at least five days' notice ([USU Extension, Aug. 2024](https://extension.usu.edu/apec/research/intermountain-west-florist-local-cut-flower-sourcing-preferences)).
- A survey of eight wholesalers: "Two-thirds of respondents indicated a need for predictive scheduling"
  ([USU Extension, 2024-08-14](https://extension.usu.edu/apec/research/intermountain-west-wholesale-cut-flower-buyer-market-assessment)).
- A farm's wholesale page: "Our availability list will be updated on Rooted every Tuesday."
  ([Broad Turn Farm](https://broadturnfarm.com/pages/wholesale-flowers), date not shown).

Four independent sources, with florist demand measured in a survey; no grower asks for software, so only the problem
is shown. Critic cap: evidence 5.

**What they use today:** email lists, Airtable, Google Forms, Rooted Farmers, Tend's calendars, hubs and collectives.

**Willingness to pay:** farms pay Rooted ($174–375 a year plus fees); Tend and Airtable are free. Critic band: 2–3
(free tools for this job; two new entrants).

**New entrants**

- **Count: 2 since 2024-12, so the gap is filling.**
  - [Farmers to Florists](https://farmerstoflorists.com): "Built by a Farmer & Florist"; farmers update availability
    from a crop plan, florists browse and order; $25 a month for farms. First seen: its podcast's first episode,
    2026-03-03 ([RSS.com](https://rss.com/podcasts/farmers-to-florists)). Owner-built (a farmer-florist).
  - [Tend](https://tend.com/solutions/flower-farm-management): "availability calendars" with stem counts to send to
    florists; in beta; launch date not shown (a 2025 award is on its pricing page). Funded company.
- **Who built them:** a farmer-florist and a funded company.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "flower farm" (109; farm websites, games, 2 planning apps), "cut flower"
    (90; none for lists), "flower availability list" (0), "wholesale flowers florists" (1, a distributor's site).
  - Product Hunt "flower farm": delivery and gardening products, nothing for growers.
  - Alternatives: Local Line's flower pages, Rooted, the Johnny's Seeds article on collectives (read mostly as a
    summary, not cited).
  - Google Play "flower farm planner": garden planners and games. App Store: not searched beyond the play results.
  - Forums for "spreadsheet" and AI builders: the Airtable guide; an Etsy shop of "calculators and planners ... built
    by a flower grower" refused (403).

**Revenue potential**

- **Niche buyers:** ASCFG, more than 2,300 members (Sept. 2026).
- **Share with this problem:** 50%, a guess: farms that sell wholesale to florists rather than only at markets or by
  CSA. App buyers: 1,150.
- **Price:** $15 a month, between Rooted's $14.50 a month (billed yearly) and Farmers to Florists' $25.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 5 | $75 | $900 |
| Medium | 2% | 23 | $345 | $4,140 |
| High | 5% | 57 | $855 | $10,260 |

The high case is unlikely: Tend's free plan and Airtable do this job.

### Gap 2: delivery runs and shared pickups for florist orders

**Problem:** small farms can't drive to every florist; they set minimums and fees, or arrange shared pickups.

**Evidence:**

- A grower in a hub: "There's no way I could race around to five different flower shops"
  ([News Tribune, 2026-10-15](https://www.newstribune.com/news/2026/oct/15/farm-to-florist/)).
- The florist survey: "delivery capabilities were a barrier to sourcing local cut flowers" (80% of respondents)
  ([USU Extension](https://extension.usu.edu/apec/research/intermountain-west-florist-local-cut-flower-sourcing-preferences)).
- A farm runs a shared designer contact sheet so florists coordinate a central pickup, and sets delivery minimums of
  $200–500 by distance ([Broad Turn Farm](https://broadturnfarm.com/pages/wholesale-flowers)).
- A collective's draw for growers: "Share delivery and staffing expenses."
  ([Maine Flower Collective](https://maine-flower-collective.squarespace.com/growers)).

Four sources, but the common fix is a hub or collective, not software. Critic cap: evidence 5.

**What they use today:** hubs (Missouri Flower Exchange, Twin Cities, Maine), shared spreadsheets, delivery minimums.

**Willingness to pay:** collectives charge $200 a year plus a share of sales, but they sell logistics and buyers, not
software. Critic band: 3.

**New entrants**

- **Count: 0** for flower-farm delivery planning since 2024-12.
- **Searched:** GitHub since 2024-12-01 ("flower farm", "cut flower", "wholesale flowers florists"); Rooted's hub plans
  (Hub $369–699 a year) cover collectives; Product Hunt and Google Play (nothing for this job).

**Revenue potential**

- **Niche buyers:** ASCFG, more than 2,300 members.
- **Share with this problem:** 40%, a guess: farms delivering to several florists themselves. App buyers: 920.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 4 | $40 | $480 |
| Medium | 2% | 18 | $180 | $2,160 |
| High | 5% | 46 | $460 | $5,520 |

### Gap 3: weekly reconciliation of stems cut, sold and dumped

**Problem:** farms don't know per variety how many stems they cut, sold to each channel, and composted, which drives
next year's planting.

**Evidence:**

- A developer's README for a flower-farm product: "the farmer-florist does it by hand every Sunday night across
  three spreadsheets" ([flower-farm-math](https://github.com/SaschaHeyer/flower-farm-math)). Vendor voice.
- A farm built its own sales logger for markets and the farm stand
  ([fantasy-farm-flowers](https://github.com/jwesleyc123/fantasy-farm-flowers), 2026-11-28).
- Tend's Pro plan sells "Harvest planning across storage, sales & in-field availability" ([Tend](https://tend.com/solutions/flower-farm-management)).

No grower describes it as a pain in their own words. Critic cap: evidence 3.

**What they use today:** spreadsheets, Tend, notebooks.

**Willingness to pay:** unproven; Tend bundles it at $30. Critic band: 3.

**New entrants**

- **Count: 2 since 2024-12, so the gap is filling.** [flower-farm-math](https://github.com/SaschaHeyer/flower-farm-math)
  (2026-06-13, individual developer, behind a product called Stemwise) and
  [fantasy-farm-flowers](https://github.com/jwesleyc123/fantasy-farm-flowers) (2026-11-28, one farm's logger). Also
  [bloom-and-grow](https://github.com/falufox/bloom-and-grow) (2025-07-30), a planning app, not counted.
- **Searched:** GitHub since 2024-12-01 ("flower farm", "cut flower"); Google Play "flower farm planner" (garden apps);
  Product Hunt (nothing).

**Revenue potential**

- **Niche buyers:** ASCFG, more than 2,300 members.
- **Share with this problem:** 40%, a guess: farms selling in more than one channel. App buyers: 920.
- **Price:** $12 a month, a guess below Tend Pro.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 4 | $48 | $576 |
| Medium | 2% | 18 | $216 | $2,592 |
| High | 5% | 46 | $552 | $6,624 |

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://broadturnfarm.com/pages/wholesale-flowers | farm's own page | yes | no |
| https://education.teamflower.org/learn/growing/ssl/farmers-heres-how-to-easily-create-an-exceptional-product-availability-list | education platform (grower author) | yes | no |
| https://extension.usu.edu/apec/research/intermountain-west-wholesale-cut-flower-buyer-market-assessment | extension | yes | no |
| https://extension.usu.edu/apec/research/intermountain-west-florist-local-cut-flower-sourcing-preferences | extension | yes | no |
| https://www.localline.co/digitize-your-wholesale-flower-sales | vendor page | no (guide index) | no |
| https://localline.co/pricing | vendor page | yes | no |
| https://www.etsy.com/shop/CutandBloomCoShop | product listing | no | yes (403) |
| https://rss.com/podcasts/farmers-to-florists | podcast (vendor host) | yes | no |
| https://www.ascfg.org/llms.txt | association | no | yes (404) |
| https://www.ascfg.org/ | association | no (no count) | no |
| https://www.ascfg.org/wp-content/uploads/ASCFG-General-Press-Release.pdf | association | no | yes (403) |
| https://perishablenews.com/?p=105094 | trade news (2014) | no (700 members in 2014, stale) | no |
| https://perishablenews.com/floral/new-cut-flower-varieties-center-stage-in-association-of-specialty-cut-flower-growers-fall-cut-flower-quarterly/ | trade news | yes | no |
| https://farmerstoflorists.com and app.farmerstoflorists.com/pricing | vendor page | yes | no |
| https://www.rootedfarmers.com/ and /pricing | vendor page | yes | no |
| https://www.floraldaily.com/article/9258469/rooted-farmers-designed-by-flower-farmers-for-flower-farmers | trade news (2020) | yes (history) | no |
| https://www.newstribune.com/news/2026/oct/15/farm-to-florist/ | newspaper | yes | no |
| https://tend.com/solutions/flower-farm-management and /pricing | vendor page | yes | no |
| https://farmbrite.com/solutions/flower-farming | vendor page | no | yes (404) |
| https://www.johnnyseeds.com/growers-library/flowers/flower-farming/collective-selling-models-for-flower-farmers.html | seed company article | no (read mostly as summary) | no |
| https://maine-flower-collective.squarespace.com/growers | collective | yes | no |
| https://blubrry.com/1468976/96151702/episode-608-new-crop-pricing-tools-with-rooted-farmers-amelia-ihlo-and-garden-state-flower-cooperatives-leah-ducey | podcast | no (redirected off-site, not followed) | yes |
| https://raw.githubusercontent.com/SaschaHeyer/flower-farm-math/main/README.md | repo README (vendor) | yes | no |
| https://www.producthunt.com/search?q=flower%20farm | launch site | no | no |
| https://play.google.com/store/search?q=flower%20farm%20planner&c=apps | app store search | no | no |

**Totals:** 25 entries; 14 gave evidence, 6 loaded without evidence, 5 refused or failed. By type: 7 vendor pages or
vendor-written, 3 association pages, 3 trade news, 2 extension reports, 2 podcasts, and 1 each of farm page,
education platform, newspaper, collective, seed-company article, product listing, launch site and app store search.

**New entrants pass, 2026-12-07.** GitHub was searched through its API (repos created since 2024-12-01); repos above
were read.

**Bias note:** the USU surveys cover the Intermountain West only (Utah and neighbors), and the wholesaler survey had 8
respondents. Grower voices beyond one guide and one newspaper quote weren't reached; Slow Flowers podcast pages,
Facebook groups and Reddit weren't read.

## 5. Reach notes

- **ASCFG:** more than 2,300 members (Sept. 2026), regional directors, 2026 farm tours.
- **Hubs and collectives:** Missouri Flower Exchange, Maine Flower Collective, Twin Cities Flower Exchange and others
  gather farms by region; Rooted sells to them as hubs.
- **Slow Flowers and Team Flower:** podcasts and education platforms with grower audiences; not read for counts.
- **Ten in a week?** Yes: farms post wholesale pages and contact emails, and ASCFG regions cluster them. Zach contacts
  them himself.

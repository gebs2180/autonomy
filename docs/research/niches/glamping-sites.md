# Glamping sites: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. This is the glamping-only slice; metering, seasonal sites and workampers are in
`campgrounds-rv-parks.md` and aren't repeated. No hard filter stops the niche. Hot tubs carry a public-health rule in
at least one state (gap 2), which a log helps meet but doesn't need a lawyer for.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | GitHub has 32 "glamping booking" repos since 2024-12, mostly single-site booking sites and course projects, and four new hot tub log apps for home owners (one an owner's own Cloudflare Workers and D1 tracker). No owner-built tool for running a glamping site's operations was found. | [hot-tub-time-machine](https://github.com/tarekrached/hot-tub-time-machine), [Tubwise](https://mufa-tech.github.io/tubwise/) |
| Funded software | 3 | Add-ons are sold through Hipcamp Extras, RoverPass, Bedful, Bookinglayer and Campspot. Nothing found in glamping or campground software logs hot tub water tests. | [Hipcamp Extras guide](https://www.hipcamp.com/journal/hosting/what-makes-a-good-hipcamp-extra), [Bedful](https://bedful.com/booking-system/pricing), [RoverPass](https://software.roverpass.com/glamping-reservation-software) |
| Buyers pay | 4 | Glamping booking tools charge £20–52 a month (Bedful), £20–50 a month plus about £2 a unit (GlampManager) and $99 a month minimum (RoverPass). | [GlampManager](https://glampmanager.com/), [Bedful](https://bedful.com/booking-system/pricing), [RoverPass](https://software.roverpass.com/glamping-reservation-software) |
| Reach | 2 | A firm's database cited on an investor blog "tracks 745 glamping properties"; the American Glamping Association's site failed DNS; Hipcamp hosts can't be counted or contacted as a list. | [MMCG](https://mmcginvest.com/post/the-us-glamping-industry-enters-its-institutional-era), [Hipcamp host page](https://hipcamp.com/host) |
| Risk | 4 | Guest data is light (stays, add-on orders). A hot tub log records water tests, not health advice; dosing advice would raise the risk. Legionella is linked to rental hot tubs. | [CDC](https://www.cdc.gov/legionella/wmp/vacation-rental.html) |
| **Total** | **16** | The quick score was 17, so the change is **−1**: builder density (−1), reach (−1) and funded software (+1). Pays and risk match the quick score. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [Hipcamp](https://hipcamp.com/host): "It's free" to list; commission on confirmed bookings, rate not shown on the
  host page. Its Extras let hosts sell goods, rentals and experiences; a staff guide lists a "Firewood bundle" at $15
  and a hot tub session at $65 as top performers
  ([Hipcamp journal](https://www.hipcamp.com/journal/hosting/what-makes-a-good-hipcamp-extra), date not shown). The
  help article on Extras' fee split refused (403).
- [Breezeway](https://www.breezeway.io/pricing): turnover and inspection software; "Run your very first property on
  Breezeway absolutely free!", then $19.99 a unit a month.
- Hot tub logs for owners: [Tubwise](https://mufa-tech.github.io/tubwise/) (free tier, one-time Pro, repo created
  2026-10-22), [hot-tub-time-machine](https://github.com/tarekrached/hot-tub-time-machine) (2026-02-17, one owner's
  tracker on Cloudflare Workers and D1), an iOS hot tub logger (2026-01-17) and a pool and hot tub log app
  (2026-05-03). None mentions rentals.
- Single-site glamping booking builds on GitHub since 2024-12 (see gap 1's Searched list), plus
  [OpenStays](https://github.com/murdawkmedia/openstays) (2026-07-07), an open-source booking engine for independent
  stays.

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [GlampManager](https://glampmanager.com/) | £20 or £25 a month plus £2 or £2.40 per unit (Essential); Premium £50 plus £2 per unit; ex VAT | Glamping booking; no extras, maintenance or hot tub feature listed |
| [Bedful](https://bedful.com/booking-system/pricing) | Light £20, Plus £30, Pro £52 a month paid annually; £1 per pitch, £3 per glamping unit; setup £100–180 | "Upsell Extras in the booking flow"; Pro adds an Extras Hub |
| [RoverPass](https://software.roverpass.com/glamping-reservation-software) | From $99 a month; $3.50 per reservation credited | Experiences, merch and daily rentals at checkout |
| [Bookinglayer](https://bookinglayer.com/pricing) | Examples only: 260€ and 410€ a month | 17 add-ons including a customer portal for extras |
| [Reservety](https://reservety.com/guides/campground-rv-parks/glamping-management-software.html) | 14-day trial; price not on the guide | Vendor guide (2026) naming Campspot, ResNexus, CampLife, Hipcamp, RoverPass, Newbook |
| [Campspot](https://software.campspot.com/blog/cross-selling-upselling-campgrounds-tips-drive-revenue/) | Not read here (see campgrounds file) | Promotes "firewood and firestarters" at checkout (2024-07-29) |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Add-on bookings (firewood, hot tub, hampers) | 1 dated (Reservety's 2026 guide); at least 6 current tools already sell add-ons | $4,680 |
| 2. Hot tub water-test log per tub, per turnover | 0 for rentals; 4 owner apps (2026) | $1,512 |
| 3. Turnover checklist for off-grid units (propane, toilets, linens) | 0 for glamping; general turnover apps have free tiers | $3,480 |

**Niche buyers for all three gaps:** an investor blog (published 2026-03-22) says a consultancy's database "tracks 745
glamping properties and 3,409 units across all 50 states"
([MMCG](https://mmcginvest.com/post/the-us-glamping-industry-enters-its-institutional-era)). The page's own reference
list cites a different source for it, and it's a tracked count, not a census, so it undercounts small hosts on
Hipcamp. Use 745. Hipcamp's host page gives no host count.

### Gap 1: add-on bookings (firewood, hot tub, hampers)

**Problem:** glamping sites sell extras (firewood, hot tub sessions, breakfast hampers, s'mores kits) and need them
booked, paid and handed to staff before the guest arrives.

**Evidence:**

- Hipcamp's staff guide lists a firewood bundle at $15 and a hot tub session at $65 as top-performing extras
  (date not shown, [Hipcamp journal](https://www.hipcamp.com/journal/hosting/what-makes-a-good-hipcamp-extra)).
- A vendor guide names "Firewood bundles, breakfast hampers, hot tub sessions" as glamping add-ons (2026,
  [Reservety](https://reservety.com/guides/campground-rv-parks/glamping-management-software.html)).
- A guest-guide vendor's upsell list, 2023-01-23: charcuterie boards, late check-out, a ready fire pit
  ([Touch Stay](https://touchstay.com/blog/how-to-upsell-products-as-part-of-the-glamping-experience)).

All three are sellers of a fix, so none counts as an independent source. Evidence: 1–2.

**What they use today:** Hipcamp Extras, the extras features in Bedful, RoverPass, Bookinglayer and Campspot, or a
message after booking.

**Willingness to pay:** buyers pay for booking tools that already include extras, and Hipcamp's is free to list.
Critic band: 1–2.

**New entrants**

- **Count: 1 dated since 2024-12** (Reservety's 2026 guide; Reservety's own launch date not shown). Bedful's Extras
  Hub and Bookinglayer's portal add-ons: dates not shown. Not filling by the two-entrant rule, but already covered.
- **Who built them:** funded booking vendors and a marketplace. No owner-built add-on tool found.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "glamping" (567, mostly single-site websites), "glamping booking" (32,
    single-site booking apps and course projects, some with discount and promotion systems), "glamping management"
    (3, a course project, OpenStays and an Indonesian admin app).
  - Product Hunt and Indie Hackers by web search: none for glamping extras.
  - Vendor comparison pages: Reservety's guide names Reservety, Campspot, ResNexus, CampLife, Hipcamp, RoverPass and
    Newbook.
  - App Store by web search: none glamping-specific.
  - Forums: Hipcamp's journal (read); the Hipcamp help article on Extras refused (403). No "I built" post found.

**Revenue potential**

- **Niche buyers:** 745 tracked glamping properties.
- **Share with this problem:** 70%, a guess. It rests on extras being standard in the vendor pages above. App buyers:
  521.
- **Price:** $15 a month, a guess below Bedful's lowest plan.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 2 | $30 | $360 |
| Medium | 2% | 10 | $150 | $1,800 |
| High | 5% | 26 | $390 | $4,680 |

The high case is unlikely: the booking tools these sites already pay for include extras.

### Gap 2: a hot tub water-test log per tub, per turnover

**Problem:** sites with private hot tubs must keep water safe between guests; tests, chemicals added and drains are
done by whoever turns the unit over, and records are thin or missing.

**Evidence:**

- Vermont's licensed-lodging guidance (April 2026): "You must test each pool, hot tub or recreational water facility
  (RWF) daily", and keep testing logs on site for at least a year for the inspector
  ([Vermont Department of Health](https://www.healthvermont.gov/sites/default/files/document/env-fl-pool-hot-tub-water-quality.pdf)).
- The CDC, 2026-01-22: "Monitor and maintain adequate disinfectant levels, even when the hot tub isn't in use."
  About half of travel-linked Legionnaires' patients at rentals reported hot tub use
  ([CDC](https://www.cdc.gov/legionella/wmp/vacation-rental.html)).
- Short-term rental owners, 2023: "Use test strips and check levels every time"; a property manager: "We don't do
  any testing." ([BiggerPockets](https://biggerpockets.com/forums/530/topics/1149129-how-do-you-take-care-of-the-hot-tub-in-your-str)).
- A rental listing site's guide, 2026-09-26: "Log the reading at every turnover."
  ([Houfy](https://www.houfy.com/blog/vacation-rental-hot-tub-maintenance-and-rules-for-hosts)).

A rule, a health agency and one owners' thread show the job and uneven practice. The owners are short-term rental
hosts, not glamping sites, and no one asks for software. The critic would score evidence at 3–4.

**What they use today:** test strips and memory, a paper log, a hired hot tub service, or home-owner apps such as
Tubwise.

**Willingness to pay:** no paid tool for rental hot tub logs was found; free and one-time owner apps exist, and paper
works. Critic band: 3.

**Scope note:** the app should log readings and flag out-of-range values against the operator's own targets, not give
dosing or health advice.

**New entrants**

- **Count: 0 since 2024-12 for rentals or glamping.** Four hot tub log apps for owners appeared in 2026:
  [Tubwise](https://mufa-tech.github.io/tubwise/) (repo 2026-10-22),
  [hot-tub-time-machine](https://github.com/tarekrached/hot-tub-time-machine) (2026-02-17), an iOS hot tub logger
  (2026-01-17) and a pool and hot tub log app (2026-05-03). Not filling for this buyer, but the job is easy to copy.
- **Who built them:** one owner built their own (hot-tub-time-machine, on Cloudflare Workers and D1); the rest are
  small developers.
- **Searched:** GitHub since 2024-12-01, "hot tub log" (5) and "spa water log" (3, none relevant); web search for
  rental hot tub logs (guides and forums, no tool); App Store by web search (pool and spa apps for owners); Product
  Hunt and Indie Hackers by web search (none); forums: BiggerPockets (read), Airbnb community (redirected to an index,
  not read), Trouble Free Pool (bot check, not read).

**Revenue potential**

- **Niche buyers:** 745.
- **Share with this problem:** 40%, a guess. It rests on hot tubs being a common glamping amenity (Hipcamp's top
  extras list one); no count of sites with tubs was found. App buyers: 298.
- **Price:** $9 a month, a guess for a single-purpose log.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 1 | $9 | $108 |
| Medium | 2% | 5 | $45 | $540 |
| High | 5% | 14 | $126 | $1,512 |

The niche count is too small to carry this app alone; the same log would sell to short-term rental hosts with hot
tubs, which is outside this niche's count.

### Gap 3: a turnover checklist for off-grid units

**Problem:** glamping units turn over like cabins but with propane, composting toilets, water tanks, solar batteries
and canvas to check, and cleaners need a per-unit list.

**Evidence:**

- A guest-guide vendor lists "a ready fire pit" and mid-stay cleans among glamping services (2023-01-23,
  [Touch Stay](https://touchstay.com/blog/how-to-upsell-products-as-part-of-the-glamping-experience)).
- Breezeway sells turnover and inspection checklists, free for one property
  ([Breezeway](https://www.breezeway.io/pricing)).

No operator source describes the problem. Evidence: 1–2.

**What they use today:** paper checklists, Breezeway or Turno (Turno's pricing refused, 403), or the booking tool's
housekeeping view.

**Willingness to pay:** general turnover apps have free tiers and per-unit prices near $20. Critic band: 1–2.

**New entrants**

- **Count: 0 glamping-specific since 2024-12.** Breezeway's free tier: date not shown.
- **Who built them:** funded short-term rental vendors.
- **Searched:** GitHub since 2024-12-01, "glamping management" (3, none for turnover); web search for glamping
  turnover checklists (cleaning-app pages only); Product Hunt and Indie Hackers by web search (none).

**Revenue potential**

- **Niche buyers:** 745.
- **Share with this problem:** 80%, a guess. Most units turn over between guests. App buyers: 596.
- **Price:** $10 a month, a guess below Breezeway's $19.99 per unit.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 2 | $20 | $240 |
| Medium | 2% | 11 | $110 | $1,320 |
| High | 5% | 29 | $290 | $3,480 |

The high case is unlikely: no evidence, and free general tools exist.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://support.hipcamp.com/hc/en-gb/articles/360024824012-How-do-Extras-work | vendor help | no | yes (403) |
| https://support.hipcamp.com/hc/en-us/articles/360024824012-How-do-Extras-work- | vendor help | no | yes (403) |
| https://www.hipcamp.com/journal/hosting/what-makes-a-good-hipcamp-extra | vendor blog | yes | no |
| https://hipcamp.com/host | vendor page | yes | no |
| https://glampmanager.com/ | vendor page | yes | no |
| https://www.bookinglayer.com/add-ons | vendor page | yes | no |
| https://bookinglayer.com/pricing | vendor page | yes | no |
| https://software.roverpass.com/glamping-reservation-software | vendor page | yes | no |
| https://bedful.com/booking-system/pricing | vendor page | yes | no |
| https://reservety.com/guides/campground-rv-parks/glamping-management-software.html | vendor guide | yes | no |
| https://software.campspot.com/blog/cross-selling-upselling-campgrounds-tips-drive-revenue/ | vendor blog | yes | no |
| https://touchstay.com/blog/how-to-upsell-products-as-part-of-the-glamping-experience | vendor blog | yes | no |
| https://www.breezeway.io/pricing | vendor page | yes | no |
| https://turno.com/pricing/ | vendor page | no | yes (403) |
| https://mufa-tech.github.io/tubwise/ | app page | yes | no |
| https://www.cdc.gov/legionella/wmp/vacation-rental.html | health agency | yes | no |
| https://www.healthvermont.gov/sites/default/files/document/env-fl-pool-hot-tub-water-quality.pdf | health agency | yes | no |
| https://community.withairbnb.com/t5/Support-with-your-bookings/Hot-tub-Maintenance/m-p/1625257 | forum | no | yes (redirect to index) |
| https://biggerpockets.com/forums/530/topics/1149129-how-do-you-take-care-of-the-hot-tub-in-your-str | forum | yes | no |
| https://www.troublefreepool.com/goto/post?id=1946906 | forum | no | yes (bot check) |
| https://www.houfy.com/blog/vacation-rental-hot-tub-maintenance-and-rules-for-hosts | listing-site blog | yes | no |
| https://www.lesliespool.com/blog/hot-tub-tips-for-rental-homes.html | retailer blog | no (body missing) | no |
| https://mmcginvest.com/post/the-us-glamping-industry-enters-its-institutional-era | investor blog | yes | no |
| https://koa.com/north-american-glamping-report/ | industry report | no (no operator count) | no |
| https://americanglampingassociation.com | association | no | yes (DNS failure) |

**Totals:** 25 URLs; 17 gave evidence, 2 loaded without evidence, 6 refused or failed. By type: 16 vendor, app and
listing-site pages (two of them Hipcamp help URLs, refused), 2 health-agency pages, 3 forum pages, 1 retailer blog, 1
investor blog, 1 industry report, 1 association (failed). GitHub repos were read through the GitHub API.

**Bias note:** almost every glamping source sells booking or turnover software. The only owner voices are short-term
rental hosts on BiggerPockets, not glamping operators. Glamping Facebook groups, the American Glamping Association and
Reddit weren't read.

## 5. Reach notes

- **Count:** 745 tracked properties (above); many more small hosts list on Hipcamp, which says "$300M+ earned" by
  hosts and "18 million campers" in 2025, without a host count.
- **Association:** RoverPass's page shows an American Glamping Association membership logo; the association's site
  failed DNS, so no member count was read.
- **Trade events:** not checked in this pass.
- **Ten in a week?** Probably. Glamping sites publish contact forms on their own sites and listings, though many are
  side businesses with no phone. Zach contacts them himself.

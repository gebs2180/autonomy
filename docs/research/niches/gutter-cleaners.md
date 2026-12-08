# Gutter cleaners: sourced niche score

Baseline pass, 2026-12-07. Web search, web fetch, the built-in browser, and the public pages of the Window Cleaning
Resource (WCR) and Pressure Washing Resource (PWR) forums. No Reddit and no accounts. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`; caps
follow `agents/critic.md`. No hard filter applies: nothing here needs a lawyer, moves money between users or serves
financial services.

Gutter cleaning is mostly an add-on for window cleaners and pressure washers, so most of its operator talk lives in
their forums. Both trades already have sourced research (`window-cleaners.md`, `pressure-washers.md`), and this file
counts their new entrants where the job is the same.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | Few gutter-only builds: one owner's business hub (2026), a multi-trade quote app and a window-and-gutter quote calculator. But gutter work rides on window and pressure-washing tools, and the window cleaners' rebook-reminder job has 7 new entrants. | [Owner's hub](https://github.com/jaykk99/gutter-genie-master), [QuickQuote](https://github.com/jamesculp247-hub/QuickQuote), `window-cleaners.md` |
| Funded software | 2 | QuoteIQ (from $29.99 a month) and ResponsiBid (free to $229) quote exterior work, and Jobber sends automated reminders from its Connect plan ($99 a month billed annually). | [QuoteIQ](https://myquoteiq.com/pricing/), [ResponsiBid](https://responsibid.com/pricing/), [Jobber](https://www.getjobber.com/pricing/) |
| Buyers pay | 3 | Operators name paid tools: one set up ResponsiBid for gutter prices (2019), another paid "$800 for 2 years" of SendJim reminder calls (2018). A gutter coach charges $197 a month. The evidence is old and mostly from window and pressure-washing operators. | [WCR, 2019](https://community.windowcleaner.com/t/sq-ft-gutter-cleaning-prices/49263), [PWR, 2018](https://pressurewashingresource.com/community/t/gutter-cleaning-season-100-hour/15751) |
| Reach | 2 | No gutter association found. WCR counts 34,150 accounts but 34 active in 30 days; the gutter-only coaching group on Skool has 7 members. IBISWorld counts 4,929 gutter services businesses (2024), installers included. | [WCR about](https://community.windowcleaner.com/about.json), [Skool](https://www.skool.com/six-figure-gutter-cleaner/about), [IBISWorld](https://www.ibisworld.com/industry-statistics/number-of-businesses/gutter-services-united-states/) |
| Risk | 5 | Customer addresses and roof photos; ordinary. Ladder and damage liability is the operator's, not the app's. | |
| **Total** | **15** | The quick score was 18, so the change is **−3**: builder density (−1), funded software (−1) and reach (−1) came in lower. Pays and risk match the quick score. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer):

- [gutter-genie-master](https://github.com/jaykk99/gutter-genie-master) (repo created 2026-09-22): the business hub of
  one gutter-cleaning company in Manitoba, called in its README the owner's "daily-driver dashboard": customers, quotes,
  a media vault and a call console on Cloudflare Pages and Supabase. Owner-built; no reminders in its README.
- [squeeky-clean-windows](https://github.com/codybohin/squeeky-clean-windows) (2026-06-19): a window and gutter
  cleaning company's website "with instant quote calculator".
- [QuickQuote](https://github.com/jamesculp247-hub/QuickQuote) (2026-04-21): instant estimates for several trades,
  gutter cleaning included, at $19 a month.
- Free satellite measuring in Google Earth and Maps, which operators already use for exterior quotes (see
  `pressure-washers.md`). One WCR operator checks "the house on Google and/or Bing" before bidding gutters
  ([2013](https://community.windowcleaner.com/t/gutter-estimates-how-do-you-handle-the-request/25476)).

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [QuoteIQ](https://myquoteiq.com/pricing/) | Essentials $29.99 (1 user) to Max $699.99 a month | Quotes, scheduling and AI tools on every plan |
| [ResponsiBid](https://responsibid.com/pricing/) | Startup free; Scaling $179; Pro $229 a month | Online quote calculator; WCR operators set gutter prices in it |
| [Jobber](https://www.getjobber.com/pricing/) | Core $49 a month ($29 billed annually); Connect $139 ($99) adds automated client reminders | General home-service tool |
| [Housecall Pro](https://www.housecallpro.com/pricing/) | Basic $79 a month ($59 billed annually) | General home-service tool |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Spring and fall rebook reminders (the quick score's gap) | 0 gutter-only; 7 for the same job among window cleaners (filling) | $22,140 |
| 2. Fall-rush booking by neighborhood, with date follow-up | 0 found; funded route tools cover part of it | $17,640 |
| 3. Proof of a clean: downspout flow and before-and-after photos | 0 gutter-only | $7,320 |

None is clearly open. Gap 1 is filling through window-cleaning tools; Gaps 2 and 3 rest on one podcast and old forum
threads. A fourth candidate, gutter quotes without knowing the linear feet, has good evidence (WCR, 2013 and 2019) but
is the same job as the pressure washers' satellite-quote gap, which has 6+ new entrants and two funded $29.99 tools.

**Niche buyers for all three gaps:** IBISWorld's page states "There was 4,929 Gutter Services in the U[S]" in 2024
([IBISWorld](https://www.ibisworld.com/industry-statistics/number-of-businesses/gutter-services-united-states/), read
2026-12-07; the count sits in the page's FAQ text). It includes gutter installers and leaves out the window cleaners
and pressure washers who clean gutters as an add-on. Use 4,929.

### Gap 1: spring and fall rebook reminders

**Problem:** most gutter customers book once or twice a year, around leaf fall. Operators send reminder cards, texts
or calls by hand each season, or wait for the customer to call.

**Evidence:**

- A window cleaner on fall gutter work: "most of my regular Gutter cust repeats come in November"
  ([WCR, 2015-10-28](https://community.windowcleaner.com/t/fall-gutter-cleaning/34719)).
- Another in the same thread: "When our fall reminder cards went out it was $10 off gutters" (same thread).
- A pressure washer during gutter season: "I set up the entire weeks reminder calls on Sunday"
  ([PWR, 2018-10-15](https://pressurewashingresource.com/community/t/gutter-cleaning-season-100-hour/15751)).
- A gutter-cleaning owner and podcaster: "you can end up cleaning gutters twice in the 4th quarter"
  ([Episode 190, 2023-10-06](https://share.transistor.fm/s/76e53f0a)), and on keeping gutter-guard customers "in the
  loop" for later work ([Episode 183, 2023-09-30](https://share.transistor.fm/s/e2a0360f)).

Three outlets, all describing the practice; none calls reminders a pain or asks for a tool. By the critic's rule
(a practice nobody calls a pain) evidence caps at 3.

**What they use today:** reminder postcards, SendJim ringless voicemail ("$800 for 2 years", PWR 2018), Jobber's automated
reminders, and the window cleaners' tools.

**Willingness to pay:** operators pay for reminders inside general tools. Jobber puts automated reminders on its $99
plan. Critic band: 3, because a general tool already does the job.

**New entrants**

- **Count: 0 gutter-only since 2024-12; 7 for the same job among window cleaners, so filling for the shared buyer.**
  `window-cleaners.md` lists 7 recurring-job and reminder tools for window cleaners created since 2024-12 (for example
  [Wyndos](https://github.com/tmcmahonnn92/wyndos), 2026-03-27, and
  [Window CRM](https://github.com/zacton19/CRM-project), 2026-11-03). Gutter work is an add-on for most of those buyers,
  so those tools serve it.
  - Owner-built, not counted here: [gutter-genie-master](https://github.com/jaykk99/gutter-genie-master) (2026-09-22)
    tracks customers and quotes for one gutter company; its README shows no reminders.
  - Before the window: [getSoapy](https://www.producthunt.com/products/getsoapy) (Product Hunt, "Launched 2yr ago";
    UK, from £7 a month), rounds and routes for window cleaners, gardeners and exterior cleaners.
- **Who built them:** individual developers and one owner, mostly for window cleaners.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "gutter cleaning" (171, nearly all company websites), "gutter cleaning
    reminder" (0), "gutter cleaning app" (2: QuickQuote and a homeowner assistant), "gutter quote" (17, websites and
    quote forms), "gutter guard" (37, websites and one warehouse inventory dashboard).
  - Product Hunt by web search: getSoapy; nothing gutter-only.
  - "Gutter cleaning software" searches: QuoteIQ, Housecall Pro, JobNimbus, Formitize, Service Fusion and
    ServiceTitan pages aimed at gutter cleaners (search results, not read); none is new or gutter-only.
  - App Store by web search: no gutter-only business app found.
  - Forums: WCR and PWR searches for gutter reminders, software and rebooking found threads from 2009–2021 and no "I
    built" post for gutters.

**Revenue potential**

- **Niche buyers:** 4,929 (IBISWorld, 2024).
- **Share with this problem:** 50%, a guess. Cleaners, not installers, have repeat customers; the forum posts and the
  podcast describe yearly or twice-yearly customers. App buyers: 2,464.
- **Price:** $15 a month, a guess: under Jobber's $99 reminder plan and near the $19 multi-trade quote app.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 12 | $180 | $2,160 |
| Medium | 2% | 49 | $735 | $8,820 |
| High | 5% | 123 | $1,845 | $22,140 |

The high case is unlikely: the window cleaners who do most gutter work already have new reminder tools.

### Gap 2: fall-rush booking by neighborhood, with date follow-up

**Problem:** gutter calls pile up in a few fall weeks. Booking first come, first served scatters the crew across town,
and batching by area means chasing each customer to fix a day and time.

**Evidence:**

- The gutter podcaster: jobs are best scheduled "as close to one another as possible", but you must "stay on top of
  the follow-up to pin down the day and time"
  ([Episode 255, 2023-12-26](https://share.transistor.fm/s/a1c38087)).
- The same host before the season: "we are about to get slammed in the next few weeks"
  ([Episode 205, 2023-10-26](https://share.transistor.fm/s/c10dd835)), and on the time change, "You have less time to
  do your work in the Fall" ([Episode 239, 2023-12-09](https://share.transistor.fm/s/5c851b4b)).
- A window cleaner: "This time of year we really shift gears into gutter cleaning season"
  ([WCR, 2015-10-28](https://community.windowcleaner.com/t/fall-gutter-cleaning/34719)).

Two outlets, and most of it is one host's show notes. The problem is shown; nobody asks for software. Evidence caps
at 3–4.

**What they use today:** the phone and a calendar; route optimization on QuoteIQ's and Jobber's higher plans.

**Willingness to pay:** unproven for a narrow tool. Route optimization is sold inside general tools. Critic band: 3.

**New entrants**

- **Count: 0 found since 2024-12.** No tool was found that groups booked gutter jobs by area and chases date
  confirmations. The nearest job, the window cleaners' rain-day reshuffle, also had 0 new entrants
  (`window-cleaners.md`).
- **Who built them:** none found.
- **Searched:**
  - GitHub, repos created since 2024-12-01: the gutter queries above; none schedules by area.
  - Product Hunt by web search: getSoapy plans rounds and routes for UK window cleaners (before the window).
  - Funded tools: QuoteIQ and Jobber route optimization (vendor pages); Upper sells route planning for gutter crews
    (found in a search, not read).
  - App Store and Google Play by web search: nothing gutter-only.
  - Forums: no "I built" post.

**Revenue potential**

- **Niche buyers:** 4,929.
- **Share with this problem:** 40%, a guess: operators with enough fall volume to batch, in leaf-fall regions. App
  buyers: 1,971.
- **Price:** $15 a month, a guess, as in Gap 1.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 9 | $135 | $1,620 |
| Medium | 2% | 39 | $585 | $7,020 |
| High | 5% | 98 | $1,470 | $17,640 |

### Gap 3: proof of a clean, with downspout flow and before-and-after photos

**Problem:** after a heavy rain, customers blame the gutter cleaner for leaks or flooding. Operators without
time-stamped photos or a downspout check have nothing to show.

**Evidence:**

- A window cleaner after a gutter job: "The customer is claiming that since I didn't flush the downspouts"
  ([WCR, 2018-10-29](https://community.windowcleaner.com/t/customer-blaming-me-for-basement-flooding/48506)); the
  thread runs to 88 posts.
- Another operator after a damage complaint: "I take pictures before I start"
  ([WCR, 2017-06-02](https://community.windowcleaner.com/t/gutter-job-gone-awry/43227)).
- The gutter podcaster: rinse "down through the downspouts on every job"
  ([Episode 228, 2023-11-21](https://share.transistor.fm/s/ffc00df7)).

Two outlets; the problem is shown, but the posts are old and nobody asks for a tool. Evidence caps at 3–4.

**What they use today:** phone photos with date stamps, CompanyCam (not read in this pass), Jobber job photos.

**Willingness to pay:** weak. General tools already store job photos. Critic band: 3.

**New entrants**

- **Count: 0 gutter-only since 2024-12.** Before-and-after photo features appear in general and other-trade builds,
  for example an owner-built junk removal job tracker with before-and-after photos
  ([junk-crm](https://github.com/aandpcleanoutsNJ/junk-crm), 2026-09-28), not counted.
- **Who built them:** none for this buyer.
- **Searched:** the GitHub, Product Hunt, App Store and forum searches above; Formitize's gutter app lists
  before-and-after photos (vendor page found in a search, not read).

**Revenue potential**

- **Niche buyers:** 4,929.
- **Share with this problem:** 25%, a guess resting on two forum threads. App buyers: 1,232.
- **Price:** $10 a month, a guess; general tools include photos.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 6 | $60 | $720 |
| Medium | 2% | 24 | $240 | $2,880 |
| High | 5% | 61 | $610 | $7,320 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://community.windowcleaner.com/t/gutter-estimates-how-do-you-handle-the-request/25476 | forum (2013) | yes | no |
| https://community.windowcleaner.com/t/fall-gutter-cleaning/34719 | forum (2015) | yes | no |
| https://community.windowcleaner.com/t/customer-blaming-me-for-basement-flooding/48506 | forum (2018) | yes | no |
| https://community.windowcleaner.com/t/gutter-job-gone-awry/43227 | forum (2017) | yes | no |
| https://community.windowcleaner.com/t/sq-ft-gutter-cleaning-prices/49263 | forum (2019) | yes | no |
| https://community.windowcleaner.com/about.json | forum stats | yes | no |
| https://pressurewashingresource.com/community/t/gutter-cleaning-season-100-hour/15751 | forum (2018) | yes | no |
| https://feeds.transistor.fm/the-six-figure-gutter-cleaner | podcast feed (operator) | yes | no |
| https://share.transistor.fm/s/76e53f0a and five other episode pages linked above | podcast (operator) | yes | no |
| https://www.skool.com/six-figure-gutter-cleaner/about | community | yes | no |
| https://www.ibisworld.com/industry-statistics/number-of-businesses/gutter-services-united-states/ | market data | yes | no |
| https://myquoteiq.com/pricing/ | vendor page | yes | no |
| https://responsibid.com/pricing/ | vendor page | yes | no |
| https://www.getjobber.com/pricing/ | vendor page | yes | no |
| https://www.housecallpro.com/pricing/ | vendor page | yes | no |
| https://www.producthunt.com/products/getsoapy | launch page | yes | no |
| https://github.com/jaykk99/gutter-genie-master | repo | yes | no |
| https://github.com/jamesculp247-hub/QuickQuote | repo | yes | no |

**Totals:** 23 URLs read (counting the six episode pages); all gave evidence and none refused. By type: 7 forum pages,
7 podcast pages and the feed, 4 vendor pages, 2 repos, 1 launch page, 1 community page, 1 market-data page.

**Found, not read:** Formitize, Service Fusion, ServiceTitan, JobNimbus and Upper gutter pages (search results only),
CompanyCam pricing, the 99calls and Jobble articles on gutter rebooking. Reddit wasn't read.

**Bias note:** the newest operator voices are one podcast host's show notes (2023–2024); the forum threads are
2013–2019 and come from window cleaners and pressure washers who add gutters. No gutter-only forum was found, and no
operator was found asking for software.

## 5. Reach notes

- **WCR and PWR forums:** public and readable, with gutter threads back to 2007, but quiet: WCR shows 34 active
  accounts in the last 30 days.
- **The Six Figure Gutter Cleaner:** a podcast by a gutter-company owner with 301 episodes in its feed, and a paid
  Skool group ($197 a month, 7 members).
- **No association.** Gutter cleaners aren't organized apart from window cleaners (IWCA) and pressure washers (PWNA).
- **Ten in a week?** Probably, through company websites found in local search; IBISWorld's 4,929 includes installers.
  Most reachable gutter cleaners are window cleaners or pressure washers, so a gutter app would sell into those
  niches' buyers.

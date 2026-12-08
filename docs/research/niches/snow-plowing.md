# Snow plowing services: sourced niche score

Baseline pass, 2026-12-07. Web search, the built-in browser and the GitHub API. No Reddit and no accounts. Every quote
below was read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`.

**Legal-record flag.** Snow service logs are evidence in slip-and-fall claims. The Snow and Ice Management Association
(SIMA) tells contractors to treat every log "as if it might be requested in court" and to keep logs three to eight
years. An attorney quoted by Lawn & Landscape says a lost original counts against the contractor ("adverse
inference"). An app that holds these logs becomes the contractor's legal record: losing or altering data could cost a
customer a lawsuit, and marketing it as "court-ready" makes a legal claim. That doesn't stop the niche (a plain record
tool needs no lawyer to exist), but any log product should be worded as plain records, with retention, export and
data-loss terms reviewed by a lawyer before launch. That review is Zach's call. No other hard filter applies.

PlowSite, the trade's main forum, refused automated reading (HTTP 402), so operator voices come from SIMA's
publication and Lawn & Landscape.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 1 | The log job has at least 8 new tools: 5 GitHub builds since 2025-05 (four since 2025-12) and 3 App Store apps, two by individual developers (SnowProof, SnowTally). | [Storm File](https://github.com/Spartan3055/snow-service-log), [Plow Route](https://github.com/paolocenevivadev-debug/plow-route), [SnowTally](https://apps.apple.com/us/app/snowtally-snow-removal-log/id6823163151) |
| Funded software | 2 | Yeti sells snow ops by site count from $66.50 a month; Plow360 and Plowdesk are company apps for snow crews; Jobber covers general field service. | [Yeti](https://yetisoftware.com/pricing/), [Plow360](https://apps.apple.com/ca/app/plow360/id6740414156), [Plowdesk](https://apps.apple.com/us/app/plowdesk/id6747773926) |
| Buyers pay | 4 | A Denver contractor pays for Sitefotos photo records, and another installed dash cams ("$100 (camera)"). SnowTally charges $14.99 a month, Yeti $798 a year. | [Lawn & Landscape, 2018](https://www.lawnandlandscape.com/news/clean-sheet/), [SnowTally](https://apps.apple.com/us/app/snowtally-snow-removal-log/id6823163151) |
| Reach | 3 | 111,619 snowplowing businesses (IBISWorld, 2026). SIMA reaches contractors, but its member count wasn't shown; PlowSite refused automated reading. | [IBISWorld](https://www.ibisworld.com/industry-statistics/number-of-businesses/snowplowing-services-united-states/), [SIMA](https://www.sima.org/join) |
| Risk | 3 | The core job is a litigation record (see the flag above), plus customer addresses, GPS and photos. | [SIMA](https://resources.sima.org/snow-and-ice-resource-center/effective-in-season-documentation), [Lawn & Landscape, 2019](https://www.lawnandlandscape.com/article/providing-proof/) |
| **Total** | **13** | The quick score was 17, so the change is **−4**: builder density came in three points lower (the log job is the most crowded seen in this batch) and funded software one lower. Pays, reach and risk match the quick score. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer):

- [Storm File](https://github.com/Spartan3055/snow-service-log) (repo created 2026-11-19): "A free, offline snow and
  ice service log for solo and side-gig plow operators". Records stay in the browser; the site also sells a kit with
  a sample agreement for attorney review.
- [Plow Route](https://github.com/paolocenevivadev-debug/plow-route) (2026-11-13): a storm-day route planner and
  service log with a time-stamped photo at each driveway, offline, data on the phone.
- [Snow & Ice Log](https://github.com/MexCan1908/snow-ice-log) (2026-11-09): a phone log for condo staff, including
  slip-and-fall incidents, saved to the owner's Google Sheet.
- [Plow Me](https://github.com/TheAnonymousBeard/plow-me) (2025-12-27): routes, per-stop timers, salt and brine add-ons,
  and a client portal showing service timestamps.
- [WinterOps](https://github.com/ashishphilip98/WinterOps) (2025-05-16): dispatch, route tracking and service logging.
- Free tiers: SnowProof logs one site free; SnowTally logs one site and 10 visits a month free.

**Funded industry software** (prices read from pricing pages and App Store listings):

| Product | Price | Fit |
|---|---|---|
| [Yeti](https://yetisoftware.com/pricing/) | $66.50 a month billed annually for 1–25 sites ($798 a year) | Snow ops: service history, subcontractors, weather add-on |
| [SnowTally](https://apps.apple.com/us/app/snowtally-snow-removal-log/id6823163151) | Free; Pro $14.99 a month or $79.99 a year; Team $29.99 a month | Per-site log, weather, photos, edit history, PDF reports; individual developer's LLC |
| [SnowProof](https://apps.apple.com/us/app/snowproof-plow-salt-log/id6787926024) | Free for one site; Pro price not shown | "Slip-and-fall defense records"; individual developer |
| [Plow360](https://apps.apple.com/ca/app/plow360/id6740414156) | Free app; company account; price not shown | Time-stamped photo log, routes, materials, crews |
| [Plowdesk](https://apps.apple.com/us/app/plowdesk/id6747773926) | Free app; price not shown | Routes, dispatch, photo proof, quotes and invoicing |
| [Jobber](https://www.getjobber.com/pricing/) | $29 / $99 / $149 a month billed annually | General field service; automated client reminders from $99 |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Timestamped per-property service logs (the quick score's gap) | 8 (filling) | $301,320 |
| 2. Storm-day notices and per-push billing for residential routes | 3 (filling) | $160,704 |
| 3. Preseason baseline photos against spring damage claims | 0 dedicated | $66,960 |

**Read the revenue with care.** The base is IBISWorld's count of all snowplowing businesses, many of them one truck
with a plow, so it isn't comparable with niches based on an association's membership.

**Niche buyers for all three gaps:** IBISWorld's page states "There is 111,619 Snowplowing Services in the US
businesses as of 2026"
([IBISWorld](https://www.ibisworld.com/industry-statistics/number-of-businesses/snowplowing-services-united-states/),
read 2026-12-07; the count sits in the page's FAQ text). It excludes municipal plowing. Use 111,619.

### Gap 1: timestamped per-property service logs

**Problem:** slip-and-fall claims arrive months or years after a storm. Contractors without timed, per-site records
of each visit, material and condition have no defense, and paper logs get lost or damaged.

**Evidence:**

- Lawn & Landscape's survey of more than 200 snow contractors: 58% had dealt with slip-and-fall claims, up from 48%
  in 2009 ([Clean sheet, 2018-05-03](https://www.lawnandlandscape.com/news/clean-sheet/)).
- A Denver contractor in the same article: laws treat contractors as "guilty until proven innocent".
- A Michigan owner in the same article paid $3,500 on a claim filed six years after a fall.
- SIMA's consultant: "If you didn't record it, it didn't happen"
  ([SIMA, date not shown](https://resources.sima.org/snow-and-ice-resource-center/effective-in-season-documentation)).
- An attorney: a lost document is treated as "adverse inference" against the contractor
  ([Lawn & Landscape, 2019-10-04](https://www.lawnandlandscape.com/article/providing-proof/)).

Three outlets with a survey number. The problem is strong, but the operators quoted already pay for tools, and the
newest builds show the job being filled. Evidence: 6–7.

**What they use today:** Sitefotos, dash cams, paper logs, GoCanvas forms, and the apps listed above.

**Willingness to pay:** shown, but taken. SnowTally sells the job at $14.99 a month and SnowProof gives one site
free. Critic band: 1–2, because free and cheap tools built for this buyer and this job already exist.

**New entrants**

- **Count: 8 since 2024-12 (GitHub dates; App Store dates not shown), so filling.**
  - Storm File (2026-11-19), Plow Route (2026-11-13), Snow & Ice Log (2026-11-09), Plow Me (2025-12-27) and WinterOps
    (2025-05-16), linked above.
  - [SnowProof](https://apps.apple.com/us/app/snowproof-plow-salt-log/id6787926024) (individual developer, date not
    shown): GPS, weather and time stamps, PDF "evidence packet".
  - [SnowTally](https://apps.apple.com/us/app/snowtally-snow-removal-log/id6823163151) (individual developer's LLC,
    date not shown; 1 rating): an edit history, records "never erased", and a check of the phone clock against
    internet time. Its listing disclaims any promise about how records "will be used or accepted".
  - [Plow360](https://apps.apple.com/ca/app/plow360/id6740414156) (Sitemech, LLC; © 2026; version 1.9.0 dated Nov 20,
    no year).
  - Not dated or no README, not counted: PlowR (2026-07-29), Snow-route-pro (2025-11-27), snow-route-tracker
    (2025-11-22), PlowEasy (2025-11-17).
- **Who built them:** individual developers and one solo-operator tool site; no repo says a plow owner built it.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "snow removal log" (1), "plow log" (7, 2 relevant), "plow route" (14, 5
    relevant), "snow plow" (114, mostly games and city trackers), "snow removal app" (11, mostly marketplaces),
    "snow plowing" (79).
  - Product Hunt and Indie Hackers by web search: nothing new for this job.
  - "Snow removal software" comparison pages by Upper, QuoteIQ and Aspire (search results, vendor-written, not read).
  - App Store: SnowProof, SnowTally, Plow360, Plowdesk, and in "You might also like": SnowSync, Icey Software,
    PlowRoute Pro, Quikplow, ADR SNOW, Summit Snow (not read).
  - Forums: PlowSite refused. Web search for "I built" by plow contractors: nothing.

**Revenue potential**

- **Niche buyers:** 111,619 (IBISWorld, 2026).
- **Share with this problem:** 30%, a guess: Lawn & Landscape's survey shows 58% of surveyed contractors had claims,
  but its sample leaned to established firms. App buyers: 33,485.
- **Price:** $15 a month, SnowTally Pro's price.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 167 | $2,505 | $30,060 |
| Medium | 2% | 669 | $10,035 | $120,420 |
| High | 5% | 1,674 | $25,110 | $301,320 |

The high case is unlikely: eight tools appeared in about a year, two with free tiers, and plowing is seasonal.

### Gap 2: storm-day notices and per-push billing for residential routes

**Problem:** residential customers want to know when the plow is coming and that it came, and per-push customers
need an accurate bill for each storm. Operators field calls mid-storm and rebuild invoices from memory.

**Evidence:**

- A Massachusetts residential owner: sending "service notifications before and after each storm" built confidence
  ([SIMA, Safety sells, date not shown](https://resources.sima.org/snow-and-ice-resource-center/safety-sells)).
- The same owner: homeowners want to escape "the constant uncertainty of when help will arrive" (same article).
- The same company bills 30% of residential clients per push and 70% on seasonal contracts
  ([SIMA, residential program](https://resources.sima.org/snow-and-ice-resource-center/building-a-successful-residential-snow-program)).
- A New Jersey owner on dash-cam footage: it helps "If someone calls and complains about us not working"
  ([Lawn & Landscape, 2018](https://www.lawnandlandscape.com/news/clean-sheet/)).

Two outlets, and the main voice describes a fix the company already bought (a CRM). Evidence caps at 3–4.

**What they use today:** CRMs with automated messages, Jobber's reminders, texts by hand.

**Willingness to pay:** the owner paid for a CRM; the job sits inside general tools. Critic band: 3.

**New entrants**

- **Count: 3 since 2024-12, so filling.** [Plow Me](https://github.com/TheAnonymousBeard/plow-me) (2025-12-27) gives
  customers a portal with service timestamps; [SnowTally](https://apps.apple.com/us/app/snowtally-snow-removal-log/id6823163151)
  sends client service slips by text (date not shown); [Plowdesk](https://apps.apple.com/us/app/plowdesk/id6747773926)
  automates invoicing for plow routes (© 2026, version 2.0.1 dated Sep 28, no year).
- **Who built them:** individual developers and a small company.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "plow notification customers" (0), "snow removal customer notification"
    (0), plus the log searches above.
  - Product Hunt and Indie Hackers by web search: nothing.
  - App Store: the apps above.
  - Forums: PlowSite refused.

**Revenue potential**

- **Niche buyers:** 111,619.
- **Share with this problem:** 20%, a guess: operators with residential routes. App buyers: 22,323.
- **Price:** $12 a month, a guess, under SnowTally's $14.99.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 111 | $1,332 | $15,984 |
| Medium | 2% | 446 | $5,352 | $64,224 |
| High | 5% | 1,116 | $13,392 | $160,704 |

### Gap 3: preseason baseline photos against spring damage claims

**Problem:** in spring, property owners find damaged curbs, turf and lights and blame the plow contractor. Without a
dated record of the site's condition before the season, the contractor can't show the damage was already there.

**Evidence:**

- SIMA's consultant: each preseason site visit should include "a detailed property drawing or picture (including
  current damage)"
  ([SIMA, Slip-and-fall pitfalls](https://resources.sima.org/snow-and-ice-resource-center/slip-and-fall-pitfalls)).
- The same article's postseason checklist: "Visit the site to inspect for damages".
- A state bid document found by search says undocumented spring damage is attributed to the contractor (not read, so
  not cited).

One read outlet, a consultant's checklist. No operator calls it a pain here. Evidence caps at 3.

**What they use today:** phone photos, Sitefotos, and the photo history in Plow360 and other apps.

**Willingness to pay:** weak as a separate tool; the log apps already store site photos. Critic band: 3.

**New entrants**

- **Count: 0 dedicated since 2024-12.** The log apps in Gap 1 keep per-property photo histories, which covers most of
  it.
- **Who built them:** none dedicated.
- **Searched:** GitHub "snow site inspection photos" (0) and the searches above; App Store listings above; PlowSite
  refused.

**Revenue potential**

- **Niche buyers:** 111,619.
- **Share with this problem:** 10%, a guess: commercial contractors with site contracts. App buyers: 11,161.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 55 | $550 | $6,600 |
| Medium | 2% | 223 | $2,230 | $26,760 |
| High | 5% | 558 | $5,580 | $66,960 |

This gap is a legal record too: the same retention and wording review applies.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://resources.sima.org/snow-and-ice-resource-center/effective-in-season-documentation | association publication | yes | no |
| https://resources.sima.org/snow-and-ice-resource-center/slip-and-fall-pitfalls | association publication | yes | no |
| https://resources.sima.org/snow-and-ice-resource-center/safety-sells | association publication (operator) | yes | no |
| https://resources.sima.org/snow-and-ice-resource-center/building-a-successful-residential-snow-program | association publication (operator) | yes | no |
| https://www.sima.org/join | association | yes (no member count) | no |
| https://www.sima.org/our-industry | association | no | yes (404) |
| https://www.lawnandlandscape.com/news/clean-sheet/ | trade magazine (2018) | yes | no |
| https://www.lawnandlandscape.com/article/providing-proof/ | trade magazine (2019) | yes | no |
| https://www.ibisworld.com/industry-statistics/number-of-businesses/snowplowing-services-united-states/ | market data | yes | no |
| https://yetisoftware.com/pricing/ | vendor page | yes | no |
| https://www.sitefotos.com/pricing | vendor page | no | yes (404) |
| https://apps.apple.com/ca/app/plow360/id6740414156 | app listing | yes | no |
| https://apps.apple.com/us/app/snowproof-plow-salt-log/id6787926024 | app listing | yes | no |
| https://apps.apple.com/us/app/snowtally-snow-removal-log/id6823163151 | app listing | yes | no |
| https://apps.apple.com/us/app/plowdesk/id6747773926 | app listing | yes | no |
| https://www.getjobber.com/pricing/ | vendor page | yes | no |
| https://www.plowsite.com/ | forum | no | yes (402) |
| GitHub repos linked above | repos | yes | no |

**Totals:** 17 pages plus the linked repos; 14 gave evidence and 3 refused. By type: 5 association pages, 4 app
listings, 3 vendor pages, 2 trade-magazine articles, 1 market-data page, 1 forum (refused), 1 association 404.

**Found, not read:** yetisnow.com (certificate error), Upper's snow software comparisons and pricing, GoCanvas snow log
forms, a Michigan state snow bid document, SIMA's 2025 procurement standard, PlowSite threads. Reddit wasn't read.

**Bias note:** the operator voices are SIMA's own publication and one trade magazine, both read by established
commercial contractors. Solo residential plow operators, most of IBISWorld's count, aren't heard; their forum
(PlowSite) refused automated reading.

## 5. Reach notes

- **SIMA:** the trade association, with a contractor directory ("Search SIMA contractor and supplier members") and the
  Snow Business magazine; member count not shown.
- **Snow Magazine and Lawn & Landscape:** trade press that interviews contractors.
- **PlowSite:** the main operator forum, closed to automated reading.
- **Ten in a week?** Yes in season: plow operators advertise locally and on landscaping company websites, and many are
  landscapers who plow in winter. Outreach must land before the first storm; during storms nobody answers.

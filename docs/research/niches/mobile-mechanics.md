# Mobile mechanics: sourced niche score

Baseline pass, 2026-12-07. Web search, the built-in browser and the GitHub API. No Reddit and no accounts. Every quote
below was read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies to quotes or reminders. One flag on Gap 2:
states may regulate repair estimates and customer authorization (California's repair bureau sets estimate rules; see
`small-auto-repair.md`). This pass didn't check them, so an authorization feature must leave the legal wording to the
mechanic.

This niche overlaps small auto repair shops (`small-auto-repair.md`, sourced total 16), whose funded tools (Tekmetric,
Shopmonkey, Shop-Ware) also sell to mobile mechanics.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 1 | Mechanics and small developers are building for this buyer now: a mechanic-built platform launched 2026-04-16, a CRM "built by mobile mechanics", two solo developers' App Store apps, and 89 "mobile mechanic app" repos on GitHub since 2024-12. | [National Wrench Index](https://www.vehicleservicepros.com/service-repair/article/55397920/national-wrench-index-suite-is-an-all-in-one-platform-for-mobile-mechanics), [Mobile Mechanic Hub](https://apps.apple.com/us/app/mobile-mechanic-hub/id6756670298), [PopHood](https://apps.apple.com/us/app/pophood-mobile-mechanic-pro/id6762208071) |
| Funded software | 2 | QuoteIQ sells to mobile mechanics from $29.99 a month; shop platforms (Tekmetric, Shopmonkey) court them, and a mobile-mechanic podcast is sponsored by Tekmetric. | [QuoteIQ](https://myquoteiq.com/pricing/), [3T's podcast](https://podcasts.apple.com/us/podcast/3ts-mobile-mechanic-podcast/id1893477012) |
| Buyers pay | 4 | Operators name paid tools: QuickBooks Online "only $25/month", Mitchell, Jobber. The mechanic who built a platform found their old shop software "expensive". One replied that subscriptions are "a greedy rip off". | [Diagnostic Network thread](https://diag.net/discussion/s4qhmaj6vjufapambexu0snakk), [National Wrench Index](https://www.vehicleservicepros.com/service-repair/article/55397920/national-wrench-index-suite-is-an-all-in-one-platform-for-mobile-mechanics) |
| Reach | 3 | No association or count for mobile mechanics. A free Skool group has 1.9k members, the Diagnostic Network hosts technicians, and IBISWorld counts 305,432 repair businesses of all kinds. | [3T's Skool](https://www.skool.com/3tsmobilemechanic-2581/about), [IBISWorld](https://www.ibisworld.com/industry-statistics/number-of-businesses/auto-mechanics-united-states/) |
| Risk | 4 | Customer addresses, VINs and vehicle photos; state estimate and authorization rules on Gap 2. | `small-auto-repair.md` |
| **Total** | **14** | The quick score was 17, so the change is **−3**: builder density came in three points lower. The other four factors held. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer):

- [PopHood](https://apps.apple.com/us/app/pophood-mobile-mechanic-pro/id6762208071) (individual developer, date not
  shown): free, no account. VIN scan, estimate at the car, before-and-after photos, "Pre-work authorization with
  walk-around photos and customer signature", and follow-up reminders at 3, 6 or 12 months.
- [WrenchStrike](https://apps.apple.com/us/app/wrenchstrike-mobile-mechanic/id6787785804) (individual developer, date
  not shown): estimates that become invoices, inspection photos on the estimate, check-engine codes through a
  Bluetooth dongle, parts search. Free with in-app purchases.
- [Mobile Mechanic AI](https://github.com/Autotechniquesapp/Mobile-mechanic.app) (repo created 2026-08-24): a
  multi-shop platform for mobile mechanics, 60-day free trial for the first 100 businesses.
- GitHub owner and student builds, for example
  [Mobile-mechanic-estimator](https://github.com/mohammedkareem838-art/Mobile-mechanic-estimator) (2026-06-27, no
  README) and [Mobile-mechanic-app](https://github.com/Kmal-world/Mobile-mechanic-app) (2025-05-07).

**Funded or company software** (prices read from pricing pages where shown):

| Product | Price | Fit |
|---|---|---|
| [QuoteIQ](https://myquoteiq.com/pricing/) | $29.99 (1 user) to $699.99 a month | Field-service quotes and invoices; markets a mobile-mechanic CRM |
| [National Wrench Index](https://www.vehicleservicepros.com/service-repair/article/55397920/national-wrench-index-suite-is-an-all-in-one-platform-for-mobile-mechanics) | Not shown | Mechanic-built: AI call answering, VIN and trouble-code cost estimates, service history, review requests |
| [Mobile Mechanic Hub](https://apps.apple.com/us/app/mobile-mechanic-hub/id6756670298) | Not shown | CRM "built by real mobile mechanics" |
| Tekmetric, Shopmonkey, Shop-Ware | $179–999 a month (see `small-auto-repair.md`) | Shop platforms; Shopmonkey has a mobile-mechanic page |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. On-site diagnostic photo quotes (the quick score's gap) | 6 (filling) | $183,120 |
| 2. Diagnostic fee and work agreed in writing before the wrench turns | 2 (filling) | $91,560 |
| 3. Service-due follow-ups for past customers' vehicles | 3 (filling) | $91,560 |

All three are filling. The obvious mobile-mechanic jobs were built in 2025–2026, often by mechanics themselves.

**Niche buyers for all three gaps:** no count of mobile mechanics was found. IBISWorld's page states "There is 305,432
Automotive Repair & Maintenance in the US businesses as of 2026"
([IBISWorld](https://www.ibisworld.com/industry-statistics/number-of-businesses/auto-mechanics-united-states/), read
2026-12-07; the count sits in the page's FAQ text). It counts all repair businesses, shops included. Use 305,432 and
put the mobile share into each gap's share.

### Gap 1: on-site diagnostic photo quotes

**Problem:** a mobile mechanic diagnoses in the customer's driveway and has to price the repair there, with parts and
labor, and show the customer why.

**Evidence:**

- A New York mobile diagnostics owner wants photos, PDFs and "Scan Data into the invoice"
  ([Diagnostic Network, posted about 2020](https://diag.net/discussion/s4qhmaj6vjufapambexu0snakk)).
- The same owner built their invoicing "from scratch with some Excel knowledge and Publisher" (same thread).
- A mechanic mobile for 17 years, on why they built their own platform: tools were "designed for shops with four walls"
  ([Motor Age Q&A, 2026-08-13](https://www.vehicleservicepros.com/service-repair/article/55397920/national-wrench-index-suite-is-an-all-in-one-platform-for-mobile-mechanics)).

Two outlets, one of them six years old. The problem is shown, and the builders are already answering it. Evidence:
3–4.

**What they use today:** QuickBooks templates, Mitchell, Jobber, Excel, and now the apps above.

**Willingness to pay:** some pay $25–30 for general tools, but free tools built for this buyer and this job exist
(PopHood is free, WrenchStrike has a free tier). Critic band: 1–2.

**New entrants**

- **Count: 6 since 2024-12, so filling.**
  - [National Wrench Index](https://www.vehicleservicepros.com/service-repair/article/55397920/national-wrench-index-suite-is-an-all-in-one-platform-for-mobile-mechanics)
    (launched 2026-04-16, built by a mobile mechanic): trouble code to likely cost, labor time and parts.
  - [Mobile Mechanic Hub](https://apps.apple.com/us/app/mobile-mechanic-hub/id6756670298) (built by mobile mechanics;
    version 1.0.5 dated Sep 4, no year).
  - PopHood and WrenchStrike (individual developers, dates not shown).
  - [Mobile Mechanic AI](https://github.com/Autotechniquesapp/Mobile-mechanic.app) (2026-08-24).
  - [DVI-servicebook](https://github.com/Favkest11/DVI-servicebook) (2026-11-22): photo inspection reports by magic
    link, aimed at shops, "built with AI-agent".
- **Who built them:** two mechanic-built tools, two solo developers, and small builders on GitHub.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "mobile mechanic" (751, mostly business websites and games), "mobile
    mechanic app" (89), "mobile mechanic quote" (5), "mechanic estimate" (35), "auto repair estimate photos" (10,
    mostly insurance damage tools), "vehicle inspection report photos" (9).
  - Product Hunt and Indie Hackers by web search: nothing new for this buyer.
  - Vendor pages aimed at mobile mechanics (ARI, Torque360, Orderry, RO App, Workshop Software, Shopmonkey): search
    results, not read; ARI's pricing page returned 404.
  - App Store: PopHood, WrenchStrike, Mobile Mechanic Hub; PitBay and Repairius seen in search, not read.
  - Forums: Diagnostic Network (read, thread above). iATN and Garage Journal weren't found by search.

**Revenue potential**

- **Niche buyers:** 305,432 (IBISWorld, 2026, all repair businesses).
- **Share with this problem:** 5%, a guess for the mobile share of repair businesses; no source gives one. App buyers:
  15,271.
- **Price:** $20 a month, a guess, under QuoteIQ's $29.99.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 76 | $1,520 | $18,240 |
| Medium | 2% | 305 | $6,100 | $73,200 |
| High | 5% | 763 | $15,260 | $183,120 |

The high case is unlikely: a free app already does the job.

### Gap 2: diagnostic fee and work agreed in writing before the wrench turns

**Problem:** customers balk at paying for a diagnosis, or a fix found during diagnosis turns into a dispute about
what was owed. A mobile mechanic has no counter to point at.

**Evidence:**

- A shop-hiring community post contrasts doctors' bills with repair diagnosis, under the title "Nobody Argues With
  Their Doctor's Bill"
  ([Technician Find, Apr 2, year not shown](https://www.skool.com/technicianfind/nobody-argues-with-their-doctors-bill)).
- A reply in the same thread: "Doctors bury their mistakes, We have to warranty ours."
- Two Motor1 stories on mobile mechanics' diagnostic-fee disputes were found by search, but returned HTTP 410 on
  reading, so they aren't cited.

One read source, about shops, not mobile mechanics. Evidence: 1–2.

**What they use today:** a fee stated at booking, signatures on the estimate in the apps above.

**Willingness to pay:** none shown. PopHood includes pre-work authorization for free. Critic band: 1–2.

**New entrants**

- **Count: 2 since 2024-12, so filling.** [PopHood](https://apps.apple.com/us/app/pophood-mobile-mechanic-pro/id6762208071)
  (pre-work authorization with signature) and [WrenchStrike](https://apps.apple.com/us/app/wrenchstrike-mobile-mechanic/id6787785804)
  (estimate approved in one tap), both dates not shown.
- **Who built them:** solo developers.
- **Searched:** GitHub "mechanic authorization signature" (0) and the Gap 1 searches; App Store listings above.

**Revenue potential**

- **Niche buyers:** 305,432.
- **Share with this problem:** 5%, a guess, as in Gap 1. App buyers: 15,271.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 76 | $760 | $9,120 |
| Medium | 2% | 305 | $3,050 | $36,600 |
| High | 5% | 763 | $7,630 | $91,560 |

### Gap 3: service-due follow-ups for past customers' vehicles

**Problem:** a mobile mechanic's next job is often the last customer's next brake job or fluid service. Without a
vehicle history and a reminder, that work goes elsewhere.

**Evidence:**

- The mechanic-built platform's "Intel Hub" alerts when a customer has something coming up
  ([Motor Age Q&A, 2026-08-13](https://www.vehicleservicepros.com/service-repair/article/55397920/national-wrench-index-suite-is-an-all-in-one-platform-for-mobile-mechanics)).
- The Diagnostic Network owner wanted to search past jobs "by VIN, shop name, etc."
  ([thread](https://diag.net/discussion/s4qhmaj6vjufapambexu0snakk)).

Two outlets; both describe a feature, not a pain. Evidence caps at 3.

**What they use today:** invoice history in QuickBooks or shop software, and the apps above.

**Willingness to pay:** built into tools mechanics already have. Critic band: 1–2.

**New entrants**

- **Count: 3 since 2024-12, so filling.** National Wrench Index (Intel Hub), PopHood (3/6/12-month follow-ups) and
  [DVI-servicebook](https://github.com/Favkest11/DVI-servicebook) (2026-11-22, reminders for upcoming and postponed
  repairs).
- **Who built them:** a mechanic, a solo developer and a small builder.
- **Searched:** GitHub "vehicle service reminder mechanic" (5, consumer and student service trackers) and the Gap 1
  searches; App Store listings above.

**Revenue potential**

- **Niche buyers:** 305,432.
- **Share with this problem:** 5%, a guess, as in Gap 1. App buyers: 15,271.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 76 | $760 | $9,120 |
| Medium | 2% | 305 | $3,050 | $36,600 |
| High | 5% | 763 | $7,630 | $91,560 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://diag.net/discussion/s4qhmaj6vjufapambexu0snakk | forum (about 2020; reply a year ago) | yes | no |
| https://www.vehicleservicepros.com/service-repair/article/55397920/national-wrench-index-suite-is-an-all-in-one-platform-for-mobile-mechanics | trade magazine Q&A (2026) | yes | no |
| https://www.skool.com/technicianfind/nobody-argues-with-their-doctors-bill | community post | yes | no |
| https://www.skool.com/3tsmobilemechanic-2581/about | community | yes | no |
| https://podcasts.apple.com/us/podcast/3ts-mobile-mechanic-podcast/id1893477012 | podcast listing | yes | no |
| https://rss.com/podcasts/autoleap-shop-management-show/1063306/ | podcast (vendor-run, 2023) | no (episode notes only) | no |
| https://www.ibisworld.com/industry-statistics/number-of-businesses/auto-mechanics-united-states/ | market data | yes | no |
| https://myquoteiq.com/pricing/ | vendor page | yes | no |
| https://ari.app/pricing/ | vendor page | no | yes (404) |
| https://apps.apple.com/us/app/wrenchstrike-mobile-mechanic/id6787785804 | app listing | yes | no |
| https://apps.apple.com/us/app/pophood-mobile-mechanic-pro/id6762208071 | app listing | yes | no |
| https://apps.apple.com/us/app/mobile-mechanic-hub/id6756670298 | app listing | yes | no |
| https://www.motor1.com/news/774987/charge-for-fix-during-diagnosis/ | news | no | yes (410) |
| https://www.motor1.com/news/772961/mechanic-price-quote-phone/ | news | no | yes (410) |
| https://www.motor1.com/news/773931/how-much-should-mechanic-charge-2-minute-job/ | news | no | yes (410) |
| GitHub repos linked above | repos | yes | no |

**Totals:** 15 pages plus the linked repos; 11 gave evidence, 1 loaded without evidence, 4 refused or gone. By type: 3
app listings, 3 news pages (gone), 2 community pages, 2 podcast pages, 2 vendor pages, 1 forum thread, 1 trade
magazine, 1 market-data page.

**Found, not read:** YourMechanic's FAQ, RepairPal's diagnostic-fee post, CBT News diagnostic-fee columns, vendor
pages for ARI, Torque360, Orderry, RO App, Workshop Software and Shopmonkey, PitBay and Repairius listings, iATN.
Reddit wasn't read.

**Bias note:** the newest operator voice is a mechanic promoting their own product. The forum thread is six years old.
Mobile mechanics' own communities (a free Skool group, Facebook groups, YouTube) are mostly closed or video, so the
problem side of this niche is thin. The build side is not: it is the most visible part of the research.

## 5. Reach notes

- **3T's Mobile Mechanic Community:** a free Skool group with 1.9k members and a weekly podcast (sponsored by
  Tekmetric).
- **National Wrench Index:** a mechanic-run directory of mobile mechanics, launched February 2026, which is also a
  competitor.
- **Diagnostic Network:** a technician forum; most discussions need a free "Pro badge" to read in full.
- **No association or count.** Mobile mechanics advertise on social media and local listings.
- **Ten in a week?** Yes: they advertise publicly and answer their phones. Most of them would show the lab a tool they
  already use.

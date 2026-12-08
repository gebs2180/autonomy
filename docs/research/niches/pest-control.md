# Pest control operators: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`.

**Hard filters.** None applies: no gambling-like mechanics, no money between users, nothing for financial services.
**Legal review of the quick score's gap:** pesticide application records are a state regulatory record. In Texas they
are kept by the operator and sent to the state only on request; in California, structural companies file a monthly
summary use report with each county agricultural commissioner. An app that keeps the operator's records and prints
them in the state's fields doesn't need a lawyer to launch: the rules are published, a dozen vendors already do it,
and the operator still signs and files. It does need a check of each state's required fields before that state is
offered, and terms that say the operator is responsible for the record. A wrong or missing record is the operator's
violation, so a bug here has a regulatory cost. That keeps risk at 3, not below.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | No hobbyist tool built for pest operators found before 2026, but this year brought an indie pest suite (PestWarden Pro), an open-source "PestPac alternative", three bait-station or device-log repos and a report generator built for one pest company. | [AlternativeTo](https://alternativeto.net/browse/all/?tag=pest-control), [OpenFieldService](https://github.com/clawnify/OpenFieldService), [pestshield-pro](https://github.com/anetwolmarans/pestshield-pro) |
| Funded software | 1 | Crowded. GorillaDesk ($49 a month) keeps chemical use records and "can generate" state logs; PestPac has California and Arizona exports built in; Fieldwork ($59–99) has chemical tracking and device management; Plannit had a free plan; NPMA licenses the digital NPMA-33 termite form to 19 software companies. | [GorillaDesk](https://gorilladesk.com/pricing/), [PestPac](https://pestpac.com/features/chemical-tracking-software), [Fieldwork](https://www.fieldworkhq.com/pricing), [NPMA forms](https://www.npmapestworld.org/your-team-tools/npma-forms-npma3399a99b/npma-forms-information/) |
| Buyers pay | 5 | Operators pay for route software at every size: GorillaDesk $49–149 a route, Pocomos $109–275, Fieldwork $59–99, and one owner reported about $364 a month for FieldRoutes. No operator's own words on price could be read (review sites refused). | [GorillaDesk](https://gorilladesk.com/pricing/), [Pocomos](https://pocomos.com/pricing), [Hack'celeration index](https://hackceleration.com/labs/pricing-index/pest-control-software-pricing) |
| Reach | 3 | NPMA counts 16,565 firms, 81.4% with one or two locations. No member directory, forum or review page could be read: Capterra, GetApp, Software Advice and G2 refused, and no operator forum turned up. | [NPMA, 2026-04-01](https://www.npmapestworld.org/your-business/latest-news/us-pest-control-industry-sustains-steady-growth-with-6-increase-in-2025/) |
| Risk | 3 | Regulated records (see above), customer addresses, and for termite reports a real-estate document lenders rely on. No lawyer blocker for a record-keeping aid, but each state's rules need checking. | [Texas 4 TAC 7.33](https://www.law.cornell.edu/regulations/texas/4-Tex-Admin-Code-SS-7-33), [CDPR](https://www.cdpr.ca.gov/pesticide-use-reporting) |
| **Total** | **15** | The quick score was 17, so the change is **−2**: funded software (−1) and builder density (−1) came in lower. The quick score's gap is already a standard feature of $49 software. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer or this record):

- [PestWarden Pro](https://alternativeto.net/browse/all/?tag=pest-control): listed on AlternativeTo "since 2026",
  subscription, US. Customers, routes, "chemical logs, device tracking and invoicing". Not a hobby build, but new
  and small.
- [OpenFieldService](https://github.com/clawnify/OpenFieldService) (repo created 2026-04-04): open-source field
  service scheduling, billed as an alternative to PestPac and ServiceTitan.
- Government record forms: New Jersey's applicator use-record form and Rutgers' record templates are free; NPMA sells
  paper NPMA-33 forms.
- GitHub record builds, mostly for farm or general applicators (see Gap 1).

**Funded industry software** (prices read from pricing pages unless marked):

| Product | Price | Fit |
|---|---|---|
| [GorillaDesk](https://gorilladesk.com/pricing/) | Basic $49, Pro $99, Growth $149 a month for the first route; extra routes $30–100 | "Material Tracking & Reporting" on Basic; device tracking and barcoding and the NPMA-33 form on Pro |
| [Fieldwork](https://www.fieldworkhq.com/pricing) | Startup $59, Business $79, Pro $99 a month; office staff free | Chemical tracking; device management from Business; a help article on California's monthly summary report |
| [Pocomos](https://pocomos.com/pricing) | $109 (up to 20 customers) to $275 (301–500), then $0.16 a customer | Pest route software priced by customer count |
| [PestPac](https://pestpac.com/features/chemical-tracking-software) | Quote; per user per year, five-user minimum ([index](https://hackceleration.com/labs/pricing-index/pest-control-software-pricing)) | "California Material Reports, California Cal-Ag reports, Arizona TARF reports" built in |
| [FieldRoutes](https://www.fieldroutes.com/pricing) | "Request Pricing", by active customers; one owner reported about $364 a month | Full pest suite |
| Plannit ([FieldRoutes blog, 2024](https://www.fieldroutes.com/blog/pest-control-pesticide-usage-tracking-apps)) | Free plan up to five users; Pro $59 (prices as of 2024-01, a rival's page) | Pesticide tracking app named on a rival's list |
| Jobber, Housecall Pro, Kickserv, Service Autopilot ([index](https://hackceleration.com/labs/pricing-index/pest-control-software-pricing)) | $29–75 a month entry plans | General field service, used by small pest firms |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`). No operator's own words about any of these gaps could be read: the review
sites refused, and no operator forum or podcast transcript was found. That caps evidence at 1–2 for every gap.

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. State pesticide application records and monthly reports (the quick score's gap) | 1 for pest operators, 5 for applicators generally: filling | $29,700 |
| 2. Commercial accounts: device maps and audit-ready service records | 3 device or bait-station builds, plus PestWarden Pro: filling | $49,680 |
| 3. Termite (WDI, NPMA-33) inspection reports for home sales | 3 builds, one made for a single pest company: filling | $44,640 |

The high cases are large only because the buyer count is large. Every gap is a standard feature of software that pest
operators already pay $49 a month or more for. None of the three is a good candidate.

**Niche buyers for all three gaps:** NPMA: "16,565 pest control firms operating across the U.S. in 2025", with "81.4%
running one or two locations" ([NPMA, 2026-04-01](https://www.npmapestworld.org/your-business/latest-news/us-pest-control-industry-sustains-steady-growth-with-6-increase-in-2025/),
citing a Specialty Consultants survey). IBISWorld's FAQ gives 31,307 businesses for 2026
([IBISWorld](https://www.ibisworld.com/united-states/number-of-businesses/pest-control/1495/)), a broader count. Use
16,565.

### Gap 1: state pesticide application records and monthly reports

**Problem:** every state requires records of each application (product, EPA number, rate, site, applicator,
license), kept for two years in most states. California's structural companies also file a monthly summary use
report per county by the 10th, even for months with no work. Operators on paper or general tools rebuild this by hand.

**Evidence:**

- Texas rule: records "for a period of two years", with 15 or so required fields; copies go to the state only on
  written request ([4 TAC 7.33](https://www.law.cornell.edu/regulations/texas/4-Tex-Admin-Code-SS-7-33)).
- California: "PUR data is collected at the county level", mostly through CalAgPermits
  ([CDPR](https://www.cdpr.ca.gov/pesticide-use-reporting)); Fieldwork's help article says the monthly report goes to
  the commissioner "by the 10th of the month"
  ([Fieldwork, 2021-08-09](https://intercom.help/fieldwork/general-q-and-a/california-monthly-summary-use-report-codes-and-rules)).
- An extension entomologist on record backups, after a pest company's ransomware attack: "Both entities lost
  EVERYTHING and had to start over."
  ([Texas A&M School IPM, 2020-01-26](https://schoolipm.tamu.edu/2020/01/26/spn-recordkeeping-one-of-the-most-important-tasks-of-an-ipm-program/)).

These show the rule, which is a practice, not a pain. No operator was read calling it a burden. By the critic's rules
(a practice nobody calls a pain; vendor posts don't count), evidence caps at 2.

**What they use today:** route software with chemical tracking (GorillaDesk, Fieldwork, PestPac, FieldRoutes),
general tools (Jobber), paper and state forms. GorillaDesk: "GorillaDesk can generate these for you with just a few
clicks." ([feature page](https://gorilladesk.com/features/chemical-tracking-software/)).

**Willingness to pay:** operators pay, but for suites that already include this. A stand-alone record tool would
compete with GorillaDesk's $49 Basic and Plannit's free plan. Critic band: 1–2.

**New entrants**

- **Count: 1 for pest operators, 5 for applicators generally, since 2024-12. Filling.**
  - [PestWarden Pro](https://alternativeto.net/browse/all/?tag=pest-control) (AlternativeTo: "since 2026", exact
    date not shown): pest suite with chemical logs. Builder not stated.
  - Applicator record builds, not pest-specific: [Pesticide-Logger](https://github.com/PracticalFarmTools/Pesticide-Logger)
    (2026-03-17; "State-aware records, tank mix, inspection exports", for farms, paid licence planned),
    [pesticide-form](https://github.com/professor-psyduck/pesticide-form) (2026-03-19; "NJ Pesticide Application
    Record Form"), [SmolakPesticideRecording](https://github.com/cpcurtin/SmolakPesticideRecording) (2025-03-01; a
    record template with an Apps Script backend), [Pesticide-Application-Record](https://github.com/shorelinejason/Pesticide-Application-Record)
    (2024-12-20; no description), and [ChemLog](https://apps.apple.com/ca/app/chemlog/id6759417073) (App Store,
    individual developer, © 2026, first version "Mar 17" with no year; $12.99 a month; "built for farmers and licensed
    pesticide applicators").
- **Who built them:** individual developers and one small farm-tools publisher; one maker of a record template for a
  single farm. No pest operator's own build was found.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "pesticide application" (161, 4 record tools), "pesticide record" (29,
    5 record tools), "pest control" (4,099, mostly agriculture vision projects and company websites; 1 relevant:
    OpenFieldService).
  - Product Hunt and Indie Hackers by web search: nothing for pest operators.
  - "GorillaDesk alternatives" and rival lists: FieldRoutes' and QuoteIQ's ranked lists name GorillaDesk, PestPac,
    Jobber, Plannit, Fieldwork, PestBoss, SkyBoss, Briostack and others; all are established. AlternativeTo's pest
    tag: PestWarden Pro.
  - App Store: ChemLog. Google Play by web search: nothing for this job. Hosted form templates (Jotform, GoCanvas,
    Fulcrum) exist for pesticide logs; not read.
  - Forums for "I built" and AI builder names: no pest operator found. An AI app-builder vendor's landing page for a
    pest chemical-tracking app showed up in search results only (not read); marketing, not a build.

**Revenue potential**

- **Niche buyers:** 16,565 firms (NPMA).
- **Share with this problem:** 20%, a guess: firms on paper or general tools without chemical tracking. Most firms
  already run route software. App buyers: 3,313.
- **Price:** $15 a month, a guess below GorillaDesk's $49 suite.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 16 | $240 | $2,880 |
| Medium | 2% | 66 | $990 | $11,880 |
| High | 5% | 165 | $2,475 | $29,700 |

The high case is unlikely: the same records come with $49 suites and a free plan.

### Gap 2: commercial accounts, device maps and audit-ready service records

**Problem:** food plants and warehouses are audited, and their pest provider must keep a device map, visit logs,
trend reports and technician licences on hand. A small firm with a few commercial accounts does this in binders.

**Evidence:**

- A senior director at a pest firm: "Record keeping is an integral part of pest management." Records named include a
  "map of all devices located throughout the facility"
  ([Food Processing, 2019-08-23](https://www.foodprocessing.com/food-safety/pest-control/article/11308715/good-pest-control-requires-good-records)).
- An Australian operator on barcoded stations: "Barcoding each bait station does not really increase the
  efficiency", though reports are written by the end of service
  ([Professional Pest Manager, 2022-03-01](https://professionalpestmanager.com/pest-control-software/the-benefits-of-barcoding-in-rodent-management);
  vendor-linked article).

Orkin's and Rentokil's audit guides were found but are sellers of the service and not cited. Two weak sources, one
vendor-linked and one foreign: evidence 1–2.

**What they use today:** GorillaDesk Pro ($99, device tracking and barcoding), Fieldwork Business ($79, device
management), PestPac's mobile IPM, ServicePRO, form builders (GoCanvas, SafetyCulture templates), paper maps.

**Willingness to pay:** the step from Fieldwork Startup to Business is $20 a month, which prices the device feature.
Critic band: 2–3, because the job is a tier of tools operators already use.

**New entrants**

- **Count: 3 device or bait-station builds since 2024-12, plus PestWarden Pro. Filling.**
  - [pestshield-pro](https://github.com/anetwolmarans/pestshield-pro) (2026-10-01): "SABS-compliant Pest Control
    Management — Bait Stations, Visit Logs, Compliance Reports". South African standard; individual.
  - [bait-station-tracker](https://github.com/bgreek37-dot/bait-station-tracker) (2026-06-30) and
    [bait-station](https://github.com/wallacemate/bait-station) (2026-06-11): no description; individuals.
  - [PestWarden Pro](https://alternativeto.net/browse/all/?tag=pest-control) (2026): lists device tracking.
- **Who built them:** individual developers; whether any is an operator isn't stated.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "bait station" (12: 3 trackers, 1 airport rat-station map, the rest
    marketing pages), "pest control" (see Gap 1).
  - Product Hunt and Indie Hackers by web search: nothing.
  - Rival pages: FieldRoutes' commercial page, Taqtics (pest audit templates for food chains), Lumiform, GoCanvas.
    Not read beyond search results, so not cited.
  - App Store and Google Play by web search: PestScan (SourceForge listing, not read).
  - Forums: none found for pest operators.

**Revenue potential**

- **Niche buyers:** 16,565 firms.
- **Share with this problem:** 25%, a guess: firms with audited commercial accounts. App buyers: 4,141.
- **Price:** $20 a month, Fieldwork's step to the tier with device management.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 20 | $400 | $4,800 |
| Medium | 2% | 82 | $1,640 | $19,680 |
| High | 5% | 207 | $4,140 | $49,680 |

The high case is unlikely: GorillaDesk, Fieldwork and PestPac sell this as a tier, and three builders started on it
this year.

### Gap 3: termite (WDI) inspection reports for home sales

**Problem:** lenders ask for a wood-destroying insect report on the NPMA-33 form at closing, often with a diagram.
Underwriters usually accept it for about 30 days.

**Evidence:**

- NPMA sells the form on paper and licenses the digital form: "through one of these licensed software companies",
  19 of them, including GorillaDesk, FieldRoutes, Fieldwork, WorkWave and home-inspection tools
  ([NPMA forms](https://www.npmapestworld.org/your-team-tools/npma-forms-npma3399a99b/npma-forms-information/),
  updated 2024-07-24).
- GorillaDesk's NPMA-33 workflow needs its Pro plan
  ([GorillaDesk](https://gorilladesk.com/academy/npma-33/gorilladesk/step-by-step-process/)).

No operator was read describing the report as slow or painful. Evidence: 1.

**What they use today:** paper NPMA-33 forms, licensed digital forms in route software or home-inspection software
(Spectora, HomeGauge, ISN). Home inspectors also do WDI reports; see `docs/research/niches/home-inspectors.md`.

**Willingness to pay:** bundled in Pro plans ($99). A new app would also need an NPMA licence to reproduce the
digital form, a business deal rather than a legal blocker. Critic band: 1–2.

**New entrants**

- **Count: 3 since 2024-12. Filling, though none looks finished.**
  - [calpest-report-generator](https://github.com/MexStock/calpest-report-generator) (2026-05-13): "Automated
    Service Inspection Report generator" for one named pest and termite company. Built for one firm, by the firm or a
    contractor; not stated.
  - [VAANI_TERMITE](https://github.com/tscmr-10/VAANI_TERMITE) (2026-11-30): a voice-led termite inspection assistant
    with a Figma Make prototype; individual.
  - [TermiteInspection](https://github.com/Evictapest1/TermiteInspection) (2026-03-30): no description; the account
    name suggests a pest company.
- **Who built them:** one build for a single pest company, two individuals.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "termite inspection" (24: 3 relevant, the rest lead-gen sites).
  - Product Hunt and Indie Hackers by web search: nothing.
  - NPMA's licensed-vendor list (19 vendors, above), which doubles as the alternatives list.
  - App Store and Google Play by web search: nothing beyond the licensed vendors.
  - Forums: none found.

**Revenue potential**

- **Niche buyers:** 16,565 firms.
- **Share with this problem:** 30%, a guess: firms that do real-estate WDI work. App buyers: 4,969.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 24 | $360 | $4,320 |
| Medium | 2% | 99 | $1,485 | $17,820 |
| High | 5% | 248 | $3,720 | $44,640 |

The high case is unlikely: the digital form needs an NPMA licence, and 19 licensed vendors already sell it.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://gorilladesk.com/pricing/ | vendor page | yes | no |
| https://gorilladesk.com/features/chemical-tracking-software/ | vendor page | yes | no |
| https://gorilladesk.com/academy/npma-33/wdi-inspection-report-guidelines/ | vendor page | no (form guidance only) | no |
| https://gorilladesk.com/academy/npma-33/gorilladesk/step-by-step-process/ | vendor page | yes | no |
| https://pestpac.com/features/chemical-tracking-software | vendor page | yes | no |
| https://www.fieldroutes.com/pricing | vendor page | yes (no prices) | no |
| https://www.fieldworkhq.com/pricing | vendor page | yes | no |
| https://pocomos.com/pricing | vendor page | yes | no |
| https://hackceleration.com/labs/pricing-index/pest-control-software-pricing | other (pricing index) | yes | no |
| https://www.fieldroutes.com/blog/pest-control-pesticide-usage-tracking-apps | vendor page (rival list, 2024-04-08) | yes | no |
| https://myquoteiq.com/top-10-best-pesticide-record-keeping-software-for-pest-control-businesses-in-2026/ | vendor page (rival list) | yes (tools named) | no |
| https://alternativeto.net/browse/all/?tag=pest-control | directory | yes | no |
| https://www.npmapestworld.org/your-business/latest-news/us-pest-control-industry-sustains-steady-growth-with-6-increase-in-2025/ | association | yes | no |
| https://www.npmapestworld.org/your-business/business-resources-by-topic/contracts-and-forms | association | no | no |
| https://www.npmapestworld.org/your-team-tools/npma-forms-npma3399a99b/npma-forms-information/ | association | yes | no |
| https://www.ibisworld.com/united-states/number-of-businesses/pest-control/1495/ | other (market data) | yes | no |
| https://intercom.help/fieldwork/general-q-and-a/california-monthly-summary-use-report-codes-and-rules | vendor help page | yes | no |
| https://www.cdpr.ca.gov/pesticide-use-reporting | government | yes | no |
| https://www.law.cornell.edu/regulations/texas/4-Tex-Admin-Code-SS-7-33 | government rule | yes | no |
| https://schoolipm.tamu.edu/2020/01/26/spn-recordkeeping-one-of-the-most-important-tasks-of-an-ipm-program/ | extension blog | yes | no |
| https://www.foodprocessing.com/food-safety/pest-control/article/11308715/good-pest-control-requires-good-records | trade press | yes | no |
| https://professionalpestmanager.com/pest-control-software/the-benefits-of-barcoding-in-rodent-management | trade press (vendor-linked) | yes | no |
| https://www.fieldroutes.com/resources/podcast | vendor podcast index | no | no |
| https://www.fieldroutes.com/resources/podcast/steve-short-interview | vendor podcast notes | no (off topic) | no |
| https://apps.apple.com/ca/app/chemlog/id6759417073 | app listing | yes | no |
| https://pctonline.com/news/are-you-a-pro | trade press | no (empty body) | no |
| https://www.g2.com/discussions/how-does-pestpac-handle-chemical-tracking-and-compliance-documentation-for-state-audits | review site | no | yes (403) |
| https://www.softwareadvice.com/landscaping/gorilladesk-profile/reviews/ | review site | no | yes (403) |
| https://www.getapp.com/industries-software/a/gorilladesk/reviews/ | review site | no | yes (403) |
| https://www.capterra.com/p/130290/GorillaDesk/reviews/?page=2 | review site | no | yes (403) |
| https://www.getapp.com/industries-software/a/pestpac/reviews/ | review site | no | yes (403) |
| https://www.softwareadvice.com.au/software/803756/PestLog | review site | no | yes (403) |
| https://www.buzzsprout.com/2611030/episodes/19180853-starting-your-pest-control-company-file-3-organizing-your-business-a-pest-control-podcast | podcast | no | yes (404) |
| https://no.player.fm/series/bug-bux-podcast/ep-140-reducing-peak-season-call-backs-with-staffing-and-communication-strategies | podcast | no | yes (403) |
| https://www.sandiegocounty.gov/awm/pesticides/prp_pur.html | government | no | yes (timed out twice) |

**Totals:** 35 URLs; 21 gave evidence, 5 loaded without evidence, 9 refused or failed. By type: 13 vendor pages
(including help, podcast and rival-list pages), 4 association or market-data pages, 1 pricing index, 3 government
pages, 6 review sites (all refused), 2 podcast pages, 3 trade press, 1 extension blog, 1 directory, 1 app listing.
GitHub repos linked under each gap were read through GitHub's API
(repos created since 2024-12-01).

**Bias note:** there are no operator voices in this file. Every review site refused, Reddit wasn't read, and no pest
operator forum or podcast transcript was found. The scores rest on vendor pages, rules and GitHub. A pass that reaches
operators (state association newsletters, PCT print, Facebook groups by hand) should come before this niche is picked.

## 5. Reach notes

- **NPMA:** national association; 16,565 firms counted, most with one or two locations. No public member directory was
  read.
- **State associations and county commissioners:** every state licenses applicators, and several publish licensee
  lists (not read). California files go to county agricultural commissioners.
- **Trade press:** PCT and Professional Pest Manager publish operator interviews; PCT's article body didn't load.
- **Ten in a week?** Probably, by hand from local search results and company websites. The lab hasn't found a forum
  where operators talk shop that can be read.

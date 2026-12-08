# HVAC service techs: sourced niche score

Baseline pass, 2026-12-07. Web search, the built-in browser and the GitHub API. No Reddit and no accounts. Every quote
below was read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies to the three gaps below: maintenance plans are
the contractor's own service contracts, and no money moves between users.

**Considered and set aside: refrigerant logs.** EPA Section 608 requires technicians who dispose of appliances holding
5–50 pounds of refrigerant to keep records of each recovery
([ACHR News, 2017-07-31](https://www.achrnews.com/articles/135445-epa-608-recordkeeping-impacts-technicians)). An app
for this would be a federal compliance record, and selling it as compliant needs a lawyer's reading of 40 CFR Part 82:
the hard filter applies, so it isn't scored. An HVAC company already built its own on Cloudflare Workers and D1
([Refrigerant Log — MTS](https://github.com/solmasta/Refrigerant-Log---MTS), 2026-08-13).

HVAC-Talk, the trade's main forum, refused automated reading (HTTP 402), so operator voices come from ACHR News.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | Contractors and small builders are automating this trade: two n8n renewal-reminder workflows (Oct 2026), an agreement tracker, a filter-size visit tracker, a Lennox warranty-registration bot, a company's own refrigerant log, and 88 "hvac crm" repos since 2024-12. | [n8n template](https://n8n.io/workflows/20444-track-hvac-maintenance-agreements-and-automate-reminders-with-google-sheets-gmail-and-openai/), [renewal reminder](https://github.com/Mawa305/maintenance-plan-renewal-reminder), [QuickWarranty](https://github.com/jacquesmenzel/quickwarranty) |
| Funded software | 1 | Every field-service platform sells maintenance agreements: Jobber sends automated reminders from $99 a month, and ServiceTitan, Housecall Pro and FieldEdge sell to HVAC by demo. Housecall Pro no longer shows prices. | [Jobber](https://www.getjobber.com/pricing/), [Housecall Pro](https://www.housecallpro.com/pricing/) |
| Buyers pay | 4 | Contractors run agreement books of 850 to 4,000 customers, and a former contractor notes renewals take work "even when contractors have software". No operator named a price. | [ACHR News, 2023](https://www.achrnews.com/articles/153291-contractors-share-maintenance-agreement-best-practices), [ACHR News, 2017](https://www.achrnews.com/articles/134591-the-benefits-of-the-perpetual-maintenance-agreement) |
| Reach | 3 | 119,020 HVAC contractors (IBISWorld, 2026); ACCA and ACHR News reach owners. HVAC-Talk refused automated reading. | [IBISWorld](https://www.ibisworld.com/industry-statistics/number-of-businesses/heating-air-conditioning-contractors-united-states/), [ACCA blog](https://hvac-blog.acca.org/creating-maintenance-contracts-actually-work/) |
| Risk | 4 | Homeowner addresses and equipment data; manufacturer warranty rules differ by state (Gap 3). | [Lennox](https://www.lennox.com/residential/support/faqs/equipment-registered-after-installation-or-closing) |
| **Total** | **14** | The quick score was 17, so the change is **−3**: builder density came in two points lower and pays one lower. Funded software, reach and risk match the quick score. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer):

- [Maintenance Plan Renewal Reminder](https://github.com/Mawa305/maintenance-plan-renewal-reminder) (repo created
  2026-10-25): a daily n8n workflow that emails plan customers 30, 14 and 7 days before expiry.
- [n8n workflow 20444](https://n8n.io/workflows/20444-track-hvac-maintenance-agreements-and-automate-reminders-with-google-sheets-gmail-and-openai/)
  (last updated October 2026, free template): agreements in Google Sheets, with filter size, next due date and daily
  reminders.
- [HVAC Maintenance Photo Tracker](https://github.com/mahandra/hvac) (2026-11-17): visit history per address with a
  checklist, filter size, photos and a PDF report, for rental properties.
- [TradeFlow](https://github.com/aqillakhani/tradeflow) (2026-06-27): a field-service CRM for HVAC with service
  agreements.
- [QuickWarranty](https://github.com/jacquesmenzel/quickwarranty) (2026-04-05): automates Lennox warranty
  registration with browser automation and serial-number OCR.

**Funded industry software** (prices read from pricing pages where shown):

| Product | Price | Fit |
|---|---|---|
| [Jobber](https://www.getjobber.com/pricing/) | Core $29, Connect $99, Grow $149 a month billed annually | Automated client reminders from Connect |
| [Housecall Pro](https://www.housecallpro.com/pricing/) | Not shown (demo for tailored pricing) | HVAC is one of its listed industries |
| ServiceTitan, FieldEdge | Not read | Maintenance agreements built in (vendor pages found by search) |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Maintenance-plan renewals and tune-up reminders (the quick score's gap) | 4 (filling) | $356,880 |
| 2. Filter size and equipment record per address | 2 (filling) | $142,800 |
| 3. Manufacturer warranty registration within 60 days of install | 1 | $214,200 |

**Read the revenue with care.** The base is IBISWorld's count of all HVAC contractors, so it isn't comparable with
niches based on an association's membership.

**Niche buyers for all three gaps:** IBISWorld's page states "There is 119,020 Heating & Air-Conditioning Contractors
in the US businesses as of 2026"
([IBISWorld](https://www.ibisworld.com/industry-statistics/number-of-businesses/heating-air-conditioning-contractors-united-states/),
read 2026-12-07; the count sits in the page's FAQ text). Use 119,020.

### Gap 1: maintenance-plan renewals and tune-up reminders

**Problem:** yearly maintenance plans expire, and someone has to track each customer down before the date, schedule
two tune-ups a year without flooding the phones, and renew.

**Evidence:**

- A former contractor and consultant: tracking expirations "leads to an incredible amount of work"
  ([ACHR News, 2017-03-06](https://www.achrnews.com/articles/134591-the-benefits-of-the-perpetual-maintenance-agreement)).
- The same column's example book renews at 60% "because customers have either been hard to track down" or unwilling.
- A Pennsylvania owner with about 1,600 agreements renews 83% and pre-books the next visit
  ([ACHR News, 2023-07-18](https://www.achrnews.com/articles/153291-contractors-share-maintenance-agreement-best-practices)).
- ACCA's blog advises staggering reminder dates to avoid being "bombarded with telephone calls"
  ([ACCA, 2015-09-28](https://hvac-blog.acca.org/creating-maintenance-contracts-actually-work/)).

Two outlets (ACHR News and ACCA), with a renewal number. The problem is shown; the 2017 voice sells a different fix
(monthly plans), and nobody asks for a new tool. Evidence: 5.

**What they use today:** field-service software, reminder services, letters and calls, and pre-booking at the visit.

**Willingness to pay:** contractors pay for general tools that already do this. Critic band: 2–3, with 4 new entrants
for the same job.

**New entrants**

- **Count: 4 since 2024-12, so filling.**
  - [Maintenance Plan Renewal Reminder](https://github.com/Mawa305/maintenance-plan-renewal-reminder) (2026-10-25).
  - [n8n workflow 20444](https://n8n.io/workflows/20444-track-hvac-maintenance-agreements-and-automate-reminders-with-google-sheets-gmail-and-openai/)
    (October 2026).
  - [HVAC maintenance agreement tracker](https://github.com/shafin4220-cpu/-HVAC-maintenance-agreement-tracker-platform)
    (2026-09-30), an AI Studio app with no description.
  - [TradeFlow](https://github.com/aqillakhani/tradeflow) (2026-06-27), service agreements inside a CRM.
  - Agency pages selling renewal automation to HVAC (racingminds.pages.dev, ustechautomations.com, a 2025 landing page
    for AgreementPro): found by search, not read, not counted.
- **Who built them:** automation freelancers and small developers; one custom iOS app for a Massachusetts contractor
  ([East Coast Air case study](https://github.com/INNOVATION-SYNERGY-AI/east-coast-air-case-study), 2026-07-25) shows
  contractors paying to have their own apps built.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "hvac maintenance agreement" (6), "hvac service agreement" (5), "hvac
    maintenance plan" (3), "hvac membership" (4), "hvac crm" (88, demos and one-company CRMs), "hvac contractor" (250,
    mostly websites).
  - Product Hunt and Indie Hackers by web search: nothing new for this job.
  - "ServiceTitan alternatives" and vendor comparisons: vendor blogs (Simpro, Smart Service, BuildOps) found by
    search, not read.
  - n8n's template library: the workflow above.
  - App Store and Google Play by web search: no HVAC-only renewal app found.
  - Forums: HVAC-Talk refused.

**Revenue potential**

- **Niche buyers:** 119,020 (IBISWorld, 2026).
- **Share with this problem:** 25%, a guess: residential contractors who sell yearly plans but run them outside a
  field-service platform. App buyers: 29,755.
- **Price:** $20 a month, a guess, well under Jobber's $99 reminder plan.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 148 | $2,960 | $35,520 |
| Medium | 2% | 595 | $11,900 | $142,800 |
| High | 5% | 1,487 | $29,740 | $356,880 |

The high case is unlikely: the job is built into every platform these buyers already use, and free n8n templates do it.

### Gap 2: filter size and equipment record per address

**Problem:** a tech arrives for a tune-up without the right filter because nobody recorded the size, model or
location of the equipment at that house.

**Evidence:**

- Maintenance visits generally include "filter replacement"
  ([ACHR News, 2023](https://www.achrnews.com/articles/153291-contractors-share-maintenance-agreement-best-practices)).
- Two builders put filter size in their record: the n8n template's agreement fields and the rental-property visit
  tracker (above).
- Vendor filter-change log templates (Housecall Pro, ServiceTitan) were found by search, not read.

No operator was read calling this a pain. Evidence caps at 3.

**What they use today:** notes in field-service software, the tech's memory, a stocked truck.

**Willingness to pay:** low; it is a field in tools they have. Critic band: 1–2.

**New entrants**

- **Count: 2 since 2024-12, so filling.** [HVAC Maintenance Photo Tracker](https://github.com/mahandra/hvac)
  (2026-11-17) and the [n8n workflow](https://n8n.io/workflows/20444-track-hvac-maintenance-agreements-and-automate-reminders-with-google-sheets-gmail-and-openai/)
  (October 2026). Not counted: [HVAC Maintenance App](https://github.com/joshr9/hvac-maintenance-app) (2025-04-17,
  for property managers) and [FilterCrossRef](https://github.com/MussMan7/filtercrossref) (2026-11-06, a filter-size
  directory for homeowners).
- **Who built them:** small developers.
- **Searched:** GitHub "hvac filter" (50, mostly home-automation sensors), "hvac filter reminder" (2), "filter size"
  (1,514, unrelated), "hvac maintenance" (264); the searches in Gap 1.

**Revenue potential**

- **Niche buyers:** 119,020.
- **Share with this problem:** 20%, a guess: residential service contractors. App buyers: 23,804.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 119 | $1,190 | $14,280 |
| Medium | 2% | 476 | $4,760 | $57,120 |
| High | 5% | 1,190 | $11,900 | $142,800 |

### Gap 3: manufacturer warranty registration within 60 days of install

**Problem:** extended parts warranties from Lennox and others require registration within 60 days of installation,
except in states that ban the requirement. Installers often register for the homeowner; a missed one costs the
homeowner coverage and the contractor goodwill.

**Evidence:**

- Lennox: equipment "must be registered within 60 days of installation" outside exempt states
  ([Lennox FAQ, modified 2026-03-19](https://www.lennox.com/residential/support/faqs/equipment-registered-after-installation-or-closing)).
- The same page lists California, Florida, Georgia (from 2026) and Quebec as places where registration isn't required.
- A builder automated Lennox registration with serial-number OCR
  ([QuickWarranty](https://github.com/jacquesmenzel/quickwarranty), 2026-04-05).

The rule is shown, and one builder thought it worth automating. No operator was read calling it a pain. Evidence caps
at 3.

**What they use today:** manufacturers' dealer portals and the office manager's to-do list.

**Willingness to pay:** unknown. Critic band: 3.

**New entrants**

- **Count: 1 since 2024-12.** [QuickWarranty](https://github.com/jacquesmenzel/quickwarranty) (2026-04-05), likely
  built for one dealer: it registers Lennox equipment through the website with Playwright. Not filling by the
  two-entrant rule.
  - Not counted: [ac-warranty-guide](https://github.com/shift-ai007/ac-warranty-guide) (2026-04-03), a homeowner guide.
- **Who built them:** an individual developer; whether for their own HVAC company isn't stated.
- **Searched:** GitHub "warranty registration hvac" (2), "equipment registration warranty contractor" (0); Product
  Hunt by web search: nothing; manufacturer pages (Lennox read; Trane and Goodman found by search, not read).

**Revenue potential**

- **Niche buyers:** 119,020.
- **Share with this problem:** 30%, a guess: contractors who install equipment, outside exempt states. App buyers:
  35,706.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 178 | $1,780 | $21,360 |
| Medium | 2% | 714 | $7,140 | $85,680 |
| High | 5% | 1,785 | $17,850 | $214,200 |

A note before building: QuickWarranty works by automating a manufacturer's website, which depends on that site's terms
and could break with any change. A tracker that reminds and records, without submitting, avoids that.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.achrnews.com/articles/153291-contractors-share-maintenance-agreement-best-practices | trade magazine (2023) | yes | no |
| https://www.achrnews.com/articles/134591-the-benefits-of-the-perpetual-maintenance-agreement | trade magazine column (2017) | yes | no |
| https://www.achrnews.com/articles/135445-epa-608-recordkeeping-impacts-technicians | trade magazine (2017) | yes | no |
| https://hvac-blog.acca.org/creating-maintenance-contracts-actually-work/ | association blog (2015) | yes | no |
| https://www.ibisworld.com/industry-statistics/number-of-businesses/heating-air-conditioning-contractors-united-states/ | market data | yes | no |
| https://www.lennox.com/residential/support/faqs/equipment-registered-after-installation-or-closing | manufacturer page | yes | no |
| https://n8n.io/workflows/20444-track-hvac-maintenance-agreements-and-automate-reminders-with-google-sheets-gmail-and-openai/ | template library | yes | no |
| https://www.getjobber.com/pricing/ | vendor page | yes | no |
| https://www.housecallpro.com/pricing/ | vendor page | yes (no prices shown) | no |
| https://hvac-talk.com/vbb/ | forum | no | yes (402) |
| GitHub repos linked above | repos | yes | no |

**Totals:** 10 pages plus the linked repos; 9 gave evidence and 1 refused. By type: 3 trade-magazine pages, 2 vendor
pages, 1 association blog, 1 market-data page, 1 manufacturer page, 1 template library, 1 forum (refused).

**Found, not read:** HVAC-Talk threads, ServiceTitan, FieldEdge and Simpro agreement pages, Trane and Goodman
registration pages, Housecall Pro and ServiceTitan filter-log templates, agency pages selling renewal automation.
Reddit wasn't read.

**Bias note:** the operator voices are owners of large agreement programs (850–4,000 customers) quoted by ACHR News,
and a consultant's column. Small shops, the likeliest buyers of a cheap tool, aren't heard; their forum (HVAC-Talk)
refused automated reading.

## 5. Reach notes

- **ACCA:** the contractors' association, with a "find a contractor" directory.
- **ACHR News:** trade press that profiles contractors by name and town.
- **HVAC-Talk:** the main technician forum, closed to automated reading.
- **Ten in a week?** Yes: HVAC contractors run public websites and answer the phone. But most already pay for a
  platform that does Gap 1, so the conversation would be about switching.

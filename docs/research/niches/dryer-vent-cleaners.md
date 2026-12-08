# Dryer vent cleaners: sourced niche score

Baseline pass, 2026-12-07. Web search, web fetch and the GitHub API only, no Reddit and no browser. Every quote below
was read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies: no lawyer is needed to launch, no money moves
between users, nothing gambling-like, not financial services.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 5 | No hobbyist or indie tool found. GitHub repos for "dryer vent" created since 2024-12 are cleaners' websites; "dryer vent inspection" and "vent cleaning report" gave nothing for this job; no App Store app turned up. | GitHub API (see Gap 1) |
| Funded software | 3 | General field-service tools cover dryer vents as a line item (Jobber, Housecall Pro, QuoteIQ). One duct-and-vent product, Vent & Duct Pro, is listed on Capterra (page refused). A dev shop sells custom vent-cleaning software from $10K, which hints the stock tools don't fit everyone. | [QuoteIQ ranking](https://myquoteiq.com/top-8-softwares-for-dryer-vent-cleaning-in-2026/), [Jobber duct page](https://www.getjobber.com/industries/duct-cleaning-software/), [RaftLabs](https://www.raftlabs.com/services/dryer-vent-cleaning-management) |
| Buyers pay | 3 | General tools at $29–329 a month are pitched at them, but no operator was read naming a tool or price. | [QuoteIQ ranking](https://myquoteiq.com/top-8-softwares-for-dryer-vent-cleaning-in-2026/) |
| Reach | 2 | No association count. CSIA's dryer-exhaust credential has a per-state locator but no total; the nearest census-style count, IBISWorld's 18,597 air duct cleaning businesses (2024), includes chimney and hood cleaning and doesn't name dryer vents. Multi-unit work is led by franchises (Dryer Vent Wizard, Oxi Fresh, DUCTZ). | [IBISWorld](https://www.ibisworld.com/united-states/number-of-businesses/air-duct-cleaning-services/6218), [CSIA C-DET](https://www.csia.org/certified-dryer-tech) |
| Risk | 5 | Business contacts and unit numbers; no personal data beyond a property manager's contact. | |
| **Total** | **18** | The quick score was 19, so the change is **−1**: builder density +1 (nothing found), funded software −1 (general tools and a vent-specific product exist) and reach −1 (no count, franchise-led). | |

## 2. Who already builds here

**Free or hobbyist tools.** None found. GitHub, repos created since 2024-12-01: "dryer vent" (225, cleaners' websites
and 3D-printer filament dryers), "dryer vent inspection" (3, cleaners' websites), "vent cleaning report" (6, unrelated
sales-report projects). Free form templates are general (Jotform, Paperform).

**Funded industry software** (prices from QuoteIQ's own ranking unless marked; QuoteIQ ranks itself first):

| Product | Price | Fit |
|---|---|---|
| [QuoteIQ](https://myquoteiq.com/top-8-softwares-for-dryer-vent-cleaning-in-2026/) | $29.99–699.99 a month | General; inspection forms with photos |
| [Jobber](https://www.getjobber.com/pricing/) | Core $29 / $49, Connect $99 / $139, Grow $149 / $199 (annual / monthly, read on Jobber's page) | "Set up recurring duct cleaning or annual dryer vent visits once" ([Jobber duct page](https://www.getjobber.com/industries/duct-cleaning-software/)) |
| [Housecall Pro](https://www.housecallpro.com/pricing) | Basic $59 / $79, Essentials $149 / $189, Max $299 / $329 (read on its page) | General; photo reports on Essentials |
| WePro, Service Fusion | $85–284 and $259–649 a month | General |
| Vent & Duct Pro | Not read (Capterra refused) | Duct and vent product; features not read |
| [RaftLabs](https://www.raftlabs.com/services/dryer-vent-cleaning-management) | "Every project starts at $10K." | Custom builds for vent and duct cleaners; names multi-unit property managers as a customer type |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Unit-by-unit service reports for apartment complexes | 0 | $32,016 |
| 2. Re-clean reminders for homeowners | 0 vent-specific; a stock feature of general tools | $11,040 |
| 3. Per-vent airflow and camera findings over time | 0 | $8,280 |

**Niche buyers for all three gaps:** IBISWorld counts "18,597 Air Duct Cleaning Services in the US businesses as of
2024" ([IBISWorld](https://www.ibisworld.com/united-states/number-of-businesses/air-duct-cleaning-services/6218)). Its
scope includes chimney, hood, drain and gutter cleaning and doesn't name dryer vents, so it overstates this niche; the
shares below are set low for that reason. No dryer-vent count was found. The base is a census-style count, not a list
the lab can reach.

### Gap 1: unit-by-unit service reports for apartment complexes

**Problem:** a property with dozens or hundreds of units needs proof that each unit's vent was cleaned or inspected,
for fire inspectors and insurers. The cleaner has to log pass or fail per unit and hand over a report.

**Evidence:**

- A small Arkansas operator's multi-unit page: "Pass / fail logged against the unit number" and a "Written report for
  your files and your insurer" ([American Services](https://americanservicesar.com/?p=9756), © 2026, date not shown).
  Priced per vent: inspections from $35, cleaning $50, $1,800 minimum per property.
- A franchise location's blog: "Inspectors in Charlotte expect proof that dryer vents receive a thorough inspection"
  ([Dryer Vent Wizard Charlotte, 2025-08-29](https://www.dryerventwizard.com/locations/charlotte/blog/annual-dryer-vent-inspections-property-managers)).
- A franchise's multi-unit page: "We provide detailed service reports that include unit numbers"
  ([Oxi Fresh](https://www.oxifresh.com/?p=241207), date not shown).

All three are sellers of the cleaning service describing a deliverable, which the critic treats as a practice, not a
pain. No property manager or cleaner was read calling report-writing a burden. Evidence caps at 3. A fourth signal:
RaftLabs sells custom vent software from $10K and names multi-unit customers, which suggests some cleaners pay for
custom report tools.

**What they use today:** general field-service tools' checklists and photos, spreadsheets and Word reports (assumed;
no source showed the workflow), and franchise systems.

**Willingness to pay:** medium. A report that wins a property contract (here $1,800 or more per visit) is worth paying
for, but no cleaner was shown paying for one. A guess of $29 a month, QuoteIQ's entry price. Critic band: 4–5.

**New entrants**

- **Count: 0 since 2024-12.**
- **Who built them:** none found.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "dryer vent" (225: websites), "dryer vent inspection" (3: websites), "vent
    cleaning report" (6: unrelated).
  - Product Hunt by web search: nothing for dryer vents.
  - "<Leading product> alternatives": no leading vent-specific product to search; QuoteIQ's ranking names Jobber,
    Housecall Pro, ServiceTitan, FieldPulse, WePro, Service Fusion and CleanSlate.
  - App Store by web search: no dryer vent report app found. InspectionFire.IO (see `chimney-sweeps.md`) covers dryer
    inspection reports for chimney sweeps.
  - Forums for "I built", "spreadsheet" and AI builder names: nothing found.

**Revenue potential**

- **Niche buyers:** 18,597 air duct cleaning businesses (IBISWorld, 2024).
- **Share with this problem:** 10%, a guess: businesses that clean dryer vents and take multi-unit contracts. App
  buyers: 1,859.
- **Price:** $29 a month, QuoteIQ's entry price.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 9 | $261 | $3,132 |
| Medium | 2% | 37 | $1,073 | $12,876 |
| High | 5% | 92 | $2,668 | $32,016 |

The base is a broad census count and the share is a guess; read these as the upper edge.

### Gap 2: re-clean reminders for homeowners

**Problem:** homeowners should clean vents yearly or more; the cleaner wants them back on schedule.

**Evidence:** DUCTZ's page recommends cleaning "annually at a minimum"
([DUCTZ](https://www.ductz.com/commercial/multi-unit-dryer-vent-cleaning/)); Jobber's page sells "annual dryer vent
visits" ([Jobber](https://www.getjobber.com/industries/duct-cleaning-software/)); American Services says the realistic
multi-unit cycle is "every two to three years" ([American Services](https://americanservicesar.com/?p=9756)). All
vendors; evidence caps at 3, likely 2.

**What they use today:** Jobber, Housecall Pro and QuoteIQ reminders.

**Willingness to pay:** low; a stock feature. A guess of $10 a month. Critic band: 2.

**New entrants**

- **Count: 0 vent-specific since 2024-12.**
- **Who built them:** funded field-service companies already cover it.
- **Searched:** as for Gap 1.

**Revenue potential**

- **Niche buyers:** 18,597 (IBISWorld, 2024).
- **Share with this problem:** 10%, a guess: dryer-vent cleaners not on a field-service tool. App buyers: 1,859.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 9 | $90 | $1,080 |
| Medium | 2% | 37 | $370 | $4,440 |
| High | 5% | 92 | $920 | $11,040 |

### Gap 3: per-vent airflow and camera findings over time

**Problem:** a cleaner who tests airflow and runs a camera on each vent could show a property how each run changes
between visits and which runs need repair.

**Evidence:** Oxi Fresh: "We can also test airflow at accessible points" and it documents "with video and notes"
([Oxi Fresh](https://www.oxifresh.com/?p=241207)); American Services offers "Camera inspection of every vent run"
([American Services](https://americanservicesar.com/?p=9756)). A practice two sellers describe; nobody calls it a
pain. Evidence caps at 2–3.

**What they use today:** notes and videos in the job record.

**Willingness to pay:** unknown. A guess of $15 a month. Critic band: 2–3.

**New entrants**

- **Count: 0 since 2024-12.**
- **Who built them:** none found.
- **Searched:** as for Gap 1.

**Revenue potential**

- **Niche buyers:** 18,597 (IBISWorld, 2024).
- **Share with this problem:** 5%, a guess: cleaners who measure airflow on multi-unit jobs. App buyers: 929.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 4 | $60 | $720 |
| Medium | 2% | 18 | $270 | $3,240 |
| High | 5% | 46 | $690 | $8,280 |

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.capterra.com/p/10044876/Vent-Duct-Pro/ | review site | no | yes (403) |
| https://www.raftlabs.com/services/dryer-vent-cleaning-management | vendor page (dev shop) | yes | no |
| https://myquoteiq.com/top-8-softwares-for-dryer-vent-cleaning-in-2026/ | vendor page (ranking, updated 2026-11-25) | yes | no |
| https://dryerventwizard.com/dryer-vent-cleaning/multi-unit-dryer-vent-cleaning | vendor page (franchise) | no (no reports mentioned) | no |
| https://www.dryerventwizard.com/locations/central-indiana/blog/dryer-vent-considerations-large-scale-property-managers | vendor page (franchise, 2025-08-27) | yes (keep logs; cadence) | no |
| https://www.dryerventwizard.com/locations/charlotte/blog/annual-dryer-vent-inspections-property-managers | vendor page (franchise, 2025-08-29) | yes | no |
| https://www.sfaa.org/Public/Public/Magazine/05_2016/Time_to_Vent.aspx | association magazine (2016) | no (no records discussed) | no |
| https://americanservicesar.com/?p=9756 | vendor page (operator) | yes | no |
| https://www.oxifresh.com/?p=241207 | vendor page (franchise) | yes | no |
| https://www.ductz.com/commercial/multi-unit-dryer-vent-cleaning/ | vendor page (franchise) | yes | no |
| https://www.csia.org/certified-dryer-tech | association | yes (no count) | no |
| https://CSIA.ORG/certified-dryer-exhaust-technician.html | association | no | yes (DNS failure) |
| https://www.entrepreneur.com/franchises/directory/dryer-vent-cleaning | directory | no (no listings in text) | no |
| https://www.getjobber.com/industries/duct-cleaning-software/ | vendor page | yes | no |
| https://www.getjobber.com/pricing/ | vendor page | yes | no |
| https://www.housecallpro.com/pricing | vendor page | yes | no |
| https://business.google.com/v/green-quality-air/... | operator listing (paid) | no (no reports mentioned) | no |
| https://www.ibisworld.com/united-states/number-of-businesses/air-duct-cleaning-services/6218 | market data | yes | no |

**Totals:** 18 URLs; 12 gave evidence, 4 loaded without evidence, 2 refused. By type: 13 vendor or operator pages, 2
association pages, 1 association magazine, 1 directory, 1 market-data page.

**Bias note:** every gap rests on sellers of vent cleaning or software. No cleaner or property manager was read
describing report-writing as a pain. The multi-unit pages are mostly franchise locations, which have their own
systems, so independent cleaners' needs are inferred, not shown.

## 5. Reach notes

- **CSIA Certified Dryer Exhaust Technician (C-DET):** CSIA calls it "the only nationally recognized credential for
  dryer vent cleaning" ([CSIA](https://www.csia.org/certified-dryer-tech)); its locator lists certified people by state
  ([web.csia.org](https://web.csia.org/CSIA-Certified)). No total.
- **Overlap with chimney sweeps:** many sweeps also clean dryer vents (InspectionFire.IO covers both), so a tool could
  reach both trades through CSIA.
- **Franchises** (Dryer Vent Wizard, Oxi Fresh, DUCTZ) run much of the multi-unit work and are unlikely buyers of a
  small tool.
- **Ten in a week?** Possible through the C-DET locator and local search, but there's no association list to start
  from.

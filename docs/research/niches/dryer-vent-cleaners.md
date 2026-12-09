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
  - "Leading product alternatives": no leading vent-specific product to search; QuoteIQ's ranking names Jobber,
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

## Deep check (2026-12-09)

A second pass on gap 1 only: unit-by-unit service reports for apartment complexes. Web search, the in-app browser,
web fetch and the GitHub API; Reddit wasn't read, and no account, download or contact was made. Every page below was
read on 2026-12-09 unless the source log says it was refused; quotes are under 15 words, with roles in place of names.

### Verdict: drop

**What decided it:** evidence 3, which is a drop by the critic's bar. The new sources are on the property side, not
the cleaner's: landlords on BiggerPockets buy bulk cleanings and like photo proof, and a franchise's paid press
release sells "service records and certificates" to portfolios. No cleaner was read calling per-unit reports a burden,
and no property manager was read asking for a better report. Meanwhile, a custom-software shop now pitches exactly
this job: "reports file per unit" for property contracts.

**What would change it:** a cleaner, in a trade outlet (CSIA, NADCA or a vent cleaners' group), describing hours lost
building per-unit reports; or a fire department rule that requires per-unit records, read in full. Seattle's dryer
exhaust cleaning rule (CAM 6000) may be one, but it refused automated reading.

### What changed

| Question | Baseline (2026-12-07) | Deep check |
|---|---|---|
| Buyers describing the problem | None; three sellers of the service | Landlords on BiggerPockets (2023) buy bulk cleanings and value photo proof; nobody names reports as a pain |
| Funded or custom tools for per-unit reports | RaftLabs (custom, from $10K) as a signal | RaftLabs' page now read: per-unit reports are its stated multi-unit pitch; Vent & Duct Pro (search result only) sells branded reports from $49 |
| New entrants since 2024-12 | 0 | 0 counted; Vent & Duct Pro's date couldn't be read |
| Evidence score | Cap 3 | 3 |
| High-case yearly revenue | $32,016 | $32,016 (count re-read, unchanged) |

### 1. Demand evidence

**(a) The problem exists.**

- A landlord on BiggerPockets paid "Regularly $250 a cleaning, we got bulk pricing for $150 each." A property manager
  in the thread cleans every two years, and shows owners a photo reel: "now we can show them why we do this"
  ([BiggerPockets, 2023-08-04 to 2023-10-26](https://biggerpockets.com/forums/899/topics/1133651-dryer-vents-clean-them-or-fire)).
  Others in the thread say annual cleaning isn't needed. This is the property side, and the records point is about
  showing owners, not inspectors.
- Dryer Vent Wizard's paid press release lists "Service records and certificates to support insurance compliance"
  for real estate portfolios
  ([Washington City Paper, paid placement, 2026-08-28](https://pr.washingtoncitypaper.com/article/Dryer-Vent-Wizard-has-Real-Estate-Investor-Endorsement-for-Enhanced-Portfolio-Safety-and-Efficiency/6a91bbd32eaed80002dfd408)).
  A seller of the service, so not counted as independent.
- The baseline's three seller pages (American Services, Dryer Vent Wizard Charlotte, Oxi Fresh) were not re-read.

**(b) People look for or build a fix.**

- RaftLabs builds custom vent software where "reports file per unit, and one reminder conversation covers the whole
  building"; "Every project starts at $10K"
  ([RaftLabs](https://www.raftlabs.com/services/dryer-vent-cleaning-management), © 2026). A seller of a fix, not
  counted, but it names this exact job as the reason to buy.
- QuoteIQ's own ranking of vent software (updated 2026-11-25) lists eight tools; its multi-unit point is that a
  property manager "wants one visit per cycle and one bill", answered with mass invoicing, not per-unit reports
  ([QuoteIQ](https://myquoteiq.com/top-8-softwares-for-dryer-vent-cleaning-in-2026/)). A vendor ranking itself first.

**(c) Someone pays.** Not shown for reports alone. Property owners pay $150–250 a vent; cleaners pay $29–699 a month
for field tools.

**Not readable:** Seattle Fire's dryer exhaust cleaning rule (403), Vent & Duct Pro on Capterra (403), and HUD's
NSPIRE dryer vent standard (the PDF's text couldn't be extracted).

Evidence 3: the practice of per-unit proof is shown from both sides, but nobody calls producing it a pain, and the
only sources naming per-unit reports are sellers.

### 2. Competition and New entrants

**New entrants (since 2024-12)**

- **Count: 0 counted.** Vent & Duct Pro appeared in search results as vent and duct software with a branded report per
  job (airflow, photos, fire-risk notes) from $49 a month, but its Capterra page refused (403) and no launch date was
  read, so it isn't counted. If it launched after 2024-12, the count is 1.
- **Who built them:** funded field-service tools (QuoteIQ, Jobber, Housecall Pro, WePro, Service Fusion) and a custom
  shop (RaftLabs). No cleaner-built tool found.
- **Searched:** GitHub repos created since 2024-12-01 for "dryer vent" (228: cleaners' websites) and the baseline's
  report queries; web searches for dryer vent inspection report apps launched in 2026, multi-unit report software,
  "Vent & Duct Pro" and "CleanSlate" (QuoteIQ names CleanSlate as vent-specific; no product page was found).

### 3. Buyer count and price

- **Niche buyers:** 18,597. IBISWorld: "18,597 Air Duct Cleaning Services in the US businesses as of 2024"
  ([IBISWorld](https://www.ibisworld.com/united-states/number-of-businesses/air-duct-cleaning-services/6218), re-read
  today). The class is broader than dryer vents.
- **Share with the problem:** 10%, the baseline's guess: firms that clean dryer vents and take multi-unit contracts.
  App buyers: 18,597 × 10% = 1,859.
- **Price:** $29 a month, QuoteIQ's entry price ($29.99); Vent & Duct Pro's $49 would sit above it.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 9 | $261 | $3,132 |
| Medium | 2% | 37 | $1,073 | $12,876 |
| High | 5% | 92 | $2,668 | $32,016 |

The base is a broad census count and the share is a guess; read these as the upper edge.

### 4. Scores (critic-style)

| Factor | Score | Deciding fact |
|---|---|---|
| Evidence | 3 | Per-unit proof shown as a practice by landlords and sellers; no cleaner or manager calls it a pain |
| Willingness to pay | 4 | Cleaners pay $29–699 for field tools, and a custom shop sells this job from $10K, but nobody is shown paying for reports alone. New entrants: 0 counted (1 unread) |
| Ease | 8 | Properties, units, a pass/fail checklist with photos per unit and a PDF report |
| Risk | 9 | Business contacts, unit numbers and photos of vents; no personal data beyond a property contact |

Hard filter F (financial services) doesn't apply, and no other hard filter does.

### 5. Reach

Unchanged from the baseline: the C-DET locator by state, and local search. Franchises do much of the multi-unit work.

### Source log for this pass

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://biggerpockets.com/forums/899/topics/1133651-dryer-vents-clean-them-or-fire | forum (landlords) | yes | no |
| https://pr.washingtoncitypaper.com/article/Dryer-Vent-Wizard-has-Real-Estate-Investor-Endorsement-for-Enhanced-Portfolio-Safety-and-Efficiency/6a91bbd32eaed80002dfd408 | paid press release | yes (seller) | no |
| https://www.raftlabs.com/services/dryer-vent-cleaning-management | custom software vendor | yes (seller of a fix) | no |
| https://myquoteiq.com/top-8-softwares-for-dryer-vent-cleaning-in-2026/ | vendor ranking | yes (prices) | no |
| https://www.ibisworld.com/united-states/number-of-businesses/air-duct-cleaning-services/6218 | market data | yes (count) | no |
| https://www.seattle.gov/documents/Departments/Fire/Business/CAM6000_ClothesDryerExhaustCleaning.pdf | fire code | no | yes (403) |
| https://www.capterra.com/p/10044876/Vent-Duct-Pro/ | review site | no | yes (403) |
| https://www.hud.gov/sites/dfiles/PIH/documents/NSPIRE-Standards-v2.2-Clothes-Dryer-Exhaust-Vent.pdf | federal standard | no (text not extractable) | no |

GitHub was searched through its API. **Bias note:** every source naming per-unit reports sells something.

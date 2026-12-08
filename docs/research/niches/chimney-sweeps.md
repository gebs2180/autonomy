# Chimney sweeps: sourced niche score

Baseline pass, 2026-12-07. Web search, web fetch and the GitHub API only, no Reddit and no browser. Every quote below
was read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies: no lawyer is needed to launch, no money moves
between users, nothing gambling-like, not financial services. Inspection reports carry some liability for the sweep,
which the app wouldn't take on.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | Inspection-report tools are being built by sweeps and small builders: SweepNspect ("Built by a Sweep, for Sweeps"), SweepReport Pro (waitlist), InspectionFire.IO (1.0 on 2025-01-30) and a sweep's own repair-estimate app built with Claude (2026-10-24). | [SweepNspect](https://sweepnspect-website.pages.dev/), [SweepReport Pro](https://nfpa-211-chimney-inspection-wizard.pages.dev/), [InspectionFire.IO](https://apps.apple.com/us/app/-/id6739508765), [Apex Chimney repo](https://github.com/SultanOfDaDeeps/chimney-inspection) |
| Funded software | 2 | General field-service tools court sweeps with chimney pages and annual recalls: Smart Service writes recall texts, Housecall Pro has recurring plans and photo reports, Jobber has reminders from its $99 tier. | [Smart Service](https://www.smartservice.com/chimney-sweep-software/), [Housecall Pro](https://www.housecallpro.com/pricing), [Jobber](https://www.getjobber.com/pricing/) |
| Buyers pay | 4 | Sweep-specific tools charge $49–69 a month and general tools $29–329; Smart Service shows 263 Capterra reviews on its chimney page. No operator was read naming what they pay. | [SweepNspect](https://sweepnspect-website.pages.dev/), [QuoteIQ](https://myquoteiq.com/crm-for-chimney-sweep-companies/) |
| Reach | 3 | CSIA and NCSG run public sweep locators, but no current count could be read: two CSIA pages returned 404, and the only count found is "Over 1,600" certified sweeps in a 2015 article. | [ASHI Reporter, 2015](https://www.homeinspector.org/?p=12810), [NCSG](https://www.ncsg.org/membership), [CSIA locator](https://web.csia.org/CSIA-Certified) |
| Risk | 4 | Homeowner addresses and photos of their homes; inspection findings may be used in home sales. No legal blocker for a tool. | [SweepReport Pro](https://nfpa-211-chimney-inspection-wizard.pages.dev/) |
| **Total** | **16** | The quick score was 19, so the change is **−3**: builder density (−1, four new report tools), funded software (−1, annual recalls are a stock feature) and reach (−1, no readable count). | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [Chimney Check](https://apps.apple.com/us/app/id1472142461) (Centizen Inc.): free inspection-report app with offline
  photos and signatures; last update shown 12/09/2020, 4 ratings averaging 2.0.
- [InspectionFire.IO](https://apps.apple.com/us/app/-/id6739508765) (Inspection Fire LLC): free in the store,
  "Streamline chimney, dryer, and heating appliance inspection report writing"; first version 01/30/2025.
- [Apex Chimney](https://github.com/SultanOfDaDeeps/chimney-inspection) (repo created 2026-10-24): a private,
  single-user repair-estimate app; its README says it runs as a claude.ai artifact and uses Claude for photo analysis.
- GitHub repos created since 2024-12-01 for "chimney sweep" (67) are mostly sweeps' websites.

**Funded industry software** (prices read from pricing pages unless marked):

| Product | Price | Fit |
|---|---|---|
| [Jobber](https://www.getjobber.com/pricing/) | Core $29 / $49, Connect $99 / $139, Grow $149 / $199 a month (annual / monthly) | General; automated client reminders from Connect; photos on all tiers. Its [chimney page](https://getjobber.com/industries/chimney-sweep-software/) shows no annual-recall feature |
| [Housecall Pro](https://www.housecallpro.com/pricing) | Basic $59 / $79, Essentials $149 / $189, Max $299 / $329 | General; photo reports on Essentials, recurring service plans on Max |
| [Smart Service](https://www.smartservice.com/chimney-sweep-software/) | "From $129 per user per month. Five-user minimum." | Chimney page: "Annual Recall Calls Write Themselves." |
| [QuoteIQ](https://myquoteiq.com/crm-for-chimney-sweep-companies/) | $29.99–699.99 a month (vendor's own ranking page) | General; Level 1–3 inspection pricing |
| [SweepNspect](https://sweepnspect-website.pages.dev/) | Solo $49, Pro $69 a month; Team $99 + $29 a tech "Coming Q2 2026"; "Free during beta" | Sweep-built NFPA 211 inspection app with PDF reports and booking |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. NFPA 211 inspection reports with photos | 3 (SweepNspect, SweepReport Pro, InspectionFire.IO): filling | $28,224 |
| 2. Annual sweep reminders with last year's photos | 0 sweep-specific; a stock feature of funded tools | $7,200 |
| 3. Repair estimates from inspection findings | 1 (a sweep's own app, built with Claude) | $7,680 |

**Niche buyers for all three gaps:** "Over 1,600 professionals have the CSIA Certified Chimney Sweep® credential", per
a [2015 CSIA article reprinted by ASHI](https://www.homeinspector.org/?p=12810). Two newer CSIA pages that search
results said give a higher count returned 404, so that count isn't used. NCSG's pages give no count. Use 1,600. It
counts certified people, not businesses, and is eleven years old; many sweeps aren't certified.

### Gap 1: NFPA 211 inspection reports with photos

**Problem:** a Level 2 inspection (required at a home sale and after a chimney fire) needs a written report with
photos and findings. Sweeps write these by hand or in generic tools.

**Evidence:**

- SweepNspect's site, whose maker says the app is "Built by a Sweep, for Sweeps."
  ([SweepNspect](https://sweepnspect-website.pages.dev/), date not shown). A sweep building the tool is the strongest
  signal found, but the page is also marketing.
- SweepReport Pro promises a "10-page, photo-documented report with NFPA 211 citations" and runs a waitlist
  ([SweepReport Pro](https://nfpa-211-chimney-inspection-wizard.pages.dev/), date not shown).
- InspectionFire.IO, a company app for the same job, first listed 2025-01-30
  ([App Store](https://apps.apple.com/us/app/-/id6739508765)).

These are builders, not operators describing the pain. No operator quote was found. Evidence caps at 3–4: four
builders betting on the job is a signal, but it's supply, not demand.

**What they use today:** Chimney Check (free, unmaintained since 2020), Chimspect (App Store page returned 404),
Housecall Pro's photo reports, Word or paper templates (a ServiceTitan template page seen in search, not read).

**Willingness to pay:** shown on the supply side: SweepNspect asks $49–69 a month. Critic band: 3–4, because three new
entrants in two years means the gap is filling.

**New entrants**

- **Count: 3 since 2024-12, so filling.**
  - [SweepNspect](https://sweepnspect-website.pages.dev/) (date not shown; © 2026, v1.0.2, Team tier "Coming Q2 2026"):
    sweep-built, $49–69 a month, free in beta.
  - [SweepReport Pro](https://nfpa-211-chimney-inspection-wizard.pages.dev/) (date not shown; waitlist, beta "in the
    next few months"): per-report pricing planned. Hosted on Cloudflare Pages with a small-venture contact address;
    builder not named.
  - [InspectionFire.IO](https://apps.apple.com/us/app/-/id6739508765) (1.0 on 2025-01-30, Inspection Fire LLC):
    chimney, dryer and heating appliance reports; free in the store, 2 ratings.
  - Not counted: [an AI-generated "Chimney Sweep Scheduling and Report Tool" plugin listing](https://github.com/ncreighton/31996215-chimney-sweep-scheduling-and-r)
    (2026-09-22) with marketing copy and no product.
- **Who built them:** one sweep (by its own claim), one unnamed small builder, one small company.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "chimney sweep" (67: mostly websites), "chimney inspection" (17: sweeps'
    sites, three empty repos and the Apex Chimney app), "sweep inspection report" (3: the plugin listing), "NFPA 211"
    (0).
  - Product Hunt and Indie Hackers by web search: nothing for chimney sweeps.
  - "Chimney sweep software" lists: vendor-written rankings by QuoteIQ and others name Jobber, Housecall Pro,
    ServiceTitan, Smart Service, Kickserv, Breezeworks and Zoho FSM (search results; QuoteIQ's page read).
  - App Store: Chimney Check, InspectionFire.IO; Chimspect's listing returned 404. Google Play not searched.
  - Forums for "I built" and AI builder names: hearth.com threads didn't surface in search; nothing else found.

**Revenue potential**

- **Niche buyers:** about 1,600 CSIA-certified sweeps (2015).
- **Share with this problem:** 60%, a guess. Certified sweeps do Level 2 inspections; it rests on inspection reports
  being the core of CSIA work. App buyers: 960.
- **Price:** $49 a month, SweepNspect's Solo price.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 4 | $196 | $2,352 |
| Medium | 2% | 19 | $931 | $11,172 |
| High | 5% | 48 | $2,352 | $28,224 |

The high case is unlikely: three newer tools would split the same small base.

### Gap 2: annual sweep reminders with last year's photos

**Problem:** sweeps live on repeat customers each fall. They need to remind last year's customers, ideally with last
year's findings, before the rush.

**Evidence:**

- Smart Service's chimney page: "Annual Recall Calls Write Themselves." and a "fall booking surge"
  ([Smart Service](https://www.smartservice.com/chimney-sweep-software/)).
- A marketing vendor's guide for sending chimney reminder postcards from customer records
  ([PipelineOn](https://pipelineon.com/use-cases/guides/chimney-service-reminder-postcard-review/), date not shown).
- QuoteIQ's ranking says past customers are a sweep's best lead source
  ([QuoteIQ](https://myquoteiq.com/crm-for-chimney-sweep-companies/), updated 2026-11-21).

All vendors; no operator voice. Evidence caps at 3.

**What they use today:** Smart Service recalls, Housecall Pro recurring plans, Jobber reminders, postcards.

**Willingness to pay:** low for a separate tool; it's a stock feature. A guess of $15 a month. Critic band: 2–3.

**New entrants**

- **Count: 0 sweep-specific since 2024-12.** General field-service tools already do it.
- **Who built them:** funded field-service companies.
- **Searched:** GitHub "chimney sweep" and "chimney inspection" as above (an
  [annual chimney inspection log](https://github.com/ahmetalkan/chimney-inspection-and-flue-safety-log), 2026-11-20,
  is a homeowner content repo per its description, not a sweep tool); Product Hunt by web search (nothing); the
  vendor pages above.

**Revenue potential**

- **Niche buyers:** about 1,600 certified sweeps.
- **Share with this problem:** 50%, a guess: sweeps not already on a field-service tool with recalls. App buyers: 800.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 4 | $60 | $720 |
| Medium | 2% | 16 | $240 | $2,880 |
| High | 5% | 40 | $600 | $7,200 |

### Gap 3: repair estimates from inspection findings

**Problem:** after an inspection, a sweep turns findings (cracked crown, missing cap, liner damage) into a priced
repair estimate on site, from a catalog of standard repairs and sizes.

**Evidence:**

- A sweep's own app, described in its README as a "private, single-user web app for building focused chimney repair
  estimates" ([Apex Chimney](https://github.com/SultanOfDaDeeps/chimney-inspection), 2026-10-24). An owner building
  their own tool with Claude, the pattern this pass looks for.
- InspectionFire.IO lists pre-written deficiency notes ([App Store](https://apps.apple.com/us/app/-/id6739508765)).
- QuoteIQ supports Level 1–3 pricing ([QuoteIQ](https://myquoteiq.com/crm-for-chimney-sweep-companies/)).

One owner build, two vendors. Evidence caps at 3.

**What they use today:** general quoting in Jobber, Housecall Pro or QuoteIQ; one sweep built their own.

**Willingness to pay:** unknown; the owner-built app is free and private. A guess of $20 a month. Critic band: 3.

**New entrants**

- **Count: 1 since 2024-12, not filling.**
  - [Apex Chimney](https://github.com/SultanOfDaDeeps/chimney-inspection) (repo created 2026-10-24): repair estimates,
    photos, measurements and PDF; runs as a claude.ai artifact or a static site. Owner-built, private.
- **Who built them:** a buyer building their own, with Claude.
- **Searched:** as for Gap 1.

**Revenue potential**

- **Niche buyers:** about 1,600 certified sweeps.
- **Share with this problem:** 40%, a guess: sweeps who also sell masonry and repair work. App buyers: 640.
- **Price:** $20 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 3 | $60 | $720 |
| Medium | 2% | 12 | $240 | $2,880 |
| High | 5% | 32 | $640 | $7,680 |

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://sweepnspect-website.pages.dev/ | vendor page (sweep-built) | yes | no |
| https://nfpa-211-chimney-inspection-wizard.pages.dev/ | vendor page | yes | no |
| https://apps.apple.com/us/app/id1359289262 (Chimspect) | app listing | no | yes (404) |
| https://apps.apple.com/us/app/id1472142461 (Chimney Check) | app listing | yes | no |
| https://apps.apple.com/us/app/-/id6739508765 (InspectionFire.IO) | app listing | yes | no |
| https://www.csia.org/certification | association | no (no count) | no |
| https://CSIA.ORG/homeowners.html | association | no | yes (404) |
| https://CSIA.ORG/hiringchimneysweeps.html | association | no | yes (404) |
| https://csia.org/certifiedchimneysweep.html | association | no | yes (404) |
| https://www.csia.org/latest-news/why-hire-a-csia-professional | association | no | no |
| https://web.csia.org/CSIA-Certified | association directory | yes (locator exists, no total) | no |
| https://www.homeinspector.org/?p=12810 | trade magazine (2015) | yes | no |
| https://www.ncsg.org/membership | association | yes (directories, no count) | no |
| https://ncsg.org/membership/why-join | association | no | no |
| https://issuu.com/ncsg/docs/potential_member_brochure | association | no (cover only) | no |
| https://en.wikipedia.org/wiki/National_Chimney_Sweep_Guild | other | no (no count) | no |
| https://getjobber.com/industries/chimney-sweep-software/ | vendor page | yes | no |
| https://www.getjobber.com/pricing/ | vendor page | yes | no |
| https://www.housecallpro.com/pricing | vendor page | yes | no |
| https://www.smartservice.com/chimney-sweep-software/ | vendor page | yes | no |
| https://www.smartservice.com/?p=2329 | vendor page | no (wrong page) | no |
| https://myquoteiq.com/crm-for-chimney-sweep-companies/ | vendor page (ranking) | yes | no |
| https://pipelineon.com/use-cases/guides/chimney-service-reminder-postcard-review/ | vendor page | yes | no |
| GitHub repos linked above | repo | yes | no |

**Totals:** 23 URLs plus GitHub; 14 gave evidence, 5 loaded without evidence, 4 refused (404). By type: 10 vendor
pages, 3 app listings, 9 association or directory pages, 1 trade magazine, 1 other.

**Bias note:** no operator voice was read for this niche. The evidence is supply-side: vendors and four builders. The
sweep trade talks in NCSG's Sweeping magazine (on Issuu, not readable as text), Facebook groups and Reddit, none of
which was read.

## 5. Reach notes

- **CSIA locator:** a public per-person directory of certified sweeps and dryer exhaust technicians by state
  ([web.csia.org](https://web.csia.org/CSIA-Certified)).
- **NCSG:** "Find an NCSG Member" and "Find a Certified Sweep" directories ([NCSG](https://www.ncsg.org/membership));
  the Wikipedia page says membership is open to any chimney-related company.
- **Seasonality:** sweeps are busiest in fall, so outreach lands best in spring and summer.
- **Ten in a week?** Likely yes through the locators and sweeps' own websites. Zach contacts them himself.

# Flooring installers: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only; no Reddit, no browser and no accounts. Every quote below was
read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies: nothing here needs a lawyer, moves money
between users or serves financial services.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | The quick score's gap is crowded: at least nine flooring takeoff or quote tools since 2024-12, including three open-source PDF takeoff repos (one by a commercial flooring estimator), a UK installer's PWA and an App Store app built "for decorative concrete and flooring installers". | [opentakeoff](https://github.com/HexNinja555/opentakeoff), [Floor Nexus](https://apps.apple.com/us/app/-/id6756193341), [UK installer PWA](https://github.com/RupesWatson/flooring-installer) |
| Funded software | 2 | Measurement to estimate to order is the core of the funded tools: Cyncly Measure Mobile at $83 a month, MeasureSquare's stone and tile edition at $1,790 a year, Floorzap from $499 a month. | [Cyncly Measure](https://www.cyncly.com/products/measure-desktop/measure-mobile), [Floorzap](https://www.floorzap.com/pricing), [MeasureSquare](https://measuresquare.com/product/stone-tile) |
| Buyers pay | 3 | Paid tools sit at $83–499 a month, aimed at dealers and larger contractors. No readable page shows a small installer naming what they pay: the forums refused. | [Cyncly Measure](https://www.cyncly.com/products/measure-desktop/measure-mobile) |
| Reach | 3 | 17,989 flooring contractor establishments (Census CBP 2023, via a data page). NWFA and INSTALL exist, but no member count was readable; ContractorTalk and Wood Floor Business refused automated reading. | [VantaInsights 238330](https://vantainsights.com/industry/238330-flooring-contractors) |
| Risk | 4 | Customer addresses, room plans and job photos. Moisture records can become evidence in a claim, so the app records readings and never certifies compliance. No legal blocker. | [Flooring Signoff Report](https://apps.apple.com/us/app/-/id6771721068) |
| **Total** | **14** | The quick score was 17, so the change is **−3**: builder density (−2) and buyers pay (−1) came in lower. | |

## 2. Who already builds here

**Free or hobbyist tools** (searched GitHub, the App Store, Product Hunt and AI-builder template sites):

- [opentakeoff](https://github.com/HexNinja555/opentakeoff) (repo created 2026-07-20, Apache-2.0, 21 stars): "Free,
  open-source PDF takeoff & estimating for flooring". Its maker writes: "I run estimating for a commercial flooring
  company". Two more opentakeoff repos (Kentucky-ai, 2026-06-17; DiegoDeLaCruz220, 2026-08-07) carry the same name.
- [Floor Nexus](https://apps.apple.com/us/app/-/id6756193341) (© 2026, seller Impact Estimates Inc, free, 5 ratings):
  estimates, calculators and "Send material orders to your vendor/manufacturer from the same project".
- [Taskade flooring estimate kit](https://www.taskade.com/app/flooring-install-estimate-a8v11g7n84wxaoes) (published
  2026-11-19, free to clone): "add waste by pattern, order whole boxes".
- [Flooring Signoff Report](https://apps.apple.com/us/app/-/id6771721068) (© 2026, individual developer, free, no
  ratings yet): moisture readings, photos and "Customer signoff before installation", as a PDF.
- [FloorSmart](https://apps.apple.com/us/app/floorsmart/id1139521851) (Wagner Meters, 1.0 on 2018-11-08, free, 5
  ratings averaging 2.2): records readings from Wagner's own meter only.

**Funded industry software** (prices read from vendor pages):

| Product | Price | Fit |
|---|---|---|
| [Cyncly Measure](https://www.cyncly.com/products/measure-desktop/measure-mobile) (RFMS line) | Mobile or Standard $83 a month or $780 a year; Premier $233 a month | Measure, layout, estimate; "trigger work orders, delivery tickets, and POs" |
| [MeasureSquare Stone Edition](https://measuresquare.com/product/stone-tile) | $1,790 a year, 1 user, Windows | Takeoff and layout for stone and tile |
| [Floorzap](https://www.floorzap.com/pricing) | From $499 a month plus a setup fee | Flooring business suite "Created By Flooring People"; integrates MeasureSquare |
| [HomeArize](https://www.producthunt.com/products/homearize/launches) | Not shown | Launched on Product Hunt 2026-02-11: leads, quotes, job costing |

MeasureSquare's per-user mobile prices appear on Capterra and TrustRadius, which both refused (403), so they aren't
used here.

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Moisture and acclimation record with customer sign-off | 1 (Flooring Signoff Report) | $21,480 |
| 2. Subfloor prep and extra-work sign-off | 0 for flooring; general job tools cover change orders | $32,280 |
| 3. Room measurements to a material order with waste (the quick score's gap) | 9 or more: filling | $48,420 |

**Niche buyers for all three gaps:** 17,989 flooring contractor establishments, Census County Business Patterns 2023,
as printed on [VantaInsights](https://vantainsights.com/industry/238330-flooring-contractors) (an AI-drafted data page,
updated 2026-09-17). The code excludes flooring retailers that also install. IBISWorld's count returned an empty page.
Establishments aren't all reachable; read the cases as upper bounds.

### Gap 1: a moisture and acclimation record with customer sign-off

**Problem:** when a wood floor cups or gaps, the inspector and the insurer ask the installer for the moisture readings
and humidity taken before the install. Installers who didn't record them, or recorded them on paper, carry the cost.

**Evidence:**

- An installer in a meter maker's case study: "I have to prove to the contracting board that I actually did this"
  ([Wagner case study](https://wagnermeters.com/our-customers/dande-west-floors), updated 2026-10-22). The same page:
  "the first thing the inspector will want is the record of moisture testing".
- A remodeling company executive on engineered floor failures: "We don't usually have recordings of the indoor humidity
  levels" ([JLC, 2026-06-17](https://www.jlconline.com/remodeling/managing-engineered-wood-flooring-failures)). The
  firm added "a warranty sign-off for engineered floors over 5 inches wide".
- A meter maker's guide: "The inspector can only find out what the moisture is now."
  ([Lignomat](https://lignomatusa.com/flooring-installer-reports/), date not shown), with a list of what to record:
  address, date, meter settings, locations, RH and temperature.
- NWFA's magazine, by a meter maker's staff: "be sure to record the date, time, and readings."
  ([Hardwood Floors, 2024-08-09](https://hardwoodfloorsmag.com/2024/08/09/a-wood-floor-installers-guide-to-moisture-testing/)).
- Who pays: "the installer or flooring contractor typically pays."
  ([Wagner](https://wagnermeters.com/moisture-meters/wood-info/who-pays-flooring-failure), updated 2026-10-08).

Two meter makers wrote four of these five pages; they sell the meters, so they aren't independent. The JLC article is
the one independent operator voice. No installer was found asking for software. Critic band for evidence: 4–5.

**What they use today:** paper forms, the meter makers' free companion apps (FloorSmart, WagnerSentry), Bluetooth
data loggers, and signed exclusions (JLC).

**Willingness to pay:** weak to moderate. The meter apps are free, and the one new app is free. Installers pay for
meters, not for logs. A small fee for a branded PDF with sign-off, $8–12 a month, is a guess. Critic band: 3–4.

**New entrants**

- **Count: 1 since 2024-12, so not filling.**
  - [Flooring Signoff Report](https://apps.apple.com/us/app/-/id6771721068) (© 2026, no version date shown, individual
    developer, free): room-by-room readings, photos, signatures, a proceed or hold decision and a PDF. It says it
    "does not certify" code or NWFA compliance.
  - Before the window: [FloorSmart](https://apps.apple.com/us/app/floorsmart/id1139521851) (1.0 on 2018-11-08, meter
    maker, tied to one meter).
- **Who built them:** an individual developer; the incumbents are meter makers. No installer-built moisture log was
  found.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "flooring moisture" (1 repo, no description, 2026-11-29), "moisture log"
    (133, all soil, plant or grain loggers).
  - Product Hunt and Indie Hackers: nothing for this job.
  - "Alternatives" pages: none exist for FloorSmart; the meter makers' pages name only their own apps.
  - App Store: Flooring Signoff Report, FloorSmart, WagnerSentry (not read). Google Play by web search: not found.
  - Forums for "I built" or AI builder names: Wood Floor Business and ContractorTalk refused automated reading.

**Revenue potential**

- **Niche buyers:** 17,989 establishments (see above).
- **Share with this problem:** 20%, a guess: wood floor installers who moisture-test; carpet and most vinyl installs
  don't need it. App buyers: 3,597.
- **Price:** $10 a month, a guess. The free apps set a low ceiling.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 17 | $170 | $2,040 |
| Medium | 2% | 71 | $710 | $8,520 |
| High | 5% | 179 | $1,790 | $21,480 |

The high case is unlikely while a free app does the same job; the lab would need a reason to pay, such as a
customer-facing record the installer reuses in a claim.

### Gap 2: subfloor prep and extra work, priced and signed before it's done

**Problem:** leveling, patching and tear-out only show once the old floor is up. Customers assume it was in the bid,
and installers who start without a signed line item argue about it later.

**Evidence:**

- A homeowner acting as their own general contractor: "I assumed the necessary subfloor prep was built into each of the
  bid prices." A flooring-trade reply: "Usually it is time and materials plus upcharge"
  ([Houzz, about 16 years old](https://www.houzz.com/discussions/2376628/need-some-advice-quick-please)).
- A claims columnist on a leveling dispute: "should be stated as separate items in a quote or proposal."
  ([FCNews, 2010-03-04](https://www.fcnews.net/2010/03/claims-underlayment-vs-self-leveling/)). Also: "Don't think
  because you know, the customer knows."
- A commercial flooring contractor's column: "Do not rely on verbal approvals"
  ([FloorDaily, July 2025](https://floordaily.net/?p=22309)).
- A flooring retailer's guide for pros: "Subfloor prep is the silent profit killer."
  ([BuildDirect, 2025-12-16](https://www.builddirect.com/blogs/pro-flooring-installers/how-to-estimate-flooring-jobs-like-a-pro-and-protect-your-margins)).

Three of the four are columns or a seller's guide, and two are old. A BC tribunal decision on a leveling dispute was
found but refused (403). Critic band: 4.

**What they use today:** contract clauses ("additional work billed at $X/hour", BuildDirect), written change orders,
and the change-order features of general field-service tools.

**Willingness to pay:** low for a stand-alone tool. Change orders are a feature of the general job tools installers may
already pay for; a flooring prep price list with photo sign-off would have to be cheap. Critic band: 3.

**New entrants**

- **Count: 0 for flooring since 2024-12.** The job is covered as a feature of general tools rather than by new apps.
- **Who built them:** not applicable.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "flooring installer" (23: the UK installer PWA, a booking and invoicing
    toolkit, and marketing sites; none for prep sign-off). A "change order contractor" search was planned but not run
    because of API rate limits.
  - Product Hunt: HomeArize (quotes and job costing, 2026-02-11); no prep or change-order feature named.
  - "Alternatives" pages: not searched for this job.
  - App Store: Floor Nexus (estimates and orders). Google Play: not searched.
  - Forums: refused (see source log).

**Revenue potential**

- **Niche buyers:** 17,989 establishments.
- **Share with this problem:** 30%, a guess: residential installers replacing old floors.
  App buyers: 5,396.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 26 | $260 | $3,120 |
| Medium | 2% | 107 | $1,070 | $12,840 |
| High | 5% | 269 | $2,690 | $32,280 |

### Gap 3: room measurements to a material order with waste (the quick score's gap)

**Problem:** measure rooms, add waste by pattern, round to whole cartons or roll lengths, and order once from one lot.
Running short means a second order that may not match.

**Evidence:**

- A homeowner whose contractor ran short: "Our contractor ran out of tile." A reply: "Always include an overage of
  10 – 15% in all orders for materials"
  ([Brownstoner, about 13 years old](https://www.brownstoner.com/forum/flooring/bathroom-floor-tile-cannot-match)).
- A retailer's guide: "Add 5–10% waste for most LVP/SPC installs"
  ([BuildDirect, 2025-12-16](https://www.builddirect.com/blogs/pro-flooring-installers/how-to-estimate-flooring-jobs-like-a-pro-and-protect-your-margins)).
- The INSTALL director's column: "Field measurement and advance planning are essential"
  ([FCNews, 2026-06-02](https://www.fcnews.net/2026/06/pattern-matching-two-challenges-one-floor/)).

This is a practice more than a stated pain; no installer was read asking for a tool. Critic cap: 3.

**What they use today:** Measure, MeasureSquare, RFMS, Floorzap; free calculators; and the new tools below.

**Willingness to pay:** shops pay $83–499 a month for this. Free and open-source builds now cover the small
installer. Critic band: 1–2.

**New entrants**

- **Count: 9 or more since 2024-12, so filling.**
  - Open source: [opentakeoff](https://github.com/HexNinja555/opentakeoff) (2026-07-20, by a commercial flooring
    estimator), two more opentakeoff repos (2026-06-17, 2026-08-07),
    [rollwright](https://github.com/ijustcreate/rollwright) (2026-04-22, roll planning),
    [elite](https://github.com/atlasg2/elite) (2026-06-26, commercial flooring takeoff),
    [tiletakeoff](https://github.com/knmurphy/tiletakeoff) (2026-07-05) and
    [stimato](https://github.com/kenobi831/stimato) (2026-11-03). Not read beyond the GitHub listing except opentakeoff.
  - Owner side: [a UK installer's PWA](https://github.com/RupesWatson/flooring-installer) (2026-05-31) and
    [Floor Nexus](https://apps.apple.com/us/app/-/id6756193341) (© 2026; versions dated without a year).
  - AI-builder kit: [Taskade](https://www.taskade.com/app/flooring-install-estimate-a8v11g7n84wxaoes) (2026-11-19).
  - Product Hunt: [FloorScan](https://www.producthunt.com/products/floorscan) (2026, free, plan-to-takeoff for
    surveyors and trades, not flooring-specific).
- **Who built them:** a commercial flooring estimator (opentakeoff), a small company selling to installers (Floor
  Nexus; its own site, which may say who built it, wasn't read), a developer for one UK installer,
  individual developers and a template platform.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "flooring estimate" (40), "flooring calculator" (94, mostly consumer
    calculators), "flooring takeoff" (12, most relevant), "flooring installer" (23).
  - Product Hunt: HomeArize, FloorScan, Metres (general takeoff). Indie Hackers: nothing found.
  - "MeasureSquare alternatives": Capterra, GetApp and TrustRadius pages found; TrustRadius and Capterra refused.
  - App Store: Floor Nexus, Flooring Signoff Report, FloorSmart. Google Play: not searched.
  - "I built" with AI builder names: the Taskade kit and a Lovable estimator template (general construction, not read).

**Revenue potential**

- **Niche buyers:** 17,989 establishments.
- **Share with this problem:** 30%, a guess: residential installers who order their own material rather than through
  a dealer. App buyers: 5,396.
- **Price:** $15 a month, a guess well below Cyncly's $83.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 26 | $390 | $4,680 |
| Medium | 2% | 107 | $1,605 | $19,260 |
| High | 5% | 269 | $4,035 | $48,420 |

The high case is clearly wrong for a new app: free open-source takeoff tools for this exact job appeared in 2026.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.builddirect.com/blogs/pro-flooring-installers/how-to-estimate-flooring-jobs-like-a-pro-and-protect-your-margins | vendor blog (retailer) | yes | no |
| https://www.floorzap.com/pricing | vendor page | yes | no |
| https://apps.apple.com/us/app/-/id6756193341 | app listing | yes | no |
| https://www.producthunt.com/products/homearize/launches | launch page | yes | no |
| https://www.producthunt.com/products/floorscan | launch page | yes | no |
| https://www.brownstoner.com/forum/flooring/bathroom-floor-tile-cannot-match | forum (homeowners) | yes | no |
| https://www.fcnews.net/2026/06/pattern-matching-two-challenges-one-floor/ | trade column | yes | no |
| https://hardwoodfloorsmag.com/2024/08/09/a-wood-floor-installers-guide-to-moisture-testing/ | trade magazine (vendor author) | yes | no |
| https://lignomatusa.com/flooring-installer-reports/ | vendor page | yes | no |
| https://wagnermeters.com/our-customers/dande-west-floors | vendor case study | yes | no |
| https://wagnermeters.com/moisture-meters/wood-info/who-pays-flooring-failure | vendor article | yes | no |
| https://www.fcnews.net/2026/04/installation-success-requires-proper-moisture-measurement/ | trade column (vendor author) | no (same points as above) | no |
| https://www.fcnews.net/2010/03/claims-underlayment-vs-self-leveling/ | trade column | yes | no |
| https://www.houzz.com/discussions/2376628/need-some-advice-quick-please | forum (homeowner) | yes | no |
| https://floordaily.net/?p=22309 | trade column | yes | no |
| https://www.jlconline.com/remodeling/managing-engineered-wood-flooring-failures | trade magazine | yes | no |
| https://vantainsights.com/industry/238330-flooring-contractors | data page (AI-drafted, Census figures) | yes | no |
| https://www.cyncly.com/products/measure-desktop/measure-mobile | vendor page | yes | no |
| https://measuresquare.com/product/stone-tile | vendor page | yes | no |
| https://www.taskade.com/app/flooring-install-estimate-a8v11g7n84wxaoes | app template | yes | no |
| https://apps.apple.com/us/app/-/id6771721068 | app listing | yes | no |
| https://apps.apple.com/us/app/floorsmart/id1139521851 | app listing | yes | no |
| https://github.com/HexNinja555/opentakeoff | repo | yes | no |
| https://github.com/RupesWatson/flooring-installer | repo | yes | no |
| https://www.contractortalk.com/threads/floor-covering-take-off-software.71295/ | forum | no | yes (redirect to a bot-access host, not followed) |
| https://contractortalk.com/f10/floor-estimate-pro-5-a-23613 | forum | no | yes (same) |
| https://www.woodfloorbusiness.com/installation/techniques/article/15124419/wood-flooring-qa-how-to-calculate-install-waste-factors | trade magazine | no | yes (403) |
| https://www.woodfloorbusiness.com/inspector-blog/wood-flooring-installers-guilty-until-proven-innocent.html | trade magazine | no | yes (403) |
| https://www.woodfloorbusiness.com/inspector-blog/the-installer-s-dilemma-beware-what-s-in-those-instructions.html | trade magazine | no | yes (403) |
| https://www.capterra.com/p/175111/Measure-Square/pricing/ | review site | no | yes (403) |
| https://www.trustradius.com/compare-products/measure-square | review site | no | yes (403) |
| https://www.ibisworld.com/united-states/number-of-businesses/flooring-installation-services/196/ | market data | no | yes (empty 202) |
| https://decisions.civilresolutionbc.ca/crt/crtd/en/521775/1/document.do | tribunal decision | no | yes (403) |
| https://www.credly.com/org/nwfa | association profile | no | yes (404) |

**Totals:** 34 URLs; 23 gave evidence, 1 loaded without new evidence, 10 refused. By type: 9 vendor pages or vendor
blogs, 7 trade magazines or columns, 4 app or template listings, 4 forums (2 refused), 2 launch pages, 2 repos, 2
review sites (refused), 2 data pages, 1 tribunal decision (refused), 1 association profile (refused). GitHub repos
named only by their search listing (name, date, description) aren't counted.

**Bias note:** the moisture evidence comes mostly from two meter makers, who profit when installers test and record.
The only installer voices are inside their case studies, a 2026 JLC article and old homeowner threads. The installer
forums (ContractorTalk, Wood Floor Business) refused automated reading, and Reddit wasn't read, so a second outlet of
installer voices is missing.

## 5. Reach notes

- **NWFA** (wood flooring): runs certification and an annual expo; its member count wasn't readable this pass.
- **INSTALL**: an installer training and certification body; its director writes the FCNews column cited above.
- **FCICA, CFI**: other installer associations, not checked.
- **Census count:** 17,989 establishments, so local installers can be found through their own websites and maps
  listings. Zach contacts them himself.
- **Ten in a week?** Probably, by searching local "hardwood floor installer" listings. Expo booths and NWFA chapters
  are the in-person route.

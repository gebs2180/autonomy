# Bouldering gyms: sourced niche score

Baseline pass, 2026-12-07. Web search, web fetch and the built-in browser; no Reddit (Claude's browsers block it, and
it wasn't worked around). Every quote below was read on the linked page. Quotes are under 15 words, with roles in place
of names. Factors and anchors follow `docs/niches.md`; caps follow `agents/critic.md`.

Bouldering gyms share their back office with roped climbing gyms, so this pass covers climbing gyms and notes where
bouldering-only gyms differ. No count of bouldering-only gyms was found.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 1 | Setting apps are a crowded category (Climbing Business Journal compared nine in 2022), and individual setters keep building more: at least five gym-side reset or schedule tools on GitHub and the App Store in the last 13 months, plus two hold-inventory repos. | [CBJ apps guide](https://climbingbusinessjournal.com/apps-for-routesetting-management-in-2022), [setting-schedule-generator](https://github.com/SirTuppy/setting-schedule-generator), [OnSet Staff](https://apps.apple.com/us/app/onset-staff/id6764110101) |
| Funded software | 2 | Kaya, TopLogger, Griptonite, BETA and Pebble cover route data, set planning and rotation targets; BETA adds hold inventory and maintenance schedules. Gym management runs on Capitan ($399 a month at the smallest tier) or Rock Gym Pro. | [Kaya for gyms](https://kayaclimb.com/forgyms), [BETA routes](https://www.sendmoregetbeta.com/features-routes-insights/), [Capitan pricing](https://hellocapitan.com/pricing/) |
| Buyers pay | 4 | Gyms pay $399 a month and up for management software, and £500 a year or $100 a month for setting apps (2022 prices). Some setting apps are free to the gym (Pebble takes a fee on competitions). | [Capitan pricing](https://hellocapitan.com/pricing/), [CBJ apps guide](https://climbingbusinessjournal.com/apps-for-routesetting-management-in-2022) |
| Reach | 3 | About 700 US facilities, per CBJ; CBJ's map and reports and the Climbing Wall Association's events reach them, but most CBJ data sits behind a $150-a-year membership. | [CBJ 2026 market report](https://climbingbusinessjournal.com/building-a-gym-5-insights-from-cbjs-2026-climbing-gym-market-report-and-dashboard/), [Gyms and Trends 2025](https://climbingbusinessjournal.com/gyms-and-trends-2025/) |
| Risk | 4 | Little personal data on the setting side. Setter safety records touch OSHA work-at-height rules, so an app must keep records and never claim compliance. | [CWA WAH plan post](https://www.cwapro.org/blog/how-to-actually-write-a-wah-plan) |
| **Total** | **14** | The quick score was 18, so the change is **−4**: builder density (−2), buyers pay (−1) and reach (−1) came in lower; funded software and risk held. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for setters or gyms, repos created since 2024-12-01):

- [setting-schedule-generator](https://github.com/SirTuppy/setting-schedule-generator) (2025-11-05): "A tool to
  automatically generate climbing gym setting schedules." One person, 52 commits.
- [waverock-Routesetting-calendar](https://github.com/igoodimin/waverock-Routesetting-calendar) (2026-10-12),
  [busan-setting](https://github.com/sunnyu012-hub/busan-setting) (2026-12-07, "Busan climbing gym route-setting
  calendar") and [routeform](https://github.com/tilok1234/routeform) (2026-11-02, a routesetting planner): one gym's
  own calendars and planners.
- [setrsoft_app](https://github.com/setrsoft/setrsoft_app) (2026-02-08): "To manage holds stock and virtually create
  3D boulders." [Holdline](https://github.com/dusan-milenkovic-00/Holdline) (2026-08-14): an API to catalog walls and
  route-setting boards.
- [cragcontrol](https://github.com/godacre/cragcontrol) (2026-03-25): "climbing gym software for less".
- Climber-facing: [wall-reset](https://github.com/Bernard-Li/wall-reset) (2026-06-06, reset schedules for climbers)
  and [fresh-holds](https://github.com/timoransky/fresh-holds) (2026-05-01, which Bratislava gym was reset recently).
- [Pebble](https://climbingbusinessjournal.com/apps-for-routesetting-management-in-2022) is free to gyms, with "15%
  competition fees", and has a setting-schedule planner (2022 guide).

**Funded industry software** (prices read from pricing pages where shown):

| Product | Price | Fit |
|---|---|---|
| [Capitan](https://hellocapitan.com/pricing/) | $399 a month at under 100 average daily check-ins; 20% off annually | Gym management: check-in, memberships, retail |
| [Rock Gym Pro](https://www.rockgympro.com/pricing-cloud) | Not read: the cloud pricing URL served a sister product's (DanceStudio-Pro) pricing | Gym management |
| [Kaya for gyms](https://kayaclimb.com/forgyms) | Not shown; free one-month trial | Set planning, "Setting Rotation Targets", distribution targets, comps |
| [TopLogger](https://toplogger.nu/en) | Not shown | Climber logging and setting data; mostly European gyms |
| [Griptonite](https://climbingbusinessjournal.com/apps-for-routesetting-management-in-2022) | £500 a year per gym (2022) | Route manager: plan sets, stale-route alerts, comps |
| [BETA](https://www.sendmoregetbeta.com/features-routes-insights/) | €1 per tag for Plus, 1.5% fee for Pro (2022) | Routes, "Hold inventory & maintenence schedules", check-in and POS |
| [OnSet Staff](https://apps.apple.com/us/app/onset-staff/id6764110101) | Free app; needs a gym on OnSet Operations (price not shown) | Reset planner, assignments for setting, stripping, washing and inspections |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Route-setting rotation and wall-reset schedule | 5, filling | $8,160 |
| 2. Hold inventory and condition (cracks, stripped bolts, washing) | 2, filling | $3,000 |
| 3. Setter training and work-at-height records | 0 | $5,040 |

**Niche buyers for all three gaps:** CBJ counts "dedicated teams at nearly 700 facilities" in the US
([CBJ, 2026-06-13](https://climbingbusinessjournal.com/building-a-gym-5-insights-from-cbjs-2026-climbing-gym-market-report-and-dashboard/)).
North America added 53 gyms in 2025, 40 of them in the US ([Gyms and Trends 2025](https://climbingbusinessjournal.com/gyms-and-trends-2025/),
2026-02-08). Use 700. Multi-gym chains buy once for many sites, so independent buyers are fewer.

### Gap 1: route-setting rotation and wall-reset schedule

**Problem:** the head setter plans which wall gets stripped and reset each week so every area turns over on time,
around events and closures.

**Evidence:**

- Gyms publish it: one chain posts upcoming sets on each gym's routesetting page
  ([Movement Fountain Valley](https://movementgyms.com/fountain-valley/climbing/routesetting/)).
- Setting directors track output: "How many boulders are you asked to do in a day?"
  ([CBJ podcast](https://climbingbusinessjournal.com/routesetting-consultations-education-bottlenecks-and-data-cbj-podcast-with-foxman-mccarthy-james-and-justin-wright/),
  2023-11-17).
- A gym manager on budgets: "reset frequency" is part of what members judge
  ([CWA, 2026-02-02](https://www.cwapro.org/blog/advocating-for-routesetting-budgets)).

These show the practice; nobody calls planning a pain. Critic cap: 3.

**What they use today:** Kaya's rotation targets, Pebble's schedule, Griptonite's stale-route alerts, OnSet's
planner, and the self-built calendars below.

**Willingness to pay:** gyms pay for setting apps, but several include this for free or bundle it. Critic band: 1–2,
given five new entrants.

**New entrants**

- **Count: 5 gym-side tools since 2024-12, so the gap is filling.**
  - [OnSet Staff](https://apps.apple.com/us/app/onset-staff/id6764110101): "Plan resets, manage routes and boulders";
    version 1.3.0 dated Nov 20 with no year shown; first version date not shown. A company (OnSet Operations LLC).
  - [setting-schedule-generator](https://github.com/SirTuppy/setting-schedule-generator) (2025-11-05), individual.
  - [waverock-Routesetting-calendar](https://github.com/igoodimin/waverock-Routesetting-calendar) (2026-10-12),
    individual.
  - [routeform](https://github.com/tilok1234/routeform) (2026-11-02): a planner for one wall, individual.
  - [busan-setting](https://github.com/sunnyu012-hub/busan-setting) (2026-12-07), individual.
  - Not counted (climber-facing): wall-reset (2026-06-06) and fresh-holds (2026-05-01).
- **Who built them:** mostly individual setters building for their own gym, plus one company.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "route setting climbing gym" (4), "routesetting" (7, 4 relevant),
    "climbing gym setting" (5), "climbing gym reset" (2, climber-facing), "climbing gym" (199, first page read).
  - Product Hunt and Indie Hackers: web search found no launches for setting tools.
  - Alternatives pages: CBJ's 2022 comparison of nine setting apps (read); listicles from WifiTalents, ZipDo and
    FitGap appeared but weren't read.
  - App Store: OnSet Staff (read). Searches also returned climber logbooks (Sloper) and generic gym apps, not counted.
    Google Play not searched.
  - Trade forums: Mountain Project forum threads appeared in search but weren't read; no "I built" post found.

**Revenue potential**

- **Niche buyers:** 700.
- **Share with this problem:** 50%, a guess: gyms without a setting app that plans resets. App buyers: 350.
- **Price:** $40 a month, a guess between Griptonite's £500 a year and Cling's $100 a month (2022).

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 1 | $40 | $480 |
| Medium | 2% | 7 | $280 | $3,360 |
| High | 5% | 17 | $680 | $8,160 |

### Gap 2: hold inventory and condition

**Problem:** gyms own thousands of holds and volumes that crack, wear smooth and lose bolts; setters need to know what
is on the wall, in the bins, due for washing or due for replacement.

**Evidence:**

- A gym general manager: "Climbing holds depreciate over time"
  ([CWA, 2026-02-02](https://www.cwapro.org/blog/advocating-for-routesetting-budgets)).
- Same article: "volumes and holds crack, bolts get stripped, and screws break."
- Vendors sell it: BETA offers "Hold inventory & maintenence schedules"
  ([BETA](https://www.sendmoregetbeta.com/features-routes-insights/)); OnSet's assignments include "washing and
  inspections".

One operator voice and vendors. Critic band: 3.

**What they use today:** BETA, OnSet assignments, bins and spreadsheets (no spreadsheet seen in this pass).

**Willingness to pay:** low as a standalone; it's a feature of setting suites. Critic band: 3.

**New entrants**

- **Count: 2 since 2024-12, so the gap is filling.**
  - [setrsoft_app](https://github.com/setrsoft/setrsoft_app) (2026-02-08): manage hold stock and plan 3D boulders.
  - [Holdline](https://github.com/dusan-milenkovic-00/Holdline) (2026-08-14): catalog walls by area and angle for
    gyms and boards.
- **Who built them:** individual developers.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "climbing hold inventory" (0), "climbing hold" (154; first page mostly
    hold-detection models, 1 relevant).
  - Product Hunt and Indie Hackers: nothing found by web search.
  - Alternatives pages: none for this job; ClickUp gym-inventory templates appeared (gear stock, not holds; not read).
  - App Store and Google Play: not searched for this job.
  - Trade forums: none read.

**Revenue potential**

- **Niche buyers:** 700.
- **Share with this problem:** 30%, a guess: gyms large enough to lose track of holds and without BETA. App buyers:
  210.
- **Price:** $25 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 1 | $25 | $300 |
| Medium | 2% | 4 | $100 | $1,200 |
| High | 5% | 10 | $250 | $3,000 |

### Gap 3: setter training and work-at-height records

**Problem:** every setter on a ladder or lift is working at height. Gyms need written plans and proof of who was
trained, certified and equipped, and when.

**Evidence:**

- A CWA routesetting writer: "if you don't document something, it doesn't happen"
  ([CWA WAH plan post](https://www.cwapro.org/blog/how-to-actually-write-a-wah-plan), 2026-02-02).
- Same post: an earlier article "sparked a flurry of questions in online forums", and bouldering-only gyms still
  need a plan because OSHA's trigger is four feet.
- Two head setters on a CBJ podcast: gyms should be "making sure that everybody is properly trained"
  ([CBJ podcast](https://climbingbusinessjournal.com/routesetting-consultations-education-bottlenecks-and-data-cbj-podcast-with-foxman-mccarthy-james-and-justin-wright/),
  2023-11-17).

Two outlets, both trade bodies or media. Nobody asks for software. Critic band: 3–4.

**What they use today:** CWA certification courses and the WAH Standard; paper or generic checklist apps (none read).

**Willingness to pay:** gyms pay for certification, not for record tools. Critic band: 3.

**Legal note:** the WAH plan itself should be written by a qualified person under the CWA standard. An app that
stores training dates, certificates and equipment checks, and never claims a gym is compliant, stays clear of the
lawyer rule.

**New entrants**

- **Count: 0 since 2024-12.**
- **Who built them:** none found.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "climbing gym" (199, first page read; none for training records).
    "Work at height" wasn't searched.
  - Product Hunt and Indie Hackers: not searched for this job.
  - Alternatives pages: none.
  - App Store and Google Play: not searched for this job.
  - Trade forums: the CWA post mentions forum questions; the forums weren't found.

**Revenue potential**

- **Niche buyers:** 700.
- **Share with this problem:** 60%, a guess: the CWA post says nearly every gym needs a plan, but chains already have
  safety staff. App buyers: 420.
- **Price:** $20 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 2 | $40 | $480 |
| Medium | 2% | 8 | $160 | $1,920 |
| High | 5% | 21 | $420 | $5,040 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://climbingbusinessjournal.com/apps-for-routesetting-management-in-2022 | trade media | yes | no |
| https://climbingbusinessjournal.com/gyms-and-trends-2025/ | trade media (partly paywalled) | yes | no |
| https://climbingbusinessjournal.com/building-a-gym-5-insights-from-cbjs-2026-climbing-gym-market-report-and-dashboard/ | trade media | yes | no |
| https://climbingbusinessjournal.com/routesetting-consultations-education-bottlenecks-and-data-cbj-podcast-with-foxman-mccarthy-james-and-justin-wright/ | podcast transcript | yes | no |
| https://www.cwapro.org/blog/advocating-for-routesetting-budgets | association | yes | no |
| https://www.cwapro.org/blog/how-to-actually-write-a-wah-plan | association | yes | no |
| https://movementgyms.com/fountain-valley/climbing/routesetting/ | operator page | yes | no |
| https://kayaclimb.com/forgyms | vendor page | yes | no |
| https://toplogger.nu/en | vendor page | yes (no gym price) | no |
| https://hellocapitan.com/pricing/ | vendor page | yes | no |
| https://www.rockgympro.com/pricing-cloud | vendor page | no (served a sister product's pricing) | no |
| https://www.sendmoregetbeta.com/features-routes-insights/ | vendor page | yes | no |
| https://apps.apple.com/us/app/onset-staff/id6764110101 | app listing | yes | no |
| https://apps.apple.com/us/app/sloper-climb-track-train/id6744329904 | app listing | no (climber logbook) | no |
| https://apps.apple.com/us/app/fitplanner-org/id6756514413 | app listing | no (fitness) | no |
| https://apps.apple.com/us/app/reset-gym/id6744946355 | app listing | no (fitness) | no |
| https://github.com/SirTuppy/setting-schedule-generator | code repo | yes | no |
| Other GitHub repos linked above | code repos | yes (descriptions and creation dates via GitHub search) | no |

**Totals:** 18 entries (the last is a set of repos); 14 gave evidence, 4 loaded without evidence, 0 refused. By type:
6 vendor pages, 4 app listings, 4 trade-media pages (one a podcast), 2 association posts, 1 operator page, 1 repo plus
a set of repos.

**Bias note:** operator voices are thin: one gym manager, one CWA writer and two head setters on a 2023 podcast.
Setters talk on Reddit, Instagram and Mountain Project; none were read. CBJ's survey of 240 facilities and its
dashboards are behind a membership.

## 5. Reach notes

- **Climbing Business Journal:** a gym map, annual Gyms & Trends report, Grip List awards and the "Behind the Wrench"
  setter interviews; paid membership from $150 a year
  ([Gyms and Trends 2025](https://climbingbusinessjournal.com/gyms-and-trends-2025/)).
- **Climbing Wall Association:** WAH and routesetting certifications, the CWA Summit and a newsletter
  ([CWA](https://www.cwapro.org/blog/how-to-actually-write-a-wah-plan)).
- **Gyms themselves:** each gym's site names its setting team or posts upcoming sets.
- **Ten in a week?** Yes, by gym websites and contact forms, but 700 gyms is a small pool and chains buy centrally.
  Zach contacts them himself.

# Christmas light installers: sourced niche research

Baseline pass, 2026-12-07. Web search and page fetches only: no Reddit, no browser, no Facebook. Pages that refused
automated reading are listed in the source log. Quotes are copied from pages that were read, are under 15 words, and
carry no usernames.

## Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | Installers publish their own estimators on GitHub, and several vendors give away calculators or free tiers. | [HolidayLightGuys Estimator][hlg], [LLSpark1 quoting app][llspark], [Back of Napkin][napkin] |
| Funded software | 3 | Roofline measuring and quoting are crowded ($197/year to $79/month in season); only one vendor claims per-house bin tracking. | [LightQuoter][lightquoter], [Strandr][strandr], [ServicePro comparison][servicepro] |
| Buyers pay | 4 | Installers pay for seasonal quoting tools and general field-service software; a franchise charges a $7,900 entry fee. | [Strandr][strandr], [LightingBid Pro][lbp], [Christmas Decor][decor] |
| Reach | 4 | CLIPA reports over 8,000 members, there is a July trade expo, and pressure-washing forums host installer threads. | [LightNOW][lightnow], [Christmas Expo][expo], [PWR forum][pwr-lights] |
| Risk | 5 | Stores addresses and display layouts; ladder and electrical risk sits with the installer, not the software. | [PWI forum][pwi-lights] |
| **Total** | **19** | Quick score 19, so **0**. | |

The total matches the quick score, but the mix moved: reach is better than assumed (an 8,000-member association and
forums), and builder density is worse (installers write their own estimators).

## Who already builds here

**Free or hobbyist tools**

- [HolidayLightGuys/Estimator][hlg]: an installer company's own internal tool. It turns Workiz leads into roofline
  estimates from street and aerial photos at $6.50 a foot. Public, 0 stars.
- [LLSpark1/Christmas-lights][llspark]: a browser quoting app "for Christmas light installation companies" with crew
  take-home view and supplier order. 0 stars, 11 commits.
- Free calculators: [Back of Napkin][napkin] (independent quote generator), [Grants Pro Estimator][grants] (free
  version), and LightQuoter, which is "Free until you book your first job" ([LightQuoter][lightquoter]).

**Funded industry software** (prices read on 2026-12-07; several come from comparison pages run by rival vendors)

| Product | Price | Measures houses | Tracks stored lights per house |
|---|---|---|---|
| [LightQuoter][lightquoter] | Free to first job, then $79/month in season or $397/year | Yes (satellite) | Not shown |
| [Strandr][strandr] | $197/year | Yes ("measuring rooflines from photos") | No |
| [LightingBid Pro][lbp] | $50/month for 2 users | Yes (satellite or photo) | No |
| QuoteIQ ([own comparison][quoteiq-holiday]) | $29.99–699.99/month | Yes (MapMeasure Pro) | No |
| ServicePro ([own comparison][servicepro]) | Free; Pro $199/month | Yes | Yes: "a record of whose lights are in which bin" |
| Jobber, Housecall Pro ([ServicePro comparison][servicepro]) | From $29–79/month | No | No |

## Top 3 candidate gaps

### 1. Quoting time wasted on jobs that never book

- **Problem:** every lead needs a measured roofline quote, and most quotes don't close.
- **Evidence:**
  - A pressure washer running a lights crew: "I spend so much time preparing quotes for nothing" ([PWR forum,
    2021][pwr-discussion]).
  - An installer company built its own photo-based estimator rather than measure by hand ([HolidayLightGuys
    Estimator][hlg]); a second developer built a quoting app for installers ([LLSpark1][llspark]). These show the
    behaviour, not a stated pain.
- **What they use today:** LightQuoter, Strandr, LightingBid Pro and QuoteIQ all measure rooflines from imagery;
  others use Google Maps and a per-foot price ("I have a per foot price for skinny/average/fat trees",
  [PWR forum][pwr-discussion]).
- **Willingness to pay:** proven at $197–400 a year, but at least four tools are built for this exact job, so a new
  entrant scores 1–2 under the critic's rules.
- **Critic cap:** evidence 3. One operator states the pain; the other two sources are tools, not complaints.

### 2. Per-house storage, takedown and re-install records (the quick score's gap)

- **Problem:** installers take down and store each customer's lights over winter and must put the same design back on
  the same house next year.
- **Evidence:**
  - A Houston-area installer: "We box them up and store them for the customer till next year." ([PWR forum,
    2018][pwr-workshops]).
  - A seasonal installer with crews: "I had to take out a special line of insurance to cover my inventory"
    ([PWR forum, 2015][pwr-lights]).
  - A franchise network: its warehouse holds "hundreds or thousands of customer systems" through the off-season
    ([Holiday Lighting Installations][hli]; franchisor, doesn't count).
- **What they use today:** labelled totes per customer, coils labelled by roofline section, photos of the finished
  display ([Holiday Lighting Installations][hli]), storage lockers and box trailers ("we just pack them in box
  trailers", [PWR forum][pwr-discussion]). ServicePro claims bin records.
- **Willingness to pay:** low to moderate, $10–20 a month in season at most. Storage is a paid upsell for the
  installer, but no source shows them paying for software to track it.
- **Critic cap:** evidence 3. Every source describes the practice; nobody calls it a pain or asks for a tool.

### 3. Weather and crew shortages squeezing a fixed season

- **Problem:** all installs land in a few weeks, one storm backs up the calendar, and seasonal workers are scarce.
- **Evidence:**
  - An Ohio lighting company president: "you're competing with all of the other companies that need seasonal
    workers" ([Irrigation & Lighting, 2024][ial]).
  - A Tampa-area CEO: "It does conflict with our landscape lighting and outdoor lighting." ([Irrigation &
    Lighting][ial]).
  - An installer relayed by a trainer: "I plow snow, but I have Christmas lights jobs scheduled." ([christmaslights.io,
    2025][cl-io]; the publisher sells training).
- **What they use today:** Jobber, QuoteIQ or Housecall Pro schedules, plus slack in the calendar for weather.
- **Willingness to pay:** they already pay general scheduling tools; a weather-reshuffle feature is a thin wedge.
- **Critic cap:** evidence 3. Two independent operator sources, but the pains are labour and weather, which software
  only partly addresses.

**Overall:** the quick score's gap is a real practice with no shown pain. The pain with an operator's own words
(quoting) is the most crowded job in the niche.

## Source log

| # | URL | Type | Evidence | Refused |
|---|---|---|---|---|
| 1 | <https://servicepro.co/blog/christmas-light-software> | vendor page | yes | no |
| 2 | <https://myquoteiq.com/top-8-softwares-for-holiday-lighting-in-2026/> | vendor page | yes | no |
| 3 | <https://www.strandr.com/blog/christmas-light-calculator-professional-guide> | vendor page | yes | no |
| 4 | <https://lightingbidpro.com/resources> | vendor page | yes | no |
| 5 | [Grants Outdoor: top 5 tools][grants] | vendor page | yes | no |
| 6 | <https://backofnapkin.co/business-calculators/christmas-light/> | blog | yes | no |
| 7 | <https://christmaslights.io/post/the-christmas-light-season-nobody-talks-about> | blog (trainer) | yes | no |
| 8 | <https://www.cleanertimes.com/magazine/cleaner-times-articles-2/installing-christmas-lights/> | news (trade) | no | yes (502 twice) |
| 9 | <https://turfmagazine.com/holiday-lighting-challenges/> | news (trade) | no | yes (403) |
| 10 | <https://turfmagazine.com/holiday-lighting/> | news (trade) | no | yes (403) |
| 11 | <https://irrigationandlighting.org/features/lighting-up-the-holidays/> | news (trade) | yes | no |
| 12 | [Big Star Lights: 10 things I wish I knew][bigstar] | vendor page | no | no |
| 13 | <https://christmaslightshq.com/blogs/news/how-to-schedule-christmas-light-installs> | vendor page | no | no |
| 14 | <https://www.lightnowblog.com/2024/05/the-fast-growing-business-of-holiday-lights-installation/> | news (trade) | yes | no |
| 15 | <https://www.christmasexpo.com/> | other (event) | yes | no |
| 16 | <https://www.christmasdecor.net/franchise-recruitment/> | vendor page (franchisor) | yes | no |
| 17 | [Total Landscape Care: Christmas Decor franchise][tlc] | news (trade) | no | yes (403) |
| 18 | <https://holidaylightinginstallations.com/blog/holiday-light-storage-how-pros-take-down-and-store/> | vendor page (franchisor) | yes | no |
| 19 | <https://clipa.org/> | association | no | yes (unrelated page; www host not found) |
| 20 | <https://pressurewashingresource.com/community/t/christmas-lights/5131> | forum | yes | no |
| 21 | [PWR: Christmas lights discussion][pwr-discussion] | forum | yes | no |
| 22 | <https://propowerwash.com/board/upload/threads/do-you-hang-christmas-lights.32181/> | forum | yes | no |
| 23 | <https://pressurewashingresource.com/community/t/christmas-light-business-workshops/14561> | forum | yes | no |
| 24 | <https://github.com/LLSpark1/Christmas-lights> | other (GitHub) | yes | no |
| 25 | <https://github.com/HolidayLightGuys/Estimator> | other (GitHub) | yes | no |
| 26 | <https://lightquoter.com/christmas-light-calculator/> | vendor page | yes | no |

**Totals:** 26 URLs tried; 20 read; 6 refused (3 × 403, 1 × 502, CLIPA's domain serving an unrelated page and its www
host not resolving). 19 contributed evidence; 2 vendor posts were read but used for nothing. By type: 11 vendor pages,
5 trade news, 4 forums, 2 blogs, 2 GitHub, 1 event site, 1 association. Facebook groups were not tried.

## Reach notes

- **CLIPA (Christmas Light Installation Pros Association):** grew out of a 2017 Facebook group and has "over 8,000
  members" with a yearly CLIPA CON ([LightNOW, 2024][lightnow]). Its website could not be read in this pass, so dues
  and any directory are unknown.
- **Christmas Expo:** July 15–17, 2027, Las Vegas, with "Holiday Lighting Installer Workshops" ([Christmas
  Expo][expo]).
- **Franchises:** Christmas Decor (entry fee from $7,900, [recruitment page][decor]) and Lighting Partners
  ([Holiday Lighting Installations][hli]) give franchisee networks, though franchisees follow head-office systems.
- **Forums:** pressure-washing forums carry installer threads, since many installers are pressure washers or
  landscapers adding a winter line ([PWR][pwr-workshops], [PWI][pwi-lights]).
- **Ten in a week:** yes from February to August, using installer websites, forum members and expo exhibitors.
  November and December are the wrong time: installers are on roofs. The quick score's reach of 3 was too low.

[hlg]: https://github.com/HolidayLightGuys/Estimator
[llspark]: https://github.com/LLSpark1/Christmas-lights
[napkin]: https://backofnapkin.co/business-calculators/christmas-light/
[grants]: https://www.grantsoutdoor.com/christmas-light-society/2026/9/15/top-5-tools-that-increase-productivity-for-christmas-light-installers
[lightquoter]: https://lightquoter.com/christmas-light-calculator/
[strandr]: https://www.strandr.com/blog/christmas-light-calculator-professional-guide
[lbp]: https://lightingbidpro.com/resources
[quoteiq-holiday]: https://myquoteiq.com/top-8-softwares-for-holiday-lighting-in-2026/
[servicepro]: https://servicepro.co/blog/christmas-light-software
[decor]: https://www.christmasdecor.net/franchise-recruitment/
[lightnow]: https://www.lightnowblog.com/2024/05/the-fast-growing-business-of-holiday-lights-installation/
[expo]: https://www.christmasexpo.com/
[hli]: https://holidaylightinginstallations.com/blog/holiday-light-storage-how-pros-take-down-and-store/
[ial]: https://irrigationandlighting.org/features/lighting-up-the-holidays/
[cl-io]: https://christmaslights.io/post/the-christmas-light-season-nobody-talks-about
[bigstar]: https://bigstarlights.com/en-us/blogs/pro-installer-blog/10-things-i-wish-i-knew-before-starting-my-christmas-light-installation-company
[tlc]: https://www.totallandscapecare.com/business/article/15041301/all-about-the-holiday-lighting-franchise-christmas-decor
[pwr-lights]: https://pressurewashingresource.com/community/t/christmas-lights/5131
[pwr-discussion]: https://pressurewashingresource.com/community/t/christmas-lights-discussion-split-off-from-winterizing-thread/32204
[pwr-workshops]: https://pressurewashingresource.com/community/t/christmas-light-business-workshops/14561
[pwi-lights]: https://propowerwash.com/board/upload/threads/do-you-hang-christmas-lights.32181/

## Deep check (2026-12-09)

A second pass on gap 2, per-house storage, takedown and re-install records. That is the one app-sized gap here: gap 1,
quoting, already had four tools built for it. Web search, the in-app browser and the GitHub API only; Reddit and
Facebook weren't read, and no account, download or contact was made. Every page below was read on 2026-12-09; quotes
are under 15 words, with roles in place of names.

### Verdict: drop

**What decided it:** two reasons, each enough alone. First, evidence is 3: every operator source describes the
practice (label each customer's totes, photograph the display), and the only sources calling it a pain sell a fix.
Second, the gap is filling. Since the baseline, at least four tools built for installers were found that tie lights
or bins to a house: Pinecone ("labels tubs with the customer's ID"), Pin Drop (records "which bin it went into"),
JingleCRM (inventory tracking, from $30 a month) and LightHawk (a job tracker from quote to removal). A custom-software
shop now tells installers to buy Pinecone or JingleCRM rather than build.

**What would change it:** nothing a scout could find. Only installers saying, in their own words, that the new tools
don't fit (for example, too much for a solo crew) would reopen it, and the lab would then be the fifth entrant.

### What changed

| Question | Baseline (2026-12-07) | Deep check |
|---|---|---|
| Tools tracking stored lights per house | ServicePro only ("whose lights are in which bin") | Plus Pinecone, Pin Drop; JingleCRM and LightHawk partly |
| Operator voices calling it a pain | None (practice only) | None; a supplier guide and a 2019 trade article add practice |
| New entrants since 2024-12 | Not counted for this gap | 2 dated (Pinecone, privacy policy 2026-07-15; a GitHub installer platform, 2026-09-22), 3 undated |
| Evidence score | 3 | 3 |
| High-case yearly revenue | Not computed | $19,200 on CLIPA's 8,000 |

### 1. Demand evidence

**(a) The problem exists, as a practice.**

- SiteOne, a supplier, in a guide for contractors: label and store products "by the jobsite and feature", with
  roofline sections marked like "Peak 1" ([SiteOne, 2025-05-22](https://www.siteone.com/en/articles/lighting/efficient-holiday-lighting-installations)).
  Advice, not a complaint.
- A Total Landscape Care article quotes installers on service calls through the season; it was updated 2026-10-12
  ([TLC, 2019-12-12](https://www.totallandscapecare.com/business/article/15042370/keeping-christmas-bright-with-proper-holiday-lighting-maintenance)).
  The storage passage a search summary quoted (totes "inventoried and labeled") sits past the part of the page that was
  read, so it isn't counted.
- The baseline's forum posts (installers boxing customers' lights and insuring that stock) stand. All practice.

**(b) People look for or build a fix.** Vendors name the pain: Pinecone says a spreadsheet works until "a bin goes to
the wrong house" ([Pinecone](https://www.pineconepro.com/about)), and RaftLabs, a custom-software shop, says storage
bins "live in spreadsheets, texts, and notebooks"
([RaftLabs](https://www.raftlabs.com/services/christmas-light-installation-management)). Both sell a fix, so neither
counts.

**(c) Someone pays.** Not shown for this job alone. Installers pay $197–400 a year for quoting tools (baseline).

Evidence 3: the practice is shown; nobody independent calls it a pain.

### 2. Competition and New entrants

**New entrants (since 2024-12)**

| Tool | Who built it | Fit for this gap | Date |
|---|---|---|---|
| [Pinecone](https://www.pineconepro.com/about) | Not named; says it is "powered by a marketing mind" | "labels tubs with the customer's ID"; takedown as its own step | Privacy policy "Last updated July 15, 2026"; © 2026 |
| [Pin Drop](https://pindrop.it/industries/holiday-christmas-light-installation) | Map-app company | Design, photos and "the bin the kit lives in" on each property pin | Not shown |
| [JingleCRM](https://jinglecrm.com/) | Company; iPhone and iPad apps | "Inventory Tracking" of lights, clips and timers; property history. Solo $30, Team $60 a month | Not shown |
| [LightHawk](https://www.christmaslightsdesign.com/lighthawk) | Design company | Job tracker "Quoted → Sold → Installed → Removed"; storage not named on the part read | Not shown |
| [christmas-light-installation-platform](https://github.com/agassiee/christmas-light-installation-platform) | Individual | Per-property seasons, install and removal jobs, before and after photos; no bin field in its schema | 2026-09-22 (first migration) |

- **Count: 2 dated in the last 24 months, plus 3 undated, so filling.**
- **Not counted:** [christmas-lights-tracker](https://github.com/chesapeakepros-ai/christmas-lights-tracker) (an
  installer's one-page job tracker, 2026-09-21; "Storage" is an expense category, not a bin) and LightOps CRM (an
  estimate prototype, 2026-10-13). ShineCRM's docs treat holiday lighting as a service type; the holiday section
  wasn't reached in the part read.
- **Searched:** GitHub repos created since 2024-12-01 for "christmas light storage" (2, websites), "christmas lights
  customer" (2, shops), "holiday lighting" (74, websites and home automation), "christmas light install" (7, of which 3
  are tools). Web searches for installer storage and bin tracking, for 2026 Christmas light software with storage, and
  for Pinecone and JingleCRM by name. JingleCRM's App Store listing wasn't found.

### 3. Buyer count and price

- **Niche buyers:** 8,000. CLIPA has "over 8,000 members", per LightNOW
  ([LightNOW, 2024-05](https://www.lightnowblog.com/2024/05/the-fast-growing-business-of-holiday-lights-installation/)).
  CLIPA grew from a Facebook group, so members may include people who aren't running a business yet.
- **Share with the problem:** 40%, a guess: installers who store customers' lights rather than leave them with the
  customer. App buyers: 8,000 × 40% = 3,200.
- **Price:** $10 a month, a guess, below JingleCRM's $30 Solo plan, which already includes inventory tracking.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 16 | $160 | $1,920 |
| Medium | 2% | 64 | $640 | $7,680 |
| High | 5% | 160 | $1,600 | $19,200 |

### 4. Scores (critic-style)

| Factor | Score | Deciding fact |
|---|---|---|
| Evidence | 3 | Practice only; the sources naming the pain sell a fix |
| Willingness to pay | 2 | Tools built for this buyer and job now exist from $30 a month, alongside free quoting tiers. New entrants: 2 dated, 3 undated |
| Ease | 8 | Customers, properties, bins and photos; a CRUD app |
| Risk | 8 | Home addresses and photos of houses; nothing regulated |

### 5. Reach

Unchanged from the baseline: CLIPA, the July Christmas Expo and pressure-washing forums, February to August. A
podcast for installers launched in 2025 (Christmas Light Installers Mastermind, seen in a search result, not read).

### Source log for this pass

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.siteone.com/en/articles/lighting/efficient-holiday-lighting-installations | supplier guide | yes (practice) | no |
| https://www.totallandscapecare.com/business/article/15042370/keeping-christmas-bright-with-proper-holiday-lighting-maintenance | trade news | no (storage passage not reached) | no |
| https://www.raftlabs.com/services/christmas-light-installation-management | vendor page | yes (names Pinecone, JingleCRM) | no |
| https://www.pineconepro.com/about | vendor page | yes | no |
| https://www.pineconepro.com/privacy | vendor page | yes (date) | no |
| https://www.pineconepro.com/ | vendor page | no (prices not tied to plans) | no |
| https://pindrop.it/industries/holiday-christmas-light-installation | vendor page | yes | no |
| https://jinglecrm.com/ | vendor page | yes | no |
| https://www.christmaslightsdesign.com/lighthawk | vendor page | yes | no |
| https://docs.shinecx.com/guides/exterior-cleaning-workflows#holiday-lighting | vendor docs | no | no |
| https://www.lightnowblog.com/2024/05/the-fast-growing-business-of-holiday-lights-installation/ | trade news | yes (count) | no |
| https://github.com/agassiee/christmas-light-installation-platform | GitHub | yes | no |
| https://github.com/chesapeakepros-ai/christmas-lights-tracker | GitHub | yes (not counted) | no |
| https://github.com/BuiltByCobe/lightops-crm | GitHub | no (estimates only) | no |

GitHub was searched through its API, and the three installer repos' READMEs, file trees and schema were read.
**Bias note:** every page that names the pain is selling software.

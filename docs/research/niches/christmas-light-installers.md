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

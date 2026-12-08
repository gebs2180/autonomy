# Tent and event rentals: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. Neighbors: `wedding-decor-rentals.md` (per-piece availability, returns) and
`party-rentals.md` (delivery routes and crew day sheets); this file doesn't repeat their gaps.

**Hard filters:** none applies, with one guardrail. Tent permits and utility locates are set by local fire codes and
state 811 laws, which differ by place (Portland's threshold is 700 square feet; others use 400). A tool may record
what the operator enters and when; it must never tell the operator what the law requires. Advice on that would need a
lawyer.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | GitHub has 76 "tent rental" repos created since 2024-12, nearly all single-business websites; one tent-company ops kit (2026-11-28) and one Indian marketplace. GoodEvent gives its Business, Maps and Layout tools away "Free forever". | [Canopyridge kit](https://github.com/imranbru99/tent-rental), [GoodEvent](https://www.goodevent.com/industries/tent-rental) |
| Funded software | 3 | Tent-specific tools track components, layouts and crews (GoodEvent, Point of Rental, Tent Rental Systems from $279.95). GoodEvent Maps lets staff "Mark utility locations" by hand; no tool found tracks the 811 ticket or permit status per install. | [GoodEvent tent software](https://www.goodevent.com/tent-rental-software), [Reservety comparison](https://reservety.com/guides/party-event-rental/tent-rental-software.html) |
| Buyers pay | 4 | Tent firms pay $59–499.95 a month for rental software, and owners in a trade magazine named inventory software, CAD layouts and CRMs they use. | [Reservety comparison](https://reservety.com/guides/party-event-rental/tent-rental-software.html), [InTents 2011](https://intentsmag.com/2011/10/01/tent-renters-manage-information-with-technology/) |
| Reach | 4 | The Advanced Textiles Association (1,400+ member companies) has a Tent member group and publishes InTents; the ARA's Safe Tenting program runs dated trainings (Columbus 2026-12-08, College Station 2027-01-26, Boston 2027-03-02). | [ATA](https://www.textiles.org/), [Safe Tenting](https://safetenting.com/) |
| Risk | 4 | Client addresses and site photos. Permit and locate rules vary by place, so the tool records and never advises (see the guardrail above). | [Portland fire permits](https://www.portland.gov/fire/permits-inspections/outdoor-tent-permit-requirements) |
| **Total** | **18** | The quick score was 17, so the change is **+1**: builder density (−1) came in lower, and funded software (+1) higher because nothing found tracks locates and permits per install. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [GoodEvent](https://www.goodevent.com/industries/tent-rental): Business, Maps and Layout "Free forever" (vendor
  claim); Maps lets staff "Plot event site", "Plan access routes" and "Mark utility locations". Time tracking is listed
  at $40 a month, which the page's own summary contradicted, so treat that price as unverified.
- [GoodEvent site survey checklist](https://www.goodevent.com/blog/event-site-survey-checklist): a free checklist,
  found by search, not read.
- SafetyCulture tent inspection templates: found by search; the page redirected to another host and wasn't read.
- GitHub, since 2024-12: [Canopyridge Tent Co](https://github.com/imranbru99/tent-rental) (2026-11-28, individual): a
  Laravel ops kit with service calendars and subcontractor coordination for one demo company;
  [TentConnect](https://github.com/chaurasiya9179/TentConnect) (2026-08-23, individual): an Indian tent marketplace
  (out of scope: money between users).

**Funded industry software** (prices read from pricing pages unless marked):

| Product | Price | Fit |
|---|---|---|
| [GoodEvent](https://www.goodevent.com/tent-rental-software) | Free core; a "£25/mo" Starter box appeared in the page summary only | Built for tents: components, layouts, crew scheduling, site maps |
| Tent Rental Systems | $279.95–499.95 a month, $499 setup, $99 a year hosting (per [Reservety's comparison](https://reservety.com/guides/party-event-rental/tent-rental-software.html), checked November 2026) | Tent rental suite |
| [Point of Rental](https://www.point-of-rental.com/solutions/event-tent) | No price; demo only | Event and tent: PartyCAD layouts, routing, mobile inspections |
| [Event Rental Systems](https://eventrentalsystems.com/pricing/) | $79.95–399.95 a month, plus $99 a year hosting | Party, tent and linen rental; no tent-specific plan |
| [Reservety](https://reservety.com/pricing) | $59 or $99 a month | General event rental |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Site survey with 811 ticket and permit status per install | 0 | $10,080 |
| 2. Install labor estimate from site conditions | 0 | $7,560 |
| 3. Component pull list per tent | 0 dated; GoodEvent does it free | $15,300 |

**Niche buyers for all three gaps:** no readable count of tent rental companies. The ATA's 1,400+ member companies
span all advanced textiles, and its Tent group's size isn't shown. WeddingWire's US index shows "Event Rentals 3,405
vendors" (read 2026-12-07), mixing tent, decor and party firms. Use 3,405 and a share for tent installers.

### Gap 1: site survey with 811 ticket and permit status per install

**Problem:** before each staked tent goes up, someone has to survey the site, call in the utility locate, get private
lines marked, and file or confirm the tent permit. These steps run on different clocks (one Indiana company calls the
locate in five days ahead; Portland wants permit papers 21 days ahead), and a miss stops the install on the day.

**Evidence:**

- A tent company COO, in a 2026 column: sites get eyeballed as "mostly level", leading to underquoted labor; the
  survey should be "an actual survey or 'forensic investigation.'" The sidebar checklist includes "811 ticket:
  Confirmed status or scheduled date", and the advice is to "clip this out, laminate it"
  ([InTents](https://intentsmag.com/2026/06/01/measure-twice-site-visit-once/), 2026-06-01).
- An Indiana rental company's customer sheet: it calls in the locate five days ahead, the customer must take 811's
  calls and mark private lines, and if lines aren't clearly marked "we can't install the tent(s)"
  ([What to Expect: Tents](https://aclassicpartyrental.com/wp-content/uploads/2025/05/What-to-Expect-Tents.pdf),
  PDF created 2025-06-03).
- A tent vendor in an event trade magazine: "A fire marshal can stop all work." Another says the tent company "may file
  the permits, but not always"
  ([BizBash](https://www.bizbash.com/production-strategy/event-production-fabrication/article/13232789/checklist-6-questions-to-ask-your-tent-provider),
  2016-05-02).
- Older trade pieces on the same practice: a survey "serves as a permanent record for the entire transaction"
  ([InTents 2008](https://intentsmag.com/2008/10/01/conducting-a-site-survey/)); "have utilities marked both on the
  site survey and on the ground"
  ([InTents 2013](https://intentsmag.com/2013/04/01/strategies-for-festival-tenting/)).
- City rules show the variety: Portland requires a permit above 700 square feet, with documents "no later than 21 days
  before the use date" ([Portland](https://www.portland.gov/fire/permits-inspections/outdoor-tent-permit-requirements)).

Three outlets (InTents, one operator's customer sheet, BizBash), with operators describing a real cost (underquoted
labor, stopped installs). Nobody asks for software. Critic cap: evidence 5.

**What they use today:** paper checklists (the 2026 column suggests laminating one), the rental tool's order notes,
GoodEvent Maps for hand-marked utilities, and phone calls to 811.

**Willingness to pay:** plausible as a $15–25 add-on: these firms already pay $59–499 a month, but no tool sells this
job, so there's no price to anchor on. Critic band: 5.

**New entrants**

- **Count: 0 since 2024-12** for a per-install locate and permit tracker.
- **Who built them:** none found. The Canopyridge kit (2026-11-28) has service calendars but no locate or permit step
  in its README.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "tent rental" (76, websites; 2 ops tools), "tent installation" (5,
    websites), "event rental delivery" (16, none for this job).
  - Product Hunt and Indie Hackers by web search: Party Rental Studio (2023), nothing for tents.
  - "Tent rental software" comparisons: Reservety's names Reservety, Tent Rental Systems, IntelliEvent, Goodshuffle,
    Point of Rental, EventOffice, Rentopian, Booqable, RentMy and RentInno; none lists locates or permits.
  - App Store and Google Play: not searched directly. General inspection templates (SafetyCulture, Jotform) were found
    by search, not read.
  - Trade press for "spreadsheet" and AI builder names: InTents 2011, 2013, 2016 and 2026 pieces; no "I built" post.
    The InTents Idea Book 2024 refused (403).

**Revenue potential**

- **Niche buyers:** 3,405 (WeddingWire event rentals).
- **Share with this problem:** 25%, a guess: the firms in that index that install staked tents. App buyers: 851.
- **Price:** $20 a month, a guess: an add-on beside a $59–499 rental tool.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 4 | $80 | $960 |
| Medium | 2% | 17 | $340 | $4,080 |
| High | 5% | 42 | $840 | $10,080 |

### Gap 2: install labor estimate from site conditions

**Problem:** the salesperson quotes install labor before anyone measures slope, surface, carry distance or access, and
crews pay for the misses.

**Evidence:**

- The same COO column names underquoted labor, burned-out crews and "uphill pushes" not in the budget, and lists
  digital levels, laser measures and slope calculations as the fix
  ([InTents](https://intentsmag.com/2026/06/01/measure-twice-site-visit-once/), 2026-06-01).
- A 2008 sales manager's survey list: anchoring surface, access for workers, distance from the warehouse
  ([InTents 2008](https://intentsmag.com/2008/10/01/conducting-a-site-survey/)).

One operator voice on the pain, plus an older practice list. Critic cap: evidence 3–4.

**What they use today:** the salesperson's judgment, then crew hours tracked after the fact (GoodEvent Time).

**Willingness to pay:** unclear; no tool or price exists for this job. Critic band: 3.

**New entrants**

- **Count: 0 since 2024-12.**
- **Who built them:** none found.
- **Searched:** as for gap 1.

**Revenue potential**

- **Niche buyers:** 3,405.
- **Share with this problem:** 25%, a guess (staked-tent installers, as gap 1). App buyers: 851.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 4 | $60 | $720 |
| Medium | 2% | 17 | $255 | $3,060 |
| High | 5% | 42 | $630 | $7,560 |

### Gap 3: component pull list per tent

**Problem:** one tent is many parts (poles, frame sections, sidewalls, stakes), and crews arrive missing some.

**Evidence:**

- GoodEvent lists "Checking tent availability in Excel" as a before-state and says "Spreadsheets can't track
  components separately from complete tents" ([GoodEvent](https://www.goodevent.com/tent-rental-software); vendor).
- A 2011 trade piece shows owners running inventory software and order checklists
  ([InTents 2011](https://intentsmag.com/2011/10/01/tent-renters-manage-information-with-technology/)).

Vendor claims and an old article. Critic cap: evidence 2.

**What they use today:** GoodEvent (free core), Tent Rental Systems, Point of Rental, paper load lists.

**Willingness to pay:** captured; a free tool built for tent firms does this. Critic band: 1–2.

**New entrants**

- **Count: 0 dated since 2024-12.** The job sits inside GoodEvent and the funded tools.
- **Who built them:** none found.
- **Searched:** as for gap 1.

**Revenue potential**

- **Niche buyers:** 3,405.
- **Share with this problem:** 50%, a guess: firms renting any tents, staked or weighted. App buyers: 1,702.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 8 | $120 | $1,440 |
| Medium | 2% | 34 | $510 | $6,120 |
| High | 5% | 85 | $1,275 | $15,300 |

The high case is wrong for this app: GoodEvent gives the job away, built for this buyer.

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://intentsmag.com/2026/06/01/measure-twice-site-visit-once/ | trade magazine (operator column) | yes | no |
| https://intentsmag.com/2011/10/01/tent-renters-manage-information-with-technology/ | trade magazine | yes | no |
| https://intentsmag.com/2008/10/01/conducting-a-site-survey/ | trade magazine | yes | no |
| https://intentsmag.com/2016/12/01/site-survey-equals-site-safety/ | trade magazine | no (same practice as 2008) | no |
| https://intentsmag.com/2013/04/01/strategies-for-festival-tenting/ | trade magazine | yes | no |
| https://nxtbook.com/ata/intents/intents-idea-book-2024/index.php?startid=18 | trade magazine | no | yes (403) |
| https://www.goodevent.com/tent-rental-software | vendor page | yes | no |
| https://www.goodevent.com/industries/tent-rental | vendor page | yes | no |
| https://reservety.com/guides/party-event-rental/tent-rental-software.html | vendor comparison | yes | no |
| https://www.point-of-rental.com/solutions/event-tent | vendor page | yes | no |
| https://eventrentalsystems.com/pricing/ | vendor page | yes | no |
| https://reservety.com/pricing | vendor page | yes | no |
| https://aclassicpartyrental.com/wp-content/uploads/2025/05/What-to-Expect-Tents.pdf | operator document | yes | no |
| https://www.aclassicpartyrental.com/four-tent-safety-requirements-you-should-know | operator blog | no | yes (404) |
| https://intercom.help/hill-country-event-rentals/en/articles/15805651-underground-utility-requirements-call-811 | operator help page | no | yes (404) |
| https://www.bizbash.com/production-strategy/event-production-fabrication/article/13232789/checklist-6-questions-to-ask-your-tent-provider | trade magazine | yes | no |
| https://www.portland.gov/fire/permits-inspections/outdoor-tent-permit-requirements | government | yes | no |
| https://www.fortworthtexas.gov/departments/development-services/permits/tent-permit | government | no (threshold only in page summary) | no |
| https://ararental.org/Rental-Management/article/ArtMID/4195/ArticleID/936/Checklist-Site-assessment | association | no (body not returned) | no |
| https://www.ararental.org/ | association | no (counters not rendered) | no |
| https://safetenting.com/ | association program | yes (reach) | no |
| https://www.textiles.org/ | association | yes (reach) | no |
| https://safetyculture.com/library/construction/123456789tent-inspection-v2-8ydxltxeihjt9s6d | template library | no | yes (redirected off-host) |
| https://www.tentandevent.org/, https://www.ata-tents.org/, https://americantentassociation.org/ | guessed association hosts | no | yes (do not resolve) |
| https://www.weddingwire.com/c/oh-ohio/wedding-vendors/605-sca.html | directory | yes | no |

**Totals:** 27 URLs (counting the three guessed hosts once each); 16 gave evidence, 4 loaded without evidence, 7
refused or failed. GitHub was searched through its API, repos created since 2024-12-01.

**Bias note:** the operator voices are from one trade magazine (InTents, published by the ATA) across four years, one
operator's customer sheet and one event-trade article from 2016. The strongest voice (2026) is a column by an operator
who sits on the ATA Tent Rental Division board. Reddit wasn't read, and no owner forum was reachable.

## 5. Reach notes

- **ATA Tent group and InTents:** the association behind the trade magazine; 1,400+ member companies across textiles.
- **Safe Tenting (ARA):** in-person trainings in Columbus (2026-12-08), College Station (2027-01-26) and Boston
  (2027-03-02), where installers gather.
- **Local:** tent firms serve a metro and publish install guides for customers, like the Indiana sheet above.
- **Ten in a week?** Yes, from company websites and association pages. Zach contacts them himself.

# Roll-off dumpster rentals: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, plus the built-in browser for one IBISWorld count page.
No Reddit. Every quote below was read on the linked page. Quotes are under 15 words, with roles in place of names.
Factors and anchors follow `docs/niches.md`; caps follow `agents/critic.md`. No hard filter stops the niche. City
right-of-way permits (gap 3) are municipal rules an app would track, not interpret.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 1 | Owner-built tools are everywhere. Haulers built iCans, Roll Offer and Bin Boss and sell them; a roll-off company built its own internal portal (2026); RollOS (2026), DumpDeck and Roll-Off Amigo have free tiers. | [iCans](https://icans.ai), [Roll Offer profile](https://curbwaste.com/company-profiles-network/roll-offer), [Kanai portal](https://github.com/rprovine/kanai-executive-portal), [RollOS](https://rolloffdumpstersoftware.com/) |
| Funded software | 1 | Can tracking, days on site and overage billing are core features at every price, from free (RollOS, DumpDeck) to Docket and CurbWaste. | [Docket](https://www.yourdocket.com/dumpster-rental-software), [DumpDeck](https://dumpdeck.com/), [Upper list](https://www.upperinc.com/blog/best-dumpster-rental-software.md) |
| Buyers pay | 4 | Haulers pay $79.99–299 a month (Dumpster Rental Systems, iCans) and $99–149 for owner-built tools (Bin Boss, Roll Offer), above the $10–50 band, but free tiers pull the floor down. | [DRS pricing](https://dumpsterrentalsystems.com/pricing), [iCans](https://icans.ai), [Roll Offer](https://rolloffer.com/) |
| Reach | 3 | A lead-list vendor counts "About 6,554 roll-off dumpster rental companies"; IBISWorld counts 346 dumpster rental businesses (2026), a far narrower definition. No association count was found. | [Kokoquest](https://www.kokoquest.com/lists/dumpster-rental-companies), [IBISWorld](https://www.ibisworld.com/united-states/number-of-businesses/dumpster-rental/5837/) |
| Risk | 4 | Customer names and job-site addresses; no legal blocker. Permit tracking would record city rules, not interpret them. | [Roseville](https://www.cityofroseville.com/DocumentCenter/View/3095) |
| **Total** | **13** | The quick score was 17, so the change is **−4**: builder density (−3) and funded software (−1) came in lower. Pays, reach and risk match the quick score. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [RollOS](https://rolloffdumpstersoftware.com/): Free $0, Starter $29, Growth Fleet $99 a month; customers pay a $12
  reservation fee. Scale-ticket photos for tonnage overage. Its GitHub repos were created 2026-10-06 to 2026-12-07.
- [DumpDeck](https://dumpdeck.com/): "$0/month · up to 10 dumpsters", $99 unlimited. Extra days and tons "worked out
  and added before you send it". Builder and launch date not shown.
- Roll-Off Amigo (Free Forever, Pro $99) and Dumpster Controls ($0 plus card fees, or $169 a month), as listed in two
  vendor comparison posts ([RapidWorks](https://www.rapidworks.com/blog/best-dumpster-rental-software-2026),
  [Upper](https://www.upperinc.com/blog/best-dumpster-rental-software.md)); their own sites weren't read.
- Owner-built internal tools: [Kanai's Roll Off executive portal](https://github.com/rprovine/kanai-executive-portal)
  (repo created 2026-03-04): end-of-day forms, KPIs and dumpster rental metrics for one company. A "Mid Mo roll offs
  dashboard" Next.js repo (2026-06-01) has no README.
- [Airpinpoint](https://airpinpoint.com/equipment-tracking/dumpster-rental-software): puts AirTag-tagged cans "on one
  map"; the page cites a $29 AirTag; its own price wasn't read.

**Funded and hauler-built industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [Docket](https://www.yourdocket.com/pricing/) | "Priced by the truck"; no dollar figures; cards 2.8–3.0% + 30c | Container board, "how long it's been out", a dumpster aging report |
| [Dumpster Rental Systems](https://dumpsterrentalsystems.com/pricing) | $79.99 (under 10 cans), $199.95, $279.95 a month | Routes, driver app, online booking; "Built by Haulers" |
| [iCans](https://icans.ai) | $99, $159, $199, $299 a month | "built by a hauler — for haulers"; real-time location of every can |
| [Roll Offer](https://rolloffer.com/) | $149 a month | Founded 2018 by a dumpster rental owner (per a directory profile) |
| Bin Boss | $99 a month flat (per Upper and Airpinpoint); App Store listing free | "built by dumpster rental owners" (App Store) |
| [CurbWaste](https://www.curbwaste.com/blog/waste-hauling-dumpster-rental-software-faq) | Not published; its FAQ says most tools run "~$30 to $500+/month" | Full hauling platform |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Can-location map with days-on-site billing | 3+ (filling): RollOS, Bin Boss, an owner-built portal; many more undated | $102,312 |
| 2. Scale-ticket tonnage overage billing | 2 (filling): RollOS; DumpDeck (date not shown) | $62,880 |
| 3. City right-of-way permit tracking per placement | 0 | $17,640 |

**Niche buyers for all three gaps:** a lead-list vendor says "About 6,554 roll-off dumpster rental companies operate
in the US", from business listings and USDOT carrier registrations counted 2026-11-15
([Kokoquest](https://www.kokoquest.com/lists/dumpster-rental-companies)). It sells the list, and IBISWorld's narrower
count is 346 for 2026 ([IBISWorld](https://www.ibisworld.com/united-states/number-of-businesses/dumpster-rental/5837/),
read in the built-in browser). Use 6,554.

### Gap 1: a can-location map with days-on-site billing

**Problem:** haulers lose track of which can sits where and for how long, so extra days go unbilled and idle cans
aren't picked up.

**Evidence:**

- Consumer fee pages show what's at stake: extension fees of "$15 - $50 per day"
  ([Dumpsters.com](https://dumpsters.com/resources/dumpster-fees), date not shown).
- A custom-software firm quotes an operations consultant: "you still have a spreadsheet for everything the tool
  doesn't handle" ([RaftLabs](https://www.raftlabs.com/blog/how-to-build-dumpster-rental-management-software)).
- A hauler built iCans and runs 600+ dumpsters with it ([iCans](https://icans.ai)); another built Roll Offer because
  nothing fit a small operation (per its directory profile).

The strongest evidence is that haulers built and sell their own tools, which shows the problem and that it is
solved. Operator voices weren't readable (the Waste Advantage article 404'd; Barchart returned an empty page).
Evidence: 4.

**What they use today:** Docket, DRS, iCans, Bin Boss, Roll Offer, RollOS, DumpDeck, whiteboards ("replaces manual
dry-erase whiteboards", RollOS), and AirTags.

**Willingness to pay:** haulers pay $79–299 a month, but free tiers built for this buyer and this job exist (RollOS,
DumpDeck, Roll-Off Amigo). Three or more new entrants. Critic band: 1–2.

**New entrants**

- **Count: 3 or more since 2024-12, so filling.**
  - [RollOS](https://rolloffdumpstersoftware.com/) (repos from 2026-10-06): free tier.
  - Bin Boss ([launch post](https://dev.to/auther-/breaking-news-bin-boss-unveils-affordable-dumpster-software-pricing-designed-for-haulers-who-50m3),
    2025-07-17): hauler-built, $99 a month.
  - [Kanai's Roll Off portal](https://github.com/rprovine/kanai-executive-portal) (2026-03-04): a company's own
    internal tools.
  - Also current, dates not shown: DumpDeck, Roll-Off Amigo, Dumpster Controls, Airpinpoint's can map; older: Roll
    Offer (2018), iCans, DRS, Docket.
- **Who built them:** mostly haulers building their own and then selling them (iCans, Roll Offer, Bin Boss, DRS), a
  company's internal build, and funded vendors.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "dumpster rental" (173, mostly hauler websites and lead-gen sites),
    "dumpster management" (24, a two-repo dumpster management app, a rental management system, a T and D roll-off
    platform), "roll off dumpster" (25, websites plus RollOS), "roll-off management" (7, Kanai's portal; one is
    paper-roll inventory), "dumpster rental software" (4, RollOS), "dumpster tracking" (5, a Seattle permit-map app
    for finding dumpsters, a marketplace).
  - Product Hunt and Indie Hackers by web search: no launches found; results were vendor pages.
  - Comparison pages: Upper (2026-11-21) and RapidWorks (2026-09-09) name Docket, DRS, Dumpster Controls, iCans, Bin
    Boss, DSQ Hauler, RollOS, CurbWaste, DumpsterOS, Roll-Off Amigo, CRO, Reservety and QuoteIQ.
  - App Store: Bin Boss (free listing; newest reviews Nov 15 and Oct 16, year not shown), Dumpster Controls (found by
    search, not read).
  - Forums: no hauler forum was readable; web search for "I built" found the vendor founder stories above.

**Revenue potential**

- **Niche buyers:** 6,554.
- **Share with this problem:** 90%, a guess. Every roll-off hauler tracks cans and rental days. App buyers: 5,898.
- **Price:** $29 a month, RollOS's Starter price.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 29 | $841 | $10,092 |
| Medium | 2% | 117 | $3,393 | $40,716 |
| High | 5% | 294 | $8,526 | $102,312 |

The high case is clearly wrong for this app: free tiers built by haulers already do this, and buyers trust tools
"built by a hauler".

### Gap 2: scale-ticket tonnage overage billing

**Problem:** the landfill weighs each load; the hauler must match the scale ticket to the job and bill tons over the
allowance, often days later.

**Evidence:**

- Overage fees run "$50 - $250 per ton", billed as a "pro-rated, per-ton overage fee"
  ([Dumpsters.com](https://dumpsters.com/resources/dumpster-fees)).
- RollOS attaches scale-ticket photos for "tonnage overage billing" and replaces "paper ticket books"
  ([RollOS](https://sites.google.com/view/rollos-dumpster-software/)).
- DumpDeck works out "tons over the allowance" before the invoice ([DumpDeck](https://dumpdeck.com/)).

All three are sellers. Evidence: 2–3.

**What they use today:** paper scale tickets, then the same software as gap 1.

**Willingness to pay:** included in tools with free tiers. Critic band: 1–2.

**New entrants**

- **Count: 2 since 2024-12, so filling:** RollOS (2026) and DumpDeck (date not shown, © 2026).
- **Who built them:** small software companies; builders not named.
- **Searched:** as in gap 1.

**Revenue potential**

- **Niche buyers:** 6,554.
- **Share with this problem:** 80%, a guess. Most roll-off pricing includes a ton allowance (the fee page above).
  App buyers: 5,243.
- **Price:** $20 a month, a guess for an add-on.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 26 | $520 | $6,240 |
| Medium | 2% | 104 | $2,080 | $24,960 |
| High | 5% | 262 | $5,240 | $62,880 |

The high case is clearly wrong: this is a feature of gap 1's tools, not an app.

### Gap 3: city right-of-way permit tracking per placement

**Problem:** a can placed on a street needs a city permit with start and end dates; cities fine, double the fee or
remove the can when it lapses, and rules differ in every city a hauler serves.

**Evidence:**

- Roseville, MN (dated 2025-01-01): cans may stay "for up to 2 weeks", $50 a week, an extension must be filed before
  the end date, and no permit means "a fee 2 times the amount"; no street placement November 1 to March 31
  ([Roseville](https://www.cityofroseville.com/DocumentCenter/View/3095)).
- Evanston, IL: every right-of-way can needs a permit; without one the city may have the hauler remove it, and "any
  additional cost will be the responsibility of the customer"
  ([Evanston](https://cityofevanston.org/departments/public_works/services/waste_services/roll_off_services.php)).
- South Bend, IN (as of 2026-06-25): over 90 days needs a "Long-Term Occupancy Permit", and only bonded haulers may
  place cans in the right-of-way ([South Bend](https://311.southbendin.gov/knowledgecenter/article-old/KA-04956)).
- Jefferson County, CO (updated 2026-04-01): "Each permit costs $50.00" ([Jeffco](https://www.jeffco.us/3087/Temporary-Container-Placement)).
- Los Angeles County: only approved vendors may place bins, through a per-placement encroachment permit
  ([LA County](https://dpw.lacounty.gov/ldd/lddservices/roadPermits/dropBox.shtml)).

Five city rules show the job and its penalties; no hauler is shown describing it as a pain. By the critic's rule,
evidence caps at 3.

**What they use today:** the customer or the hauler applies on the city's site; tracking is in the hauler's head or
the job notes. Docket's dumpster page has no permit feature.

**Willingness to pay:** no tool or price for this job was found. Who holds the permit varies (the customer in
Evanston, an approved or bonded hauler in LA County and South Bend), so not every hauler carries the job. Critic
band: 3.

**New entrants**

- **Count: 0 since 2024-12.** Not filling.
- **Who built them:** none found. A Seattle repo maps street-use dumpster permits for people looking for dumpsters,
  not for haulers.
- **Searched:** GitHub since 2024-12-01 (the gap 1 searches; no permit tracker); Docket's and RollOS's feature pages
  (no permits); comparison pages (no permit feature named); Product Hunt and Indie Hackers by web search (none).

**Revenue potential**

- **Niche buyers:** 6,554.
- **Share with this problem:** 30%, a guess. It rests on the five cities above requiring permits; many haulers serve
  suburbs and rural areas where cans go in driveways. App buyers: 1,966.
- **Price:** $15 a month, a guess for an add-on.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 9 | $135 | $1,620 |
| Medium | 2% | 39 | $585 | $7,020 |
| High | 5% | 98 | $1,470 | $17,640 |

The high case is unlikely: the evidence is city rules, not hauler demand, and the existing tools could add a permit
field.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.yourdocket.com/pricing/ | vendor page | yes | no |
| https://www.yourdocket.com/dumpster-rental-software | vendor page | yes | no |
| https://support.yourdocket.com/hc/en-us/articles/34473823145741 | vendor help | no | yes (403) |
| https://dumpsterrentalsystems.com/pricing | vendor page | yes | no |
| https://icans.ai | vendor page | yes | no |
| https://curbwaste.com/company-profiles-network/roll-offer | directory | yes | no |
| https://rolloffer.com/ | vendor page | yes | no |
| https://www.goodfirms.co/software/dumpdeck | review site | no | yes (403) |
| https://dumpdeck.com/ | vendor page | yes | no |
| https://www.dumpdeck.app | vendor page | no | yes (DNS failure) |
| https://apps.apple.com/us/app/-/id6748781698 | app listing | yes | no |
| https://dev.to/auther-/breaking-news-bin-boss-unveils-affordable-dumpster-software-pricing-designed-for-haulers-who-50m3 | launch post | yes | no |
| https://www.binboss.com | vendor page | no | yes (parked domain) |
| https://binbossapp.com | vendor page | no | yes (404) |
| https://sites.google.com/view/rollos-dumpster-software/ | vendor page | yes | no |
| https://rolloffdumpstersoftware.com/ | vendor page | yes | no |
| https://wasteadvantagemag.com/putting-the-puzzle-together-modernizing-a-dumpster-operation-through-software/ | trade article | no | yes (404) |
| https://www.barchart.com/story/news/927855/industry-disruption-how-a-7figure-hauler-built-the-ultimate-dumpster-rental-software | news | no | yes (empty) |
| https://www.kokoquest.com/lists/dumpster-rental-companies | lead-list vendor | yes | no |
| https://www.ibisworld.com/united-states/number-of-businesses/dumpster-rental/5837/ | industry data | yes (browser) | yes (fetch empty) |
| https://dumpsters.com/resources/dumpster-fees | broker page | yes | no |
| https://www.curbwaste.com/blog/waste-hauling-dumpster-rental-software-faq | vendor blog | yes | no |
| https://www.rapidworks.com/blog/best-dumpster-rental-software-2026 | vendor blog | yes | no |
| https://www.upperinc.com/blog/best-dumpster-rental-software.md | vendor blog | yes | no |
| https://www.raftlabs.com/blog/how-to-build-dumpster-rental-management-software | vendor blog | yes | no |
| https://airpinpoint.com/equipment-tracking/dumpster-rental-software | vendor page | yes | no |
| https://trashlab.com/dumpster-rental-software-guide | vendor guide | no | no |
| https://www.cityofroseville.com/DocumentCenter/View/3095 | city rule | yes | no |
| https://cityofevanston.org/departments/public_works/services/waste_services/roll_off_services.php | city rule | yes | no |
| https://www.jeffco.us/3087/Temporary-Container-Placement | city rule | yes | no |
| https://www.costamesaca.gov/government/departments-and-divisions/public-works/waste-collection-and-recycling/temporary-bin-rentals-public-right-of-way-row-permits | city rule | no | yes (403) |
| https://311.southbendin.gov/knowledgecenter/article-old/KA-04956 | city rule | yes | no |
| https://dpw.lacounty.gov/ldd/lddservices/roadPermits/dropBox.shtml | county rule | yes | no |

**Totals:** 33 URLs; 24 gave evidence, 1 loaded without evidence, 8 refused or failed. By type: 20 vendor pages,
blogs, listings and directories, 1 review site (refused), 1 broker page, 1 lead-list vendor, 1 industry-data page, 1
trade article and 1 news page (both failed), 6 city or county rules, 1 launch post. GitHub repos were read through
the GitHub API.

**Bias note:** nearly every source sells software or leads, and the hauler voices are founder stories on their own
product pages. Waste Advantage's operator article and Barchart's founder story couldn't be read, and no hauler forum
or Facebook group was read. Reddit wasn't read.

## 5. Reach notes

- **Count:** about 6,554 roll-off companies (a lead-list vendor's estimate), or 346 by IBISWorld's definition.
- **Association:** none specific to small roll-off haulers was found; the National Waste & Recycling Association
  wasn't read.
- **Lists:** city bonded-hauler lists (South Bend names four) and approved-vendor lists are public, which makes local
  clusters easy to find.
- **Ten in a week?** Yes. Haulers live on inbound calls and list phone numbers on every page. Zach contacts them
  himself.

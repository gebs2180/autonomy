# U-pick and Christmas tree farms: sourced niche score

Baseline pass, 2026-12-07. Web search, web fetch and the built-in browser; no Reddit (Claude's browsers block it, and
it wasn't worked around). Every quote below was read on the linked page. Quotes are under 15 words, with roles in place
of names. Factors and anchors follow `docs/niches.md`; caps follow `agents/critic.md`.

Waivers, liability signs and agritourism-statute notices are legal documents; none of the gaps below touches them.
Visitors pay the farm; no money moves between users.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | Few builds for this buyer and job: one family farm's own booking app (2026-01-17), one Christmas tree farm app with tags and reservations (2026-04-29), and several farm directories. | [immelt-valley-reservations](https://github.com/SquarePumpkin81/immelt-valley-reservations), [evergreenops](https://github.com/kuc6708/evergreenops) |
| Funded software | 3 | Timed-entry ticketing is a commodity: SimpleTix, TicketSpice, Beyonk, TicketSignup and farm POS systems sell timed slots and capacity limits. None found shows live field or row status. | [SimpleTix pricing](https://www.simpletix.com/pricing.php), [Beyonk guide](https://beyonk.com/blog/pick-your-own-farm-ticketing-system-buyers-guide) |
| Buyers pay | 2 | Ticketing is paid per ticket and can be passed to visitors (SimpleTix: 79¢ + 2%, "no monthly fees"). Picking conditions go out free on Facebook or by phone. | [SimpleTix pricing](https://www.simpletix.com/pricing.php), [FoodPrint](https://foodprint.org/blog/u-pick-farms/) |
| Reach | 4 | Public farm websites; directories (PickYourOwn.org, LocalHarvest's u-pick listings); about 16,000 Christmas tree farms per USDA, with state growers' associations. | [ERS Christmas trees](https://www.ers.usda.gov/data-products/charts-of-note/110530), [LocalHarvest](https://www.localharvest.org/csa/) |
| Risk | 4 | Visitor names, emails and slot times only. Seasonal and weather-dependent, but no legal flag in the gaps. | |
| **Total** | **16** | The quick score was 18, so the change is **−2**: builder density (−1) and buyers pay (−1) came in lower; funded software, reach and risk held. | |

## 2. Who already builds here

**Free or hobbyist tools** (repos created since 2024-12-01):

- [immelt-valley-reservations](https://github.com/SquarePumpkin81/immelt-valley-reservations) (2026-01-17): "A booking
  application for our family farm". No README; an owner-built tool.
- [evergreenops](https://github.com/kuc6708/evergreenops) (2026-04-29): "Christmas tree farm SaaS — inventory, tags,
  reservations, POS, and seasonal reporting." The README is still the framework's default, so it's early.
- [u-pick-fruit-farm](https://github.com/imranbru99/u-pick-fruit-farm) (2026-11-28): crew scheduling and checklists
  for a fictional u-pick farm, from an account that publishes the same template for many trades.
- Directories for visitors, not farms: harvestmap (2026-06-06), colorado-farm-trail (2026-07-10), farmstand
  (2026-11-11).

**Funded industry software:**

| Product | Price | Fit |
|---|---|---|
| [SimpleTix](https://www.simpletix.com/pricing.php) | 79¢ + 2% per ticket, capped at $9.99; no setup or monthly fees; fees can be passed to buyers | Timed entry, season passes, add-ons; lists Christmas tree farms as a use |
| [Beyonk](https://beyonk.com/blog/pick-your-own-farm-ticketing-system-buyers-guide) | Not read | Capacity per day or hour for pick-your-own farms |
| TicketSpice, TicketSignup, High-Trek POS | Not read (search results only) | Timed entry and farm POS |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Timed-entry slots with live field status | 1 (owner-built booking); 0 with field status | $21,600 |
| 2. Early tree tagging and pick-up tracking | 1 | $9,600 |
| 3. Cancellation waitlist for sold-out slots | 0 | $7,680 |

**Niche buyers for all three gaps:** "about 16,000 U.S. tree farms" grow Christmas trees
([ERS, 2024-12-04](https://www.ers.usda.gov/data-products/charts-of-note/110530)). Many sell wholesale rather than
choose-and-cut. No public count of u-pick produce farms was read (PickYourOwn.org's home page showed none). Use 16,000
as a stand-in for the whole niche, with the share guesses below doing the narrowing.

### Gap 1: timed-entry slots with live field status

**Problem:** on peak weekends a field can be picked out by midday, and visitors who drive out find nothing ripe left.
Farms post conditions on Facebook or take calls; ticketing tools sell slots but don't say what's left in the field.

**Evidence:**

- A farm with a reservation system said one benefit was fewer visitors finding the Saturday crowds "Had done a number
  on the fields" ([FoodPrint](https://foodprint.org/blog/u-pick-farms/); page dated 2026-09-15, describing the 2020
  season).
- A second farm in the same article asks visitors to check Facebook or call "to get the latest on the day's picking
  conditions".
- A ticketing vendor: "thousands of families arriving across just a few weekends"
  ([Beyonk, 2024-10-03](https://beyonk.com/blog/pick-your-own-farm-ticketing-system-buyers-guide)).
- A 2025 Maine story on u-pick farms' changing customers was found but is paywalled
  ([Portland Press Herald, 2025-07-04](https://www.pressherald.com/2025/07/04/how-maines-u-pick-farms-are-navigating-changing-needs/));
  not read, not counted.

One article with two farms, plus a vendor. Farms describe the practice; none asks for software. Critic cap: 3.

**What they use today:** a ticketing tool for slots; Facebook, Instagram and a phone line for conditions.

**Willingness to pay:** ticket fees are passed to visitors, and status posts are free. Critic band: 2–3.

**New entrants**

- **Count: 1 since 2024-12 (booking only), so not filling;** none shows field status.
  - [immelt-valley-reservations](https://github.com/SquarePumpkin81/immelt-valley-reservations) (2026-01-17): a
    family farm's own booking app.
- **Who built them:** a farm family, for itself.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "u-pick farm" (7: directories, a game, a template), "pick your own" (916,
    off topic on the first page), "farm reservation" (34; 1 relevant), "orchard booking" (6; one lychee orchard's
    site), "timed entry farm" (8, none), "pumpkin patch" (86, games).
  - Product Hunt and Indie Hackers: nothing found by web search.
  - Alternatives pages: ticketing vendors' farm pages and buyer's guides (Beyonk read; SimpleTix pricing read;
    TicketSpice and TicketSignup not read).
  - App Store and Google Play: not searched.
  - Trade forums: none found for u-pick operators; the North American Farm Direct Marketing Association wasn't
    reached.

**Revenue potential**

- **Niche buyers:** 16,000 (see above).
- **Share with this problem:** 15%, a guess: farms with crowd peaks big enough to need slots. App buyers: 2,400.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 12 | $180 | $2,160 |
| Medium | 2% | 48 | $720 | $8,640 |
| High | 5% | 120 | $1,800 | $21,600 |

The farms are seasonal and would pay only in their months, so all three cases overstate a year.

### Gap 2: early tree tagging and pick-up tracking

**Problem:** choose-and-cut farms let families tag a tree in November and cut it after Thanksgiving. The tag, the
payment and the pick-up date live on paper ribbons and tear-off tickets.

**Evidence:**

- A farm's program: "Notify a farm employee to have sold tags added" to the chosen tree, then pay with the tear-off
  stub ([Bollinger Farms](https://sites.google.com/view/bollinger-farms/christmas-treeswreaths/early-tree-tagging-program),
  date not shown).
- The same page: customers return on set dates to cut "your reserved tree".
- Web search also returned farms and local news describing tagging and reservations; only Bollinger's page was read.

One farm page. A practice, not a stated pain. Critic cap: 3.

**What they use today:** ribbons, bows, paper sold tags and the gift shop till.

**Willingness to pay:** unknown. Critic band: 3.

**New entrants**

- **Count: 1 since 2024-12.**
  - [evergreenops](https://github.com/kuc6708/evergreenops) (2026-04-29): inventory, tags and reservations for
    Christmas tree farms; an individual developer, early.
- **Who built them:** an outside developer.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "christmas tree farm" (17: farm websites and a puzzle solution; 1
    relevant), "christmas tree tagging" (3; 1 relevant).
  - Product Hunt and Indie Hackers: nothing found.
  - Alternatives pages: none.
  - App Store and Google Play: not searched.
  - Trade forums: none read; state growers' associations weren't searched.

**Revenue potential**

- **Niche buyers:** 16,000.
- **Share with this problem:** 10%, a guess: choose-and-cut farms that offer early tagging. App buyers: 1,600.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 8 | $80 | $960 |
| Medium | 2% | 32 | $320 | $3,840 |
| High | 5% | 80 | $800 | $9,600 |

### Gap 3: a cancellation waitlist for sold-out slots

**Problem:** reservation-only farms sell out their best days; visitors are told to keep checking for cancellations.

**Evidence:**

- A reservation-only tree farm: "Please check periodically for a cancellations"
  ([Advent Christmas Tree Farm](https://advent-farm.squarespace.com/get-your-tree), date not shown).
- The same page: "Due to high demand, a reservation must be made", one tree per reservation, and a separate "early
  bird" sign-up.

One farm page. Critic cap: 3.

**What they use today:** the booking tool's calendar and a mailing-list sign-up.

**Willingness to pay:** some ticketing tools may already offer waitlists (not checked). Critic band: 2–3.

**New entrants**

- **Count: 0 since 2024-12.**
- **Who built them:** none found.
- **Searched:** the GitHub, Product Hunt and ticketing-vendor searches under gaps 1 and 2; App Store and Google Play
  not searched.

**Revenue potential**

- **Niche buyers:** 16,000.
- **Share with this problem:** 10%, a guess: farms whose peak slots sell out. App buyers: 1,600.
- **Price:** $8 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 8 | $64 | $768 |
| Medium | 2% | 32 | $256 | $3,072 |
| High | 5% | 80 | $640 | $7,680 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.simpletix.com/pricing.php | vendor page | yes | no |
| https://beyonk.com/blog/pick-your-own-farm-ticketing-system-buyers-guide | vendor blog | yes | no |
| https://foodprint.org/blog/u-pick-farms/ | news / nonprofit blog | yes | no |
| https://www.pressherald.com/2025/07/04/how-maines-u-pick-farms-are-navigating-changing-needs/ | news | no | yes (paywall) |
| https://www.sunjournal.com/2025/07/04/how-maines-u-pick-farms-are-navigating-changing-needs/ | news (same story) | no | yes (paywall) |
| https://sites.google.com/view/bollinger-farms/christmas-treeswreaths/early-tree-tagging-program | operator page | yes | no |
| https://advent-farm.squarespace.com/get-your-tree | operator page | yes | no |
| https://www.ers.usda.gov/data-products/charts-of-note/110530 | government data | yes | no |
| https://www.ers.usda.gov/data-products/charts-of-note/110552 | government data | no (agritourism income, no farm count) | no |
| https://www.pickyourown.org/ | directory | no (no count shown) | no |
| https://www.localharvest.org/csa/ | directory | yes (u-pick listings exist) | no |
| https://github.com/kuc6708/evergreenops | code repo | yes | no |
| https://github.com/SquarePumpkin81/immelt-valley-reservations | code repo | yes | no |
| Other GitHub repos linked above | code repos | yes (descriptions and creation dates via GitHub search) | no |

**Totals:** 14 entries (the last is a set of repos); 9 gave evidence, 3 loaded without evidence, 2 refused (paywall).
By type: 2 vendor pages, 3 news pages, 2 operator pages, 2 government pages, 2 directories, 2 repos plus a set of
repos.

**Bias note:** operator voices are almost absent: two farms in one article and two farm policy pages. U-pick farmers
talk on Facebook and at state direct-marketing meetings, neither reachable. The niche count is Christmas tree farms
only; u-pick produce farms aren't counted.

## 5. Reach notes

- **USDA:** about 16,000 Christmas tree farms; Oregon and North Carolina grow over half the trees cut
  ([ERS](https://www.ers.usda.gov/data-products/charts-of-note/110530)).
- **Directories:** PickYourOwn.org lists u-pick farms by state and crop; LocalHarvest has a u-pick category.
- **State associations:** Christmas tree growers' associations publish choose-and-cut directories (found in search,
  not read).
- **Ten in a week?** Yes, by farm websites, but timing matters: tree farms are busiest from November to mid-December
  and berry farms in June. Zach contacts them himself, off-season.

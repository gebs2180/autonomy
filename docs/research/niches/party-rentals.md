# Bounce-house and party rentals: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. Neighbor: `wedding-decor-rentals.md` covers per-piece availability, return counts and
table-count quotes for decor; this file doesn't repeat those gaps.

**Hard filters:** none applies to the gaps below. Customer waivers and safety certification were left out on purpose:
waivers need a lawyer. The marketplace products found (RentMe, JumpFun) move money between users, so that direction
is out too.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | GitHub has 32 bounce-house repos created since 2024-12, mostly single-business websites, but also a route-and-crew app for one company (2026-11-11) and a full ops hub (2026-11-28). New small SaaS products (GetPartyOps with a free plan, BouncyOS from $49) target the same owners. | [BounceRoute](https://github.com/ljkaminski/bounceroute-web), [GetPartyOps](https://bh-saas-django.pages.dev/pricing) |
| Funded software | 1 | The quick score's gap is sold by nearly every vendor: Reservety Professional ($99) has a "Driver App & Dispatch Board", ERS Standard ($149.95) has "Route planning", Booqable sells Deliveries for +$9, and InflatableOffice, Bouncy Castle Network and BouncyOS list driver or crew apps. | [Reservety pricing](https://reservety.com/pricing), [ERS pricing](https://eventrentalsystems.com/pricing/), [Booqable](https://booqable.com/pricing) |
| Buyers pay | 4 | Bounce-house owners appear in at least a dozen dated Booqable stories (2023–2026) as paying customers, and the category has many $39–264 tools. | [Booqable stories](https://booqable.com/customer-stories/), [InflatableOffice](https://www.inflatableoffice.com/pricing) |
| Reach | 3 | Owners run public local websites and podcasts exist (Bounce House Bosses, 19 episodes from 2025-06 to 2026-02). No readable count of inflatable firms: ARA's counters didn't render, and WeddingWire's 3,405 "Event Rentals" listings mostly aren't bounce-house firms. | [Podcast index](https://www.buzzsprout.com/2507766/episodes), [WeddingWire](https://www.weddingwire.com/c/oh-ohio/wedding-vendors/605-sca.html) |
| Risk | 4 | Customer addresses, party dates and crew pay. Children's safety and waivers sit next to this work, so every gap below stays out of them. | [Insurance agent's post](https://www.wexfordins.com/post/inflatable-rental-business-mistakes) |
| **Total** | **14** | The quick score was 17, so the change is **−3**: builder density (−2), funded software (−1) and reach (−1) came in lower, and risk higher (+1). The quick score's gap is one of the most crowded features in this market. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [GetPartyOps](https://bh-saas-django.pages.dev/pricing) (date not shown, © 2026): free plan at $0 plus a 4%
  transaction fee, with "automatically optimizes your daily delivery routes". The site runs on a pages.dev address and
  its support email uses a ".demo" domain, so it may not be live yet.
- GitHub, since 2024-12: [BounceRoute](https://github.com/ljkaminski/bounceroute-web) (2026-11-11, individual):
  route building, trucks and crews per day, crew phones with stops in order, and crew pay counted per unit set up.
  [Skyhop Bounce Rentals hub](https://github.com/imranbru99/bounce-house-rental) (2026-11-28, individual): website,
  admin ERP and compliance checklists for one business.
  [party-rental-express](https://github.com/Metaluv/party-rental-express) (2025-09-01): catalog, packages and
  "delivery scheduling".
- Product Hunt: [Party Rental Studio](https://www.producthunt.com/products/party-rental-studio/launches) (2023-11-12,
  before the window); [JumpFun](https://www.producthunt.com/products/jumpfun) (2026, a booking marketplace, out of
  scope under the money-between-users filter).

**Funded industry software** (prices read from pricing pages unless marked):

| Product | Price | Fit |
|---|---|---|
| [InflatableOffice](https://www.inflatableoffice.com/pricing) | Starter $39 ($0 for 3 years, limited offer), Basic $124, Plus $164, Elite $264 a month; Workers add-on $65 | Built for inflatables; "Deliveries" feature, crew via Workers add-on |
| [Booqable](https://booqable.com/pricing) | Start $29–35, Grow $69–87, Scale $149–187 a month; Deliveries +$9 | General rental; drivers open the route in Google Maps |
| [Reservety](https://reservety.com/pricing) | Starter $59, Professional $99 a month; Hibernation $15 | Professional adds a driver app, dispatch board, crew assignment and payouts |
| [Event Rental Systems](https://eventrentalsystems.com/pricing/) | Launch $79.95, Standard $149.95, Pro $249.95, Elite $399.95 a month, plus $99 a year hosting | Standard adds route planning and a driver app |
| [BouncyOS](https://slashdot.org/software/p/BouncyOS/) | From $49 a month (directory listing) | Delivery areas, map routes, crew app, weather alerts |
| InflateMate | $49 or $99 a month (per [Reservety's comparison](https://reservety.com/best-bounce-house-or-inflatable-rental-software/); own site returned 429) | "Best for Solo Operators" per a rival |
| [Bouncy Castle Network](https://www.bouncycastlenetwork.com/) | No price shown | Booking sites with "Driver App" and "Routing" |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Delivery route and setup-crew day sheet | 3 (filling), on top of six or more funded tools | $15,300 |
| 2. Crew pay counted per unit set up and picked up | 1 (one company's own build) | $7,344 |
| 3. Setup check and wind-down log per unit | 0 dated; BouncyOS has weather alerts | $8,160 |

**Niche buyers for all three gaps:** no readable count of bounce-house and party rental companies was found.
WeddingWire's US index shows "Event Rentals 3,405 vendors" (read 2026-12-07), which mixes decor, tent and party
rental firms and leaves out many inflatable-only firms that don't serve weddings. Use 3,405 as the base and treat it
as a rough floor. The American Rental Association's counters didn't render; IBISWorld's party-rental count returned an
empty page in an earlier pass.

### Gap 1: delivery route and setup-crew day sheet

**Problem:** on a busy Saturday the owner has to order many drops and pickups around party start times, split them
across trucks and crews, and tell each crew what to load and where to go.

**Evidence:**

- A Dallas inflatables founder before software: "It quickly became overwhelming", after "spreadsheets and paper notes"
  ([Hoppy Place](https://booqable.com/customer-stories/hoppy-place/), 2025-07-25).
- A routing guide contrasts its tool with "more than just adding stops to Google Maps" and with "piecing it together
  from a spreadsheet" ([ERS guide](https://eventrentalsystems.com/routing-multiple-deliveries-for-party-rentals/),
  2026-06-12; vendor).
- A California bounce-house couple runs deliveries from Booqable's mobile app, and "Drivers can open the fastest route
  directly in Google Maps" ([Golden Bay Jumpers](https://booqable.com/customer-stories/golden-bay-jumpers/),
  2026-05-08).
- An Alberta party rental startup outgrew "traditional spreadsheets"
  ([Humdiger case study](https://www.casestudies.com/company/booqable/case-study/humdiger-rentals-grows-from-1-bounce-house-to-8-rental-categories-with-booqable),
  date not shown; vendor-sponsored).

Every source is a vendor or vendor-sponsored story. Critic cap: evidence 3.

**What they use today:** spreadsheets and paper until they grow, then Booqable with Google Maps, Reservety's driver
app, ERS route planning, InflatableOffice or BouncyOS.

**Willingness to pay:** shown, but captured. The job is a standard feature from $9 (Booqable add-on) to $99
(Reservety). Critic band: 1–2.

**New entrants**

- **Count: 3 since 2024-12, so the gap is filling** (and was already served):
  - [BounceRoute](https://github.com/ljkaminski/bounceroute-web) (2026-11-11, individual): "builds each day's route,
    and assigns trucks and crews" for one party rental company.
  - [GetPartyOps](https://bh-saas-django.pages.dev/help/delivery-routing) (date not shown, © 2026, small company):
    route optimization by time window, driver assignment and "on our way" texts; free plan.
  - [party-rental-express](https://github.com/Metaluv/party-rental-express) (2025-09-01, individual): delivery
    scheduling with a catalog.
  - Not counted: [BouncyOS](https://slashdot.org/software/p/BouncyOS/) (date not shown, company), with map routes and
    a crew app.
- **Who built them:** individual developers building for one company, and small companies. BounceRoute's README reads
  like a build for a specific business; whether the owner built it isn't stated.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "bounce house rental" (32, mostly websites; 2 ops tools), "inflatable
    rental" (27, websites), "party rental delivery" (6, 1 relevant), "party rental route" (2, 1 relevant), "event
    rental delivery" (16, 1 Mexican event-rental app, SillasApp, 2026-06-23).
  - Product Hunt by web search: Party Rental Studio (2023), JumpFun and RentMe (marketplaces). Indie Hackers: nothing.
  - "InflatableOffice alternatives": Reservety's comparison names InflatableOffice, RentMy, Bouncy Castle Network,
    Rentopian, InflateMate, RentInno, Booqable, ERS, InTempo and Rides. Capterra, G2 and Software Advice listings were
    found, not read.
  - App Store and Google Play: not searched directly; the funded tools above ship driver apps.
  - Forums for "spreadsheet" and AI builder names: no forum reachable; vendor stories describe spreadsheets. No "I
    built" post found.

**Revenue potential**

- **Niche buyers:** 3,405 (WeddingWire event rentals, a rough floor).
- **Share with this problem:** 50%, a guess: firms that deliver and set up with more than one crew.
  App buyers: 1,702.
- **Price:** $15 a month, a guess: between Booqable's $9 add-on and Reservety's $99 tier.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 8 | $120 | $1,440 |
| Medium | 2% | 34 | $510 | $6,120 |
| High | 5% | 85 | $1,275 | $15,300 |

The high case is unlikely: the owner's booking tool already does this, often at no extra cost.

### Gap 2: crew pay counted per unit set up and picked up

**Problem:** some companies pay setup crews by the unit (each bounce house or slide set up or taken down) rather than
by the hour. At the end of the week someone counts who did what from the day sheets.

**Evidence:**

- A build for one party rental company counts this automatically: "Crew pay is based on how many units"
  ([BounceRoute README](https://github.com/ljkaminski/bounceroute-web), 2026-11-11).
- InflatableOffice sells a $65 a month Workers add-on to "Schedule shifts, manage payroll, train workers"
  ([pricing](https://www.inflatableoffice.com/pricing)); Reservety Professional lists crew "payouts"
  ([pricing](https://reservety.com/pricing)).
- One company's attendant page states no pay terms
  ([Sky High Party Rentals](https://www.skyhighpartyrentals.com/attendant)); no page read states how crews are paid.

One build shows a company wanted it; no owner voice describes the pain. Critic cap: evidence 2–3.

**What they use today:** day sheets and a spreadsheet, or the $65 InflatableOffice add-on.

**Willingness to pay:** uncertain. The tool would only count units per person; paying crews stays in the owner's
payroll, so no money moves through the app. Whether per-unit pay is lawful for employees varies by state, so the app
should make no claim about it. Critic band: 3.

**New entrants**

- **Count: 1 since 2024-12, not filling:** [BounceRoute](https://github.com/ljkaminski/bounceroute-web) (2026-11-11,
  individual), as part of a route app.
- **Who built them:** an individual developer for one company.
- **Searched:** as for gap 1, plus a web search for per-setup crew pay (no source states a pay structure).

**Revenue potential**

- **Niche buyers:** 3,405.
- **Share with this problem:** 30%, a guess: firms with paid crews beyond the owner's family.
  App buyers: 1,021.
- **Price:** $12 a month, a guess: under InflatableOffice's $65 add-on.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 5 | $60 | $720 |
| Medium | 2% | 20 | $240 | $2,880 |
| High | 5% | 51 | $612 | $7,344 |

### Gap 3: setup check and wind-down log per unit

**Problem:** each unit needs anchoring checked at setup, and wind or rain can force a shutdown mid-party. An owner may
want a dated record per unit (photo, anchors, blower, wind reading) for each job.

**Evidence:**

- An insurance agent's checklist covers damage, "Securing proper anchoring", supervision and weather
  ([Wexford post](https://www.wexfordins.com/post/inflatable-rental-business-mistakes), 2025-12-29). An insurer's
  marketing post.
- Reservety's driver app has the driver take a setup photo per stop
  ([Reservety bounce house](https://reservety.com/solutions/bounce-house-rental-software.html); vendor).
- BouncyOS lists weather alerts ([listing](https://slashdot.org/software/p/BouncyOS/)).

No operator describes the missing log as a pain. Critic cap: evidence 2–3, by the practice-not-pain rule.

**What they use today:** paper checklists, the driver's phone camera, setup photos in Reservety.

**Willingness to pay:** weak alone; it fits as a feature. The log must not be sold as a safety standard or as
insurance or legal protection: that framing would need a lawyer. Critic band: 2–3.

**New entrants**

- **Count: 0 dated since 2024-12** for a per-unit setup log. BouncyOS (date not shown) has weather alerts; the Skyhop
  hub (2026-11-28) lists "compliance checklists" without detail.
- **Who built them:** none found.
- **Searched:** as for gap 1. SafetyCulture-style inspection templates were found for tents, not inflatables.

**Revenue potential**

- **Niche buyers:** 3,405.
- **Share with this problem:** 40%, a guess: firms whose insurer asks for setup records.
  App buyers: 1,362.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 6 | $60 | $720 |
| Medium | 2% | 27 | $270 | $3,240 |
| High | 5% | 68 | $680 | $8,160 |

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://booqable.com/pricing | vendor page | yes | no |
| https://eventrentalsystems.com/pricing/ | vendor page | yes | no |
| https://reservety.com/solutions/bounce-house-rental-software.html | vendor page | yes | no |
| https://reservety.com/pricing | vendor page | yes | no |
| https://reservety.com/best-bounce-house-or-inflatable-rental-software/ | vendor comparison | yes | no |
| https://reservety.com/guides/bounce-house/bounce-house-rental-software.html | vendor comparison | no (same text as above) | no |
| https://eventrentalsystems.com/routing-multiple-deliveries-for-party-rentals/ | vendor blog | yes | no |
| https://booqable.com/customer-stories/golden-bay-jumpers/ | vendor case study | yes | no |
| https://booqable.com/customer-stories/hoppy-place/ | vendor case study | yes | no |
| https://booqable.com/customer-stories/ | vendor index | yes (dated bounce-house stories) | no |
| https://www.casestudies.com/company/booqable/case-study/humdiger-rentals-grows-from-1-bounce-house-to-8-rental-categories-with-booqable | vendor-sponsored case study | yes | no |
| https://www.inflatableoffice.com/pricing | vendor page | yes | no |
| https://www.bouncycastlenetwork.com/ | vendor page | yes | no |
| https://slashdot.org/software/p/BouncyOS/ | directory | yes | no |
| https://bh-saas-django.pages.dev/ and /pricing | vendor page | yes | no |
| https://bh-saas-django.pages.dev/help/delivery-routing | vendor help page | yes | no |
| https://www.guideflow.com/blog/bounce-house-software | vendor blog (listicle) | no (prices not used) | no |
| https://www.buzzsprout.com/2507766/episodes | podcast index | yes (reach) | no |
| https://www.buzzsprout.com/2507766/episodes/18408443-from-9k-to-400k-bounce-house-party-rental-business | podcast show notes | no (no transcript) | no |
| https://www.sidehustlenation.com/how-to-start-a-bounce-house-rental-business/ | blog | no | yes (bot check) |
| https://www.wexfordins.com/post/inflatable-rental-business-mistakes | insurer blog | yes | no |
| https://www.skyhighpartyrentals.com/attendant | operator page | no (no pay terms) | no |
| https://www.weddingwire.com/c/oh-ohio/wedding-vendors/605-sca.html | directory | yes | no |
| https://rental.software/faq.php | vendor page | no | yes (404) |
| https://www.inflatemate.co/ | vendor page | no | yes (429) |
| https://www.producthunt.com/products/party-rental-studio/launches | launch page | yes (date) | no |
| https://www.producthunt.com/products/jumpfun | launch page | yes | no |
| https://api.census.gov/data/2022/cbp | government data | no | yes (needs an API key) |

**Totals:** 28 URLs; 20 gave evidence, 4 loaded without evidence, 4 refused or failed. GitHub was searched through its
API, repos created since 2024-12-01, and the READMEs of BounceRoute, the Skyhop hub and party-rental-express were read.

**Bias note:** every owner voice comes from Booqable's customer stories or one vendor-sponsored case study, written to
sell software. No independent owner forum was reachable, the one podcast had show notes but no transcripts, and Reddit
wasn't read.

## 5. Reach notes

- **Owners' own sites:** every operator runs a local booking site with a phone number; a test can target one metro.
- **Podcasts:** Bounce House Bosses (19 episodes, 2025-06 to 2026-02), JumpOrange and Booked Solid (found by search,
  not read).
- **American Rental Association:** covers party and event rental; member counts weren't readable.
- **Ten in a week?** Yes, from local websites and Thumbtack-style listings. Zach contacts them himself.

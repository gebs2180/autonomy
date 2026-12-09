# Limo and chauffeur services: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`.

**Hard filters and guardrail:** no hard filter applies to the gaps below. Limo companies are regulated passenger
carriers, so nothing here touches licensing, insurance, driver hours, trip records kept for regulators, dispatch or
fares. Every gap is a planning document shared with the couple and their planner; the operator's own dispatch system
stays the record of each trip. Online booking marketplaces were left out (money between users).

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | Small builders crowd dispatch: Product Hunt launches LimoStack (2025-04-12), Fleetmo (2025-08-23) and Limodia (2026, free option), plus GitHub chauffeur-dispatch MVPs (2026). None targets wedding run sheets. | [Fleetmo](https://www.producthunt.com/products/fleetmo/launches), [Limodia](https://www.producthunt.com/products/limodia) |
| Funded software | 3 | Limo Anywhere from $99 and Moovs from free to $199 cover booking and dispatch. Moovs lists "Trip manifests" only on Enterprise, from $999 a month; no small-operator tool found builds a wedding run sheet across vehicles. | [Limo Anywhere](https://www.limoanywhere.com/pricing/), [Moovs](https://www.moovsapp.com/pricing) |
| Buyers pay | 4 | Operators pay $99–549 (Limo Anywhere), $149–199 (Moovs), €49–409 (LimoExpress) or $2 a reservation up to $200 (WorldLimoBiz). | [LimoExpress](https://www.limoexpress.me/), [WorldLimoBiz](https://www.worldlimobiz.com/) |
| Reach | 4 | The National Limousine Association has "approximately 1,400 worldwide members" and a Las Vegas show (2027-02-28 to 03-02); WeddingWire shows "Transportation 2,101 vendors". | [NLA](https://limo.org/), [WeddingWire](https://www.weddingwire.com/c/oh-ohio/wedding-vendors/605-sca.html) |
| Risk | 4 | Guest names, phone numbers and addresses. Regulated industry, kept at arm's length by the guardrail above. | — |
| **Total** | **18** | The quick score was 17, so the change is **+1**: funded software (+1) came in higher because run sheets sit on a $999 plan or nowhere, and builder density (−1) lower because small dispatch tools keep launching. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [Moovs Test Drive](https://www.moovsapp.com/pricing): free, up to 10 rides a month, 3 users.
- [Limodia](https://www.producthunt.com/products/limodia) (Product Hunt 2026, two-person team): website, booking,
  quotes and daily operations; "Free Options" shown.
- Kymark: "free forever" per a [roundup](https://www.guideflow.com/blog/limo-software) (2026-07-23); its own site
  returned an empty page.
- GitHub, since 2024-12: [chauffeur-dispatch-MVP](https://github.com/ugureren212/chauffeur-dispatch-MVP) (2026-08-25)
  and [chauffeur-mvp](https://github.com/DeveloperYK/chauffeur-mvp) (2026-05-18), the same dispatch codebase for one
  chauffeur company; [GA Chauffeur dispatch](https://github.com/giovichy44-png/ga-chauffeur-dispatch) (2026-10-29), a
  UK firm's own dispatch app. 82 "limo booking" repos, mostly company websites.

**Funded industry software** (prices read from pricing pages unless marked):

| Product | Price | Fit |
|---|---|---|
| [Limo Anywhere](https://www.limoanywhere.com/pricing/) | Core $99, Plus $249, Black $549 a month by trip volume; $299–899 one-time | Booking and dispatch; unlimited vehicles and drivers on Core |
| [Moovs](https://www.moovsapp.com/pricing) | Free; Standard $149, Pro $199, Enterprise from $999 a month; $299 setup | Booking and dispatch; trip manifests on Enterprise only |
| [LimoExpress](https://www.limoexpress.me/) | TEAM 5 at 49 to TEAM 50 at 409 a month (currency shown as EUR) | Dispatch with driver app |
| [WorldLimoBiz](https://www.worldlimobiz.com/) | $2 a reservation, capped at $200 a month; $100 setup | Dispatch, booking site |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Wedding-day run sheet across vehicles | 0 | $11,340 |
| 2. Couple-facing itinerary and change log | 0 | $6,048 |
| 3. Guest shuttle waves and headcount per run | 0 small builds; 2 enterprise vendors | $5,580 |

**Niche buyers for all three gaps:** WeddingWire's US category grid shows "Transportation 2,101 vendors" (read
2026-12-07). Its limo results page shows "500 results", a display cap. The NLA's "approximately 1,400 worldwide
members" is a cross-check. Use 2,101; it includes trolley, bus and classic-car firms as well as limo companies.

### Gap 1: wedding-day run sheet across vehicles

**Problem:** a wedding can use several vehicles in one day (bridal party, groom's party, family, a shuttle). Someone
has to list for each vehicle the stops in order, pickup names and phones, who rides in it, and the buffers, then keep
it current as the timeline moves.

**Evidence:**

- A New Jersey limo company tells couples to "Create a written run sheet", including "who rides in which vehicle"
  ([RPD Limousine timeline](https://www.rpdlimo.com/wedding-transportation-timeline-in-new-jersey-when-to-book-when-to-arrive-and-buffer-time-to-add),
  date not shown), and to "Use multiple vehicles when schedules split."
  ([RPD Limousine FAQ](https://www.rpdlimo.com/wedding-limo-faq-nj-how-many-vehicles-do-we-need-how-long-should-we-book-and-whats-included)).
- A limo company owner quoted by WeddingWire asks couples for "a timeline of the pickups and drop offs if possible"
  ([WeddingWire](https://www.weddingwire.com/wedding-ideas/12-wedding-transportation-tips-you-need-to-know),
  2017-02-01).
- A car service: "For complex multi-vehicle weddings, call to speak with a specialist"
  ([Detailed Drivers](https://www.detaileddrivers.com/guides/car-service-for-weddings), updated 2026-10-01).
- A shuttle software vendor: coordinators "frequently need to reassign guests between vehicles on short notice"
  ([Mobisoft](https://mobisoftinfotech.com/resources/blog/wedding-transportation-technology), 2026-08-19; vendor).
- Moovs offers "Trip manifests" only on its Enterprise plan, from $999 ([Moovs](https://www.moovsapp.com/pricing)).

Operators show the practice on their own sites, and one vendor names the pain. Nobody calls it a pain in their own
words. Critic cap: evidence 3–4.

**What they use today:** the operator's written run sheet or itinerary (likely a document or the dispatch system's
trip list), phone calls with the planner, Moovs manifests for large operators.

**Willingness to pay:** plausible as a $10–20 add-on: operators already pay $99–199 a month, and the job is gated behind
a $999 plan at Moovs. Nothing shows an operator paying for this alone. Critic band: 4–5.

**New entrants**

- **Count: 0 since 2024-12** for a wedding run sheet across vehicles. New dispatch tools (LimoStack 2025-04-12,
  Fleetmo 2025-08-23, Limodia 2026, the GitHub MVPs) assign trips to drivers but name no manifest or run sheet.
- **Who built them:** small companies and individual developers, for dispatch; one UK chauffeur firm built its own
  dispatch app (GA Chauffeur, 2026-10-29).
- **Searched:**
  - GitHub, repos created since 2024-12-01: "limo booking" (82, websites and booking templates), "limousine" (484,
    mostly company sites and NYC taxi data), "chauffeur dispatch" (11, 3 dispatch apps for one company each), "wedding
    transportation" (41, operators' websites and wedding guest pages), "run sheet" (820, none for transport).
  - Product Hunt and Indie Hackers by web search: LimoStack, Fleetmo, Limodia, E-Booknow, TaxiDex; LimoFlow's Indie
    Hackers page refused (403).
  - "Limo Anywhere alternatives": a roundup names Moovs, LimoExpress, Kymark, Exaltis, Ridxo and WorldLimoBiz.
    Capterra and Software Advice pages for Moovs and BookRidesOnline refused (403).
  - App Store and Google Play: not searched directly.
  - Forums for "spreadsheet" and AI builder names: no operator forum reachable (Chauffeur Driven's homepage had no
    article on this; Limo Digest returned an empty page). No "I built" post found.

**Revenue potential**

- **Niche buyers:** 2,101 (WeddingWire transportation).
- **Share with this problem:** 60%, a guess: firms listed on a wedding site that run more than one vehicle per wedding.
  App buyers: 1,260.
- **Price:** $15 a month, a guess: an add-on beside a $99–199 dispatch tool.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 6 | $90 | $1,080 |
| Medium | 2% | 25 | $375 | $4,500 |
| High | 5% | 63 | $945 | $11,340 |

### Gap 2: couple-facing itinerary and change log

**Problem:** the couple, planner and family point person each hold a copy of the transport plan, and late changes
(a ceremony that runs long) don't reach all of them.

**Evidence:**

- The NJ operator: "Share the final itinerary with key people."
  ([RPD Limousine FAQ](https://www.rpdlimo.com/wedding-limo-faq-nj-how-many-vehicles-do-we-need-how-long-should-we-book-and-whats-included)).
- A wedding site's guide: "Give your point person the full transportation schedule"
  ([Joy](https://withjoy.com/blog/wedding-transportation-guide-types-costs-planning-tips/), updated 2026-12-02).
- A planner quoted by WeddingWire wants "transportation schedules incorporated into your wedding website"
  ([WeddingWire](https://www.weddingwire.com/wedding-ideas/how-to-plan-wedding-transportation), 2019-12-12).

Advice pieces showing a practice. Critic cap: evidence 3.

**What they use today:** emailed PDFs, wedding websites, the planner's timeline.

**Willingness to pay:** weak alone; best as part of gap 1. Critic band: 3.

**New entrants**

- **Count: 0 since 2024-12.**
- **Who built them:** none found.
- **Searched:** as for gap 1.

**Revenue potential**

- **Niche buyers:** 2,101.
- **Share with this problem:** 60%, a guess (as gap 1). App buyers: 1,260.
- **Price:** $8 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 6 | $48 | $576 |
| Medium | 2% | 25 | $200 | $2,400 |
| High | 5% | 63 | $504 | $6,048 |

### Gap 3: guest shuttle waves and headcount per run

**Problem:** for guest shuttles between hotels, ceremony and reception, the operator plans loops and return waves and
needs a headcount per vehicle per run.

**Evidence:**

- A Chicago limo company's planner guide lists "Expected guest count per vehicle and per run." and calls the late
  return "the step most frequently underscoped"
  ([Royal Carriage](https://royalcarriagelimo.com/blog/chicago-wedding-shuttle-service-a-planners-guide-to-seamless-guest-transportation/),
  2026-04-24).
- Joy advises couples to "Create headcount lists for wedding party, family, and guests needing rides"
  ([Joy](https://withjoy.com/blog/wedding-transportation-guide-types-costs-planning-tips/)).
- Enterprise shuttle software exists with guest and dispatcher apps
  ([Mobisoft](https://mobisoftinfotech.com/solutions/event-shuttle-software), no price;
  [Swvl](https://swvl.com/who-we-serve/weddings-and-events), demo only and not wedding-specific).

One operator naming a weak spot, plus advice. Critic cap: evidence 3–4.

**What they use today:** the operator's planning call and spreadsheet, enterprise shuttle software at large events.

**Willingness to pay:** unclear; shuttle work is a smaller share of limo firms. Critic band: 3.

**New entrants**

- **Count: 0 small builds since 2024-12.** Mobisoft's product and Swvl's event offer show no launch dates and sell to
  large events.
- **Who built them:** enterprise vendors.
- **Searched:** as for gap 1, plus a web search for wedding shuttle software.

**Revenue potential**

- **Niche buyers:** 2,101.
- **Share with this problem:** 30%, a guess: firms that run guest shuttles as well as cars. App buyers: 630.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 3 | $45 | $540 |
| Medium | 2% | 12 | $180 | $2,160 |
| High | 5% | 31 | $465 | $5,580 |

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.limoanywhere.com/pricing/ | vendor page | yes | no |
| https://www.limoanywhere.com/?p=13796 | vendor guide | yes | no |
| https://www.limoanywhere.com/?p=13732 | vendor guide | no (wedding named only in a checklist) | no |
| https://www.moovsapp.com/pricing | vendor page | yes | no |
| https://www.moovs.app/pricing | vendor page | no | yes (does not resolve) |
| https://www.capterra.com/p/209139/moovs/pricing/ | review site | no | yes (403) |
| https://www.softwareadvice.com/fleet-management/moovs-fleet-profile/ | review site | no | yes (403) |
| https://www.capterra.ca/software/132180/book-rides-online | review site | no | yes (403) |
| https://www.guideflow.com/blog/limo-software | vendor blog (listicle) | yes (Kymark only) | no |
| https://www.limoexpress.me/ | vendor page | yes | no |
| https://www.worldlimobiz.com/ | vendor page | yes | no |
| https://www.kymark.com/ and https://kymark.com/pricing | vendor page | no | yes (empty; 404) |
| https://www.rpdlimo.com/wedding-transportation-timeline-in-new-jersey-when-to-book-when-to-arrive-and-buffer-time-to-add | operator blog | yes | no |
| https://www.rpdlimo.com/wedding-limo-faq-nj-how-many-vehicles-do-we-need-how-long-should-we-book-and-whats-included | operator FAQ | yes | no |
| https://www.rpdlimo.com/wedding-limo-timeline-nj | operator blog | no | yes (404) |
| https://royalcarriagelimo.com/blog/chicago-wedding-shuttle-service-a-planners-guide-to-seamless-guest-transportation/ | operator blog | yes | no |
| https://www.detaileddrivers.com/guides/car-service-for-weddings | operator guide | yes | no |
| https://www.weddingwire.com/wedding-ideas/12-wedding-transportation-tips-you-need-to-know | editorial | yes | no |
| https://www.weddingwire.com/wedding-ideas/how-to-plan-wedding-transportation | editorial | yes | no |
| https://withjoy.com/blog/wedding-transportation-guide-types-costs-planning-tips/ | editorial (wedding site) | yes | no |
| https://mobisoftinfotech.com/resources/blog/wedding-transportation-technology | vendor blog | yes | no |
| https://mobisoftinfotech.com/solutions/event-shuttle-software | vendor page | yes | no |
| https://swvl.com/who-we-serve/weddings-and-events | vendor page | yes | no |
| https://limo.org/ | association | yes | no |
| https://www.chauffeurdriven.com/ | trade magazine | no | no |
| https://www.limodigest.com/ | trade magazine | no | yes (empty page) |
| https://www.weddingwire.com/c/oh-ohio/wedding-vendors/605-sca.html | directory | yes | no |
| https://www.weddingwire.com/wedding-limos | directory | no (display cap) | no |
| https://www.weddingwire.com/wedding-transportation | directory | no | yes (404) |
| https://www.producthunt.com/products/fleetmo/launches, /limodia, /limostack/launches | launch pages | yes | no |
| https://www.indiehackers.com/product/limoflow | launch page | no | yes (403) |

**Totals:** 31 rows (the Product Hunt row covers three pages, and the Kymark row two); 19 gave evidence, 3 loaded
without evidence, 9 refused or failed. GitHub was searched through its API, repos created since
2024-12-01, and the READMEs of the three dispatch repos were read.

**Bias note:** every operator voice is an operator's own marketing page aimed at couples, written to win bookings, plus
one 2017 editorial. Review sites refused, no operator forum was reachable, and Reddit wasn't read, so no operator was
found describing the run sheet as a pain in their own words.

## 5. Reach notes

- **NLA:** about 1,400 members worldwide; CD/NLA Vegas Show, 2027-02-28 to 03-02.
- **Chauffeur Driven:** the trade magazine; dated news items, December 2026.
- **WeddingWire:** 2,101 transportation listings with public profiles.
- **Ten in a week?** Yes, from WeddingWire profiles and operators' own sites. Zach contacts them himself.

## Deep check (2026-12-09)

A second pass on gap 1 only: a wedding-day run sheet across vehicles. Web search, the in-app browser and the GitHub API
only; Reddit wasn't read, and no account, download or contact was made. Every page below was read on 2026-12-09;
quotes are under 15 words, with roles in place of names.

### Verdict: drop

**What decided it:** evidence 3. The operators' own pages describe the run sheet as advice to couples ("create a single
schedule"), and the trouble they name is the couple's ("last-minute changes that don't reach everyone"). No operator was
found calling the work a burden for the company or asking for a tool. Limo Anywhere's July 2026 trip-sheet guide
shows operators already print per-vehicle driver and customer trip sheets from their dispatch tool. What's missing is
only the view across vehicles, and nobody was shown missing it.

**What would change it:** an operator outlet (Chauffeur Driven, the NLA's forums, or a Facebook group) where owners
complain about re-sending wedding timelines across several drivers. That outlet couldn't be read here.

### What changed

| Question | Baseline (2026-12-07) | Deep check |
|---|---|---|
| Operator voices | Operators' advice pages to couples | Same, plus one operator page naming changes that "don't reach everyone" (said to couples) |
| Per-vehicle trip sheets in funded tools | Moovs manifests on Enterprise ($999) | Limo Anywhere prints driver and customer trip sheets per reservation (guide dated 2026-07-24); Moovs Enterprise still $999 |
| New entrants since 2024-12 | 0 | 0 for operators; couples and one developer built shuttle guides and an optimizer on GitHub (not counted) |
| Evidence score | 3–4 | 3 |
| High-case yearly revenue | $11,340 | $11,340 |

### 1. Demand evidence

**(a) The problem exists, as a practice told to couples.**

- A New Jersey limo company: "No written timeline for pickups and arrivals" is a common mistake, and the fix is to
  "create a single schedule"; it names "last-minute changes that don't reach everyone"
  ([RPD Limousine](https://www.rpdlimo.com/wedding-transportation-mistakes-to-avoid), undated). The pain is described
  as the couple's.
- Limo Anywhere's guide on trip sheets: trip notes should answer "questions the chauffeur would otherwise have to ask
  dispatch" ([Limo Anywhere, 2026-07-24](https://www.limoanywhere.com/2026/07/24/best-practices-creating-trip-sheets-that-work/)).
  A vendor page, about single reservations.
- Another operator's wedding-mistakes page is about choosing a reputable company, not timelines
  ([Echo Limousine](https://echolimousine.com/wedding-mistakes-to-avoid/)).

**(b) People look for or build a fix.** Couples do it themselves: a GitHub repo created 2026-10-21 lays out every
shuttle's stops and seats for one couple's wedding weekend, built from the transport company's schedule. It isn't
linked here because it names a private couple. A developer built an airport-shuttle optimizer for weddings
([wedding-shuttle-optimizer](https://github.com/aryanmsr/wedding-shuttle-optimizer), 2025-12-31). Neither is for the
operator.

**(c) Someone pays.** Not shown. Large operators get manifests on Moovs' Enterprise plan, "$999" a month
([Moovs pricing](https://www.moovsapp.com/pricing)).

Evidence 3: the practice is shown; the operator's own pain isn't.

### 2. Competition and New entrants

**New entrants (since 2024-12)**

- **Count for operators: 0, so not filling.**
- **Not counted:** couple-side builds on GitHub: wedding-shuttles (2026-10-21), wedding-shuttle-signup (2026-08-18,
  no README), wedding-shuttle-optimizer (2025-12-31). These show couples and planners solving the
  multi-vehicle plan themselves, which weakens the operator's need to.
- **Funded:** Limo Anywhere's per-reservation trip sheets (from $99 a month, baseline); Moovs manifests on Enterprise.
- **Who built them:** individuals for one wedding each; funded dispatch vendors.
- **Searched:** GitHub repos created since 2024-12-01 for "limo wedding" (22, operators' sites), "wedding
  transportation" (41, operators' sites), "chauffeur manifest" (0), "wedding shuttle" (6: 3 couple-side tools).
  Web searches for limo operators on multi-vehicle wedding coordination, wedding transportation apps launched in
  2026, and multi-vehicle run sheet templates.

### 3. Buyer count and price

- **Niche buyers:** 2,101. WeddingWire's US grid shows "Transportation 2,101 vendors"
  ([WeddingWire](https://www.weddingwire.com/c/oh-ohio/wedding-vendors/605-sca.html), read 2026-12-09). The NLA
  advocates for "approximately 1,400 worldwide members" ([NLA](https://www.limo.org/)).
- **Share with the problem:** 60%, unchanged guess: firms running more than one vehicle per wedding. App buyers: 2,101
  × 60% = 1,260.6, so 1,260.
- **Price:** $15 a month, unchanged.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 6 | $90 | $1,080 |
| Medium | 2% | 25 | $375 | $4,500 |
| High | 5% | 63 | $945 | $11,340 |

### 4. Scores (critic-style)

| Factor | Score | Deciding fact |
|---|---|---|
| Evidence | 3 | Operators' advice pages show the practice; the named trouble is the couple's |
| Willingness to pay | 4 | Operators pay $99–549 for dispatch, and cross-vehicle manifests sit on a $999 plan; nobody pays for this alone. New entrants: 0 |
| Ease | 8 | Events, vehicles, stops and riders; a shareable page per wedding |
| Risk | 7 | Guest names and phones; the dispatch system stays the record of each regulated trip |

### 5. Reach

Unchanged: WeddingWire's 2,101 listings, the NLA and the CD/NLA show (2027-02-28 to 03-02).

### Source log for this pass

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.rpdlimo.com/wedding-transportation-mistakes-to-avoid | operator page | yes (practice) | no |
| https://echolimousine.com/wedding-mistakes-to-avoid/ | operator page | no | no |
| https://www.limoanywhere.com/2026/07/24/best-practices-creating-trip-sheets-that-work/ | vendor guide | yes | no |
| https://www.moovsapp.com/pricing | vendor page | yes | no |
| https://www.weddingwire.com/c/oh-ohio/wedding-vendors/605-sca.html | directory | yes (count) | no |
| https://www.limo.org/ | association | yes (count) | no |
| A couple's wedding-shuttle repo (not linked: names a private couple) | GitHub | yes (couple-side) | no |
| https://github.com/aryanmsr/wedding-shuttle-optimizer | GitHub | yes (couple-side) | no |

GitHub was searched through its API. **Bias note:** every operator source is marketing to couples; operator-to-operator
outlets weren't reachable.

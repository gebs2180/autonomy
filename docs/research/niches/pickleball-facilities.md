# Pickleball facility owners: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter applies to the gaps below. Prize ladders, paid tournaments with prizes
and anything like a drawing would hit the gambling-like filter, so no gap here touches prizes.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 1 | The most crowded builder space in this batch. GitHub has 83 "pickleball open play", 42 "pickleball rotation" and 168 "pickleball court booking" repos created since 2024-12, and free App Store apps (Picklr Lab, PaddleStack) do skill-split queues and DUPR matchmaking. | [Picklr Lab](https://apps.apple.com/app/id6763570637), [PaddleStack](https://apps.apple.com/app/id6759310557) |
| Funded software | 2 | CourtReserve ($159–369 a month), OpenCourt, Playbypoint and PodPlay run bookings, memberships and open play; PickleQ runs check-in, queues and courts with a free club tier. Rating governance is the thinnest part. | [CourtReserve](https://courtreserve.com/pricing), [Pickleheads roundup](https://www.pickleheads.com/pickleball-gear/best-pickleball-court-reservation-software), [PickleQ on DUPR](https://www.dupr.com/post/pickleq-streamlines-open-play-and-dupr-match-reporting) |
| Buyers pay | 5 | Facilities pay $159–899 a month for court software, plus $25 a month add-ons such as DUPR. | [CourtReserve](https://courtreserve.com/pricing), [PodPlay](https://podplay.app/pickleball-court-reservation-system) |
| Reach | 4 | CourtSource counts "18,342 active pickleball and padel venues", most public parks; indoor courts are 36.9% of supply. Facilities list themselves on court finders. | [CourtSource](https://www.courtsource.us/2026-state-of-the-courts-report.html) |
| Risk | 4 | Player names, contact details and ratings; access-control logs if tied to doors. No legal blocker. | [Picklr Lab](https://apps.apple.com/app/id6763570637) |
| **Total** | **16** | The quick score was 17, so the change is **−1**: builder density (−1) came in lower; the rest matched. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [Picklr Lab](https://apps.apple.com/app/id6763570637): free, individual, © 2026. Smart matchmaking, partner rotation,
  skill-separated queues, QR check-in and DUPR matchmaking; free tier capped at 20 players and 1 court. "Made by
  players, for players."
- [PaddleStack](https://apps.apple.com/app/id6759310557): free, individual; algorithmic matchmaking, FlexQueue and
  check-in at courts, DUPR connection; 13 ratings.
- [PlayMore Pickleball](https://apps.apple.com/app/id6737292875): free, Selkirk Sport (a paddle company), 1.0 on
  2024-12-09; sessions and round robins with "AI matchmaking"; 3.2 stars.
- [PickleQ](https://www.dupr.com/post/pickleq-streamlines-open-play-and-dupr-match-reporting): started January 2026,
  browser-based check-in, queues, court assignment and DUPR export; "Create a free club", with a paid Venue Pro tier.
- [Pickleheads](https://www.pickleheads.com/guides/organize-pickleball-open-play): a round-robin tool linked from its
  open-play guide (whether it is free isn't stated on that page).
- GitHub since 2024-12, by GitHub's descriptions: open-play queues such as
  [open-play](https://github.com/alpamej/open-play) (2026-09-29), [P-Queue](https://github.com/krshsy/P-Queue)
  (2026-04-16) and [open-play-desk](https://github.com/IAmAPFelipe94/open-play-desk) (2026-12-05), and rotation tools
  such as [pickleflow](https://github.com/jeremiliwanag/pickleflow) (2026-06-25) and
  [pickleball-court-stack](https://github.com/git995460-del/pickleball-court-stack) (2026-07-09, "Free mobile pickleball
  court rotation app"). The three opened have no README beyond a title.

**Funded industry software** (prices read from pricing pages, or from Pickleheads' roundup where noted):

| Product | Price | Fit |
|---|---|---|
| [CourtReserve](https://courtreserve.com/pricing) | Launch $199 a month ($159 annually), Advance $369 ($329), Momentum custom; add-ons such as DUPR $25 a month | Bookings, memberships, events, mobile app |
| [OpenCourt](https://www.pickleheads.com/pickleball-gear/best-pickleball-court-reservation-software) | $199–749 a month annually (roundup) | "Matchmaking by rating and availability is in beta" |
| [Playbypoint](https://www.pickleheads.com/pickleball-gear/best-pickleball-court-reservation-software) | $199 / $399 / $599 a month annually (roundup) | Bookings and programs |
| [PodPlay](https://podplay.app/pickleball-court-reservation-system) | "$30 per court to $350 per court" a month; 12-month term | Bookings, open play, DUPR score submission, autonomous door access |
| [Pickleheads Ultra](https://www.pickleheads.com/pickleball-gear/best-pickleball-court-reservation-software) | $149.99 a month with an integration (roundup) | Round robins, leagues, ladders, court assignments on phones |

Pickleheads discloses that CourtReserve and OpenCourt are integration partners and that it earns affiliate
commissions, so its roundup is marketing.

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Skill-rated open-play rotation | Dozens: 4 apps and platforms plus 80+ GitHub repos (filling) | $10,800 |
| 2. Rating creep: placing members in the right rated sessions | 2 rating trackers on GitHub (filling); DUPR add-ons in funded software | $5,400 |
| 3. Court utilization and no-show patterns from the booking export | 0 indie; funded software reports on it | $9,000 |

**Niche buyers for all three gaps:** The Dink reports "More than 1,200 new facilities have opened across the U.S." in
the past two years
([The Dink](https://www.thedinkpickleball.com/the-3-billion-pickleball-facility-boom-is-here-but-a-shakeout-may-be-next/),
2026-03-18). Use 1,200 as a floor for facilities that buy software. CourtSource's 18,109 pickleball venues are mostly
public parks and include no count of private or indoor venues ("Access type classification ... is under active
enrichment"), so they aren't used.

### Gap 1: skill-rated open-play rotation

**Problem:** open play mixes players of different levels on a first-come queue; strong players leave, newer players
wait, and facilities enforce session levels unevenly.

**Evidence:**

- A pickleball media writer: open play's 4.0 label suffers "inconsistent enforcement by facilities"
  ([The Dink](https://www.thedinkpickleball.com/the-harsh-truth-about-4-0-open-play/), 2026-05-18).
- A writer on open play's decline: "When you are waiting twenty or thirty minutes between rounds"
  ([pickleball.com](https://pickleball.com/learn/is-open-play-dying), 2026-07-20).
- A footwear brand's blog: "with inconsistent ratings and surprise walk-ins, it's rarely foolproof."
  ([PB5star](https://www.pb5star.com/a/blog/why-open-play-doesnt-work-for-pickleball), 2025-10-02). A seller of
  shoes, not software.
- DUPR's post on PickleQ: paddle stacks "produced uneven matchups, unclear rotations, and unnecessary delays"
  ([DUPR](https://www.dupr.com/post/pickleq-streamlines-open-play-and-dupr-match-reporting), 2026-08-07). Promotes a
  partner.
- The Dink's queue guide: the paddle rack "Doesn't take skill level into account"
  ([The Dink](https://www.thedinkpickleball.com/the-best-paddle-queuing-and-rotation-methods-for-open-play-pickleball/),
  2024-08-13).

The problem is well shown, by writers and players rather than facility owners. Facilities are already buying or
getting free tools. Critic evidence: 5–6.

**What they use today:** paddle racks and whiteboards, PodPlay or CourtReserve open-play sessions, Picklr Lab,
PaddleStack, PickleQ, Pickleheads round robins.

**Willingness to pay:** facilities pay, but free tools now do the rotation itself. Critic band: 2–3.

**New entrants**

- **Count: dozens since 2024-12, so filling fast.**
  - [PickleQ](https://www.dupr.com/post/pickleq-streamlines-open-play-and-dupr-match-reporting) (January 2026, its
    founders; free club tier).
  - [Picklr Lab](https://apps.apple.com/app/id6763570637) (© 2026, individual, free).
  - [PaddleStack](https://apps.apple.com/app/id6759310557) (oldest version shown "Mar 19" with no year, individual,
    free).
  - [PlayMore Pickleball](https://apps.apple.com/app/id6737292875) (1.0 on 2024-12-09, Selkirk Sport, free).
  - GitHub: 83 "pickleball open play" and 42 "pickleball rotation" repos created since 2024-12-01, several described
    as open-play queues or "Free mobile pickleball court rotation app".
  - Before the window: [PB Play](https://apps.apple.com/ca/app/pb-play/id1455799642) (2019, a company, $7.99; random
    doubles, no skill levels; last updated 2023-07-28).
- **Who built them:** players and individual developers, a paddle company, and a startup promoted by DUPR. No facility
  owner was identified, though Picklr Lab says it is "Made by players, for players."
- **Searched:**
  - GitHub, repos created since 2024-12-01: "pickleball open play" (83), "pickleball rotation" (42), "pickleball court
    booking" (168), "pickleball ladder" (13), "pickleball dupr" (35), "pickleball club" (167).
  - Product Hunt and Indie Hackers by web search: nothing separate from the above.
  - Alternatives: Pickleheads' roundup (CourtReserve, OpenCourt, Playbypoint, SportLogic, PlaySight, PodPlay);
    pickleball.com's operations guide names Pickleheads and Tyson Events for queues.
  - App Store by web search: Picklr Lab, PaddleStack, PlayMore, PB Play. Google Play: not searched separately.
  - Forums for "I built": not reachable beyond Reddit, which wasn't read.

**Revenue potential**

- **Niche buyers:** 1,200 (The Dink, above).
- **Share with this problem:** 75%, a guess: most facilities run open play. App buyers: 900.
- **Price:** $20 a month, a guess: under CourtReserve's $25 add-ons, against free apps.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 4 | $80 | $960 |
| Medium | 2% | 18 | $360 | $4,320 |
| High | 5% | 45 | $900 | $10,800 |

The high case is unlikely: the core job is free from several builders.

### Gap 2: rating creep, and placing members in the right rated sessions

**Problem:** players rate themselves higher than they play, rated sessions get "watered down", and the people running
the schedule spend hours on complaints and awkward conversations.

**Evidence:**

- A club president's open letter: self ratings "are often .5-.75 higher than their actual playing ability", and for
  the board the effects are "full of friction and time consuming"
  ([Delta Pickleball, PDF](https://files.trackie.com/uploads/redactor/2025-04-27-01-22-48-466457359-1854.pdf),
  2025-04-26). He says the club uses its members' rating spread to build the schedule.
- The Dink: "As soon as the word "advanced" appears, intermediate players feel tempted to play up."
  ([The Dink](https://www.thedinkpickleball.com/the-harsh-truth-about-4-0-open-play/), 2026-05-18).
- PB5star: "Some clubs try to fix this by designating courts by level" (above).

The strongest voice is a volunteer club president, not a facility owner, so the buyer group is adjacent. Nobody asks
for software. Critic evidence: 4.

**What they use today:** self-reported ratings in CourtReserve or a sign-up tool, DUPR (a $25 a month CourtReserve
add-on), paid rating assessments, board members' judgment.

**Willingness to pay:** facilities already pay for DUPR integration; a placement log would compete with it. Critic
band: 4–5.

**New entrants**

- **Count: 2 on GitHub since 2024-12, so filling by the two-entrant rule.** Both known from GitHub's descriptions only.
  - [ace-dupr](https://github.com/petamind/ace-dupr) (2026-04-26): "Pickleball club rating tracker using DUPR
    methodology".
  - [Chinh-app](https://github.com/KevinDang38/Chinh-app) (2026-06-07): "Pickleball DUPR Management System".
  - Not counted: CourtReserve's DUPR add-on and OpenCourt's rating matchmaking (beta), from funded companies.
- **Who built them:** individual developers; whether either runs a club isn't stated.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "pickleball dupr" (35: player trackers, a WordPress plugin, an API client,
    the two above), "pickleball ladder" (13, ladders by rating).
  - Product Hunt and Indie Hackers by web search: nothing.
  - Alternatives: CourtReserve add-ons, OpenCourt.
  - App Store: Picklr Lab and PaddleStack use DUPR for matchmaking, not placement review. Google Play: not searched.
  - Forums: club newsletters (the Delta letter); nothing on "I built".

**Revenue potential**

- **Niche buyers:** 1,200.
- **Share with this problem:** 50%, a guess: facilities that run rated sessions. App buyers: 600.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 3 | $45 | $540 |
| Medium | 2% | 12 | $180 | $2,160 |
| High | 5% | 30 | $450 | $5,400 |

### Gap 3: court utilization and no-show patterns from the booking export

**Problem:** busy facilities still lose money; owners don't see which hours and programs fill courts and which don't.

**Evidence:**

- A consultant quoted by The Dink: "121 levers. Most clubs pull four." and good operators "with full buildings still
  lose money"
  ([The Dink](https://www.thedinkpickleball.com/why-busy-pickleball-clubs-can-still-lose-money/), 2026-10-20). A
  consultant, not an owner.
- The Dink on the boom: "At $100+ per month, the margin for error is thin." (facility boom article, above).
- CourtReserve's blogs blame no-shows and idle courts on missing software. Vendor, not read in full, not counted.

No owner voice. Critic evidence: 2–3.

**What they use today:** booking-software reports (CourtReserve, PodPlay), consultants, spreadsheets.

**Willingness to pay:** owners pay consultants and software, but the reports come with the booking system. Critic
band: 3.

**New entrants**

- **Count: 0 indie since 2024-12.** Not filling; funded software owns the data.
- **Who built them:** nobody found outside the booking platforms.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "pickleball club" (167) and "pickleball court booking" (168): booking
    sites, none an analytics add-on.
  - Product Hunt and Indie Hackers by web search: nothing.
  - Alternatives: the platforms in the table above.
  - App Store and Google Play: not searched for this job.
  - Forums: none reachable.

**Revenue potential**

- **Niche buyers:** 1,200.
- **Share with this problem:** 50%, a guess. App buyers: 600.
- **Price:** $25 a month, a guess at the level of a CourtReserve add-on.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 3 | $75 | $900 |
| Medium | 2% | 12 | $300 | $3,600 |
| High | 5% | 30 | $750 | $9,000 |

It would depend on each platform's export, which the lab hasn't checked.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.thedinkpickleball.com/the-harsh-truth-about-4-0-open-play/ | media | yes | no |
| https://files.trackie.com/uploads/redactor/2025-04-27-01-22-48-466457359-1854.pdf | other (club letter) | yes | no |
| https://www.pickleheads.com/guides/organize-pickleball-open-play | vendor page | yes | no |
| https://www.pickleheads.com/pickleball-gear/best-pickleball-court-reservation-software | vendor page (affiliate) | yes | no |
| https://courtreserve.com/pricing | vendor page | yes | no |
| https://podplay.app/pickleball-court-reservation-system | vendor page | yes | no |
| https://www.courtsource.us/2026-state-of-the-courts-report.html | other (market data) | yes | no |
| https://pickleball.com/learn/is-open-play-dying | media | yes | no |
| https://www.thedinkpickleball.com/the-3-billion-pickleball-facility-boom-is-here-but-a-shakeout-may-be-next/ | media | yes | no |
| https://www.pb5star.com/a/blog/why-open-play-doesnt-work-for-pickleball | vendor blog (footwear) | yes | no |
| https://apps.apple.com/app/id6763570637 | app listing | yes | no |
| https://apps.apple.com/app/id6759310557 | app listing | yes | no |
| https://apps.apple.com/app/id6737292875 | app listing | yes | no |
| https://apps.apple.com/ca/app/pb-play/id1455799642 | app listing | yes | no |
| https://www.dupr.com/post/pickleq-streamlines-open-play-and-dupr-match-reporting | vendor blog | yes | no |
| https://pickleball.com/docs/en/article/pickleball-operations-and-technology-guide-tools-for-running-better-events.html | vendor docs | yes | no |
| https://www.thedinkpickleball.com/the-best-paddle-queuing-and-rotation-methods-for-open-play-pickleball/ | media | yes | no |
| https://github.com/alpamej/open-play | repo | yes | no |
| https://github.com/IAmAPFelipe94/open-play-desk | repo | yes | no |
| https://github.com/krshsy/P-Queue | repo | yes | no |
| https://www.thedinkpickleball.com/why-busy-pickleball-clubs-can-still-lose-money/ | media | yes | no |

**Totals:** 21 URLs; all 21 gave evidence, none refused. By type: 7 vendor pages, blogs or docs, 5 media articles,
4 app listings, 3 repos, 1 club letter, 1 market-data report. Other GitHub repos are named from GitHub's API search and
weren't opened.

**Bias note:** no facility owner speaks in any source read; the voices are media writers, one volunteer club
president, a consultant and vendors. Owner talk happens in Facebook groups and on Reddit, neither read.

## 5. Reach notes

- **Court finders:** Pickleheads and CourtSource list facilities; CourtSource counts 18,109 pickleball venues (mostly
  public).
- **Software partners:** CourtReserve, PodPlay and Playbypoint customers show the vendor's name on their booking pages,
  which marks the paying facilities.
- **Media:** The Dink and pickleball.com cover facility openings by name.
- **Ten in a week?** Yes. New indoor facilities announce themselves locally and run public sites. Zach contacts them
  himself.

# Escape rooms: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter applies: the gaps below are back-of-house logs with no prizes, no money
between users and no legal question.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | Many hobby and student builds of timers and hint screens, and three new repos since 2025 aimed at the reset and maintenance job itself. Free reset templates exist (MangoApps, Paperform). One hint-kiosk repo appears to come from an operator. | [escapepulse](https://github.com/gorkemkyolai06/escapepulse), [roomrearm](https://github.com/KanadeK/roomrearm), [Master Control](https://github.com/lifehiker/escape-room-game-master-control-dashboard) |
| Funded software | 2 | Game-master tools already cover hints and clue counts (Escape Room Master $19.95 a month, Drawbridge, Clulio free), and Drawbridge shows a reset checklist on the timer screen. Booking tools are cheap (Bookeo $39.95, Resova from $0 + 3%). | [ERM pricing](https://escaperoommaster.com/pricing), [Drawbridge reset checklist](https://drawbridge.featurebase.app/help/articles/0490489-reset-checklist), [Bookeo](https://www.bookeo.com/tours/pricing/) |
| Buyers pay | 4 | Operators pay for booking, waivers, photos and game control: Bookeo $39.95–119.95, Resova $49.95–199, Buzzshot from £25, ERM add-ons $19.95–69 a month. | [Resova](https://resova.com/pricing/), [Buzzshot](https://buzzshot.com/pricing) |
| Reach | 4 | "Just over 2,000" US facilities, about 1,450 companies (December 2025). Every facility has a public booking site; Room Escape Artist covers the trade. | [REA industry report](https://roomescapeartist.com/2025/12/29/us-escape-room-industry-report-december-2025/) |
| Risk | 5 | Reset, maintenance and clue logs hold room data, not player data. Waivers stay in the booking tool. | — |
| **Total** | **17** | The quick score was 18, so the change is **−1**: builder density (−2) came in lower, risk (+1) higher, the rest as guessed. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- Hint and timer screens: [mesiaurora/escape-room](https://github.com/mesiaurora/escape-room) (2025-04-28; React and
  Socket.IO timer and hints), [kiosk-upgrade](https://github.com/laszlopaniq/kiosk-upgrade) (2025-09-03; "PanIQ Kiosk",
  an Electron hint kiosk; the name suggests the PanIQ escape-room chain, which the repo doesn't state), and a GitHub
  search for "escape room game master" returning 25 repos since 2024-12, most of them games.
- Reset templates: a free [MangoApps reset inspection](https://www.mangoapps.com/templates/inspections/escape-room-prop-and-puzzle-between-session-reset-inspection)
  that checks "every prop, puzzle, lock, clue, and room condition", and a free
  [Paperform maintenance checklist](https://paperform.com/templates/escape-room-facility-safety-and-equipment-maintenance-checklist).
- [Clulio](https://apps.apple.com/us/app/clulio/id6444456436) (Breakout Software Limited): free iOS "Escape Room
  Toolkit" with check-in, countdowns and clues to any device; versions since 2023-01-12.

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [Escape Room Master](https://escaperoommaster.com/pricing) | Game Master $19.95 a month; Waivers $69 | GM console, clue counts, room statistics ([features](https://escaperoommaster.com/features)); no reset checklist listed. Site footer says 2015–2017. |
| Drawbridge | Price not found (site domain failed) | Hints, reset checklist image on the timer, a "Maintenance and Reset Errors" section ([help](https://drawbridge.featurebase.app/help/articles/2235788-gamemastering)) |
| [Buzzshot](https://buzzshot.com/pricing) | £25–410 a month by players | Waivers, team photos, CRM, built only for escape rooms |
| [Bookeo](https://www.bookeo.com/tours/pricing/) | $39.95 / $79.95 / $119.95 a month | Booking, no commission |
| [Resova](https://resova.com/pricing/) | Free + 3% per booking; $49.95 or $199 a month | Booking and waivers |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Reset checklist with sign-off per room and game | 3 (filling) | $7,740 |
| 2. Breakage and maintenance log across rooms | 1, plus Drawbridge's log section | $6,480 |
| 3. Clue log and per-puzzle hint statistics | 3 hobby builds; ERM and Clulio already do it | $6,960 |

**Niche buyers for all three gaps:** Room Escape Artist's December 2025 report counts "just over 2,000" US facilities
and about 1,450 companies (Morty's count, cited in the report). Use 1,450 companies, since a company buys once for all
its rooms. Single-facility companies fell from 66% in 2022 to 57% in 2025.

### Gap 1: reset checklist with sign-off per room

**Problem:** between bookings a game master has minutes to put every lock, prop and clue back. A missed item breaks the
next group's game.

**Evidence:**

- A game master and writer on Buzzshot's blog: "you note it in the Breakages Log"
  ([change log post](https://buzzshot.com/blog/buzzshot/escape-room-you-need-change-log-7), 2017-05-04).
- A blogger listing how games fail includes "the GM resetting the room incorrectly"
  ([Logic Escapes](https://thelogicescapesme.com/opinion/when-escape-rooms-go-wrong-handling-breakages-and-mis-sets/),
  2017-11-22). The author says they have never run an escape room.
- An escape-room supplier's guide: "Use Google Sheets, Trello, or specialized FEC software to track issues"
  ([ERWorkshop](https://erworkshop.com/escape-room-maintenance/), 2025-10-29). A seller of rooms, not an operator.

Two of the three are from 2017, one author isn't an operator and one is a vendor. No operator was read calling reset
a pain. Critic cap: evidence 3 (a practice shown, not a pain).

**What they use today:** paper or laminated checklists, Google Sheets or Trello (ERWorkshop), Drawbridge's checklist
image on the timer screen, and free templates (MangoApps, Paperform).

**Willingness to pay:** weak. Free templates do the job, and the game-control tools operators already pay for are
adding it. Critic band: 2.

**New entrants**

- **Count: 3 since 2024-12, so the gap is filling.**
  - [escapepulse](https://github.com/gorkemkyolai06/escapepulse) (repo created 2026-06-17): "Escape room facility
    operations SaaS — room resets, puzzle maintenance, session revenue tracking". README in Turkish; demo data. An
    individual developer.
  - [roomrearm](https://github.com/KanadeK/roomrearm) (2026-08-27): compiles reset procedures "into dependency-correct
    staff run sheets", MIT-licensed Python. An individual developer.
  - [Master Control](https://github.com/lifehiker/escape-room-game-master-control-dashboard) (2026-05-09): browser
    control software with "room templates, live session control, reset checklists, session history". An individual
    developer.
- **Who built them:** individual developers; none says it is an operator.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "escape room reset" (8, 2 relevant), "escape room game master" (25, 2
    relevant), "escape room hint system" (9, 2 hint tools), "escape room clue" (158, games), "escape room booking"
    (48, student booking sites).
  - Product Hunt and Indie Hackers by web search: nothing for operators.
  - Alternatives pages: booking comparisons (Hack'celeration, Buzzshot, ROLLER) name only booking tools; ROLLER's
    guide covers no game-master or reset tools.
  - App Store: Clulio (versions since 2023, before the window). Google Play: not searched separately.
  - Forums for "spreadsheet" and AI builder names: Room Escape Artist's hint-systems post (2019) names Escape Room
    Master and Mythric Mystery Master; no "I built" post found.

**Revenue potential**

- **Niche buyers:** 1,450 companies (REA, above).
- **Share with this problem:** 60%, a guess: every room needs a reset, but many already use paper or their game
  control tool. App buyers: 870.
- **Price:** $15 a month, a guess below Escape Room Master's $19.95 game-master add-on.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 4 | $60 | $720 |
| Medium | 2% | 17 | $255 | $3,060 |
| High | 5% | 43 | $645 | $7,740 |

The high case is unlikely: three free builds and free templates appeared in the last year.

### Gap 2: breakage and maintenance log across rooms

**Problem:** props and locks wear out. Without one log, the same fault recurs and nobody sees which puzzle breaks most.

**Evidence:**

- The same game master on Buzzshot's blog recommends a "Breakages and Shortages log" and a "Game Change log", kept in
  shared software or "maybe just in a log book"
  ([change log post](https://buzzshot.com/blog/buzzshot/escape-room-you-need-change-log-7)).
- Drawbridge's help page has a section that says only "Keep a log of maintenance needs and reset errors in your rooms"
  ([Drawbridge gamemastering](https://drawbridge.featurebase.app/help/articles/2235788-gamemastering)).
- The supplier's guide suggests "a shared digital log" and QR codes in each room
  ([ERWorkshop](https://erworkshop.com/escape-room-maintenance/)).

One operator voice (2017), one vendor help page and one supplier. Critic cap: evidence 3–4.

**What they use today:** log books, Google Sheets, Trello, and whatever their game-control tool offers.

**Willingness to pay:** low. General maintenance tools (Trello, Sheets) are free. Critic band: 3.

**New entrants**

- **Count: 1 since 2024-12.** [escapepulse](https://github.com/gorkemkyolai06/escapepulse) (2026-06-17) lists puzzle
  maintenance. Master Control's session history is close but not a maintenance log.
- **Who built them:** an individual developer.
- **Searched:** as for gap 1, plus GitHub "escape room maintenance" folded into "escape room reset" (same hits), and
  free Paperform and MangoApps maintenance templates found by web search.

**Revenue potential**

- **Niche buyers:** 1,450 companies.
- **Share with this problem:** 50%, a guess: companies with several rooms, where faults repeat. App buyers: 725.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 3 | $45 | $540 |
| Medium | 2% | 14 | $210 | $2,520 |
| High | 5% | 36 | $540 | $6,480 |

### Gap 3: clue log and per-puzzle hint statistics

**Problem:** owners want to know which puzzle needs the most hints, to fix or retune it.

**Evidence:**

- Room Escape Artist on control systems: they "offer out-of-the-box game control functionality with minimal effort and
  expense" ([hint systems](https://roomescapeartist.com/2019/10/24/escape-room-hint-systems/), 2019-10-24).
- Escape Room Master lists "Track clue counts" and automatic room statistics
  ([features](https://escaperoommaster.com/features)).

This shows the job is already served, not that operators lack it. Critic cap: evidence 2–3.

**What they use today:** Escape Room Master, Mythric Mystery Master, Drawbridge, Clulio (free), walkie-talkies and
paper.

**Willingness to pay:** operators pay $19.95 a month for ERM's game master, but a separate stats tool would compete
with the hint system they already run. Critic band: 2.

**New entrants**

- **Count: 3 hobby builds since 2024-12** (hint and timer tools: mesiaurora/escape-room, kiosk-upgrade,
  [Escape_room_game_master_app](https://github.com/AhmedArfaouii/Escape_room_game_master_app) created 2026-08-01, no
  README). None adds per-puzzle statistics. The job is served by funded tools.
- **Who built them:** individual developers; kiosk-upgrade may be operator-built (name only).
- **Searched:** as for gap 1. [Morty](https://morty.app/blog/how-to-track-escape-room-stats) (2026-06-13) tracks stats
  for players, not operators.

**Revenue potential**

- **Niche buyers:** 1,450 companies.
- **Share with this problem:** 40%, a guess. App buyers: 580.
- **Price:** $20 a month, ERM's game-master price rounded.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 2 | $40 | $480 |
| Medium | 2% | 11 | $220 | $2,640 |
| High | 5% | 29 | $580 | $6,960 |

The high case is unlikely: the buyer would have to swap out a hint system to get the stats.

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://roomescapeartist.com/2025/12/29/us-escape-room-industry-report-december-2025/ | trade blog | yes | no |
| https://thelogicescapesme.com/opinion/when-escape-rooms-go-wrong-handling-breakages-and-mis-sets/ | blog (not an operator) | yes | no |
| https://buzzshot.com/blog/buzzshot/escape-room-you-need-change-log-7 | vendor blog (GM author) | yes | no |
| https://roomescapeartist.com/2019/10/24/escape-room-hint-systems/ | trade blog | yes | no |
| https://escaperoommaster.com/features | vendor page | yes | no |
| https://escaperoommaster.com/pricing | vendor page | yes | no |
| https://drawbridge.featurebase.app/help/articles/0490489-reset-checklist | vendor help | yes | no |
| https://drawbridge.featurebase.app/help/articles/2235788-gamemastering | vendor help | yes | no |
| https://www.drawbridge.games/ and /pricing | vendor page | no | yes (DNS error) |
| https://help.drawbridgesolutions.com/ | vendor help | no (no prices) | no |
| https://buzzshot.com/pricing | vendor page | yes | no |
| https://www.bookeo.com/pricing/ | vendor page | no (index only) | no |
| https://www.bookeo.com/tours/pricing/ | vendor page | yes | no |
| https://resova.com/pricing/ | vendor page | yes | no |
| https://hackceleration.com/labs/use-case/escape-room-booking-software | review site | yes (prices) | no |
| https://www.mangoapps.com/templates/inspections/escape-room-prop-and-puzzle-between-session-reset-inspection | vendor template | yes | no |
| https://buzzshot.com/blog/Escape-Room-Business-Management/4-booking-solutions-escape-rooms-comparison-111 | vendor blog | no (2020, booking only) | no |
| https://www.roller.software/blog/escape-room-software-guide | vendor blog | yes (no GM tools named) | no |
| https://morty.app/blog/how-to-track-escape-room-stats | vendor blog | yes | no |
| https://apps.apple.com/us/app/clulio/id6444456436 | app listing | yes | no |
| https://www.softwareadvice.com.au/software/764835/ClueCommand-Escape-Room-Clue-Software-Control-System | review site | no | yes (403) |
| https://paniqescaperoom.com/blog/?p=831 | operator blog | no | yes (403) |
| https://erworkshop.com/escape-room-maintenance/ | supplier guide | yes | no |
| https://paperform.com/templates/escape-room-facility-safety-and-equipment-maintenance-checklist | vendor template | yes | no |

GitHub repos linked above were read through the GitHub API (repo metadata and README), created since 2024-12-01.

**Totals:** 25 URLs plus 6 GitHub repos; 20 gave evidence, 3 loaded without evidence, 3 refused. ClueCommand (a clue
control product) was found but not read.

**Bias note:** most pages are vendors'. The only operator voice is one game master writing on a vendor's blog in 2017.
Operator forums and Facebook groups weren't reachable, and Reddit wasn't read.

## 5. Reach notes

- **Room Escape Artist:** the trade's main review site and source of the yearly industry report.
- **Public booking sites:** every facility lists its rooms and contact details on its own site.
- **Consolidation:** single-facility companies are down to 57%, so a few chains hold more rooms each year.
- **Ten in a week?** Yes, by email to owners from their booking sites. Zach contacts them himself.

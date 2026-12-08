# Bridal hair and makeup artists: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter applies. Gap 2 collects money from bridesmaids to the artist's own
account, which is a customer paying a business, not money between users; it must stay that way.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | GitHub has dozens of new booking sites for single makeup studios (portfolio builds), not tools. A free chair-schedule generator appeared in November 2026, and two individuals built wedding-day timeline apps for other vendors. | [Taskade Bridal Glam Schedule](https://www.taskade.com/app/bridal-glam-schedule-ur7uvziy7r0q1him?action=clone), [Ever Timeline](https://apps.apple.com/us/app/id6759207180) |
| Funded software | 2 | Check Cherry sells a CRM built for hair and makeup artists with per-person pricing and separate trial bookings ($29–139 a month). HoneyBook, Dubsado and GlossGenius cover booking and payments. | [Check Cherry](https://www.checkcherry.com/hair-makeup-crm), [Check Cherry pricing](https://www.checkcherry.com/pricing) |
| Buyers pay | 4 | Artists use paid CRMs: HoneyBook $29–109, Dubsado $335–525 a year, GlossGenius $24–148. A third party sells a $69 HoneyBook questionnaire template for bridal artists. A 45-artist team cites "a robust CRM platform". | [HoneyBook](https://www.honeybook.com/pricing), [HoneyBook template](https://www.honeybook.com/templates/t/bridal-hair-makeup-pre-event-questionnaire), [Aly Rose episode](https://californiaweddingday.com/wedding-day-podcast-episode-65-aly-rose-aly-rose-beauty) |
| Reach | 4 | WeddingWire lists 13,662 "Hair & Makeup" vendors in the US, each with a public profile. The Knot's directory refused automated reading. | [WeddingWire](https://www.weddingwire.com/c/oh-ohio/wedding-vendors/605-sca.html) |
| Risk | 4 | Bridal party names, phone numbers and skin sensitivities or allergies (light health data), plus reference photos. No legal blocker. | [HoneyBook template](https://www.honeybook.com/templates/t/bridal-hair-makeup-pre-event-questionnaire) |
| **Total** | **17** | The quick score was 18, so the change is **−1**: builder density (−1) came in lower; the rest matched. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [Taskade Bridal Glam Schedule](https://www.taskade.com/app/bridal-glam-schedule-ur7uvziy7r0q1him?action=clone)
  (published 2026-11-11 per page metadata, free): "Enter the ready-by time, your artists and the wedding party", and
  it returns a chair schedule with the bride last. Built by Taskade, a funded workspace company.
- [Jotform Bridal Beauty Booking App](https://www.jotform.com/app-templates/bridal-beauty-booking-app): a no-code
  booking template for bridal beauty services (whether it is free isn't stated on the page).
- GitHub: "makeup artist booking" returns 122 repos and "bridal makeup booking" 67 created since 2024-12, nearly all
  websites for one studio or student projects. "wedding hair makeup schedule" returns none.

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [Check Cherry](https://www.checkcherry.com/pricing) | $29 / $59 / $139 a month (30, 100, unlimited upcoming bookings); header says "from $39" | Built for hair and makeup artists: per-person pricing, trial bookings, staff scheduling |
| [HoneyBook](https://www.honeybook.com/pricing) | $29 / $49 / $109 a month, billed annually | General CRM |
| [Dubsado](https://www.dubsado.com/pricing) | $335 or $525 a year | General CRM; scheduling on Premier |
| [GlossGenius](https://glossgenius.com/pricing) | $24 / $48 / $148 a month annually ($28 / $56 / $168 monthly) | Salon booking; nothing bridal-party specific |

A vendor's roundup ([Agiled](https://agiled.app/blog/best-client-management-software-for-hair-makeup-artists),
2026-06-14) says of HoneyBook: "Bridal party coordination still requires manual management." It sells a competing tool.

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Wedding-morning chair schedule by person, sent to each person | 1 for artists (Taskade), plus 2 general wedding-day timeline apps | $40,920 |
| 2. Bridal party roster with each person's services, deposit and balance | 0; Check Cherry already prices per person | $30,600 |
| 3. Trial notes carried to the wedding day and across a team | 0 | $20,400 |

**Niche buyers for all three gaps:** WeddingWire's US vendor index shows "Hair & Makeup 13,662 vendors" (read
2026-12-07; the page's URL names Ohio but its listings and country selector are US-wide). Use 13,662. A team can have
several listings, and some listings are salons that do little bridal work. IBISWorld's makeup-artist count returned an
empty page.

### Gap 1: the wedding-morning chair schedule, by person

**Problem:** a bridal party of three to ten people needs hair and makeup in a fixed window before photos. The artist
builds a rotation by hand, then the bride or planner forwards times to each person.

**Evidence:**

- A UK bridal artist's timing rules: "40-45 minutes per service (hair or makeup)" for the bridal party, and "place the
  bride somewhere in the middle of the lineup"
  ([Lucent bridal prep post](https://mackerel-star-t2ap.squarespace.com/blogpost/bridal-prep-timeline), "12 Nov", no
  year).
- The owner of a nine-person hair studio says the wedding director writes "a written-out schedule for us"
  ([The Preferred List, episode 22](https://www.buzzsprout.com/2520237/episodes/18483567-episode-22-how-a-hair-studio-builds-stress-free-wedding-mornings-ardor-and-sage-weddings),
  2026-02-12).
- A beauty-service company's guide: "Send each bridesmaid her specific appointment times at least two weeks in advance"
  ([Glamsquad](https://glamsquad.com/blog/how-to-create-a-getting-ready-timeline-for-large-bridal-parties),
  2026-03-22). Glamsquad sells bridal services, not software.
- A 45-artist team's episode summary says their aim is that hair and makeup "never becomes the scapegoat for a delayed
  schedule" ([Aly Rose episode](https://californiaweddingday.com/wedding-day-podcast-episode-65-aly-rose-aly-rose-beauty),
  2026-02-27). This is the host's summary, not the guest's words.

These show the practice and its timing rules. Nobody read calls building the schedule a pain, and the one studio owner
quoted gets it from the planner. Critic cap: evidence 3.

**What they use today:** a timeline in the artist's own document or email, the planner's schedule, HoneyBook
questionnaires (a $69 third-party template collects the day's schedule and bridal-party services), and now Taskade's
free generator.

**Willingness to pay:** weak as a standalone. Artists pay $29–59 for a CRM, and the schedule is one screen of it. A
free generator appeared in November 2026. Critic band: 3.

**New entrants**

- **Count: 1 for this buyer since 2024-12, plus 2 general wedding-day apps.** Not filling by the two-entrant rule for
  artists, but a free tool now does the core job.
  - [Taskade Bridal Glam Schedule](https://www.taskade.com/app/bridal-glam-schedule-ur7uvziy7r0q1him?action=clone)
    (2026-11-11, company, free).
  - Not counted, built for other wedding vendors: [Ever Timeline](https://apps.apple.com/us/app/id6759207180) (1.0 on
    "Mar 7" with no year, © 2026; by an individual whose copyright names a photography business; shift the whole day
    by 5–30 minutes; free with $4.99 Pro) and
    [Anemone for Wedding Pros](https://apps.apple.com/us/app/anemone-for-wedding-pros/id6569216911) (1.0 on
    2024-10-09, by a wedding videographer; latest note says it "is leaving the App Store soon"; $4.99 a month).
- **Who built them:** a funded workspace company (Taskade); two wedding vendors building for their own trade.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "wedding hair makeup schedule" (0), "bridal party schedule" (1, a Telegram
    reminder bot), "bridal makeup booking" (67, studio sites), "makeup artist booking" (122, studio sites and student
    projects).
  - Product Hunt and Indie Hackers by web search: nothing for this job.
  - Alternatives: the Agiled roundup names Moxie, Plutio, Bonsai, 17hats and Square Appointments; none schedules a
    bridal party by person.
  - App Store by web search: Ever Timeline, Anemone, WedAssist (not read). Google Play: not searched separately.
  - Forums for "spreadsheet" and AI builder names: a Skool community post on bridal hair timelines returned 404; no
    "I built" post found.

**Revenue potential**

- **Niche buyers:** 13,662 (WeddingWire, above).
- **Share with this problem:** 50%, a guess: artists who do bridal parties rather than only the bride. App buyers:
  6,831.
- **Price:** $10 a month, a guess: under the cheapest CRM tier, since it competes with a free generator.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 34 | $340 | $4,080 |
| Medium | 2% | 136 | $1,360 | $16,320 |
| High | 5% | 341 | $3,410 | $40,920 |

The high case is unlikely: evidence is capped at 3 and a free generator exists. The large buyer count drives the
number, not shown demand.

### Gap 2: bridal party roster with each person's services, deposit and balance

**Problem:** the bride books for several people who each want different services, add or cancel late, and may pay
separately. Artists either chase each bridesmaid or make the bride collect.

**Evidence:**

- A bride on WeddingWire whose artist wanted bridesmaids paid up front: "they have to pay in full now"
  ([thread](https://www.weddingwire.com/wedding-forums/hair-makeup-concerns/0e8f218e5765e93a.html), 2011, activity to
  2026-03-12). A freelance artist replies that a contract "is a written obligation for the makeup artist to show up."
- A bride whose party deposit covers bridesmaids who may cancel: "I'm still on the hook for the entire bill"
  ([thread](https://weddingwire.com/wedding-forums/makeup-depositcancellations/cd55301bd606531f.html), 2018-11-27).
  A reply: "A deposit is 100% necessary, people cancel."
- Zola's advice says vendors don't want "to manage multiple payments from bridesmaids"
  ([Zola](https://www.zola.com/expert-advice/who-pays-for-bridesmaid-hair-and-makeup), updated 2024-02-05).

The voices are brides, not artists, and one thread is old. Critic cap: evidence 3–4 (wrong buyer group for most of
it).

**What they use today:** one contract and deposit for the bride, who collects from her party; Check Cherry's
per-person pricing ("Bride, bridesmaids, mothers—price each service"); HoneyBook invoices.

**Willingness to pay:** Check Cherry already sells per-person pricing to this buyer at $29–59. Critic band: 3, a copy
of a built-for-this-buyer feature.

**New entrants**

- **Count: 0 since 2024-12.** The funded incumbent (Check Cherry) covers per-person pricing and trial bookings.
- **Who built them:** none found.
- **Searched:** as for gap 1, plus GitHub "bridal party payments" folded into "bridal makeup booking" (studio sites
  only) and Check Cherry's and HoneyBook's own pages.

**Revenue potential**

- **Niche buyers:** 13,662.
- **Share with this problem:** 25%, a guess: artists who let bridesmaids pay separately. App buyers: 3,415.
- **Price:** $15 a month, a guess between Check Cherry's $29 and a single-feature tool.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 17 | $255 | $3,060 |
| Medium | 2% | 68 | $1,020 | $12,240 |
| High | 5% | 170 | $2,550 | $30,600 |

The high case is unlikely: it would have to win artists from Check Cherry or HoneyBook for one feature.

### Gap 3: trial notes carried to the wedding day and across a team

**Problem:** the trial decides the look, products and shades for each person. On a team, a different artist may do
the wedding day and needs those notes.

**Evidence:**

- A third-party HoneyBook template ($69) collects "individual style preferences" and skin sensitivities or allergies
  before the event
  ([template](https://www.honeybook.com/templates/t/bridal-hair-makeup-pre-event-questionnaire), updated 2026-11-22).
- Check Cherry sells "Trial Bookings" separately from the wedding day
  ([Check Cherry](https://www.checkcherry.com/hair-makeup-crm)).
- A 45-artist team runs on "detailed SOPs" and a CRM (host's summary,
  [Aly Rose episode](https://californiaweddingday.com/wedding-day-podcast-episode-65-aly-rose-aly-rose-beauty)).

All three show the practice, mostly from sellers. Nobody read calls it a pain. Critic cap: evidence 2–3.

**What they use today:** phone photos, the CRM's notes field, questionnaires.

**Willingness to pay:** unknown; notes and photos are free in any CRM. Critic band: 2–3.

**New entrants**

- **Count: 0 since 2024-12.**
- **Who built them:** none found.
- **Searched:** as for gap 1. GitHub "makeup artist booking" results include no trial-notes tool.

**Revenue potential**

- **Niche buyers:** 13,662.
- **Share with this problem:** 25%, a guess: teams and artists who do separate trials. App buyers: 3,415.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 17 | $170 | $2,040 |
| Medium | 2% | 68 | $680 | $8,160 |
| High | 5% | 170 | $1,700 | $20,400 |

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.checkcherry.com/hair-makeup-crm | vendor page | yes | no |
| https://www.checkcherry.com/pricing | vendor page | yes | no |
| https://www.honeybook.com/pricing | vendor page | yes | no |
| https://glossgenius.com/pricing | vendor page | yes | no |
| https://www.dubsado.com/pricing | vendor page | yes | no |
| https://agiled.app/blog/best-client-management-software-for-hair-makeup-artists | vendor blog | yes | no |
| https://behindthechair.com/articles/the-bridal-business-bible-part-2 | trade magazine | no | yes (429) |
| https://californiaweddingday.com/wedding-day-podcast-episode-65-aly-rose-aly-rose-beauty | podcast summary | yes | no |
| https://chat.skool.com/everafterhair/what-a-real-bridal-hair-timeline-looks-like | community post | no | yes (404) |
| https://www.taskade.com/app/bridal-glam-schedule-ur7uvziy7r0q1him?action=clone | free tool | yes | no |
| https://www.zola.com/expert-advice/who-pays-for-bridesmaid-hair-and-makeup | wedding media | yes | no |
| https://www.weddingwire.com/wedding-forums/hair-makeup-concerns/0e8f218e5765e93a.html | forum | yes | no |
| https://weddingwire.com/wedding-forums/makeup-depositcancellations/cd55301bd606531f.html | forum | yes | no |
| https://www.theknot.com/marketplace/beauty-services | directory | no | yes (403) |
| https://www.buzzsprout.com/2520237/episodes/18483567-episode-22-how-a-hair-studio-builds-stress-free-wedding-mornings-ardor-and-sage-weddings | podcast transcript | yes | no |
| https://mackerel-star-t2ap.squarespace.com/blogpost/bridal-prep-timeline | blog (operator) | yes | no |
| https://www.honeybook.com/templates/t/bridal-hair-makeup-pre-event-questionnaire | template listing | yes | no |
| https://glamsquad.com/blog/how-to-create-a-getting-ready-timeline-for-large-bridal-parties | service company blog | yes | no |
| https://apps.apple.com/us/app/id6759207180 | app listing | yes | no |
| https://apps.apple.com/us/app/anemone-for-wedding-pros/id6569216911 | app listing | yes | no |
| https://www.jotform.com/app-templates/bridal-beauty-booking-app | template | yes | no |
| https://www.weddingwire.com/c/oh-ohio/wedding-vendors/605-sca.html | directory | yes | no |
| https://www.ibisworld.com/united-states/number-of-businesses/makeup-artists/6390 | market data | no | yes (empty page) |

**Totals:** 23 URLs; 18 gave evidence, 0 loaded without evidence, 5 refused or failed. GitHub was searched through its
API, repos created since 2024-12-01.

**Bias note:** the artist voices are one UK artist's blog, one studio owner's podcast and a host's summary of another
team. The forum voices are brides. Artist communities (Facebook groups, Skool) weren't reachable, and Reddit wasn't
read.

## 5. Reach notes

- **WeddingWire and The Knot:** public vendor profiles with contact forms; WeddingWire shows 13,662 hair and makeup
  listings.
- **Podcasts and coaches:** Bridal Babes Society and Bridal Business serve bridal hair and makeup business owners
  (found in search, not read).
- **Local clusters:** artists list by metro, so a test can target one city.
- **Ten in a week?** Yes, by artists' own sites and directory profiles. Zach contacts them himself.

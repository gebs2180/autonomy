# Small B&Bs and inns: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, plus the built-in browser for one IBISWorld count page.
No Reddit. Every quote below was read on the linked page. Quotes are under 15 words, with roles in place of names.
Factors and anchors follow `docs/niches.md`; caps follow `agents/critic.md`. No hard filter stops the niche. Guest
allergies are health data, and a wrong breakfast roster can make a guest ill, so gap 1 carries a risk note.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | New builds for small inns keep appearing: a free B&B system with per-guest dietary tracking and meal counts (Frontdesko, 2026), a free Taskade kit with a daily arrivals-and-breakfast email (2026-10-28), an open-source "just a database and Claude Code" B&B system (2026-09-30), and several single-property PMS repos. | [Frontdesko](https://fd-website.pages.dev/bed-and-breakfast-management-software), [Taskade kit](https://www.taskade.com/app/bn-b-booking-system-zxwrtp0zkx0jf8pt), [Small Hotel for Claude Code](https://github.com/Enterprise-DNA-OS/small-hotel-for-claude-code) |
| Funded software | 2 | Inn PMS is a mature market (ThinkReservations, ResNexus, innRoad, Little Hotelier, Cloudbeds). Hotel PMS Mews has no dietary report, but B&B-sized tools now track dietary needs per guest. | [Mews community](https://community.mews.com/mews-pms-property-operations-83/dietary-allergies-information-2218), [innRoad pricing](https://www.innroad.com/pricing/) |
| Buyers pay | 4 | innRoad says its PMS is "around $150 per month for most properties"; Frontdesko's paid tier starts at $35 a month; ALP dues start at $30 a month (tier label inferred). ThinkReservations and ResNexus didn't show prices. | [innRoad](https://www.innroad.com/pricing/), [Frontdesko](https://fd-website.pages.dev/bed-and-breakfast-management-software), [ALP](https://www.alplodging.org/lodging-professional/) |
| Reach | 3 | IBISWorld counts 4,364 B&B and hostel businesses (2026). The national association (ALP) publishes no member count; BBOnline lists innkeeper vendors and innsitting services. | [IBISWorld](https://www.ibisworld.com/united-states/number-of-businesses/bed-breakfast-hostel-accommodations/1663/), [ALP](https://www.alplodging.org/membership), [BBOnline vendors](https://www.bbonline.com/pages/vendors/) |
| Risk | 3 | Allergy records are health data, and a missed allergy at breakfast is a guest-safety event. Guest names, stays and preferences are personal data. No legal blocker. | [Dummies cheat sheet](https://www.dummies.com/article/business-careers-money/careers/hospitality-careers/running-a-bed-breakfast-for-dummies-cheat-sheet-209341) |
| **Total** | **14** | The quick score was 17, so the change is **−3**: builder density (−2) and reach (−1) came in lower. Funded software, pays and risk match the quick score. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [Frontdesko](https://fd-website.pages.dev/bed-and-breakfast-management-software) (© 2026, launch date not shown):
  "Free forever, no room limit" for the core system; it says it lets owners "Track dietary preferences, allergies,
  and special requests for every guest" and "View daily meal counts at a glance". Paid add-ons from $35 a month.
  Builder not named; the page says it was built "around the real daily life of a B&B owner".
- [BnB Booking System](https://www.taskade.com/app/bn-b-booking-system-zxwrtp0zkx0jf8pt) (published 2026-10-28): a
  free Taskade kit with a "Daily arrivals and breakfast email" automation. The page doesn't say what the email holds.
- [Small Hotel for Claude Code](https://github.com/Enterprise-DNA-OS/small-hotel-for-claude-code) (repo created
  2026-09-30): MIT-licensed motel, B&B and small hotel system from a consultancy that also sells setup and a
  retainer. Its README doesn't mention breakfast or dietary needs.
- Single-property and small-inn PMS repos since 2024-12: [LiteStay](https://github.com/NBSmalltree/LiteStay)
  (2026-06-22, an Electron B&B front desk with guest notes), an Italian PMS for small properties (2026-10-03), a
  single-file B&B dashboard (2026-06-21) and a B&B dashboard (2026-03-24). One inn published a
  [breakfast operations manual repo](https://github.com/justconcierge/williams-cottage-breakfast-manual)
  (2026-08-05, empty).

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [innRoad](https://www.innroad.com/pricing/) | "Around $150 per month for most properties"; month to month | Inn and B&B PMS |
| [ThinkReservations](https://www.thinkreservations.com/pricing) | "Request Pricing" | Inn PMS; its help center's 21 report titles name no breakfast or dietary report (bodies not read) |
| [ResNexus](https://www.resnexus.com/pricing/) | Page rendered empty | Inn PMS |
| [Little Hotelier](https://www.littlehotelier.com/pricing/) | Refused (403) | Small-property PMS |
| [Mews](https://community.mews.com/mews-pms-property-operations-83/dietary-allergies-information-2218) | Not read | Hotel PMS; vendor staff say there is "no built-in Mews report or export function" for dietary data |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Breakfast roster per morning: who eats, when, allergies | 2 (filling): Frontdesko, Taskade kit | $23,400 |
| 2. Repeat-guest breakfast history, so no dish repeats | 0 | $7,800 |
| 3. Handover book for innsitters and relief innkeepers | 0 | $3,840 |

**Niche buyers for all three gaps:** IBISWorld says there "is 4,364 Bed & Breakfast & Hostel Accommodations in the
US businesses as of 2026"
([IBISWorld](https://www.ibisworld.com/united-states/number-of-businesses/bed-breakfast-hostel-accommodations/1663/),
read in the built-in browser; the web fetch got an empty page). The count includes hostels, so it overstates B&Bs.
Use 4,364. VerticalIQ (403) and poidata.io (403) weren't read.

### Gap 1: a breakfast roster per morning

**Problem:** each morning the innkeeper needs who is in house, how many will eat and when, and every allergy and
dietary need, gathered from booking notes, pre-arrival emails and what guests say at check-in.

**Evidence:**

- A B&B guide's night-before checklist: "Check guest register for dietary restrictions and guest allergies"
  (updated 2022-04-20, [Dummies](https://www.dummies.com/article/business-careers-money/careers/hospitality-careers/running-a-bed-breakfast-for-dummies-cheat-sheet-209341)).
- An innkeeper's blog, 2013-11-09: they "meet nearly any dietary needs" with notice, and ask guests to "tell us"
  ([innkeeper blog](https://innspireddreamer.blogspot.com/2013/11/what-do-you-serve-for-breakfast.html)).
- A host in a hosting forum, 2015-09, on guest requests: "I need something gluten free."
  ([AirHostsForum](https://airhostsforum.com/t/breakfast-do-you-serve-it-or-not/1590)).
- A hotel operator asked in 2025-06 for a report to export dietary data; Mews staff say "this is a popular feature
  request" ([Mews community](https://community.mews.com/mews-pms-property-operations-83/dietary-allergies-information-2218)).

Four sources, but the Mews asker runs a hotel (wrong buyer group), and the rest show a practice rather than a pain.
Nobody in the target group is shown asking for software. The critic would score evidence at 3–4.

**What they use today:** the PMS guest notes, a paper guest register, pre-arrival forms (a
[Paperform template](https://paperform.co/templates/bed-and-breakfast-dietary-requirements-form) exists; found by
search, not read), and now Frontdesko's free meal counts.

**Willingness to pay:** inns pay for PMS ($150 a month at innRoad), but a free tool built for this buyer and this job
exists (Frontdesko), and two new entrants arrived in 24 months. Critic band: 1–2.

**Risk note:** a roster that drops an allergy is a guest-safety failure. The app would need to show who hasn't
answered, not only who has.

**New entrants**

- **Count: 2 since 2024-12, so filling.**
  - [Frontdesko](https://fd-website.pages.dev/bed-and-breakfast-management-software) (© 2026, launch date not shown):
    dietary preferences, allergies and daily meal counts, free.
  - [BnB Booking System](https://www.taskade.com/app/bn-b-booking-system-zxwrtp0zkx0jf8pt) (2026-10-28): a free kit
    with a daily arrivals-and-breakfast email.
- **Who built them:** small companies or a platform's template team. No innkeeper-built breakfast tool was found;
  one inn published an empty breakfast-manual repo (2026-08-05).
- **Searched:**
  - GitHub, repos created since 2024-12-01: "bed and breakfast" (127, mostly single-property websites and course
    projects), "b&b management" (14, including LiteStay and Small Hotel for Claude Code), "inn breakfast" (10, one
    inn's breakfast manual, the rest websites), "guesthouse breakfast" (4, templates), "breakfast dietary" (15, diet
    and meal-plan apps, none for inns), "innkeeper" (111, mostly games and roleplay tools).
  - Product Hunt and Indie Hackers by web search: none for B&B breakfast; results were PMS vendor pages.
  - "Best B&B software" pages: Roommaster's and Glide's pages (found by search, not read) name general PMS and
    no-code templates.
  - App Store and Google Play: not searched directly; web search found no breakfast-roster app for inns.
  - Forums: AirHostsForum and the Mews community (read); Airbnb's community thread on dietary needs redirected to a
    forum index (not read). No "I built" post by an innkeeper was found.

**Revenue potential**

- **Niche buyers:** 4,364 (IBISWorld, includes hostels).
- **Share with this problem:** 60%, a guess. It rests on B&Bs serving a cooked or plated breakfast by definition,
  minus hostels and continental-only inns. App buyers: 2,618.
- **Price:** $15 a month, a guess below Frontdesko's $35 paid tier.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 13 | $195 | $2,340 |
| Medium | 2% | 52 | $780 | $9,360 |
| High | 5% | 130 | $1,950 | $23,400 |

The high case is unlikely: a free tool already covers dietary tracking and meal counts.

### Gap 2: repeat-guest breakfast history, so no dish repeats

**Problem:** inns that serve a full breakfast promise not to repeat a dish during a stay, and some across visits.
That needs a record of what each guest was served, by date, against a recipe list.

**Evidence:**

- A Napa inn rotates about 120 recipes and tracks "what you eat for breakfast"; the chef says "you'll never see it
  again" ([Patch, 2013-05-15](https://patch.com/california/napavalley/120-breakfast-recipes-at-the-inn-on-first)).
- An innkeeper's blog, 2013-11-09: "never repeat the same dish twice during your stay"
  ([innkeeper blog](https://innspireddreamer.blogspot.com/2013/11/what-do-you-serve-for-breakfast.html)).
- A former B&B employee, 2015-09: the owners' rule was "never repeat the same on in a week"
  ([AirHostsForum](https://airhostsforum.com/t/breakfast-do-you-serve-it-or-not/1590)).

Three sources show the practice; none calls it a pain, and all are old. By the critic's rule, evidence caps at 3.

**What they use today:** recipe binders, the guest register, memory, and PMS guest notes. Frontdesko's per-guest
preference notes come closest but don't log dishes served.

**Willingness to pay:** no paid tool for this job was found, and notes in the PMS look adequate for small inns.
Critic band: 3.

**New entrants**

- **Count: 0 since 2024-12.** Not filling.
- **Who built them:** none found.
- **Searched:** GitHub since 2024-12-01, "inn breakfast" (10) and "bed and breakfast" (127): no dish-history tool;
  web search for innkeepers' repeat-guest menu logs (inn blogs and press only); Product Hunt and Indie Hackers by web
  search (none); App Store by web search (recipe apps, none for inns).

**Revenue potential**

- **Niche buyers:** 4,364.
- **Share with this problem:** 30%, a guess. It rests on the inns above that run a gourmet breakfast with
  multi-night or returning guests; many small B&Bs serve a fixed menu. App buyers: 1,309.
- **Price:** $10 a month, a guess for a single-purpose log.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 6 | $60 | $720 |
| Medium | 2% | 26 | $260 | $3,120 |
| High | 5% | 65 | $650 | $7,800 |

The high case is unlikely: evidence is capped at 3, and gap 1's tools could add a dish log cheaply.

### Gap 3: a handover book for innsitters and relief innkeepers

**Problem:** owner-operators who take a break hand the inn to an innsitter, who needs the house rules, breakfast
routine, lock codes, vendor contacts and each in-house guest's needs in one place.

**Evidence:**

- A former innkeeper turned innsitter, 2019-05-02: the job is "Making sure all the guests' needs are met, the
  reservations are taken care of" ([FOX 13](https://www.fox13news.com/news/former-innkeeper-now-travels-the-world-as-a-temporary-innsitter)).
- BBOnline's vendor list includes an innsitting and interim-innkeeper training service
  ([BBOnline vendors](https://www.bbonline.com/pages/vendors/)).
- ResNexus has a post on an inn "survival guide"; the page rendered empty (not cited for content).

Two readable sources show the practice; no one describes the handover as a pain. Evidence caps at 3, likely 2.

**What they use today:** a binder, a shared document, or the PMS plus a phone call.

**Willingness to pay:** innsitters are paid, but nothing shows owners paying for handover software; a Google Doc
works. Critic band: 1–2.

**New entrants**

- **Count: 0 since 2024-12.** Not filling.
- **Who built them:** none found.
- **Searched:** GitHub since 2024-12-01, "innsitter" (0) and "innkeeper" (111, none for handover); web search for
  innsitting services (an agency, a news story, a vendor list); Product Hunt and Indie Hackers by web search (none).

**Revenue potential**

- **Niche buyers:** 4,364.
- **Share with this problem:** 15%, a guess. It rests on owner-operated inns that take relief help at least yearly;
  no count of innsitter users was found. App buyers: 654.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 3 | $30 | $360 |
| Medium | 2% | 13 | $130 | $1,560 |
| High | 5% | 32 | $320 | $3,840 |

The high case is unlikely: the job is occasional, and a monthly price for it is hard to justify.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://fd-website.pages.dev/bed-and-breakfast-management-software | vendor page | yes | no |
| https://www.taskade.com/app/bn-b-booking-system-zxwrtp0zkx0jf8pt | template page | yes | no |
| https://github.com/Enterprise-DNA-OS/small-hotel-for-claude-code | repo (API) | yes | no |
| https://community.mews.com/mews-pms-property-operations-83/dietary-allergies-information-2218 | vendor forum | yes | no |
| https://feedback.mews.com/forums/918232-property-operations-pms/suggestions/48880970-store-and-pull-reports-for-guest-allergies | vendor forum | no | yes (redirect to home) |
| https://community.withairbnb.com/t5/Support-with-your-bookings/Managing-varied-dietary-needs-question-for-hosts-who-provide/m-p/1474741 | forum | no | yes (redirect to index) |
| https://www.thinkreservations.com/pricing | vendor page | yes (no prices) | no |
| https://help.thinkreservations.com/en/collections/5573473-reports | vendor help | yes (titles only) | no |
| https://www.resnexus.com/pricing/ | vendor page | no (empty render) | no |
| https://www.innroad.com/pricing/ | vendor page | yes | no |
| https://www.littlehotelier.com/pricing/ | vendor page | no | yes (403) |
| https://alacer.freshdesk.com/support/solutions/articles/47001244856-dietary-requirements-and-allergies | vendor help | no (restaurant tool) | no |
| https://www.alplodging.org/ | association | no | no |
| https://www.alplodging.org/membership | association | yes (no count) | no |
| https://www.alplodging.org/lodging-professional/ | association | yes | no |
| https://verticaliq.com/product/bed-and-breakfast-inns | industry data | no | yes (403) |
| https://www.ibisworld.com/united-states/number-of-businesses/bed-breakfast-hostel-accommodations/1663/ | industry data | yes (browser) | yes (fetch empty) |
| https://poidata.io/report/bed-breakfast/united-states | industry data | no | yes (403) |
| https://www.dummies.com/article/business-careers-money/careers/hospitality-careers/running-a-bed-breakfast-for-dummies-cheat-sheet-209341 | guide | yes | no |
| https://innspireddreamer.blogspot.com/2013/11/what-do-you-serve-for-breakfast.html | operator blog | yes | no |
| https://airhostsforum.com/t/breakfast-do-you-serve-it-or-not/1590 | forum | yes | no |
| https://patch.com/california/napavalley/120-breakfast-recipes-at-the-inn-on-first | news | yes | no |
| https://bedbreakfastbusiness.transistor.fm/episodes/how-to-create-an-unforgettable-breakfast-experience-at-your-b-b-044 | podcast page | no | no |
| https://resnexus.com/suite-exchange-operations/the-benefits-of-a-survival-guide.html | vendor blog | no (empty render) | no |
| https://www.fox13news.com/news/former-innkeeper-now-travels-the-world-as-a-temporary-innsitter | news | yes | no |
| https://affordableinnservices.yolasite.com/services---financial-information.php | operator page | no | yes (403) |
| https://cabbi.com/?p=3252 | association | no | yes (cross-site redirect, not followed) |
| https://www.bbonline.com/pages/vendors/ | directory | yes | no |

**Totals:** 28 URLs; 16 gave evidence, 5 loaded without evidence, 7 refused or redirected. By type: 10 vendor pages,
vendor forums and help pages, 4 operator forum, blog and service pages, 5 association or directory pages, 3
industry-data pages, 2 news pages, 1 guide, 1 podcast page, 1 template page, 1 repo. GitHub repos were read through
the GitHub API.

**Bias note:** the only voices that name the dietary problem directly are a hotel operator and a vendor's support
staff; innkeeper voices are old blog and forum posts. ALP's member forums, Facebook innkeeper groups and Reddit
weren't read.

## 5. Reach notes

- **ALP** (Association of Lodging Professionals), formed from PAII and AIHP: dues tiers from "$30" (Digital) upward,
  shown without a clear monthly or yearly label; no member count published.
- **State B&B associations:** not checked in this pass.
- **Directories:** BBOnline lists inns and innkeeper vendors.
- **Ten in a week?** Yes. Inns publish phone numbers and email on their own sites and directory listings. Zach
  contacts them himself.

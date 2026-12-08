# Campgrounds and RV parks: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter stops the niche, but two flags matter: reselling metered electricity is
capped by state law in at least two states (gap 1), and trading a site for work hours at a for-profit park is a
wage-law question (gap 3, stopped there).

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | Owners and small builders are active: an open-source "just a database and Claude Code" park system (2026-10), single-park apps built in AI Studio and on a starter template, a free metering calculator, and a free park management tool with meter readings. | [Holiday Park for Claude Code](https://github.com/Enterprise-DNA-OS/holiday-park-for-claude-code), [pineflats](https://github.com/meltule-coder/pineflats), [Park](https://parkwith.us/pricing) |
| Funded software | 2 | Metered billing for long stays is built into CampLife, Campspot (through Wild Energy), RoverPass ($29 a month) and Park (free), and Seasonal Sites sells a seasonal-only office at $59–99. | [CampLife](https://software.camplife.com/snowbird-parks), [Campspot](https://software.campspot.com/blog/wild-energy-integration-announcement/), [RoverPass](https://software.roverpass.com/campground-reservation-software/smart-metering), [Seasonal Sites](https://seasonalsites.com/) |
| Buyers pay | 4 | Parks pay booking software minimums of $99 a month (CampLife, RoverPass) plus per-reservation fees, and Seasonal Sites prices at $59–99. No review site could be read to confirm what owners pay. | [CampLife pricing](https://software.camplife.com/pricing), [RoverPass](https://software.roverpass.com/campground-reservation-software/smart-metering) |
| Reach | 4 | ARVC says it has "nearly 3,000 members" (campgrounds and suppliers). State associations publish counts: Northeast 525 campgrounds, Texas over 350 parks, Minnesota over 300. | [Modern Campground associations](https://moderncampground.com/resources/associations/) |
| Risk | 3 | Pennsylvania caps resold electricity at the utility's residential rate, with a fine per overcharged bill; Maine allows only kWh used times the owner's own rate. Seasonal guests' names, households and RV details are personal data. | [PA PUC order](https://www.puc.pa.gov/pcdocs/1239641.docx), [Maine §313](https://legislature.maine.gov/statutes/35-a/title35-Asec313.html) |
| **Total** | **16** | The quick score was 18, so the change is **−2**: builder density (−1) and risk (−1) came in lower. Funded software, pays and reach match the quick score. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [Holiday Park for Claude Code](https://github.com/Enterprise-DNA-OS/holiday-park-for-claude-code) (repo created
  2026-10-01): an MIT-licensed park office "that is just a database and Claude Code", with long-stay billing for
  permanents and seasonals. Built by a consultancy that also sells setup and a retainer.
- [Park](https://parkwith.us/pricing): free campground software; its long-term invoicing page says owners can enter
  meter readings in bulk. Campers pay a "small service fee" on online bookings.
- [Reservety metering calculator](https://reservety.com/tools/campground-rv-parks/electricity-metering-calculator.html):
  free, no signup; start and end kWh, rate and markup give a guest bill. A lead magnet for a general rental product.
- [EKM Metering](https://www.ekmmetering.com/pages/rv-parks): sells meters and says "our software is free with no
  recurring fees".
- Single-park builds on GitHub (see gap 1's Searched list): an AI Studio app for one RV park, a reservation site for
  one Colorado campground built on a starter template, and an RV parking app for Elks lodges.

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [CampLife](https://software.camplife.com/pricing) | $3 a reservation, $99 a month minimum; Premium from $249; onboarding deposit $100–250 | Staff enter readings and it "calculates usage and adds it to the guest's bill"; remote reading through Wild Energy |
| [RoverPass](https://software.roverpass.com/campground-reservation-software/smart-metering) | $99 a month minimum (small parks); metering integration $29 a month | Wild Energy and vUtility meters |
| [Campspot](https://software.campspot.com/pricing/) | Guest-paid booking fee; no dollar figures shown | Wild Energy integration since 2024-05-29 for short and extended stays |
| [Seasonal Sites](https://seasonalsites.com/) | $59 a month up to 100 seasonal sites, $99 up to 300 | Seasonal agreements, autopay, metered electric, waitlist, renewals; runs beside a booking system |
| [Wild Energy](https://wildenergyco.com/pages/rv-parks-and-campgrounds) | No price shown ("Book an Assessment") | Smart meters with 15 booking-system integrations |
| [Firefly](https://fireflyreservations.com/blog/campground-software-comparison) | Per-reservation; no amount shown | Booking software |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Metered electric billing for seasonal and monthly sites | 3+ (filling): Seasonal Sites, Holiday Park for Claude Code, Campspot's metering integration | $20,880 |
| 2. Seasonal waitlist, renewals and deposits | 1 (Seasonal Sites) | $18,000 |
| 3. Workamper hours traded for a site | Not run: stopped by the lawyer filter | n/a |

**Niche buyers for all three gaps:** ARVC's "nearly 3,000 members", as quoted on
[Modern Campground's association directory](https://moderncampground.com/resources/associations/) (undated; arvc.org
wasn't read, and tools.arvc.org failed DNS). The count includes suppliers, so it overstates parks. Use 3,000.

### Gap 1: metered electric billing for seasonal and monthly sites

**Problem:** seasonal and monthly guests run air conditioners all season; parks either absorb the bill, split it
flat, or read each pedestal meter and bill it, and readings get disputed.

**Evidence:**

- The owner of a 14-site park, 2024-08-25: "The electricity bills are eating me up"
  ([RV LIFE forum](https://campgrounds.rvlife.com/forum/posts/91293/)).
- A former owner in the same thread, 2024-09-01: "Some renters are going to fight the readings and rates." They add,
  "It's the reason we sold our parks."
- A campground operator commenting in January 2024: "we can charge our seasonal campers monthly for the electricity
  they use" ([RVelectricity comments](https://rvelectricity.substack.com/p/update-on-my-campground-metering/comments)).
- A newsletter writer, 2023-12-11: "Many campgrounds report that their monthly electric bills are tens of thousands of
  dollars." ([RVelectricity](https://rvelectricity.substack.com/p/should-rv-parks-meter-power)).

Three operator voices in two outlets, plus a writer. No one is shown asking for software; the forum owner asks how
to monitor sites. The critic would score evidence at 4–5.

**What they use today:** pedestal meters read on foot, then entered into CampLife, Park or Campspot; smart meters
(Wild Energy, EKM) that feed the booking system; or a flat split of the park's bill. A metering vendor writes that
"walking from site to site to read meters is hardly appealing"
([Wild Energy on a KOA](https://wildenergyco.com/blogs/news/an-8-electricity-rate-hike-prompted-douglas-koa-journey-to-rethink-utility-costs)).

**Willingness to pay:** shown. RoverPass charges $29 a month for the metering integration and Seasonal Sites $59 for
the seasonal office, but CampLife and Park include meter entry, Park for free. Three or more new entrants. Critic band:
2–3.

**Legal flag (state utility rules), for Zach:** a park passing electricity to guests can be a regulated reseller.

- Pennsylvania: a 2013 PUC order (entered 2013-07-18) says a non-utility reseller's bill to a residential consumer
  may not exceed the utility's residential rate for the same usage, that a campground "may be within the
  jurisdiction of the Commission", and that each overcharged bill can carry a $100 fine as a summary offense
  ([PA PUC order](https://www.puc.pa.gov/pcdocs/1239641.docx)).
- Maine: a campground "may charge a submeter user only for kilowatt hours used", capped at kWh times the owner's
  combined rate; service may not run "for a period greater than 6 consecutive months", and the section does not
  permit resale ([Maine §313](https://legislature.maine.gov/statutes/35-a/title35-Asec313.html)).
- Vermont has campground submetering rules; the page was refused (403) and isn't cited for content.
- A former owner says "Most states don't allow you to mark up the rate you are charged"; an operator says resale is
  "not legal" in their state (forum and comments above). Reservety's free calculator has a markup field anyway.

A likely lawful design exists (bill kWh at the park's own cost, show the park's bill, no markup by default), but the
rules differ by state and Zach should treat this as a check before launch.

**New entrants**

- **Count: 3 or more since 2024-12, so filling.**
  - [Seasonal Sites](https://seasonalsites.com/) (date not shown): metered electric billing among its seasonal
    features, $59–99 a month. Builder not named on the page; goodfirms (403) wasn't read.
  - [Holiday Park for Claude Code](https://github.com/Enterprise-DNA-OS/holiday-park-for-claude-code) (2026-10-01):
    long-stay billing for seasonals, free and open source, from a consultancy.
  - [Campspot and Wild Energy](https://software.campspot.com/blog/wild-energy-integration-announcement/)
    (2024-05-29): automatic meter readings into a funded booking system.
  - Also current, dates not shown: Park's bulk meter entry, RoverPass's $29 integration, CampLife's remote reading,
    the Reservety calculator, and eTools MRC, an iPhone meter reader for a Park Billing account (found by search,
    listing not read).
- **Who built them:** funded booking vendors, a metering company, a consultancy's open-source build and one small
  company. No owner-built metering tool was found, but owners do build their own park software (below).
- **Searched:**
  - GitHub, repos created since 2024-12-01: "rv park meter" (0), "campground electric" (0), "rv park management"
    (6: [elksrvparking](https://github.com/LeoricCryotek/elksrvparking),
    [pineflats](https://github.com/meltule-coder/pineflats), a .NET course project, a Python CRM, ForgeOS),
    "campground management" (19, mostly course "YelpCamp" clones, plus Holiday Park), "campground reservation" (17,
    including [campfire-road](https://github.com/masaviation/campfire-road) for one Colorado campground and a
    Campspot MCP server), "seasonal campground" (1, a Notion template for reservations and maintenance).
  - Product Hunt and Indie Hackers by web search: no campground launches; results were directory listings.
  - Vendor comparison pages: Firefly's comparison names Campspot, CampLife, Bonfire and Newbook; Newbook's metering
    article names only itself and Wild Energy.
  - App Store by web search: eTools MRC, a general property Meter-Reader app; nothing new for parks.
  - Forums for "spreadsheet" and AI builder names: owners discuss meters on RV LIFE; pineflats is an AI Studio app.
    RV LIFE's operator board pages were refused.

**Revenue potential**

- **Niche buyers:** ARVC, about 3,000 members (see above).
- **Share with this problem:** 40%, a guess. It rests on parks with seasonal or monthly sites that meter them; parks
  for nightly stays mostly don't meter (the operator comment above). App buyers: 1,200.
- **Price:** $29 a month, RoverPass's price for the metering integration.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 6 | $174 | $2,088 |
| Medium | 2% | 24 | $696 | $8,352 |
| High | 5% | 60 | $1,740 | $20,880 |

The high case is unlikely: the parks that meter mostly already run booking software that enters readings.

### Gap 2: seasonal waitlist, renewals and deposits

**Problem:** seasonal sites turn over slowly, so parks keep waiting lists, renewal windows, deposit deadlines and
storage fees by form, phone and front desk.

**Evidence:**

- A park's [Jotform waiting list](https://form.jotform.com/211068659966066) "requires a $10 fee per year", plus a $30
  background check if a site is offered.
- A county park's [2027 seasonal page](https://huroncountyparks.com/seasonal): a $500 deposit by November 15, storage
  fees, and "There will be no exceptions for payment deadlines."
- A park's [renewal form](https://www.thewoodscampground.com/?p=218693): no renewal with an "unpaid balance on
  November 1st".
- An editor at a 36-park network, 2026-08-10: "Seasonal sites turn over slowly."
  ([RJourney](https://rjourney.com/blog/what-is-seasonal-camping/)).

All four show a practice; none calls it a pain. By the critic's rule, evidence caps at 3.

**What they use today:** Jotform and website forms, phone calls, booking-system recurring billing (CampLife,
CampManager), and Seasonal Sites, which bundles the waitlist and renewals.

**Willingness to pay:** Seasonal Sites charges $59–99, but nothing shows parks paying for a waitlist alone; forms
look adequate. Critic band: 3.

**New entrants**

- **Count: 1 since 2024-12** ([Seasonal Sites](https://seasonalsites.com/), date not shown). Not filling by the
  two-entrant rule.
- **Who built them:** one small company. Parks build their own on form builders (the Jotform forms above).
- **Searched:** GitHub since 2024-12-01, "seasonal campground" (1, a Notion template, not a waitlist) and
  "campground reservation" (17, none for seasonal waitlists); Product Hunt and Indie Hackers by web search (none);
  web search for seasonal waitlist and renewal forms (Jotform forms from several parks, park policy pages); App Store
  by web search (none).

**Revenue potential**

- **Niche buyers:** ARVC, about 3,000 members.
- **Share with this problem:** 50%, a guess. It rests on the forms and policy pages above, mostly from northern
  states; southern nightly-stay parks have fewer seasonals. App buyers: 1,500.
- **Price:** $20 a month, a guess below Seasonal Sites' $59 for a waitlist-and-renewal tool alone.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 7 | $140 | $1,680 |
| Medium | 2% | 30 | $600 | $7,200 |
| High | 5% | 75 | $1,500 | $18,000 |

The high case is unlikely: evidence is capped at 3, and free forms already do the job.

### Gap 3: workamper hours traded for a site

**Problem:** many parks staff the season with workampers who trade weekly hours for a full-hookup site; tracking
hours owed and worked is a natural ledger.

**Why it stops here:** the Workamper job board's FAQ says the site's value divided by hours "should equal or exceed
the applicable minimum wage" and that for-profit employers "should be certain that their exchange is proper and
fair" ([Workamper FAQ](https://workamper.com/faq/)). A tool that records hours paid in a site at a for-profit
business sits on a wage-and-hour question whose lawful path isn't clear to a non-lawyer. By the lab's hard filter
(nothing that needs a lawyer), this gap is stopped: no New entrants pass or revenue table. General scheduling tools
(When I Work, staff features in campground software) already cover the scheduling part.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://seasonalsites.com/ | vendor page | yes | no |
| https://www.goodfirms.co/software/seasonal-sites | review site | no | yes (403) |
| https://parkwith.us/solutions/long-term-invoicing | vendor page | yes | no |
| https://parkwith.us/pricing | vendor page | yes | no |
| https://software.camplife.com/remote-meter-reading | vendor page | yes | no |
| https://software.camplife.com/pricing | vendor page | yes | no |
| https://software.camplife.com/snowbird-parks | vendor page | yes | no |
| https://software.roverpass.com/campground-reservation-software/smart-metering | vendor page | yes | no |
| https://www.ekmmetering.com/pages/rv-parks | vendor page | yes | no |
| https://wildenergyco.com/pages/rv-parks-and-campgrounds | vendor page | yes | no |
| https://wildenergyco.com/blogs/news/why-campgrounds-need-electric-metering | vendor blog | no | no |
| https://wildenergyco.com/blogs/news/an-8-electricity-rate-hike-prompted-douglas-koa-journey-to-rethink-utility-costs | vendor blog | yes | no |
| https://www.newbook.cloud/whats-the-leading-software-for-rv-parks-with-utility-metering-and-billing-features/ | vendor blog | yes (names rivals) | no |
| https://software.campspot.com/pricing/ | vendor page | yes | no |
| https://software.campspot.com/blog/wild-energy-integration-announcement/ | vendor blog | yes | no |
| https://support.campspot.com/entering-the-first-meter-reading | vendor help | no | yes (login redirect) |
| https://fireflyreservations.com/blog/campground-software-comparison | vendor blog | yes | no |
| https://reservety.com/tools/campground-rv-parks/electricity-metering-calculator.html | vendor tool | yes | no |
| https://www.g2.com/products/park-software/discuss | review site | no | yes (403) |
| https://campgrounds.rvlife.com/forum/posts/91293/ | forum | yes | no |
| https://campgrounds.rvlife.com/forum/posts/27359/ | forum | no | yes (fetch tool policy) |
| https://campgrounds.rvlife.com/forum/threads/discussion-zone-for-rv-park-owners-or-operators.2957/page-4 | forum | no | yes (fetch tool policy) |
| https://community.goodsam.com/discussions/campgrounds/paying-for-electricity/3040164 | forum | no (no text rendered) | no |
| https://rvelectricity.substack.com/p/should-rv-parks-meter-power | newsletter | yes | no |
| https://rvelectricity.substack.com/p/update-on-my-campground-metering/comments | newsletter comments | yes | no |
| https://www.rvtravel.com/battle-brewing-between-campers-rv-parks-on-electricity-usage/ | news | no | yes (403) |
| https://www.puc.pa.gov/pcdocs/1239641.docx | regulator order | yes | no |
| https://legislature.maine.gov/statutes/35-a/title35-Asec313.html | statute | yes | no |
| https://regulations.justia.com/states/vermont/agency-30/sub-agency-000/chapter-4800/section-30-000-4800/ | regulation | no | yes (403) |
| https://tools.arvc.org/ | association | no | yes (DNS failure) |
| https://moderncampground.com/resources/associations/ | trade directory | yes | no |
| https://rjourney.com/blog/what-is-seasonal-camping/ | operator blog | yes | no |
| https://www.thewoodscampground.com/?p=218693 | operator form | yes | no |
| https://form.jotform.com/211068659966066 | operator form | yes | no |
| https://huroncountyparks.com/seasonal | operator page | yes | no |
| https://www.workamper.com/node/147 | job board | no (landing page) | no |
| https://workamper.com/faq/ | job board | yes | no |

**Totals:** 37 URLs; 27 gave evidence, 3 loaded without evidence, 7 refused or failed. By type: 20 vendor pages,
blogs and tools, 5 operator pages and forms, 4 forum pages, 2 newsletter pages, 2 review sites (both refused), 2 legal
texts plus 1 refused regulation, 2 association or trade directories, 1 news site (refused), 2 job-board pages. GitHub
repos were read through the GitHub API (READMEs of the repos named under gap 1).

**Bias note:** most metering pages are from vendors selling meters or booking software. Operator voices come from one
RV LIFE thread and one newsletter's comments; RV LIFE's owner discussion board and Good Sam's forum couldn't be read,
and Reddit wasn't read.

## 5. Reach notes

- **ARVC:** the national association, "nearly 3,000 members" including suppliers (quoted on Modern Campground's
  directory). arvc.org wasn't read in this pass.
- **State associations** with published counts: Northeast Campground Association (525 campgrounds), Texas
  Association of Campground Owners (over 350 parks), Minnesota Resort & Campground Association (over 300), Indiana
  (over 75). About 15 more state associations are listed without counts
  ([directory](https://moderncampground.com/resources/associations/)).
- **Trade media:** Modern Campground runs the MC Fireside Chats podcast; Woodall's Campground Management is the trade
  magazine (not read).
- **Ten in a week?** Yes. Parks publish phone numbers and contact forms, and state association sites list members.
  Zach contacts them himself.

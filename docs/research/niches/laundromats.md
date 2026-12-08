# Laundromats: sourced niche score

Baseline pass, 2026-12-07. Web search, web fetch and the GitHub API only, no Reddit and no browser. Every quote below
was read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies: no lawyer is needed to launch, no money moves
between users (customer refunds and card systems stay in the owner's payment tools), nothing gambling-like, not
financial services.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | Two individuals built laundromat maintenance apps in 2026 ("Maintenance Pro" with an attendant view and maintenance requests; "Laundromat Fleet Pro" with sites, machines and maintenance manuals). Free form templates exist for the same job. | [laundromat-maintenance](https://github.com/Sillytomato2345/laundromat-maintenance), [Laundromat-Backups](https://github.com/michaelfordejr/Laundromat-Backups), [Paperform](https://paperform.com/templates/commercial-laundromat-machine-maintenance-tracker) |
| Funded software | 3 | Cents ($89–599) sends maintenance and reboot alerts but lists no repair log; UpKeep sells a laundromat CMMS from $24 a user; Laundry Boss charges $4 a machine. The gap is a repair history for stores whose machines aren't networked. | [Cents](https://www.trycents.com/pricing-by-product), [UpKeep](https://upkeep.com/solutions/laundromats/), [Laundry Boss](https://sourceforge.net/software/product/Laundry-Boss/) |
| Buyers pay | 4 | Store owners pay for management systems at $89 a month and up, and payment apps; no owner was read naming a maintenance-tool price. | [Cents](https://www.trycents.com/pricing-by-product), [PayRange blog](https://payrange.com/unattended-laundromat-blog/) |
| Reach | 4 | 17,570 laundromat businesses (IBISWorld, 2026); the Coin Laundry Association; an owner-run podcast with transcripts; American Coin-Op magazine. Storefronts are easy to find. | [IBISWorld](https://www.ibisworld.com/united-states/number-of-businesses/laundromats/1729/), [Laundromat Resource](https://www.laundromatresource.com/show188/) |
| Risk | 5 | Machine and repair data only; no customer data needed. | |
| **Total** | **19** | Same as the quick score (**0**): builder density came in lower (−1, two new builds) and funded software higher (+1, no repair log in the main tools). | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [Paperform template](https://paperform.com/templates/commercial-laundromat-machine-maintenance-tracker): a free form
  for machine ID, issue type, parts replaced, technician notes and follow-up schedules.
- [Jotform Washer App](https://www.jotform.com/app-templates/washer-app): a no-code template to "collect washer service
  requests, track machine status, and maintain service logs" (4 clones shown).
- Two GitHub builds from 2026 (see Gap 1).

**Funded industry software** (prices read from pricing pages unless marked):

| Product | Price | Fit |
|---|---|---|
| [Cents](https://www.trycents.com/pricing-by-product) | Self-serve Starter $89, Growth $249, Ultimate $399; All-in-One $149–599 a month; hardware $2,000–3,500 | Live machine diagnostics and "instant maintenance and reboot alerts"; no repair log listed |
| [UpKeep](https://upkeep.com/pricing) | Essential $24, Premium $55 a user a month; implementation $500–5,000 | General CMMS with a [laundromat page](https://upkeep.com/solutions/laundromats/): QR fault reports, cycle-count PMs, machine history |
| [Laundry Boss](https://sourceforge.net/software/product/Laundry-Boss/) | "$4 per month per machine" (directory listing) | Payments and dashboard with "alerts for maintenance needs" |
| [CleanCloud](https://cleancloudapp.com/pricing) | Prices not in fetched text | Pickup and delivery, POS; its laundromat page returned 404 |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Machine downtime and repair log | 2 individual builds: filling | $47,340 |
| 2. Preventive maintenance by machine and cycle count | 0 laundromat-specific (UpKeep is general) | $31,500 |
| 3. Customer and attendant fault reports at the machine | 1 (one of Gap 1's builds has a request form) | $15,720 |

**Niche buyers for all three gaps:** IBISWorld: "There is 17,570 Laundromats in the US businesses as of 2026"
([IBISWorld](https://www.ibisworld.com/united-states/number-of-businesses/laundromats/1729/)). The Coin Laundry
Association's committee estimated 29,000 retail self-service laundries in 2014
([American Coin-Op, 2014-04-09](https://americancoinop.com/node/68372)); it is twelve years old and uses a wider
definition. Use 17,570. It counts businesses, and an owner with several stores is one buyer.

### Gap 1: a machine downtime and repair log

**Problem:** washers and dryers break every week. Owners lose track of which machine had which repair, what parts cost
and how long it sat out of order, so they can't spot a lemon or argue warranty.

**Evidence:**

- The owner-host of a laundromat podcast, on the repair tech's paper ticket: "I promptly lose that immediately and now
  have no record" ([Laundromat Resource, show 188](https://www.laundromatresource.com/show188/), page modified
  2025-07-21).
- An American Coin-Op columnist on fixing equipment: "I strongly recommend keeping a repair log"
  ([American Coin-Op, 2024-08-27](https://americancoinop.com/node/129598)). The column describes a per-machine log of
  date, part, cost and reason.
- An industry consultant on the same podcast, on repairs: "you can't have that equipment fixed in a reasonable amount
  of time" ([show 240](https://www.laundromatresource.com/show240/), page modified 2026-02-23).
- A store owner who co-owns a repair company keeps records "by machine, by store" (show 188), and the show notes say
  that company offers "a CRM system where all the maintenance and repair records are logged".

Two outlets (one podcast, one trade magazine), with an owner describing the pain in their own words. No one was read
asking for software. Evidence: 5 by the anchors, capped at 5 because only the problem is shown.

**What they use today:** paper tickets, the repair company's own records, Cents alerts (networked machines only),
UpKeep, free form templates, and two owners' own builds.

**Willingness to pay:** medium. UpKeep's $24 a user and Laundry Boss's $4 a machine are close substitutes at prices
that fit. A guess of $15 a month. Critic band: 4–5, held back by the two new entrants and free templates.

**New entrants**

- **Count: 2 since 2024-12, so filling.**
  - [Maintenance Pro](https://github.com/Sillytomato2345/laundromat-maintenance) (repo created 2026-01-07, last push
    2026-02-14, individual): a single-page app with a machine grid by row and column, a "Dashboard - Attendant View",
    "Need maintenance?" and "Submit maintenance request". Title shows "Sprint 3 Complete". Who built it isn't stated.
  - [Laundromat Fleet Pro](https://github.com/michaelfordejr/Laundromat-Backups) (repo created 2026-09-09,
    individual): a backup of a multi-site app with sites, machines, inventory, team, reports and PM guides from the
    equipment maker's site per machine; its sample data names real-looking store sites, which suggests an owner with
    several stores. Not stated.
  - Not counted: [laundromatresource/dashboard](https://github.com/laundromatresource/dashboard) (2025-06-05), a
    "Laundromat Owner Dashboard" with no README, by an account sharing the podcast's name (contents not read).
- **Who built them:** individuals, likely owners or someone working for one; neither page says so.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "laundromat" (567: games, consumer laundry-room tools, site selection, a
    card-security toolkit), "laundromat maintenance" (3: the two builds above and a vending site), "laundry machine
    repair" (3: appliance repair sites), "laundromat owner" (6: the dashboard, a lending story, prototypes),
    "washer downtime" (0).
  - Product Hunt by web search: laundry POS and pickup tools (LaundryGrow, Caramel, Ezer Laundry), a deal aggregator;
    none for repair logs. Search results only, not read.
  - "Cents alternatives" was not searched; the Cents, UpKeep and Laundry Boss pages were read.
  - App Store by web search: EquipMate (Nextek Systems, free, general equipment maintenance, no laundromat mention;
    oldest visible version 2024-09-19); payment apps for chains. Google Play not searched.
  - Trade forums: Laundromat Resource transcripts and American Coin-Op columns (above). PlanetLaundry articles
    redirected to an association landing page and weren't read.

**Revenue potential**

- **Niche buyers:** 17,570 laundromat businesses (IBISWorld, 2026).
- **Share with this problem:** 30%, a guess. Every store repairs machines; it rests on owners without networked
  machines or a CMMS, and on owners of one to three stores who handle repairs themselves. App buyers: 5,271.
- **Price:** $15 a month, between Laundry Boss's $4 a machine and UpKeep's $24 a user.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 26 | $390 | $4,680 |
| Medium | 2% | 105 | $1,575 | $18,900 |
| High | 5% | 263 | $3,945 | $47,340 |

The base is a census count, not a reachable list, and two owners already built their own; the high case is the upper
edge.

### Gap 2: preventive maintenance by machine and cycle count

**Problem:** belts, seals and lint screens need service on a schedule set by use. Owners forget, and machines fail
during the busy weekend.

**Evidence:**

- A distribution company's president, quoted by American Coin-Op's editor: "Logging maintenance issues is important
  because it helps better understand" ([American Coin-Op, 2022-06-16](https://americancoinop.com/node/121946)).
- The same series: "Management software can immediately notify an operator of critical errors" and can "send
  reminders that maintenance is due" ([2022-06-14](https://americancoinop.com/node/121941)).
- A distributor: "A good preventative maintenance program maximizes efficiency and minimizes machine downtime"
  ([2022-06-09](https://americancoinop.com/node/121891)).

Equipment distributors (who sell service) in one trade magazine. Evidence caps at 3.

**What they use today:** UpKeep's cycle-count PMs, Cents alerts, paper checklists.

**Willingness to pay:** medium; UpKeep sells it. A guess of $15 a month. Critic band: 4.

**New entrants**

- **Count: 0 laundromat-specific since 2024-12.** Laundromat Fleet Pro (Gap 1) stores PM guides per machine.
- **Who built them:** UpKeep, a general CMMS company, has a laundromat page (date not shown).
- **Searched:** as for Gap 1.

**Revenue potential**

- **Niche buyers:** 17,570 (IBISWorld, 2026).
- **Share with this problem:** 20%, a guess: owners who service machines themselves. App buyers: 3,514.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 17 | $255 | $3,060 |
| Medium | 2% | 70 | $1,050 | $12,600 |
| High | 5% | 175 | $2,625 | $31,500 |

Gaps 1 and 2 would likely be one app; the tables are not additive.

### Gap 3: customer and attendant fault reports at the machine

**Problem:** customers find a broken machine before the owner does, especially in unattended stores. A QR code on the
machine would let them report it and let the owner mark it out of order.

**Evidence:**

- UpKeep's laundromat page: "An out-of-order machine earns nothing and annoys everyone."
  ([UpKeep](https://upkeep.com/solutions/laundromats/)); it sells QR fault reporting.
- A payment vendor's blog, told as an owner's story: "Dryer 10 had gone out of order shortly after starting."
  ([PayRange, 2024-11-11](https://payrange.com/unattended-laundromat-blog/)).
- Jotform's Washer App template collects washer service requests
  ([Jotform](https://www.jotform.com/app-templates/washer-app)).

All vendors. Evidence caps at 3.

**What they use today:** UpKeep QR codes, payment-app transaction reports, phone calls and signs.

**Willingness to pay:** low as a separate tool; a feature of Gap 1. A guess of $10 a month. Critic band: 3.

**New entrants**

- **Count: 1 since 2024-12, not filling.** Maintenance Pro (Gap 1) has a "Submit maintenance request" form in an
  attendant view.
- **Who built them:** an individual.
- **Searched:** as for Gap 1.

**Revenue potential**

- **Niche buyers:** 17,570 (IBISWorld, 2026).
- **Share with this problem:** 15%, a guess: unattended or lightly staffed stores. App buyers: 2,635.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 13 | $130 | $1,560 |
| Medium | 2% | 52 | $520 | $6,240 |
| High | 5% | 131 | $1,310 | $15,720 |

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.laundromatresource.com/show188/ | podcast transcript (owner-hosted) | yes | no |
| https://www.laundromatresource.com/show240/ | podcast transcript (owner-hosted) | yes | no |
| https://upkeep.com/solutions/laundromats/ | vendor page | yes | no |
| https://upkeep.com/pricing | vendor page | yes | no |
| https://paperform.com/templates/commercial-laundromat-machine-maintenance-tracker | vendor page (template) | yes | no |
| https://www.jotform.com/app-templates/washer-app | vendor page (template) | yes | no |
| https://www.trycents.com/pricing-by-product | vendor page | yes | no |
| https://planetlaundry.com/?p=11121 | trade magazine | no | yes (redirect to association landing page) |
| https://planetlaundry.com/?p=11167 | trade magazine | no | yes (same) |
| https://americancoinop.com/node/121891 | trade magazine (2022) | yes | no |
| https://americancoinop.com/node/121941 | trade magazine (2022) | yes | no |
| https://americancoinop.com/node/121946 | trade magazine (2022) | yes | no |
| https://americancoinop.com/node/129598 | trade magazine (2024) | yes | no |
| https://americancoinop.com/node/68372 | trade magazine (2014) | yes | no |
| https://cleaner-and-launderer.com/coin-laundry-association-committee-releases-laundry-census-number/ | trade magazine | no | yes (404) |
| https://payrange.com/unattended-laundromat-blog/ | vendor page | yes | no |
| https://sourceforge.net/software/product/Laundry-Boss/ | directory | yes | no |
| https://cleancloudapp.com/pricing | vendor page | no (no prices in text) | no |
| https://cleancloudapp.com/laundromat-software and /laundromat | vendor page | no | yes (404) |
| https://www.ibisworld.com/united-states/number-of-businesses/laundromats/1729/ | market data | yes | no |
| https://apps.apple.com/fi/app/get-equipmate/id6499347013 | app listing | yes | no |
| GitHub repos linked above | repo | yes | no |

**Totals:** 21 URLs plus GitHub; 15 gave evidence, 1 loaded without evidence, 5 refused. By type: 9 vendor or template
pages, 8 trade magazine pages, 2 podcast transcripts, 1 directory, 1 market-data page, 1 app listing.

**Bias note:** the operator voices come from one owner-run podcast and one trade magazine
whose maintenance series quotes equipment distributors, who sell service. Owner forums (Laundromat Resource's
community, Facebook groups) and Reddit weren't read.

## 5. Reach notes

- **Coin Laundry Association:** the trade association (2014 survey cited by American Coin-Op); membership count not
  found.
- **Laundromat Resource:** an owner-run podcast with full transcripts and an owner community.
- **American Coin-Op:** a trade magazine with operator columnists.
- **Storefronts:** every store is a public local business, often with the owner's number on the door.
- **Ten in a week?** Yes, by visiting or calling local stores.

## Deep check (2026-12-08)

A second pass on Gap 1, the machine downtime and repair log: web search, web fetch and the GitHub results from the
baseline. No Reddit, no accounts, no downloads, nobody contacted. Every page cited below was read; vendor pages are
marketing.

**Verdict: drop.** What decided it: at least four products now sell this exact job to laundromat owners, and the
cheapest, built by an operator, costs $5 a month per store. The gap the baseline saw (a repair history for stores
without networked machines) has been filled in 2026 by tools built for it, and POS vendors now bundle it free.

### What changed

| Item | Baseline (2026-12-07) | Deep check |
|---|---|---|
| Dedicated repair-log products | none found; 2 GitHub builds | 2 more sold for this job: PocketTrack, LaundryManagerPro |
| Repair tracking inside laundromat POS | not seen | Wash-Dry-Fold POS, Gorilla POS, Deelo |
| Cheapest close substitute | Laundry Boss $4 a machine (not built for the job) | PocketTrack $5 a month per store |
| Operator voices for the problem | 1 owner (podcast), 1 columnist | +1 columnist (2018); still nobody asking for software |
| Evidence score | 5 (problem only) | 5 (problem only) |
| Willingness to pay band | 4–5 | 1–2 (cheap tools built for this buyer and job) |
| High case, yearly | $47,340 at $15 | $31,560 at $10 |

### 1. Demand evidence

**(a) The problem exists.** Shown, as before:

- An American Coin-Op columnist, 2018, under the heading "Keep a repair record": "keep a logbook of every repair",
  with a page per machine in a spiral notebook ([American Coin-Op, 2018-09-18](https://americancoinop.com/node/83634)).
  A second column by a different writer from the 2024 one in the baseline, but it is advice, not a complaint: a
  practice, not a pain.
- The baseline's owner-host quote (show 188) and 2024 column stand. A 2026 episode with a technician who also owns
  stores ([show 251](https://www.laundromatresource.com/?p=75571), page modified 2026-06-24) says owners should
  understand basic maintenance; no passage on logs or records was found in the part read.

**(b) People look for or build a fix.** Shown, and this is what changed:

- An operator-built product: PocketTrack says it was "Built by a laundromat operator, for laundromat operators"
  ([PocketTrack](https://www.pockettrack.app/)).
- A multi-store owner who builds software (show 255, page modified 2026-08-12): "that's what I did to build the
  software myself" ([show 255](https://www.laundromatresource.com/show255)). His tools are for inventory, scheduling
  and customer messages, not repairs.
- The two 2026 GitHub builds from the baseline.

No owner was read asking for a repair log in their own words. Reddit, Facebook groups and the Laundromat Resource
community weren't read.

**(c) Someone pays.** Not shown. PocketTrack, LaundryManagerPro and the POS vendors list no customer counts for repair
tracking. Wash-Dry-Fold POS claims 1,300 systems since 2016, with repair tracking bundled, not sold alone.

Evidence stays at 5: the problem is clear, nobody in the buyer group is shown asking for software.

### 2. Competition

**Built for this job (laundromat repair or downtime log):**

| Product | Maker as stated | Price as stated | Fit | First seen |
|---|---|---|---|---|
| [PocketTrack](https://www.pockettrack.app/) | PocketTrack LLC, "built by a laundromat operator" | $5 a month per store, billed yearly; first 90 days free | Machine status, downtime timer, event history, customer kiosk to flag a broken machine | date not shown (© 2026) |
| [LaundryManagerPro](https://www.laundrymanagerpro.com/pricing) | Northstar Logic Group LLC | $20 a month per store, no setup fee | Repair tracking "at its core", QR sticker per machine, no-login vendor links, downtime cost, weekly digest | date not shown (© 2026) |
| [Wash-Dry-Fold POS](https://www.washdryfoldpos.com/features-list/laundromat-machine-repair-tracking/) | US company, since 2016 | not shown; repair tracking included, "no maintenance add-on" | Repair tickets by machine number, status, email alerts, history per machine | feature date not shown |
| [Gorilla POS](https://www.gorillapos.com/blog/best-laundromat-software) | Gorilla POS | not shown | Staff log repair tickets from the floor with photos | blog post 2026-07-25 |
| [Deelo](https://www.deelo.ai/blog/best-laundromat-software-2026) | Deelo.ai | from $19 a seat a month | Machine reports become work orders; mean time to repair per machine | guide 2026-05-06 |

Wash-Dry-Fold POS's own page names the gap the baseline described: "The log book only works if everyone writes in
it." First-seen dates couldn't be checked: the Wayback Machine refused the fetch tool, and the dates above are the
pages' own.

**Machine makers' and payment systems' tools:** a comparison page lists Alliance Insights (Speed Queen, Huebsch),
DexterLive, Laundroworks and Cents as full monitoring, and CCI's FasCard with out-of-service alerts
([Laundromat Software, 2026](https://laundromatsoftware.com/machine-controls/)). These report faults and usage on
networked machines; none was read describing a repair log with parts and cost. Electrolux's and Continental's own apps
weren't found or read.

**General CMMS:** UpKeep has a laundromat page (baseline). QuipAssist has a laundromat guide with cycle-based PM and
repair-history analysis ([QuipAssist](https://quipassist.com/equipment-maintenance-for-commercial-laundromats/)).
No MaintainX or Limble laundromat customer page was found by search.

**New entrants (re-run)**

- **Count: 2 confirmed since 2024-12 (the GitHub builds), plus 2 dedicated products with no date shown (PocketTrack,
  LaundryManagerPro).** Gorilla POS and Deelo market the feature in 2026 posts but are wider tools, so they aren't
  counted. Either way: filling.
- **Who built them:** two individuals (GitHub), one operator's company (PocketTrack), one LLC (LaundryManagerPro).
- **Searched, beyond the baseline:**
  - Web search: "laundromat maintenance tracking app for owners 2026" (PocketTrack, LaundryManagerPro, Wash-Dry-Fold
    POS, Deelo, KioSoft, listicles), "laundromat repair tracking software per machine history downtime" (Gorilla POS,
    Neurobird, QuipAssist, Laundromat Software comparison), "laundromat maintenance app App Store" (payment apps,
    EquipMate, no owner repair app), AI-builder terms with "laundromat" and "I built" (Taskade templates, no laundromat
    repair build), "MaintainX OR Limble laundromat" (none).
  - Read: the pages in the table, the Deelo and Gorilla POS guides, and the Laundromat Software comparison.
  - Refused or failed: Neurobird's coin-laundry page (410 Gone), the Wayback Machine (fetch refused).
  - Not searched again: Google Play reviews, Product Hunt and Indie Hackers (only the baseline's search).

**Can a newcomer still win?** Not with this gap as framed. An owner can buy a tool built for exactly this at $5 a
month from someone who runs laundromats, or get it free inside a POS. A $10–15 app from the lab would be later,
dearer and with no industry voice. The one opening the reading suggests is the other side of the repair: the repair
companies that serve many stores (show 188's guest co-owns one and runs his own records system). That is a different
buyer with no evidence gathered, so it would need its own scout pass, not this brief.

### 3. Buyer count and price

- **Count:** IBISWorld 17,570 businesses (baseline, read). The Coin Laundry Association's
  [industry overview](https://laundryassociation.org/for-investors/industry-overview/) says about 29,500 coin
  laundries, with no date or method given. Census County Business Patterns (NAICS 812310) wasn't read: the Census API
  needs a key. Use 17,570; the association figure counts stores, not owners.
- **Share with the problem:** 30% stays a guess. It is lower in practice now: owners on Wash-Dry-Fold POS, Gorilla
  POS, Cents or networked machines already have a log or alerts.
- **Price:** what owners pay, from pages read: PocketTrack $5 per store, LaundryManagerPro $20 per store, Deelo $19
  a seat, UpKeep $24 a user, Laundry Boss $4 a machine, Cents $89 and up. The baseline's $15 sits above the closest
  match. Revised to $10, and that assumes the lab could even get the store-owner's attention against $5.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 26 | $260 | $3,120 |
| Medium | 2% | 105 | $1,050 | $12,600 |
| High | 5% | 263 | $2,630 | $31,560 |

App buyers 5,271 (17,570 × 30%), as before. At PocketTrack's $5 the high case is $15,780. The high case is not
credible with two dedicated rivals and POS bundles.

### 4. Reach

Ten owners in a week is still easy and doesn't change the verdict: local stores by phone or visit (every store is
listed on maps with a number); the Coin Laundry Association; Laundromat Resource's owner community; American Coin-Op's
operator columnists. None of these was contacted.

### 5. Verdict

**Drop Gap 1.** Evidence 5 (problem only); willingness to pay 1–2 under the critic rubric, because tools built for
this buyer and this job are sold at $5–20 a store and bundled free in POS systems. The sum is under the 8 a test
needs. No scout brief was written. Gaps 2 and 3 fall with it: both are features of the products above. If laundromats
stay on the list, the next pass should scout repair companies that serve laundromats, not owners.

### Deep check sources

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://americancoinop.com/node/83634 | trade magazine (2018) | yes | no |
| https://www.laundromatresource.com/?p=75571 | podcast transcript (show 251) | no (nothing on logs in part read) | no |
| https://www.laundromatresource.com/show255 | podcast transcript | yes (owner builds own software) | no |
| https://www.pockettrack.app/ | vendor page | yes | no |
| https://www.laundrymanagerpro.com/ and /pricing, /about | vendor page | yes | no |
| https://www.washdryfoldpos.com/features-list/laundromat-machine-repair-tracking/ | vendor page | yes | no |
| https://www.washdryfoldpos.com/pricing | vendor page | no | yes (404) |
| https://www.gorillapos.com/blog/best-laundromat-software | vendor blog (2026-07-25) | yes | no |
| https://www.deelo.ai/blog/best-laundromat-software-2026 | vendor blog (2026-05-06) | yes | no |
| https://quipassist.com/equipment-maintenance-for-commercial-laundromats/ | vendor page | yes | no |
| https://laundromatsoftware.com/machine-controls/ | comparison page (2026) | yes | no |
| https://neurobird.com/coinlaundry/ | vendor page | no | yes (410) |
| https://laundryassociation.org/for-investors/industry-overview/ | association page | yes | no |
| https://api.census.gov/data/2022/cbp | government data | no | yes (key required) |
| web.archive.org CDX | archive | no | yes (fetch refused) |

**Bias note:** the new evidence is mostly vendor pages, which show supply, not demand. They count here as competition,
which is what decided the verdict; none is used as evidence that owners want the tool.

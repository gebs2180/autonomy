# Small engine and mower repair: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter applies to the shop-queue job. One candidate gap (unclaimed equipment)
touches state abandonment and mechanic's-lien law, so it is kept to reminders only (see Gap 2).

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | Small builders are already here: a shop's own "production" shop manager on GitHub (2026), a free offline shop program for small engine shops (2026), a ticket-status repo (2025) and at least two solo-developer App Store apps naming small engine shops. | [S&M shop manager](https://github.com/sandmsmallengine-glitch/sm-shop-manager), [WrenchDesk](https://github.com/Elver-puffin-skewer/wrenchdesk-releases), [Engine Repair Scheduler](https://apps.apple.com/ca/app/engine-repair-scheduler/id6755795781) |
| Funded software | 2 | General repair-shop software sells to these shops with SMS built in: RepairShopr ($89.99–189.99), Orderry ($39 hobby, $69+), RO App (€9–129), RepairDesk ($99–149). Contractor+ and RepairDesk both published small-engine pages in 2026. | [RepairShopr](https://www.repairshopr.com/pricing), [Orderry](https://orderry.com/pricing/), [RO App](https://roapp.io/pricing/), [RepairDesk](https://www.repairdesk.co/pricing/) |
| Buyers pay | 3 | Vendors show small engine shops as paying customers (a co-owner moved off "notebooks and loose notes" to RO App), but no operator states what they pay, and the free and one-time-purchase options above are adequate for a solo shop. | [Meléndez story](https://roapp.io/blog/how-melendez-small-motor-repair-took-control-of-their-workflow/) |
| Reach | 3 | No association with a public directory: EETC is a technician-training body, and its dealer membership wasn't readable. Shops are local and findable through brand dealer locators and their own sites. The only national count found is old (4,386 outdoor power equipment stores, 2002). | [Gale / Census](https://encyclopedia.com/manufacturing/news-wires-white-papers-and-books/naics-444210-outdoor-power-equipment-stores) |
| Risk | 4 | Customer names, phones and equipment serials only. Texting customers needs consent and carrier registration. Abandonment and lien notices are state law and stay out of the product. | [DBSE storage policy](https://sites.google.com/view/dbseindyllc/storage-policy) |
| **Total** | **14** | The quick score was 19, so the change is **−5**: builder density (−2) and funded software (−1) came in lower because the New entrants pass found owner-built and solo-built tools and vendors with SMS already in the plan; reach (−1) and risk (−1) were lower too. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer):

- [WrenchDesk](https://github.com/Elver-puffin-skewer/wrenchdesk-releases) (repo created 2026-10-12): a free Windows
  program for small engine shops: customers, equipment, estimates, repair history, "parts on order" and daily takings.
  "It replaces the notebook," per its README. No subscription; no SMS mentioned.
- [S&M Small Engine Repair shop manager](https://github.com/sandmsmallengine-glitch/sm-shop-manager) (repo created
  2026-09-26): a one-line README, "Shop Manager production web application", on an account named for the shop. An
  owner-built tool by every sign, though the README doesn't say who wrote it.
- [SMR Ticket System](https://github.com/Pablo-Lopez33/SMR-Ticket-System) (repo created 2025-07-16): check-in with
  model and serial, statuses "In Progress", "Waiting for parts", "Closed", and a status lookup.
- [Engine Repair Scheduler](https://apps.apple.com/ca/app/engine-repair-scheduler/id6755795781) (© 2025, individual
  developer, free): a job tracker "for repair shops, technicians, and hobby mechanics".
- [RepairSlip Pro](https://apps.apple.com/za/app/repairslip-pro/id6772714588) (© 2026, first version "28 May" with no
  year, individual developer): tickets and signed PDF invoices "for mobile mechanics, small-engine shops".

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [RepairShopr](https://www.repairshopr.com/pricing) | $89.99 / $179.99 / $189.99 (annual: $74.99 / $164.99 / $174.99); the page doesn't say "per month" | General repair shops; has a [small engine page](https://www.repairshopr.com/small-engine-repair-shops); SMS allowance on every plan |
| [Orderry](https://orderry.com/pricing/) | Hobby $39 a month; Startup from $69, Business from $99, Enterprise from $199 | Has a [small engine page](https://orderry.com/small-engine-repair-shop-software); SMS on Startup and up |
| [RO App](https://roapp.io/pricing/) | €9–129 a month (ex. VAT); Enterprise from €899 | Small engine marketing; SMS and email on all plans |
| [RepairDesk](https://www.repairdesk.co/pricing/) | $99 or $149 a month ($79 / $119 billed annually) | Published a [mower shop guide](https://blog.repairdesk.co/2026/05/08/the-complete-guide-to-mower-small-engine-repair-shop-software/) on 2026-05-08 |
| [Contractor+](https://contractorplus.app/small-engine-repair-shop-software) | "Get started FREE"; no price on the small engine page; pricing page not read | Small engine landing page with repair status and photos; blog posts on SMS status updates (2026) |
| [Windward](https://www.windwardsoftware.com/business-types/outdoor-power-equipment) | No price shown | POS, inventory and accounting for outdoor power equipment dealers |
| [RepairStorm](https://www.repairstorm.com/) | No price (demo only); footer © 2016–2021 | Small engine and screen shops; automated emails |

The dealer-management systems (Windward, Ideal, DX1) are for dealers who sell equipment. The solo service shop is the
one served by general repair-shop software or a notebook.

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`); tractorbynet.com (402) and lawnmowerforum.com (403) refused, so no owner
forum was read.

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Spring queue with status and pickup texts | 4 (filling) | $32,700 |
| 2. Reminders for finished units nobody picks up | 1 (general repair shops) | $7,800 |
| 3. Parts on order per ticket, with an ETA for the customer | 2 (filling) | $10,440 |

**Niche buyers for all three gaps:** 4,386 outdoor power equipment store establishments in the 2002 Economic Census,
per [Gale's table](https://encyclopedia.com/manufacturing/news-wires-white-papers-and-books/naics-444210-outdoor-power-equipment-stores)
(later years there are projections). This is old and counts stores, not the service-only shops under NAICS 811411,
whose count wasn't read (the Census API needs a key, which is an account). Use 4,386 and treat it as rough. A
directory count (BBB) didn't render a total.

### Gap 1: a spring queue with status and pickup texts

**Problem:** in spring, shops get two to four weeks behind, and customers phone to ask whether their mower is ready,
which pulls the technician off the bench.

**Evidence:**

- A trade magazine on the spring rush: "an influx of status-check phone calls" interrupts the shop
  ([OPE+, 2026-03-19](https://ope-plus.com/2026/03/19/the-spring-rush-turning-seasonal-stress-into-a-strategic-win/26105/)).
  It quotes EETC's executive director: "When customers understand expectations upfront, frustration is reduced".
- An Edmonton shop's blog: pre-season waits of "a few days" become "two or three weeks" at peak
  ([Lawnmower Hospital, 2026-03-20](https://lawnmowerhosp.com/blog/2026/03/62/admin)).
- A repair-software vendor's mower guide: "Customers call all day to check status."
  ([RepairDesk, 2026-05-08](https://blog.repairdesk.co/2026/05/08/the-complete-guide-to-mower-small-engine-repair-shop-software/)).
  Vendor content; it also quotes an owner: "I need to do something."
- A vendor story about a three-bay shop: customers ask "Is my mower done yet?"
  ([Contractor+, 2026-06-16](https://contractorplus.app/blog/how-a-small-engine-shop-cut-customer-wait-time-by-41)).
  The shop is named only "Rick's"; it can't be verified.

One trade article, one shop and two vendors. No owner forum could be read. The critic would score evidence at 3–4:
the problem is shown, but two of four sources sell the fix.

**What they use today:** paper tickets and phone calls; a minority on RepairShopr, Orderry, RO App or RepairDesk, all
of which text customers.

**Willingness to pay:** $20–30 a month for a narrow tool, under Orderry's $39 hobby plan. The free WrenchDesk and the
general tools with SMS included cap it. Critic band: 3–4.

**New entrants**

- **Count: 4 since 2024-12, so the gap is filling** (shop queue and status; none of the four free builds mentions SMS).
  - [S&M shop manager](https://github.com/sandmsmallengine-glitch/sm-shop-manager) (2026-09-26): owner-built by every
    sign (account named for the shop, "production" app).
  - [WrenchDesk](https://github.com/Elver-puffin-skewer/wrenchdesk-releases) (2026-10-12): free, offline, for small
    engine shops.
  - [SMR Ticket System](https://github.com/Pablo-Lopez33/SMR-Ticket-System) (2025-07-16): statuses and a lookup.
  - [Engine Repair Scheduler](https://apps.apple.com/ca/app/engine-repair-scheduler/id6755795781) (© 2025, no version
    date shown): job status for small engine work.
  - Not counted: Contractor+ (company) added small-engine SMS marketing in 2026; its first-seen date for this buyer is
    the buyer's guide of [2026-05-25](https://contractorplus.app/blog/small-engine-repair-software-buyers-guide-11-features-for-drop-off-shops).
    [RepairSlip Pro](https://apps.apple.com/za/app/repairslip-pro/id6772714588) does tickets, not a queue.
    [WaitLess](https://github.com/muhmedkais/queueless) (2026-10-12) is a walk-in queue with SMS for salons and repair
    shops, not drop-off repairs.
- **Who built them:** one shop owner (likely), individual developers, and two funded vendors moving into the niche.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "small engine repair" (46; mostly shop websites), "small engine shop" (31;
    the three tools above), "mower repair" (11; websites and robot-mower guides), "mower service tracker" (1; robotic
    mower installs), "repair queue sms" (1: WaitLess), "outdoor power equipment" (11; none for this job).
  - Product Hunt and Indie Hackers by web search: nothing for small engine shops.
  - "Alternatives" pages: roundups (ZipDo, WifiTalents, Gitnux) name RepairShopr, Shopmonkey, Kickserv and Repair-CRM;
    not read, as they are affiliate lists.
  - App Store by web search: Engine Repair Scheduler, RepairSlip Pro, Side Wrench (auto), Zervaz (general). No reviews
    on any. Google Play: not searched separately.
  - Forums for "I built", "spreadsheet", ChatGPT, Claude, Lovable: tractorbynet.com (402) and lawnmowerforum.com (403)
    refused. No AI-builder post found.

**Revenue potential**

- **Niche buyers:** 4,386 (2002 Census store count, above).
- **Share with this problem:** 50%, a guess. Every seasonal shop gets the spring rush (three sources), but shops
  already on RepairShopr, Orderry or RO App have texts. App buyers: 2,193.
- **Price:** $25 a month, a guess between Shelvdon's planned C$29 basic plan for general repair shops
  ([pricing](https://www.shelvdon.com/pricing)) and Orderry's $39 hobby plan.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 10 | $250 | $3,000 |
| Medium | 2% | 43 | $1,075 | $12,900 |
| High | 5% | 109 | $2,725 | $32,700 |

The high case is unlikely: four new free or owner builds in 18 months, plus vendors with SMS included, compete for the
same shops.

### Gap 2: reminders for finished units nobody picks up

**Problem:** finished mowers sit on the shelf for weeks; shops post storage fees and abandonment deadlines to clear
space.

**Evidence:**

- A North Carolina shop's FAQ: "there will be a storage fee applied at a compounded rate"
  ([Mowtown on Thumbtack](https://www.thumbtack.com/nc/monroe/lawn-mower-repairs/mowtown/service/360133473692008450?page=3),
  reviews from 2019).
- An Ohio shop: "After the 7 days a $3 per day storage fee will be charged."
  ([Sylvania Mower Center](https://places.singleplatform.com/sylvania-mower-center/menu), date not shown).
- An Indiana shop's tiered $15–25 a day storage policy, citing Indiana abandonment and lien law
  ([DBSE](https://sites.google.com/view/dbseindyllc/storage-policy), date not shown).
- A vendor: "Every shop has that graveyard shelf."
  ([Contractor+ guide, 2026-05-25](https://contractorplus.app/blog/small-engine-repair-software-buyers-guide-11-features-for-drop-off-shops)).

These show a practice (posted policies), not shops describing it as a pain. By the critic's rule, evidence caps at 3.

**What they use today:** phone calls, posted storage fees and abandonment deadlines.

**Willingness to pay:** low; a reminder add-on, not a product. Critic band: 2–3.

**Legal note:** reminders and storage-fee notices are fine. Declaring equipment abandoned, or sending lien or sale
notices, follows state law (DBSE cites Indiana's), so the product must not automate those. With that line drawn, no
lawyer is needed to launch reminders.

**New entrants**

- **Count: 1, for general repair shops, not small engine shops.**
  - [Shelvdon](https://www.shelvdon.com/) (Product Hunt post "4mo ago", private beta, © 2026, by a small developer in
    Canada): tickets, shelf locations and "Day 7 & 14 pickup reminders sent automatically".
- **Who built it:** an outside developer whose maker post says the idea came from working at a shoe store.
- **Searched:** the GitHub, App Store and forum searches above; nothing for unclaimed equipment specifically. Web search
  for storage-fee policies found only shop policy pages.

**Revenue potential**

- **Niche buyers:** 4,386.
- **Share with this problem:** 30%, a guess resting on three posted policies. App buyers: 1,315.
- **Price:** $10 a month, a guess for an add-on.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 6 | $60 | $720 |
| Medium | 2% | 26 | $260 | $3,120 |
| High | 5% | 65 | $650 | $7,800 |

### Gap 3: parts on order per ticket, with an ETA for the customer

**Problem:** jobs stall waiting for parts, and the wait isn't visible to the shop or the customer.

**Evidence:**

- A shop: if a part must be ordered in, "that adds even more time"
  ([Lawnmower Hospital](https://lawnmowerhosp.com/blog/2026/03/62/admin)).
- The trade magazine on spring: "Backlogs pile up, parts run thin, technicians burn out."
  ([OPE+](https://ope-plus.com/2026/03/19/the-spring-rush-turning-seasonal-stress-into-a-strategic-win/26105/)).
- Builders put "Waiting for parts" and "parts on order" in their first versions
  ([SMR Ticket System](https://github.com/Pablo-Lopez33/SMR-Ticket-System),
  [WrenchDesk](https://github.com/Elver-puffin-skewer/wrenchdesk-releases)).

Two sources describe it; nobody asks for software. Critic evidence 3.

**What they use today:** notes on the ticket, distributor portals, phone calls.

**Willingness to pay:** low on its own; it is part of Gap 1's queue. Critic band: 3.

**New entrants**

- **Count: 2 since 2024-12, so filling:** SMR Ticket System (2025-07-16) and WrenchDesk (2026-10-12), both above. A
  parts cross-reference repo, [auto-outdoor-parts-agent](https://github.com/Thorlan04/auto-outdoor-parts-agent)
  (2026-10-15), looks up compatible parts; not counted, as it doesn't track orders.
- **Who built them:** individual developers.
- **Searched:** as in Gap 1.

**Revenue potential**

- **Niche buyers:** 4,386.
- **Share with this problem:** 40%, a guess (two sources, and builders treat it as basic). App buyers: 1,754.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 8 | $80 | $960 |
| Medium | 2% | 35 | $350 | $4,200 |
| High | 5% | 87 | $870 | $10,440 |

As a separate app, the high case is unlikely; it belongs inside Gap 1.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://ope-plus.com/2026/03/19/the-spring-rush-turning-seasonal-stress-into-a-strategic-win/26105/ | trade magazine | yes | no |
| https://lawnmowerhosp.com/blog/2026/03/62/admin | shop blog | yes | no |
| https://themowershop.com/?p=108071 | shop site | no (no repair time shown) | no |
| https://tractorbynet.com/forums/goto/post?id=5800690 | forum | no | yes (402) |
| https://www.fox969.com/?p=34670 | news | no | yes (404) |
| https://www.lawnmowerforum.com/goto/post?id=351460 | forum | no | yes (403) |
| https://www.repairshopr.com/pricing | vendor page | yes | no |
| https://orderry.com/pricing/ | vendor page | yes | no |
| https://roapp.io/pricing/ | vendor page | yes | no |
| https://www.repairdesk.co/pricing/ | vendor page | yes | no |
| https://blog.repairdesk.co/2026/05/08/the-complete-guide-to-mower-small-engine-repair-shop-software/ | vendor blog | yes | no |
| https://contractorplus.app/small-engine-repair-shop-software | vendor page | yes | no |
| https://contractorplus.app/blog/how-a-small-engine-shop-cut-customer-wait-time-by-41 | vendor blog | yes (unverifiable shop) | no |
| https://contractorplus.app/blog/small-engine-repair-software-buyers-guide-11-features-for-drop-off-shops | vendor blog | yes | no |
| https://roapp.io/blog/how-melendez-small-motor-repair-took-control-of-their-workflow/ | vendor case study | yes | no |
| https://www.capterra.ca/software/1327579/ReedPort | review site | no | yes (403) |
| https://www.repairstorm.com/ | vendor page | yes | no |
| https://koblesystems.com/industries/outdoor-power | vendor page | no | yes (404) |
| https://www.windwardsoftware.com/business-types/outdoor-power-equipment | vendor page | yes | no |
| https://www.bbb.org/us/category/small-engine-repair | directory | no (no total shown) | no |
| https://www.thumbtack.com/nc/monroe/lawn-mower-repairs/mowtown/service/360133473692008450?page=3 | directory profile | yes | no |
| https://places.singleplatform.com/sylvania-mower-center/menu | directory listing | yes | no |
| https://sites.google.com/view/dbseindyllc/storage-policy | shop site | yes | no |
| https://www.rurallifestyledealer.com/ext/resources/2025/03/18/OPPAA-Infographic_2025-Dealer-Survey_FOR-DISTRIBUTION%5B71%5D.pdf | trade survey (PDF) | no (text not extractable) | no |
| https://encyclopedia.com/manufacturing/news-wires-white-papers-and-books/naics-444210-outdoor-power-equipment-stores | market data (Census via Gale) | yes | no |
| https://www.shelvdon.com/ and /pricing | vendor page | yes | no |
| https://www.producthunt.com/p/shelvdon/shelvdon | launch page | yes | no |
| https://github.com/Elver-puffin-skewer/wrenchdesk-releases | repo | yes | no |
| https://github.com/sandmsmallengine-glitch/sm-shop-manager | repo | yes | no |
| https://github.com/Pablo-Lopez33/SMR-Ticket-System | repo | yes | no |
| https://github.com/muhmedkais/queueless | repo | yes (not counted) | no |
| https://apps.apple.com/ca/app/engine-repair-scheduler/id6755795781 | app listing | yes | no |
| https://apps.apple.com/za/app/repairslip-pro/id6772714588 | app listing | yes | no |

**Totals:** 33 URLs; 25 gave evidence, 3 loaded without evidence, 5 refused or missing (402, 403 ×2, 404 ×2). By type:
13 vendor pages or blogs, 6 repos and app listings, 3 directory pages, 3 shop sites or blogs, 3 forums or news (all
refused), 1 trade magazine, 1 trade survey, 1 market-data page, 1 launch page, 1 review site. GitHub was searched
through its API (repos created since 2024-12-01); the Census API was not used, as it needs a key.

**Bias note:** no owner forum was readable, so the operator voice is one shop blog, posted shop policies and vendor
stories. Vendors (RepairDesk, Contractor+, RO App) are both the loudest voices about the problem and its sellers.

## 5. Reach notes

- **No public association directory.** EETC (Equipment & Engine Training Council) certifies technicians and has dealer
  members, but no member list was read.
- **Brand dealer locators** (Toro, Ariens, Echo, Stihl) list servicing dealers by ZIP code; they mix big-box stores
  with service shops.
- **Trade press:** OPE+ (ope-plus.com), Rural Lifestyle Dealer and Green Industry Pros cover dealers; GIE+EXPO is the
  annual show.
- **Ten in a week?** Yes. Small engine shops have local websites and phone numbers, and spring makes the problem
  timely. Zach contacts them himself. Outreach in March to May lands during the rush, when owners are least free.

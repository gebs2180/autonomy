# Bike shops: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter applies: service tickets and texts move no money between users and need
no lawyer. Abandoned-bike disposal (Gap 2) follows local law and stays out of the product.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | Free and small builds for bike service keep arriving: a free bike-shop platform on Product Hunt (2025), a free solo-developer ticket app (2026), a university build for one shop (2025), and three new Shopify apps for bike service since 2024-10. | [Bicyclly](https://www.producthunt.com/products/bicyclly), [BikeService](https://apps.apple.com/us/app/bikeservice-bike-repair/id6763574887), [Performsport build](https://github.com/PhilipHellerup/Bicycle-Repair-Management-System-for-Performsport) |
| Funded software | 1 | The service queue and its texts are built for this buyer many times over: Lightspeed ($89–289), Workstand ($99–659), Ikeono texting ($49–159), Velodrop ($59–129), and NBDA's free Beeline Connect scheduling with text notifications. | [Lightspeed](https://www.lightspeedhq.com/pos/retail/pricing/), [Workstand](https://workstand.com/pricing), [Ikeono](https://www.ikeono.com/pricing), [Velodrop](https://velodrop.com/pricing), [Beeline](https://nbda.com/?p=19871) |
| Buyers pay | 5 | Shops pay for POS plus a texting layer at $49–299 a month; a one-person shop's manager uses Ikeono and says texting "has absolutely reduced the number of phone calls." | [Ikeono interview](https://www.ikeono.com/blog/one-person-bike-shop), [ShopTech](https://apps.shopify.com/shoptech) |
| Reach | 4 | About 7,000 "pure" bike shops (GDS) or 7,500 (BMR), per a 2024 trade column; NBDA sells member surveys and reports; BRAIN covers the trade. | [BRAIN column](https://bicycleretailer.com/opinion-analysis/2024/11/08/vosper-who-are-we-anyway), [NBDA service survey](https://bicycleretailer.com/announcements/2025/05/07/nbda-releases-2025-service-survey-report-deep-dive-service-department) |
| Risk | 4 | Customer names, phones and bike details. Texts need consent. Disposal of abandoned bikes is local law, kept out of the product. | [Bicycle Chain policy](https://www.thebicyclechain.com/articles/bike-pickup-storage-policy-pg1073.htm) |
| **Total** | **16** | The quick score was 18, so the change is **−2**: builder density (−2) and funded software (−1) came in lower, and buyers pay came in higher (+1). The quick score's gap (status texts) is the most-served job in this niche. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer):

- [Beeline Connect](https://nbda.com/?p=19871) (NBDA page, 2020): service scheduling with text notifications for NBDA
  members, "completely free for as long as you'd like to use it."
- [Bicyclly](https://www.producthunt.com/products/bicyclly) (Product Hunt, "Launched in 2025", free): inventory,
  services, orders and customers.
- [BikeService: Bike Repair](https://apps.apple.com/us/app/bikeservice-bike-repair/id6763574887) (first version
  "Apr 25" with no year, © 2026, individual developer, free with ads): tickets with a status sequence and PDF invoices
  for "independent bike repair shops".
- [Bicycle Repair Management System for Performsport](https://github.com/PhilipHellerup/Bicycle-Repair-Management-System-for-Performsport)
  (repo created 2025-09-29): a university project built with a shop that had used "paper notes and Shopify".
- GitHub classroom-style repos named "BikeShopServiceTracker" (2026-11), not counted.

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [Lightspeed Retail](https://www.lightspeedhq.com/pos/retail/pricing/) | $89 / $149 / $289 a month (X-Series) | Retail POS with a [bike-shop page](https://www.lightspeedhq.com/pos/retail/bike-shop/) and work orders |
| [Workstand](https://workstand.com/pricing) | Core $99, Plus $299, Pro $659 a month (struck-through $198 and $398 shown) | Bike-only platform: "solely focused on helping independent bicycle dealers" |
| [Ikeono](https://www.ikeono.com/pricing) | Core $49, Standard $109, Premium $159 a month | Texting on top of Lightspeed; texts when a work order changes status |
| [Velodrop](https://velodrop.com/pricing) | $59 / $95 / $129 a month | Booking, work orders, SMS reminders; a customer quote dates use to 2020 |
| [ShopTech](https://apps.shopify.com/shoptech) | $299 a month plus $0.04 per extra text | Shopify app, launched 2026-07-28: work orders, distributor ordering, SMS updates |
| [Workshop by Bikebook](https://apps.shopify.com/workshop-by-bikebook) | $89.99 a month | Shopify app, launched 2024-10-28; 2 reviews |
| [BikeShop Desk](https://apps.shopify.com/bikeshop-desk) | $99 / $119 / $149 a month | Shopify app, launched 2026-10-01: customer queue; 0 reviews |
| WorkMate (Shopify POS) | "$50 basic tier", per a rival's post ([Bikebook, 2026-05-29](https://blog.bikebook.com/news-workshop-vs-workmate-for-shopify-pos)) | Work orders inside Shopify POS; price not checked on its own page |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`); bikeforums.net (403) and Pinkbike (403) refused.

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Service-queue status texts | 4 (filling), plus 1 from 2024-10 | $21,000 |
| 2. Reminders for finished bikes nobody picks up | 1 (general repair shops) | $12,600 |
| 3. E-bike warranty labor claims, tracked to each brand's deadline | 0 found | $15,660 |

**Niche buyers for all three gaps:** about 7,000 "pure" bike shops counted by GDS (BMR says about 7,500; the long-used
figure is "about 6,500"), per a BRAIN column of
[2024-11-11](https://bicycleretailer.com/opinion-analysis/2024/11/08/vosper-who-are-we-anyway). Use 7,000.

### Gap 1: service-queue status texts

**Problem:** in spring the queue runs weeks long, and customers phone to ask whether their bike is ready, while the
mechanic is at the stand.

**Evidence:**

- A Seattle shop's notice: "we don't have the manpower to answer all the phone calls."
  ([R+E Cycles, updated 2021-11-14](https://www.rodbikes.com/articles/2021-repair.html)).
- A one-person shop's manager: "Because phone calls suck." and "There were times when we just turned the phones off."
  ([Ikeono interview, "Aug 6", year not shown](https://www.ikeono.com/blog/one-person-bike-shop)); vendor-published.
- A co-op's marketing coordinator, on spring: it "takes a while to get in the queue"
  ([CBS Minnesota, 2022-05-05](https://www.cbsnews.com/minnesota/news/need-a-spring-bike-tune-up-get-ready-to-wait)).

Three outlets with shop voices, one vendor-published. Evidence 4–5, but the shops already have fixes.

**What they use today:** Lightspeed with Ikeono, Workstand, Velodrop, Beeline Connect (free), or the phone.

**Willingness to pay:** shops pay $49+ for texting, but tools built for this buyer and this job exist at every price,
including free. By the critic's rule (free tools built for this buyer and job), willingness to pay is 1–2.

**New entrants**

- **Count: 4 since 2024-12, so the gap is filling**, plus one just before the window.
  - [ShopTech](https://apps.shopify.com/shoptech) (2026-07-28, Zack Dot Solutions LLC): SMS status updates, $299.
  - [BikeShop Desk](https://apps.shopify.com/bikeshop-desk) (2026-10-01, company): customer queue, $99+.
  - [Bicyclly](https://www.producthunt.com/products/bicyclly) (2025, individual maker, free).
  - [BikeService](https://apps.apple.com/us/app/bikeservice-bike-repair/id6763574887) (© 2026, individual, free):
    status sequence; no texts.
  - Just before the window: [Workshop by Bikebook](https://apps.shopify.com/workshop-by-bikebook) (2024-10-28).
  - Not counted: [StokeOS](https://stokeos-website.pages.dev/bike) (© 2026, waitlist only, "AI agents" for service
    queues across several outdoor retail trades); [Werkstate](https://apps.apple.com/de/app/werkstate-workshop-app/id6780442711?l=en-GB)
    (© 2026, German, auto, motorcycle and bicycle workshops); the Performsport university build (one shop, no texts).
- **Who built them:** small companies and individual developers. No shop owner's own build found.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "bike shop" (1,581; mostly storefront projects), "bicycle repair" (102;
    the Performsport build and shop websites), "bike service tracker" (130; personal maintenance logs and class
    projects), "bike workshop" (140; websites and invoices), "repair ticket sms" and "repair status text customers"
    (0 each).
  - Product Hunt by web search: Bicyclly, and Shelvdon (general repair shops). Indie Hackers: nothing.
  - "Alternatives" pages: Bikebook's own post comparing Workshop and WorkMate (read). Lightspeed alternatives lists not
    read.
  - App Store by web search: BikeService, Werkstate, RepairFlow (device repair). A MechLynx listing returned 404. No
    reviews on the bike apps. Google Play: not searched separately.
  - Forums for "I built", "spreadsheet", AI builder names: bikeforums.net refused (403). Nothing found by web search.

**Revenue potential**

- **Niche buyers:** 7,000.
- **Share with this problem:** 20%, a guess: every shop has the spring queue, but most run Lightspeed, Workstand or
  Shopify with a texting tool already. The 20% stands for shops without one. App buyers: 1,400.
- **Price:** $25 a month, a guess under Ikeono's $49 Core plan.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 7 | $175 | $2,100 |
| Medium | 2% | 28 | $700 | $8,400 |
| High | 5% | 70 | $1,750 | $21,000 |

Even the minimal case is doubtful: Beeline Connect is free for NBDA members and does this job.

### Gap 2: reminders for finished bikes nobody picks up

**Problem:** finished bikes sit for months; shops post grace periods, daily storage fees and contact rules.

**Evidence:**

- A North Carolina chain: a "60-day grace period", then "$10 per day"; after 90 days and three contact attempts, the
  bike "may be considered abandoned"
  ([The Bicycle Chain](https://www.thebicyclechain.com/articles/bike-pickup-storage-policy-pg1073.htm), date not shown).
- A TV investigation: shops are left "to store broken bikes for months" when online e-bike brands won't support them
  ([Denver7, © 2026](https://www.denver7.com/news/investigations/why-many-colorado-bike-shops-wont-repair-e-bikes-purchased-online));
  the reporter's words.

A practice, not a described pain. Evidence caps at 3.

**What they use today:** phone calls and posted policies; Shelvdon's reminders for general repair shops.

**Willingness to pay:** low; an add-on. Critic band: 2–3.

**New entrants**

- **Count: 1, for general repair shops:** [Shelvdon](https://www.shelvdon.com/) (Product Hunt post "4mo ago", private
  beta): "Day 7 & 14 pickup reminders sent automatically".
- **Who built it:** an outside developer.
- **Searched:** as in Gap 1; nothing for bikes specifically.

**Revenue potential**

- **Niche buyers:** 7,000.
- **Share with this problem:** 30%, a guess resting on one posted policy and one news report. App buyers: 2,100.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 10 | $100 | $1,200 |
| Medium | 2% | 42 | $420 | $5,040 |
| High | 5% | 105 | $1,050 | $12,600 |

### Gap 3: e-bike warranty labor claims, tracked to each brand's deadline

**Problem:** shops do warranty work on e-bikes, then must file a separate labor claim with each brand, on its form,
within its window, for a capped credit. A missed deadline is unpaid labor.

**Evidence:**

- A brand's dealer rules: "Claim must be submitted with 30 days of performing the warranty labor work," at a "$65
  maximum trade labor credit per warranty claim", one form per claim
  ([STACYC](https://stacyc.com/pages/dealer-labor-reimbursement), date not shown).
- A Colorado e-bike shop owner on electrical faults: "we don't want to touch it because of the liability."
  ([Denver7](https://www.denver7.com/news/investigations/why-many-colorado-bike-shops-wont-repair-e-bikes-purchased-online)).
- A warranty-software vendor pitches brands a portal that gives "dealerships a consistent way to submit and manage
  claims" ([Claimlane, updated 2026-11-23](https://www.claimlane.com/resources/blog/bike-ebike-warranty-management)).

One brand's rules show the deadline and cap; no shop is shown describing missed claims. Evidence 2–3. One more search
should come first: other brands' dealer warranty rules (bikeforums.net refused).

**What they use today:** each brand's dealer portal or form; nothing found that tracks claims across brands for the
shop.

**Willingness to pay:** unknown. The money at stake per claim is small ($15–65 at STACYC). Critic band: 3.

**New entrants**

- **Count: 0 found for shops.** Claimlane (company, date not shown) builds the brand's side, not the shop's.
- **Who built it:** a funded vendor, for brands.
- **Searched:** web search for e-bike warranty claim tools and dealer reimbursement; GitHub was not searched for
  warranty claims specifically; App Store: nothing found by web search.

**Revenue potential**

- **Niche buyers:** 7,000.
- **Share with this problem:** 25%, a guess: shops that sell e-bikes from brands that pay warranty labor. App buyers:
  1,750.
- **Price:** $15 a month, a guess; one recovered claim a month would cover it.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 8 | $120 | $1,440 |
| Medium | 2% | 35 | $525 | $6,300 |
| High | 5% | 87 | $1,305 | $15,660 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://apps.shopify.com/bikeshop-desk | app listing | yes | no |
| https://apps.shopify.com/workshop-by-bikebook | app listing | yes | no |
| https://apps.shopify.com/shoptech | app listing | yes | no |
| https://apps.shopify.com/shopapron | app listing | no (not available) | no |
| https://www.ikeono.com/pricing | vendor page | yes | no |
| https://velodrop.com/ and /pricing | vendor page | yes | no |
| https://stokeos-website.pages.dev/bike | vendor page | yes (not counted) | no |
| https://nbda.com/?p=19871 | association | yes | no |
| https://bicycleretailer.com/opinion-analysis/2024/11/08/vosper-who-are-we-anyway | trade magazine (column) | yes | no |
| https://bicycleretailer.com/announcements/2025/05/07/nbda-releases-2025-service-survey-report-deep-dive-service-department | association release | yes (reach only; no findings) | no |
| https://bicycleretailer.com/industry-news/2026/11/02/nbdas-retailer-report-offers-insights-north-american-market | trade magazine | no | no |
| https://www.rodbikes.com/articles/2021-repair.html | shop site | yes | no |
| https://m.bikeforums.net/showthread.php?p=22140526 | forum | no | yes (403) |
| https://www.bikeforums.net/19889606-post16.html | forum | no | yes (403) |
| https://www.thebicyclechain.com/articles/bike-pickup-storage-policy-pg1073.htm | shop site | yes | no |
| https://pinkbike.com/news/burning-question-how-long-are-bike-shop-lead-times.html | news | no | yes (403) |
| https://www.cbsnews.com/minnesota/news/need-a-spring-bike-tune-up-get-ready-to-wait | news | yes | no |
| https://www.ikeono.com/blog/one-person-bike-shop | vendor blog (interview) | yes | no |
| https://www.ikeono.com/blog/how-to-improve-your-service-department | vendor blog | no | no |
| https://www.lightspeedhq.com/pos/retail/pricing/ | vendor page | yes | no |
| https://apps.apple.com/us/app/mechlynx/id6444003455 | app listing | no | yes (404) |
| https://workstand.com/pricing | vendor page | yes | no |
| https://blog.bikebook.com/news-workshop-vs-workmate-for-shopify-pos | vendor blog | yes | no |
| https://blog.bikebook.com/track-bike-shop-orders | vendor blog | no | no |
| https://www.producthunt.com/products/bicyclly | launch page | yes | no |
| https://www.producthunt.com/p/shelvdon/shelvdon | launch page | yes | no |
| https://www.shelvdon.com/ | vendor page | yes | no |
| https://apps.apple.com/us/app/bikeservice-bike-repair/id6763574887 | app listing | yes | no |
| https://apps.apple.com/de/app/werkstate-workshop-app/id6780442711?l=en-GB | app listing | yes (not counted) | no |
| https://github.com/PhilipHellerup/Bicycle-Repair-Management-System-for-Performsport | repo | yes | no |
| https://stacyc.com/pages/dealer-labor-reimbursement | brand dealer policy | yes | no |
| https://www.denver7.com/news/investigations/why-many-colorado-bike-shops-wont-repair-e-bikes-purchased-online | news | yes | no |
| https://www.claimlane.com/resources/blog/bike-ebike-warranty-management | vendor blog | yes | no |
| https://www.bikeforums.net/bicycle-mechanics/1120356-paying-specialized-warranty-service.html | forum | no | yes (403) |

**Totals:** 34 URLs; 25 gave evidence, 4 loaded without evidence, 5 refused or missing (403 ×4, 404). By type:
11 vendor pages or blogs, 8 app listings and repos, 3 forums (all refused), 3 news, 2 trade magazine, 2 association
pages, 2 shop sites, 2 launch pages, 1 brand dealer policy. GitHub was searched through its API (repos created since
2024-12-01).

**Bias note:** the shop voices are one shop's notice, one news segment and one vendor-published interview. Bike forums
refused, so owners' own talk about tools wasn't read.

## 5. Reach notes

- **Size:** about 7,000 pure bike shops (GDS, via BRAIN, 2024).
- **NBDA** runs member surveys (the 2025 service survey had "over 150 specialty retailers") and Beeline Connect; its
  member list wasn't read.
- **Trade press:** Bicycle Retailer and Industry News (BRAIN) reaches owners.
- **Ten in a week?** Yes: every shop has a public phone and site, and shops cluster in cities. But for Gap 1, the first
  question every owner will ask is how it differs from what Lightspeed, Ikeono or Beeline already do.

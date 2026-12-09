# Quilt and fabric shops: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`.

**Hard filter notes:** a block-of-the-month (BOM) app must not charge the shop's members on the shop's behalf (that
would put the lab in the money flow); it tracks members and kits, and the shop charges in its own POS or store. Shop
hops end in prize drawings; an app for them should leave drawings out (see Gap 3).

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 4 | Recent GitHub builds are for quilters, not shops: a shop-hop app for one hop, a shop-proximity finder and a fabric-store map. Nothing found for running a shop's BOM or rentals. | GitHub (see gaps) |
| Funded software | 3 | Fabric-shop POS exists from $99 a month (Rain, Like Sew). Rain lists "Subscriptions (BOM)" only in its top Plus tier, price not shown. Like Sew lists classes and kits, not BOM. | [Rain pricing](https://rainpos.com/pricing), [Like Sew](https://likesew.com) |
| Buyers pay | 3 | Shops pay $99+ a month for POS (vendor testimonials only), $125 to join the FabShop Hop, and buy business guides from the FabShop Network. | [Rain](https://rainpos.com/quilt-and-fabric-store-pos), [FabShop Hop](https://fabshopnet.com/marketing/online/fabshop-hop/) |
| Reach | 4 | Shops cluster in regional shop hops (44 shops in one 2025 Minnesota hop), a trade network (FabShop) and public directories. No shop count could be read. | [New Ulm Journal, 2025-07-23](https://www.nujournal.com/news/local-news/2025/07/23/new-ulm-shops-among-44-in-minn-participating-in-state-fair-for-quilting/) |
| Risk | 4 | Members' names, addresses and plans; renters' certification. The BOM design must keep billing in the shop's own tools. | |
| **Total** | **18** | The quick score was 19, so the change is **−1**: risk (−1), from the billing guardrail. | |

## 2. Who already builds here

**Free or hobbyist tools:** none for running a shop's BOM club or longarm rentals after GitHub, Product Hunt and
Google Play searches. Shops use general tools: Acuity for rental bookings
([Quilted Joy](https://support.quiltedjoy.com/support/solutions/articles/70000426412-how-to-schedule-a-rental-appointment)),
Shopify product listings for rentals ([Running Doe](https://runningdoequilts.com/pages/longarm-rental)) and
subscriptions ([Sew Kind of Wonderful FAQ](https://sewkindofwonderful.com/pages/faq)).

**Funded industry software** (prices read from pricing pages where shown):

| Product | Price | Fit |
|---|---|---|
| [Rain POS](https://rainpos.com/pricing) | Startup $99 a month; Core and Plus by quote | Built for fabric shops with input from quilting retailers. Classes in Core; "Subscriptions (BOM)" in Plus. Rain also hosts shops' BOM guideline and shop-hop passport PDFs. |
| [Like Sew](https://likesew.com) | From $99 a month ($129 shown); Core and Plus by quote | Fabric-shop POS: fractional yardage, class sign-ups with reminders, kits. No BOM feature listed. |
| [FabShop Network](https://fabshopnet.com/learn/biz-books/long-arm-rental-program-guide/) | Paid guides (price not read); FabShop Hop $125 plus $100 in gift certificates | Trade network selling a longarm rental guide and 22 BOM programs. |

Like Sew's Capterra page refused (403). CommentSold builds branded shopping apps for several quilt shops (Google Play
listings), a live-sale tool, not BOM.

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. BOM club tracking: members, monthly kits, pickups, add-ons (the quick score's gap) | 0 | $13,500 |
| 2. Longarm rental booking with renter certification | 0 | $5,400 |
| 3. Shop hop passport without paper | 1 (one hop's app) | $5,400 |

**Niche buyers for all three gaps: not sourced.** No count of U.S. quilt shops could be read: QuiltingHub's directory
timed out, QuiltMap's about page refused (403), and the FabShop Network's June 2026 market-data PDF couldn't be
extracted. Search results named counts of 3,200 to over 10,000, but none was read, so none is cited. The tables below
use **3,000 as a placeholder, not a source**; re-run them once a count is read.

### Gap 1: BOM club tracking

**Problem:** a shop runs several BOM clubs a year. Each member pays a sign-up fee and a monthly kit charge, picks up
or is shipped a kit each month, may add backing, and may fall behind or cancel. Shops track this on paper, in the POS
or in a store's subscription app.

**Evidence:**

- A large shop's blog: "a small sign-up fee, followed by a predictable monthly payment for each kit"; monthly fees run
  about $25–50 ([Missouri Star, 2026-01-16](https://www.missouriquiltco.com/blogs/missouri-star-blog/block-of-the-month-program)).
- A former shop owner, now a fabric company's VP of sales: "It kept people engaged and excited to pick up their next
  block!" The post advises giving members a schedule of pickup times ([Riley Blake, 2025-05-19](https://www.rbdblog.com/?p=16808)).
- A shop's membership FAQ: "Credits are use it or lose it." with monthly billing on the purchase date
  ([Sew Kind of Wonderful](https://sewkindofwonderful.com/pages/faq)).
- Rain puts "Subscriptions (BOM)" in its top tier ([Rain pricing](https://rainpos.com/pricing)): a vendor sees demand.

These show the practice clearly; no shop owner calls tracking it a pain. Critic cap: evidence 3.

**What they use today:** POS (Rain Plus), Shopify subscriptions, paper sign-up sheets (not read), shipped automatically
by large online shops.

**Willingness to pay:** shops already pay $99+ for POS; a BOM tracker would be an add-on to a shop on Like Sew or
Shopify without subscriptions. Critic band: 3–4.

**New entrants**

- **Count: 0 since 2024-12.** Not filling.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "block of the month" (19, none for quilting), "quilt shop" (13: shop
    websites, a template, a shop-hop app, a proximity finder), "fabric shop" (393, mostly game mods and store sites).
  - Product Hunt "quilt": unrelated products named Quilt.
  - Alternatives: Rain and Like Sew pages, Shopify's subscription-billing guide (search result only, not read).
  - Google Play "quilt shop": shops' CommentSold apps, quilting calculators, design apps; none for BOM.
  - Forums for "spreadsheet": a quilter's personal project spreadsheet only (search result, not read). AI builder
    names: nothing found.

**Revenue potential**

- **Niche buyers:** 3,000, a placeholder (see above).
- **Share with this problem:** 50%, a guess: shops that run at least one BOM club. App buyers: 1,500.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 7 | $105 | $1,260 |
| Medium | 2% | 30 | $450 | $5,400 |
| High | 5% | 75 | $1,125 | $13,500 |

### Gap 2: longarm rental booking with renter certification

**Problem:** shops rent longarm machines by the hour to customers who first pass a certification class; they book
slots, take deposits, enforce no-show rules and re-certify lapsed renters.

**Evidence:**

- A shop's help desk: "We use Acuity to schedule all of our renters." with a 50% deposit and a required certification
  class ([Quilted Joy, modified 2025-10-01](https://support.quiltedjoy.com/support/solutions/articles/70000426412-how-to-schedule-a-rental-appointment)).
- A shop's terms: re-certify after 90 days without a rental; 25% non-refundable deposit; "Availability based on
  staffing." ([Running Doe Quilts](https://runningdoequilts.com/pages/longarm-rental), date not shown).
- A shop's rules: "No-shows and cancellations less than 48 hours before" forfeit the deposit
  ([Troll Brothers](https://trollbrothersquiltdesigns.com/pages/longarm-machine-rental), date not shown).
- The FabShop Network sells a 70+ page rental program guide with a section on "Monitoring your renters"
  ([FabShop](https://fabshopnet.com/learn/biz-books/long-arm-rental-program-guide/)).

Shops' own policy pages show the practice; nobody calls it a pain. Critic cap: evidence 3.

**What they use today:** Acuity, Shopify product listings, email and phone.

**Willingness to pay:** shops pay for general booking tools (Acuity, price not read). Critic band: 3 (a general tool
not built for this job).

**New entrants**

- **Count: 0 since 2024-12.** [LongArm Assistant](https://www.capterra.com/p/10049291/LongArm-Assistant/) (found in
  search, not read) serves longarm quilting services, not rentals.
- **Searched:** GitHub since 2024-12-01: "longarm rental" (0), "quilt shop" (13, none); Product Hunt "quilt" (none);
  Google Play "quilt shop" (none for rentals).

**Revenue potential**

- **Niche buyers:** 3,000, a placeholder.
- **Share with this problem:** 20%, a guess: shops with a rental longarm. App buyers: 600.
- **Price:** $15 a month, a guess near general booking tools.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 3 | $45 | $540 |
| Medium | 2% | 12 | $180 | $2,160 |
| High | 5% | 30 | $450 | $5,400 |

### Gap 3: shop hop passport without paper

**Problem:** regional shop hops send quilters to dozens of shops with a printed passport, stamped at each shop and
turned in for prizes; organizers collect and count passports by hand.

**Evidence:**

- A shop owner: "Shop hop is like the state fair for quilting," in a hop of 44 shops
  ([New Ulm Journal, 2025-07-23](https://www.nujournal.com/news/local-news/2025/07/23/new-ulm-shops-among-44-in-minn-participating-in-state-fair-for-quilting/)).
- A retailer's guide: "Typically, a quilt shop hop involves a passport or map" and "Each shop usually has their own
  drawing, as well, for something smaller" ([Nancy's Notions, 2023-03-01](https://nancysnotions.com/shop-hops-101/)).
- An organizing company runs hops in six states: "WE do all the behind-the-scenes organizing and orchestrating."
  ([Shannon Fabrics blog, 2022-04-19](https://blog.shannonfabrics.com/blog/how-shop-hop-inc-helps-quilting-sewing-shops-thrive)).

The practice is clear; nobody calls paper passports a pain. Critic cap: evidence 3.

**Hard filter:** hops end in prize drawings. A shop owner says "You are not required to purchase anything." (New Ulm
Journal), so they read as no-purchase sweepstakes, but a drawing is still a gambling-like mechanic by the lab's
filter. An app would have to stop at stamps and visit counts and leave any drawing to the organizer. That removes the
reason most hops have passports, so this gap is weak by design.

**What they use today:** printed passports in hop magazines, printable passports, the FabShop online hop.

**Willingness to pay:** buyers are organizers (guilds, companies, shop groups), few per region. Critic band: 2–3.

**New entrants**

- **Count: 1 since 2024-12.** [joleyshophop](https://github.com/cljanssen2803/joleyshophop) (2026-04-10): a
  "Personalized App for Indiana Shop Hop Quilt Shop Crawl", individual, no README. A Google Play app, "Quilting Joy
  Shop Hop" (Quilt Culture), was listed with no date shown. Not counted:
  [quilt-shop-proximity](https://github.com/fini-net/quilt-shop-proximity) (2025-12-23) and
  [fabric-store-map](https://github.com/balajiingole77/fabric-store-map) (2026-12-05), shop finders for quilters.
- **Searched:** GitHub since 2024-12-01: "shop hop" (208, unrelated e-commerce), "quilt shop" (13); Google Play "quilt
  shop"; Product Hunt "quilt" (none).

**Revenue potential**

- **Niche buyers:** 3,000, a placeholder.
- **Share with this problem:** 30%, a guess: shops in a hop each year (the payer would be the organizer). App buyers:
  900.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 4 | $40 | $480 |
| Medium | 2% | 18 | $180 | $2,160 |
| High | 5% | 45 | $450 | $5,400 |

The cases overstate it: organizers, not shops, would buy, and there are far fewer of them.

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://rainpos.com/quilt-and-fabric-store-pos | vendor page | yes | no |
| https://rainpos.com/pricing | vendor page | yes | no |
| https://media.rainpos.com/10467/General_Block_of_the_Month_Guidelines.pdf | shop document on vendor host | no (text not extractable) | no |
| https://www.capterra.co.uk/software/1066845/like-sew | review site | no | yes (403) |
| https://likesew.com | vendor page | yes | no |
| https://fabshopnet.com/downloads/PDFs/FabShopNews-Feb23-152_The-Importance-of-a-POS-System.pdf | trade newsletter | no (text not extractable) | no |
| https://stitchinheaven.com/pages/block-of-the-month | shop page | no | yes (429 twice) |
| https://sewkindofwonderful.com/pages/faq | shop page | yes | no |
| https://www.shabbyfabrics.com/c4880/boms-clubs-reserves | shop page | no (only navigation verbatim) | no |
| https://www.missouriquiltco.com/blogs/missouri-star-blog/block-of-the-month-program | shop blog | yes | no |
| https://craftindustryalliance.org/the-size-of-the-quilting-market-quilting-trends-survey-results-2025 | trade group | no (quilters, not shops) | no |
| https://craftindustryalliance.org/how-quilting-came-to-dominate-the-u-s-sewing-market/ | trade group | no | no |
| https://craftindustryalliance.org/?p=42839 | trade group (2021) | no | no |
| https://craftindustryalliance.org/?p=60826 | trade group (2024) | no | no |
| https://fabshopnet.com/learn/biz-books/long-arm-rental-program-guide/ | trade network | yes | no |
| https://support.quiltedjoy.com/support/solutions/articles/70000426412-how-to-schedule-a-rental-appointment | shop help desk | yes | no |
| https://quiltedjoy.com/pages/rentals | shop page | no (rates only in a summary) | no |
| https://trollbrothersquiltdesigns.com/pages/longarm-machine-rental | shop page | yes | no |
| https://runningdoequilts.com/pages/longarm-rental | shop page | yes | no |
| https://www.rbdblog.com/?p=16808 | manufacturer blog | yes | no |
| https://metacast.app/podcast/quilting-on-the-side/pksLojgp/success-with-subscriptions/04DeT9vk | podcast | no | yes (403) |
| https://fabshopnet.com/marketing/online/fabshop-hop/ | trade network | yes | no |
| https://fabshopnet.com/downloads/Fabric-and-Quliting-Market-Data-and-Stats-June2026.pdf | trade network | no (text not extractable) | no |
| https://fabshopnet.com/wp-content/uploads/downloads/QuiltShopBenchmarks_2.pdf | trade network (2004) | no (text not extractable) | no |
| https://quiltmap.com/about | directory | no | yes (403) |
| https://www.quiltinghub.com/Find/Quilt-Shops | directory | no | yes (timeout) |
| https://www.quiltinghub.com/Articles/ArticleID/287 | directory | no | yes (timeout) |
| https://www.nextavenue.org/quilt-shop-hopping | magazine | no (redirected off-site, not followed) | yes |
| https://quiltedjoy.com/blogs/blog/get-ready-for-the-2026-all-kentucky-tennessee-shop-hop | shop blog | no | yes (404) |
| https://nancysnotions.com/shop-hops-101/ | retailer blog | yes | no |
| https://www.nujournal.com/news/local-news/2025/07/23/new-ulm-shops-among-44-in-minn-participating-in-state-fair-for-quilting/ | newspaper | yes | no |
| https://blog.shannonfabrics.com/blog/how-shop-hop-inc-helps-quilting-sewing-shops-thrive | manufacturer blog | yes | no |
| https://www.producthunt.com/search?q=quilt | launch site | no | no |
| https://play.google.com/store/search?q=quilt%20shop&c=apps | app store search | yes | no |

**Totals:** 34 URLs; 15 gave evidence, 11 loaded without evidence, 8 refused or failed. By type: 11 shop or retailer
pages and blogs, 4 trade-network pages, 4 trade-group articles, 3 vendor pages, 3 directories, 2 manufacturer blogs,
and 1 each of review site, trade newsletter, podcast, magazine, newspaper, launch site and app store search.

**New entrants pass, 2026-12-07.** GitHub was searched through its API (repos created since 2024-12-01) and the repos
above read.

**Bias note:** no shop owner's complaint was read anywhere; the evidence is shops' own policy and marketing pages,
plus vendor and manufacturer blogs. The shop-owner podcasts (Quilt Shop Conversations, Quilting on the Side) and the
FabShop PDFs weren't readable in this pass. The buyer count is a placeholder.

## 5. Reach notes

- **Shop hops:** regional hops gather 40–100 shops each (44 in Minnesota, 2025; 100 in Iowa's first year, per the
  Shannon Fabrics post); organizers are guilds, shop groups and Shop Hop Inc.
- **FabShop Network:** a trade network for fabric shops with an online hop ($125 to join) and business guides; member
  count not stated.
- **Directories:** QuiltingHub and QuiltMap list shops by state (not readable in this pass).
- **Ten in a week?** Yes: shops have public sites, phone numbers and hop listings. Zach contacts them himself.

## Deep check (2026-12-09)

A second pass on one gap: gap 2, longarm rental booking with renter certification. It was picked over gap 1 (BOM
clubs) because it is the more app-sized job: one calendar per machine, a certified-renter list and a lapse rule, with
no subscription billing that would pull the lab toward the shop's money. Web search, the in-app browser, web fetch and
the GitHub API; Reddit wasn't read, and no account, download or contact was made. Every page below was read on
2026-12-09 unless the source log says it was refused; quotes are under 15 words, with roles in place of names.

### Verdict: drop

**What decided it:** evidence 3, which is a drop by the critic's bar. Five shops now show the practice clearly: a
required certification class, re-certification after a lapse, deposits, fixed blocks and sold-out sessions. No shop
owner was read calling it hard to run, and shops run it on general tools (Acuity, Shopify listings, a class
registration site) without complaint. There is still no readable count of quilt shops.

**What would change it:** a shop owner, on a trade podcast (Quilt Shop Conversations) or in FabShop's rental guide,
describing renters booking without current certification or slots lost to no-shows; and a readable shop count.

### What changed

| Question | Baseline (2026-12-07) | Deep check |
|---|---|---|
| Shops showing the practice | Three policy pages | Five: plus a Kansas City studio's sold-out rental session and a Louisville shop's $20 refresher for lapsed renters |
| Owners calling it a pain | None | Still none |
| Tools used | Acuity, Shopify, email and phone | Plus Corsizio, a class registration and payments site; no longarm-specific tool found |
| New entrants since 2024-12 | 0 | 0 |
| Buyer count | Placeholder (3,000) | No count found |
| Evidence score | Cap 3 | 3 |

### 1. Demand evidence

**(a) The problem exists.**

- A Texas shop: renters must "re-certify if they have not rented from us in the last 90 days"; "Reservations require a
  non-refundable 25% deposit"; "Availability based on staffing."
  ([Running Doe Quilts](https://runningdoequilts.com/pages/longarm-rental), © 2026).
- A Kansas City sewing studio sells longarm rental blocks on a class registration site: "All rental times require
  pre-registration; walk-ins are not permitted." The 2026-08-21 session showed "No more spots available currently."
  ([Corsizio event page](https://site.corsizio.com/event/6a45756ac9e79be045543939)). Renters need prior operator
  training.
- A Louisville shop requires its Rental Certification Class (two students a class) before hourly rental, and offers a
  $20 refresher to lapsed renters ([Quilted Joy](https://quiltedjoy.com/pages/rental-certification), © 2026; the
  class details came from the part of the page read only as a summary).
- A longarm maker's education director: "Rental studios typically schedule appointments in 2- or 4-hour time blocks."
  ([APQS, 2018-03-20](https://apqs.com/quilting-the-quilt-owning-the-quilt-process)). Old, and a manufacturer.
- The baseline's Troll Brothers page (48-hour booking rule, no-show forfeits) wasn't re-read.

**(b) People look for or build a fix.** FabShop sells a 70+ page longarm rental program guide whose topics include
"Monitoring your renters"
([FabShop](https://fabshopnet.com/learn/biz-books/long-arm-rental-program-guide/)); the page gives no price or date.
That shows shops want a playbook, not that they want software.

**(c) Someone pays.** Shops pay for general booking and registration tools; no price was read for this use.

Evidence 3: the practice is shown by five shops and a manufacturer, but nobody calls it a pain.

### 2. Competition and New entrants

**New entrants (since 2024-12)**

- **Count: 0.** LongArm Assistant (Capterra, 403; search summary only) serves longarm quilters who quilt for clients,
  not shops renting machine time.
- **Who built them:** none found. Shops use Acuity, Shopify product listings, Corsizio and phone calls.
- **Searched:** GitHub repos created since 2024-12-01 for "quilt shop" (13: shop sites, a template, a shop-hop app and
  a proximity finder) and "longarm" (37: none about quilting); web searches for longarm rental software and apps,
  quilt shop rental scheduling, and owners on running rental programs.

### 3. Buyer count and price

- **Niche buyers: no count found.** FabShop's June 2026 market-data PDF and June 2025 trends PDF returned no readable
  text; Craft Industry Alliance's 2025 quilting survey article gives no shop count (it says "64% of quilters prefer to
  buy quilting supplies at their local shop"); IBISWorld's fabric, craft and sewing store class is far broader. The
  table keeps the baseline's **3,000 placeholder, not a source**.
- **Share with the problem:** 20%, the baseline's guess: shops with a rental longarm. App buyers: 600.
- **Price:** $15 a month, the baseline's guess near general booking tools.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 3 | $45 | $540 |
| Medium | 2% | 12 | $180 | $2,160 |
| High | 5% | 30 | $450 | $5,400 |

### 4. Scores (critic-style)

| Factor | Score | Deciding fact |
|---|---|---|
| Evidence | 3 | Five shops show certification, lapses, deposits and sold-out blocks; no owner calls it a pain |
| Willingness to pay | 3 | Shops pay for general booking tools (Acuity, Corsizio), which the critic caps at 3. New entrants: 0 |
| Ease | 8 | Machines, time blocks, a certified-renter list with a lapse date, and email reminders; deposits stay in the shop's own checkout |
| Risk | 8 | Renters' names and contacts; no payments if deposits stay with the shop |

Hard filter F doesn't apply as long as the app never takes the deposit.

### 5. Reach

Unchanged from the baseline: shop hops, the FabShop Network and shops' own sites. Shops that rent longarms say so on
their sites, which makes them easy to list by hand.

### Source log for this pass

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://runningdoequilts.com/pages/longarm-rental | shop page | yes | no |
| https://site.corsizio.com/event/6a45756ac9e79be045543939 | studio's event page | yes | no |
| https://quiltedjoy.com/pages/rental-certification | shop page | yes (partly summary) | no |
| https://quiltedjoy.com/blogs/blog/a-family-of-newly-minted-longarm-renters | shop blog | no | no |
| https://apqs.com/quilting-the-quilt-owning-the-quilt-process | manufacturer blog (2018) | yes | no |
| https://fabshopnet.com/learn/biz-books/long-arm-rental-program-guide/ | trade network | yes | no |
| https://craftindustryalliance.org/the-size-of-the-quilting-market-quilting-trends-survey-results-2025 | trade group | no (no count) | no |
| https://fabshopnet.com/downloads/Fabric-and-Quliting-Market-Data-and-Stats-June2026.pdf | trade network | no (text not extractable) | no |
| https://fabshopnet.com/downloads/Todays-Quilting-Trends-June2025.pdf | trade network | no (text not extractable) | no |
| https://pnqs.net/longarm-rentals | shop page | no | yes (404) |
| https://www.capterra.com/p/10049291/LongArm-Assistant/ | review site | no | yes (403) |

GitHub was searched through its API. **Bias note:** shops' own policy pages show how rentals run, not how hard they
are to run; the voices that would settle it are on shop-owner podcasts that weren't readable.

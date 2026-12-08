# Independent record stores: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`.

**Hard filter and rules notes:**

- **Record Store Day (RSD) titles can't be held or pre-sold.** Every store FAQ read says so: "No titles can be
  pre-paid or held." ([Cameron Records](https://cameronrecords.com/pages/record-store-day-faq)); "No pre-orders, no
  reserves ahead of the day." ([Crash Records, 2025-02-07](https://www.crashrecords.co.uk/blogs/news/record-store-day-2025));
  RSD UK: shops "are not allowed to reserve or pre-sell" ([RSD UK FAQ](https://www.recordstoreday.co.uk/faq)). The US
  pledge itself wasn't read (recordstoreday.com refused, 403); Cameron Records calls itself a Pledge Store and
  [Comeback Vinyl](https://comebackvinyl.com/pages/record-store-day) says the pledge covers "pre-selling/holding RSD
  titles". So the quick score's **"hold list" is ruled out**: a tool that reserved RSD copies for customers would make
  stores break the pledge. Gap 1 below is store-side ordering only.
- **No raffle or lottery.** Stores sell RSD titles first come, first served in line ("There will be a queue!",
  Crash). No app here may allocate copies to customers by draw, and none would allocate them to customers at all.
- **Used-record buying** (Gap 3) records what the store pays a seller; the store pays from its own till. The app
  doesn't move money. Some cities license secondhand dealers and require seller records; that wasn't checked and is
  flagged for Zach, not settled.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | Small builders work around record selling: new Shopify apps for Discogs import (2026-02) and local-stock discovery (2026-05), a store-specific inventory app and an AI procurement agent for an independent store on GitHub (2026), and several student-style vinyl store apps with trade-ins. Nothing found for RSD ordering. | [Discogs Importer](https://apps.shopify.com/discogs-importer), [Spindig](https://apps.shopify.com/spindig-inventory), [record-store-manager](https://github.com/jamahlabrown-cmd/record-store-manager), [Procurement-Vinyl-Agent](https://github.com/ryyang17/Procurement-Vinyl-Agent) |
| Funded software | 3 | Common Ground is a POS built for record stores (€25–270 a month), TWICE handles used intake and buybacks (from €99), and Disconnect syncs Square with Discogs. None read mentions RSD ordering, customer want lists or special orders. | [Common Ground pricing](https://common-ground.io/pricing), [TWICE](https://www.twicecommerce.com/pricing), [Disconnect](https://squareup.com/us/en/app-marketplace/app/disconnect-discogs-integration) |
| Buyers pay | 3 | Store tools are priced in range (Common Ground's store tier €135, Discogs Importer $29), but no store was read saying what it pays. One owner names only QuickBooks. | [Autumn Records interview](https://www.ienjoymusic.net/interview-greg-davis-autumn-records), [Common Ground pricing](https://common-ground.io/pricing) |
| Reach | 4 | About 1,400 U.S. stores take part in RSD (Wikipedia's 2010 count; a 2023 store recap on the CIMS site repeats "1400 indie record stores"). Stores have public sites with buying lines; RSD runs a store locator (refused). | [Wikipedia](https://en.wikipedia.org/wiki/Record_Store_Day), [CIMS](https://www.cimsmusic.com/weekly-cims-chart/tag/Record+Store+Day) |
| Risk | 4 | Customer names and wants, sellers' names for buys. RSD's pledge shapes what an RSD tool may do, and secondhand-dealer rules for Gap 3 are unchecked. | see notes above |
| **Total** | **17** | The quick score was 18, so the change is **−1**: risk (−1), from the pledge and secondhand-dealer flags. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [Spindig Inventory Sync](https://apps.shopify.com/spindig-inventory): free Shopify app (launched 2026-05-20) that lets
  collectors find which nearby shops stock a record; "Collectors are notified when you add a record they want."
- [RSD Assistant](https://apps.apple.com/app/id1228387394): free shopper app for planning an RSD wishlist; 1.0 on
  2017-04-21, individual developer, not affiliated with RSD. Built for shoppers, not stores.
- GitHub (see gaps): a store's inventory app, an AI procurement agent, and student-style store apps with trade-ins.

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [Common Ground](https://common-ground.io/pricing) | €25 / €50 / €135 / from €270 a month; "No transaction fees." | POS and web shop "designed exclusively for record stores"; Discogs and Bandcamp links ([article](https://common-ground.io/articles/e-commerce-pos-solution-for-independent-record-stores), 2025-05-05) |
| [TWICE](https://www.twicecommerce.com/pricing) | From €99 a month (first location, annual), 1.5% payment commission | "Intake trade-ins, collections, consignments, and buybacks"; grading and multichannel listing |
| [Discogs Importer](https://apps.shopify.com/discogs-importer) | From $29 a month; Premium $999 a year | Shopify catalog import from Discogs, optional marketplace sync; launched 2026-02-13 |
| [Disconnect](https://constacloud.com/disconnect/pos-system-for-discogs-sellers.html) | Monthly "pay as you grow" (price page not read) | In-store sales synced to Discogs: a record "cannot be purchased online after being sold in-store" |
| [Music Shop 360](https://musicshop360.com/pricing) | Startup $99 a month; trade-ins on a higher tier (price not shown) | Instrument stores, not record stores |

Not read: Discogs's seller fee pages (403); Musicware (its site is a placeholder).

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. RSD order planning: customer interest tally, order per title and distributor, received vs ordered (store-side, no holds) | 0 | $5,040 |
| 2. Customer want lists and special orders, with a text when the record comes in | 1 (collector-side alerts) | $7,056 |
| 3. Used-collection buy log: offers, what was paid, credit vs cash | 2 (demo-grade repos), plus funded TWICE | $7,560 |

Gap 1 is the quick score's gap with the hold list removed. It has the clearest store voices but is used two days a
year. Gap 2 is the best candidate: year-round, unserved by the record-store POS pages read, and one shop owner
describes the habit.

**Niche buyers for all three gaps:** about 1,400. Wikipedia: "1,400 independent record stores participated" in
RSD 2010 ([Wikipedia](https://en.wikipedia.org/wiki/Record_Store_Day)); a store's RSD 2023 recap on the
[CIMS site](https://www.cimsmusic.com/weekly-cims-chart/tag/Record+Store+Day) uses the same "1400". A 2017
[Retail Dive brief](https://www.retaildive.com/news/brick-and-mortar-record-stores-stage-revival/440989) put
independent stores at "about 2,400". Use 1,400, the RSD-participating stores.

### Gap 1: RSD order planning, store-side only

**Problem:** the RSD list comes out weeks before the day; a store must guess how many of each title to order from
each distributor, pays up front with no returns, and often gets fewer copies than ordered.

**Evidence:**

- A small shop on RSD ordering: "If we don't order big then we don't get the big releases."
  ([Drowned in Sound, 2011-04-15](https://www.drownedinsound.org/archive-guest-post-record-store-day-why-it-s-great-but-not-perfect-4142470/)).
- Another shop there: "None of the RSD stock is sale or return, you're stuck with it."
- A UK shop on RSD: it causes "huge logistical and cash flow problems"
  ([Drift Records, 2022-02-17](https://driftrecords.com/blogs/drift/record-store-day-is-harming-not-helping-independent-music-shops-like-mine)).
- A store FAQ: customers may name titles they want, but this "in no way reserves a copy for them"
  ([Cameron Records](https://cameronrecords.com/pages/record-store-day-faq), date not shown). Stores already gather
  wants to size orders.

Three outlets with store voices; the strongest is from 2011. No store asks for software. Critic cap: evidence 4–5.

**What they use today:** the RSD list PDF, distributor order forms, customer wish lists on paper or email.

**Willingness to pay:** unknown and seasonal. RSD runs twice a year (April and Black Friday); a monthly price is hard
to justify. Critic band: 3–4.

**New entrants**

- **Count: 0 since 2024-12** for stores. RSD Assistant is the shopper's side and dates from 2017.
- **Who built them:** none found.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "record store day" (73, none about RSD; mostly "store records" student
    projects), "vinyl hold list" (0).
  - Product Hunt and Indie Hackers by web search: nothing.
  - Record-store POS pages (Common Ground, TWICE, Disconnect): no RSD features named.
  - App Store: RSD Assistant (shopper side). Google Play: not searched separately.
  - Forums and blogs: store FAQs describe wish lists taken by hand; no "I built" or spreadsheet post from a store
    found.

**Revenue potential**

- **Niche buyers:** 1,400.
- **Share with this problem:** 60%, a guess: RSD stores ordering enough titles to need a plan. App buyers: 840.
- **Price:** $10 a month, a guess; a per-event price ($29 per RSD) may fit better.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 4 | $40 | $480 |
| Medium | 2% | 16 | $160 | $1,920 |
| High | 5% | 42 | $420 | $5,040 |

The tool must never reserve, pre-sell or allocate copies to customers (see notes at the top).

### Gap 2: customer want lists and special orders

**Problem:** customers ask for records the store doesn't have; the store notes them, orders some, and has to
remember who asked when the record arrives.

**Evidence:**

- A Vermont shop owner on ordering: he gets a record "if two different customers asked me about a record and I didn't
  have it" ([Autumn Records interview](https://www.ienjoymusic.net/interview-greg-davis-autumn-records), date not
  shown).
- The same owner: "we'll check it out and maybe order it" (on customers' suggestions).
- An online record retailer's notify-me page: "Stock email notifications are sent in chronological order"
  ([Turntable Lab](https://turntablelab.com/pages/stock-notifications)); the job exists online, built into web
  shops.
- Spindig's pitch is the collector side of the same job (see section 2).

One shop voice and two product pages. Critic cap: evidence 3.

**What they use today:** memory, paper lists, POS customer notes; Shopify back-in-stock apps for web shops.

**Willingness to pay:** some. Rain's general retail POS lists "Special Order Tracking" in its $99 tier (see
`yarn-shops.md`); record-store POS pages don't list it. Critic band: 3–4.

**New entrants**

- **Count: 1 since 2024-12,** collector-facing: [Spindig](https://apps.shopify.com/spindig-inventory) (2026-05-20,
  company, free). Store-side want lists: 0. General Shopify wishlist and restock apps keep appearing (search results
  named one launched 2026-09-10; not read, not counted).
  [VintageVinylStore](https://github.com/RabadeJanhvi-45/VintageVinylStore) (2026-07-18) has a "wantlist" module but
  reads as a coursework project; not counted.
- **Who built them:** a small company (Spindig); student developers.
- **Searched:**
  - GitHub, since 2024-12-01: "record store inventory" (496, general store CRUD; one record-store app), "vinyl store
    inventory" (8), "record shop pos" (50, none for records).
  - Product Hunt and Indie Hackers by web search: nothing.
  - "Common Ground alternatives": the vendor's own comparison article names general POS tools.
  - App Store: no store-side want-list app found. Shopify App Store: generic wishlist apps.
  - Forums: a Straight Dope thread on starting a record store
    ([page 9, 2024](https://boards.straightdope.com/t/im-starting-a-record-store-help-me-avoid-critical-mistakes/1000197?page=9))
    has no want-list or software talk.

**Revenue potential**

- **Niche buyers:** 1,400.
- **Share with this problem:** 70%, a guess: stores that take special orders or keep want lists. App buyers: 980.
- **Price:** $12 a month, a guess near small Shopify add-ons ($9–29).

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 4 | $48 | $576 |
| Medium | 2% | 19 | $228 | $2,736 |
| High | 5% | 49 | $588 | $7,056 |

### Gap 3: a used-collection buy log

**Problem:** stores buy used records every day, by the piece or by the collection, at a share of resale, in cash or
store credit, and need to record what they paid and to whom.

**Evidence:**

- A large LA store's owner: "We buy thousands of records every day"
  ([Yamaha Hub, 2021-07-15](https://hub.yamaha.com/audio/vinyl/secrets-of-running-a-record-store)).
- A Seattle owner there: "We make it a point to pay people fairly for their collections."
- A store's sell page: "In general, we offer 50% of what we will retail the item at."
  ([Plaid Room Records](https://plaidroomrecords.com/pages/sell-us-your-records)).
- A Toronto store: "Payment is usually by e-transfer; small purchases can be paid in cash."
  ([Kop's Records](https://www.kopsrecords.ca/we-buy-records/how-we-buy/)).
- A Vermont owner started by "buying as many used records as I possibly could"
  ([Autumn Records](https://www.ienjoymusic.net/interview-greg-davis-autumn-records)).

Five outlets show the practice; nobody calls the record-keeping a pain. Critic cap: evidence 3.

**What they use today:** TWICE (buybacks, from €99), POS notes, paper.

**Willingness to pay:** some for funded tools; nothing read shows a small store paying for buy-in tracking alone.
Critic band: 3.

**New entrants**

- **Count: 2 since 2024-12, demo-grade:** [33-half](https://github.com/RobbenWijanathan/33-half) (2026-09-16), a
  Laravel store with "trade-in quotes with photos" and store credit, on "sample store data";
  [VintageVinylStore](https://github.com/RabadeJanhvi-45/VintageVinylStore) (2026-07-18), a Java console app with
  trade-in valuation and consignment. Neither says a store uses it. By the two-entrant rule this counts as filling,
  but neither is a product.
- **Who built them:** individual developers, likely students.
- **Searched:** the Gap 2 GitHub queries; TWICE and Music Shop 360 pages; store buy pages above. No store's "I built"
  post found.

**Revenue potential**

- **Niche buyers:** 1,400.
- **Share with this problem:** 60%, a guess: stores buying used stock over the counter (most stores read buy used).
  App buyers: 840.
- **Price:** $15 a month, a guess below TWICE.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 4 | $60 | $720 |
| Medium | 2% | 16 | $240 | $2,880 |
| High | 5% | 42 | $630 | $7,560 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://recordstoreday.com/ | event organizer | no | yes (403) |
| https://recordstoreday.com/CustomPage/614 | event organizer | no | yes (403) |
| https://www.recordstoreday.co.uk/faq | event organizer (UK) | yes | no |
| https://cameronrecords.com/pages/record-store-day-faq | store page | yes | no |
| https://www.crashrecords.co.uk/blogs/news/record-store-day-2025 | store page | yes | no |
| https://comebackvinyl.com/pages/record-store-day | store page | yes | no |
| https://rockinghorse.net/blogs/news/record-store-day-2025-faq | store page | no | yes (404) |
| https://americansongwriter.com/record-store-owner-rsd-is-killing-my-shop-we-simply-cant-make-enough-records | news | no (supply delays, not used) | no |
| https://driftrecords.com/blogs/drift/record-store-day-is-harming-not-helping-independent-music-shops-like-mine | store blog | yes | no |
| https://www.otherrecordlabels.com/other-record-labels-blog/record-stores | podcast page | no (blurb only) | no |
| https://hub.yamaha.com/audio/vinyl/secrets-of-running-a-record-store | manufacturer blog | yes | no |
| https://www.billboard.com/?p=8546794 | news | no | yes (redirect to a paywall gateway, not followed) |
| https://boards.straightdope.com/t/im-starting-a-record-store-help-me-avoid-critical-mistakes/1000197?page=9 | forum | yes (searched, nothing found) | no |
| https://www.ienjoymusic.net/interview-greg-davis-autumn-records | interview | yes | no |
| https://www.drownedinsound.org/archive-guest-post-record-store-day-why-it-s-great-but-not-perfect-4142470/ | blog | yes | no |
| https://common-ground.io/articles/e-commerce-pos-solution-for-independent-record-stores | vendor page | yes | no |
| https://common-ground.io/pricing | vendor page | yes | no |
| https://squareup.com/us/en/app-marketplace/app/disconnect-discogs-integration | app marketplace | yes | no |
| https://constacloud.com/disconnect/pos-system-for-discogs-sellers.html | vendor page | yes | no |
| https://apps.shopify.com/discogs-importer | app marketplace | yes | no |
| https://apps.shopify.com/spindig-inventory | app marketplace | yes | no |
| https://www.musicware.com/ | vendor page | no (placeholder) | no |
| https://support.discogs.com/hc/en-us/articles/360001566193 | marketplace | no | yes (403) |
| https://www.discogs.com/selling/ | marketplace | no | yes (403) |
| https://www.twicecommerce.com/resell/vinyl-records | vendor page | yes | no |
| https://www.twicecommerce.com/pricing | vendor page | yes | no |
| https://musicshop360.com/music-store-trade-in-software | vendor page | yes | no |
| https://musicshop360.com/pricing | vendor page | yes | no |
| https://www.recycledrecordslp.com/?p=68844 | store page | no | yes (connection refused) |
| https://www.kopsrecords.ca/we-buy-records/how-we-buy/ | store page | yes | no |
| https://plaidroomrecords.com/pages/sell-us-your-records | store page | yes | no |
| https://turntablelab.com/pages/stock-notifications | store page | yes | no |
| https://www.phoenixnewtimes.com/?p=40598023 | news | no | yes (403) |
| https://en.wikipedia.org/wiki/Record_Store_Day | encyclopedia | yes | no |
| https://www.crunchbase.com/event/record-store-day-2015418 | directory | no | yes (403) |
| https://www.retaildive.com/news/brick-and-mortar-record-stores-stage-revival/440989 | news (2017) | yes | no |
| https://www.cimsmusic.com/weekly-cims-chart/tag/Record+Store+Day | trade coalition | yes | no |
| https://luminatedata.com/blog/record-store-day-2025-get-to-know-its-vinyl-buying-u-s-audience/ | market data | no (no store count) | no |
| https://apps.apple.com/app/id1228387394 | app store | yes | no |
| https://github.com/jamahlabrown-cmd/record-store-manager | repo | yes | no |
| https://github.com/jorgeabarajas/record-store-inventory-management-apps-script | repo | no (empty) | no |
| https://github.com/ryyang17/Procurement-Vinyl-Agent | repo | yes | no |
| https://github.com/RobbenWijanathan/33-half | repo | yes | no |
| https://github.com/RabadeJanhvi-45/VintageVinylStore | repo | yes | no |

**Totals:** 44 URLs; 30 gave evidence, 5 loaded without evidence, 9 refused or failed. By type: 9 store pages, 8
vendor pages, 5 repos, 4 news pages, 4 app store or marketplace listings, 3 event-organizer pages, 2 marketplace
pages, and 1 each of blog, forum, interview, manufacturer blog, podcast page, encyclopedia, directory, trade coalition
and market-data page.

**New entrants pass, 2026-12-07.** GitHub was searched through its API (repos created since 2024-12-01) and the repos
above read. [record-store-manager](https://github.com/jamahlabrown-cmd/record-store-manager) (2026-06-19) is built
for one named store (inventory and social media); the page doesn't say its author works there.
[Procurement-Vinyl-Agent](https://github.com/ryyang17/Procurement-Vinyl-Agent) (2026-03-02) is "An intelligent
procurement support system for an independent vinyl record store", using an AI agent with Discogs data. Neither fits
a gap above closely; both show builders working for single stores.

**Bias note:** the RSD ordering voices are old (2011) or UK (2022). No current U.S. store owner was read on RSD
ordering, and the official RSD site refused automated reading. Store FAQs show rules, not pain.

## 5. Reach notes

- **RSD stores:** about 1,400 U.S. stores; RSD's store locator lists them (refused here). Coalitions (CIMS and others)
  group stores regionally.
- **Buy lines and sell pages:** stores publish phone lines and buying hours for sellers (Plaid Room, Kop's), so
  owners are reachable directly.
- **Ten in a week?** Yes: stores have public sites and phones. Zach contacts them himself, outside RSD weeks.

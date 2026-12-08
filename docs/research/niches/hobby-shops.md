# Hobby shops (model trains and RC): sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`.

**Hard filters.** None applies. A deposit on a special order is paid by a customer to the shop for its own goods, not
money between users, and the app would record it rather than take it. Nothing here grades or prices collectibles.
Model trains and RC have no Pokémon or Rawmark overlap.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 4 | No tool built for train or RC shops found. GitHub's hobby-shop repos are student e-commerce projects; the nearest builds are a sports-card shop's pre-order form and consumers' comic pull lists. | [cpa-sports-card-preorders](https://github.com/josephbhicks09/cpa-sports-card-preorders) |
| Funded software | 2 | Retail POS covers special orders: Celerant ($125+, Walthers catalog link), Rain POS ($99 Startup lists special-order tracking), Microbiz (special orders and deposits). Shopify pre-order apps have free plans. Lightspeed and Shopify POS list purchase orders but not special orders. | [Celerant](https://www.celerant.com/industries/toy-hobby/), [Rain POS](https://rainpos.com/pricing), [Shopify apps](https://apps.shopify.com/categories/selling-products-purchase-options-pre-orders) |
| Buyers pay | 2 | Shops pay for POS ($89–350 a month), but no shop was read paying for, or asking for, a special-order tool. | [Lightspeed](https://www.lightspeedhq.com/pos/retail/pricing/), [Shopify POS](https://www.shopify.com/pos/pricing) |
| Reach | 3 | Hobbyist forums (OGR Forum) are readable; Trains.com's forums refused or didn't resolve. Horizon Hobby has a store finder; NMRA shows no count. No count of shops was read. | [OGR Forum](https://ogrforum.com/topic/pre-orders-and-financing), [Horizon Hobby stores](https://www.horizonhobby.com/stores) |
| Risk | 5 | Customer names and phone numbers. No legal blocker. | |
| **Total** | **16** | The quick score was 17, so the change is **−1**: funded software came in one lower, because general POS already does special orders. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer and job): none found for train or RC shops after GitHub, Product Hunt
and App Store searches. Nearby:

- Shopify pre-order and back-in-stock apps with free plans: STOQ (4,023 reviews), SMART Preorder (809), Notify Me!
  (4,098), Timesact (2,149), Duck (553), REZ (1,663)
  ([Shopify category](https://apps.shopify.com/categories/selling-products-purchase-options-pre-orders)). For a shop's
  website, not its counter.
- Shops' own request pages: one train shop takes special orders by phone, email or a request page
  ([shop policy](https://ictrainsandhobbies.com/pages/special-orders-preorders)).

**Funded industry software** (prices read from pricing pages unless marked):

| Product | Price | Fit |
|---|---|---|
| [Celerant](https://www.celerant.com/industries/toy-hobby/) | Cumulus Retail POS from $125 a month; with e-commerce from $350 | "Purchase Orders and Special Orders"; Walthers catalog import and electronic POs ([2025-01-30](https://www.retailitinsights.com/doc/celerant-and-walthers-simplify-data-entry-ordering-for-hobby-retailers-0001)) |
| [Rain POS](https://rainpos.com/pricing) | Startup $99 a month (annual); Core and Plus prices not shown | Special Order Tracking on Startup; its blog says it can "track pre-orders for new items" |
| [Microbiz](https://www.microbiz.com/?p=29791) | Not shown on the page read | Special orders and back orders, "Deposit Collection and Refunds" |
| [Lightspeed Retail](https://www.lightspeedhq.com/pos/retail/pricing/) | Basic $89, Core $149, Plus $289 a month | Purchase orders; special orders not listed |
| [Shopify POS](https://www.shopify.com/pos/pricing) | POS Pro $89 a month a location, billed yearly, on top of a Shopify plan ($39+) | Purchase orders; pre-orders only through apps |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Special orders and pre-orders per customer (the quick score's gap) | 0 for hobby shops; 1 sports-card shop form | $4,320 |
| 2. Long-lead pre-orders: telling each customer when a release date slips | 0 | $3,600 |
| 3. In-store want lists and back-in-stock calls | 0 for counters; many Shopify apps for websites | $3,000 |

All three are small because the buyer count is a placeholder of 1,000 shops. Even at ten times that, Gap 1's high
case would be about $43,000 a year, and the POS vendors above already list special orders.

**Niche buyers for all three gaps: not sourced.** No count of U.S. train or RC hobby shops could be read: IBISWorld's
hobby and toy stores pages returned empty responses (and that industry includes toy and craft chains), Walthers'
dealer locator returned 404, the Hobby Manufacturers Association's site didn't resolve, and Horizon Hobby's store
finder shows no total. The tables use **1,000 as a placeholder, not a source**; re-run them once a count is read.

### Gap 1: special orders and pre-orders per customer

**Problem:** customers ask the shop to order an engine, a kit or a part it doesn't stock, or to reserve an announced
release. The shop has to remember who ordered what, what deposit was taken, and call when it arrives. Some customers
never collect.

**Evidence:**

- A customer in a thread on pre-orders says their local shop "now requires a deposit" after past trouble: "because
  of this happening to them" ([OGR Forum, 2015-03-01](https://ogrforum.com/topic/pre-orders-and-financing)).
- Another customer in the same thread: "Payment due on delivery of item to store."
- On pre-orders a customer backed out of: "The dealer bears the entire financial risk in this situation."
  ([OGR Forum, 2012-03-09](https://ogrforum.com/topic/return-policies-be-careful); role not stated).
- A train shop's policy page: no deposit for in-store orders, a "small refundable 5% deposit" online, larger
  non-refundable deposits for costly items ([shop policy](https://ictrainsandhobbies.com/pages/special-orders-preorders)).

One forum (two threads, 2012 and 2015), customers' views, and one shop's policy. No dealer was read describing the
tracking as a pain, and nobody asks for software. Critic band: 3.

**What they use today:** POS special-order features (Celerant, Rain, Microbiz), paper, phone and email.

**Willingness to pay:** weak. POS suites at $99–125 include it, and a small shop's paper list costs nothing. Critic
band: 2–3.

**New entrants**

- **Count: 0 for hobby shops since 2024-12.** Not filling.
  - Nearby, not counted: [cpa-sports-card-preorders](https://github.com/josephbhicks09/cpa-sports-card-preorders)
    (2026-11-02): "A simple website for collecting customer preorder requests" for one sports-card business, "without
    taking payment". [FriendHouse](https://github.com/hazeco/FriendHouse) (2026-09-01): a student pre-order and shop
    system.
- **Who built them:** one card business (or its developer) and a student.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "hobby shop" (91; student e-commerce, a Gundam store), "customer
    preorders" (18; the card form and student projects), "preorder tracker" (46; consumers tracking their own
    pre-orders, a Pokémon restock tracker, a T-shirt pre-order), "special orders retail" (1, none), "model train
    inventory" (86; 1 collector inventory, a student project).
  - Product Hunt and Indie Hackers by web search: nothing for hobby shops.
  - "Celerant alternatives": not found as a page; POS vendors with hobby pages (Celerant, Microbiz, Rain, Lightspeed,
    Shopify) read instead.
  - App Store and Google Play by web search: nothing for counter special orders.
  - Forums: OGR Forum (customers); Trains.com refused (403) or didn't resolve. No "I built" from a shop.

**Revenue potential**

- **Niche buyers:** 1,000, a placeholder (see above).
- **Share with this problem:** 60%, a guess: shops that take special orders without a POS that tracks them. App
  buyers: 600.
- **Price:** $12 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 3 | $36 | $432 |
| Medium | 2% | 12 | $144 | $1,728 |
| High | 5% | 30 | $360 | $4,320 |

### Gap 2: long-lead pre-orders and slipping release dates

**Problem:** train makers announce models a year or more ahead. Dates slip, prices change, and the shop has to tell
each customer who reserved one.

**Evidence:**

- A customer on pre-orders: items "show up a year after their stated date"
  ([OGR Forum, 2015-03-02](https://ogrforum.com/topic/pre-orders-and-financing)).
- A train shop says pre-order prices may change at delivery if the currency, duties or maker's price move
  ([shop policy](https://ictrainsandhobbies.com/pages/special-orders-preorders)).
- Celerant and Walthers linked catalogs so shops can send purchase orders electronically
  ([Retail IT Insights, 2025-01-30](https://www.retailitinsights.com/doc/celerant-and-walthers-simplify-data-entry-ordering-for-hobby-retailers-0001));
  a vendor announcement, not a voice.

One customer and one policy page: critic band 2–3.

**What they use today:** distributors' announcements, the POS's purchase orders, and phone calls.

**Willingness to pay:** unknown; no shop was read on it. Critic band: 2.

**New entrants**

- **Count: 0 since 2024-12.**
- **Who built them:** none found.
- **Searched:** the same GitHub, Product Hunt, App Store and forum searches as Gap 1; "preorder tracker" repos are
  consumer tools for a buyer's own orders.

**Revenue potential**

- **Niche buyers:** 1,000, a placeholder.
- **Share with this problem:** 40%, a guess: train shops taking pre-orders on announced models. App buyers: 400.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 2 | $30 | $360 |
| Medium | 2% | 8 | $120 | $1,440 |
| High | 5% | 20 | $300 | $3,600 |

### Gap 3: in-store want lists and back-in-stock calls

**Problem:** a customer asks the counter to call when a part or a sold-out kit comes back. The shop writes it down and
may forget.

**Evidence:**

- Back-in-stock alerts are a large category for online shops: Notify Me! has 4,098 reviews and STOQ 4,023
  ([Shopify category](https://apps.shopify.com/categories/selling-products-purchase-options-pre-orders)). That shows
  demand from web stores in general, not from hobby counters.
- The train shop's policy invites customers to "just get in touch" for items it doesn't stock
  ([shop policy](https://ictrainsandhobbies.com/pages/special-orders-preorders)).

No hobby shop was read describing this. Evidence: 1–2.

**What they use today:** Shopify back-in-stock apps for web customers; paper at the counter.

**Willingness to pay:** free plans cover the web side. Critic band: 1–2.

**New entrants**

- **Count: 0 for counter want lists since 2024-12.** The Shopify apps above are established (launch dates not
  shown).
- **Who built them:** app companies, for web stores.
- **Searched:** the same GitHub and App Store searches as Gap 1; "pull list comic" on GitHub (16, consumer pull-list
  trackers for comic readers, not shops).

**Revenue potential**

- **Niche buyers:** 1,000, a placeholder.
- **Share with this problem:** 50%, a guess. App buyers: 500.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 2 | $20 | $240 |
| Medium | 2% | 10 | $100 | $1,200 |
| High | 5% | 25 | $250 | $3,000 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://ogrforum.com/topic/pre-orders-and-financing | forum (customers) | yes | no |
| https://ogrforum.com/topic/return-policies-be-careful | forum (customers) | yes | no |
| https://ictrainsandhobbies.com/pages/special-orders-preorders | shop policy | yes | no |
| https://www.celerant.com/industries/toy-hobby/ | vendor page | yes | no |
| https://www.microbiz.com/?p=29791 | vendor page | yes | no |
| https://rainpos.com/blog/hobby-store-inventory | vendor page (2024-10-09) | yes | no |
| https://rainpos.com/pricing | vendor page | yes | no |
| https://www.retailitinsights.com/doc/celerant-and-walthers-simplify-data-entry-ordering-for-hobby-retailers-0001 | trade press | yes | no |
| https://www.lightspeedhq.com/pos/retail/pricing/ | vendor page | yes | no |
| https://www.shopify.com/pos/pricing | vendor page | yes | no |
| https://apps.shopify.com/categories/selling-products-purchase-options-pre-orders | app directory | yes | no |
| https://www.nmra.org/ | association | no (no count) | no |
| https://www.horizonhobby.com/ | vendor page | no | no |
| https://www.horizonhobby.com/stores | vendor page | yes (store finder, no count) | no |
| https://www.buzzsprout.com/2526340/episodes/18678855-how-a-hobby-became-a-community-staple-and-grew-confidence-along-the-way | podcast | no (a craft maker, not a hobby shop) | no |
| https://forum.trains.com/t/canadian-model-trains-no-more/242486?page=2 | forum | no | yes (403) |
| https://cs.trains.com/mrr/f/88/t/295963.aspx?page=2 | forum | no | yes (host didn't resolve) |
| https://cs.trains.com/mrr/f/88/t/154631.aspx | forum | no | yes (host didn't resolve) |
| https://www.trains.com/mrr/news-reviews/ | trade press | no | yes (403) |
| https://pwrs.ca/dyn.Order_Payment_Policy.php | shop policy | no | yes (403) |
| https://www.walthers.com/dealer-locator | vendor page | no | yes (404) |
| https://www.hobbymanufacturers.org/ | association | no | yes (host didn't resolve) |
| https://www.ibisworld.com/united-states/number-of-businesses/hobby-toy-stores/1080/ | other (market data) | no | yes (empty 202) |
| https://www.ibisworld.com/industry-statistics/number-of-businesses/hobby-toy-stores-united-states/ | other (market data) | no | yes (empty 202) |
| https://www.ibisworld.com/united-states/industry/hobby-toy-stores/1080/ | other (market data) | no | yes (empty 202) |

**Totals:** 25 URLs; 12 gave evidence, 3 loaded without evidence, 10 refused or failed. By type: 9 vendor pages, 5
forums, 2 shop policies, 2 associations, 3 market-data pages, 2 trade press, 1 app directory, 1 podcast. GitHub repos
linked under each gap were read through GitHub's API (repos created since 2024-12-01).

**Bias note:** the only voices are customers on one forum, in threads from 2012 and 2015. No shop owner was read, and
the shop count is a placeholder. This file is weaker than its score suggests; it needs a count and an owner's voice
(Trains.com's dealer threads, read by hand) before the niche is picked.

## 5. Reach notes

- **Forums:** OGR Forum (readable) and Trains.com (refused here) have long dealer and customer threads.
- **Manufacturers' and distributors' store finders:** Horizon Hobby's "Find a Store" (search by ZIP; no total shown);
  Walthers' dealer locator returned 404.
- **Shows:** train shows and swap meets gather dealers locally (not researched here).
- **Ten in a week?** Yes. Hobby shops have phone numbers and websites, and the store finders list them by area. Zach
  contacts them himself.

# Antique mall booth vendors: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter applies: the gaps below only record a vendor's own items, sales and
rent; the mall collects money and pays the dealer, and no app here would sit in that flow.

The buyer is the **booth vendor** (dealer), not the mall owner. Mall owners are a separate, well-served buyer: every
mall POS found has a dealer portal (see section 2).

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | The quick score's job is crowded with recent builds for booth vendors: a free App Store app for antique dealers (2025), three GitHub apps for booth inventory and booth profit (Aug–Sep 2026), a reseller tool's new antique-booth guide (Sep 2026), and an AI app builder's landing page for exactly this app. | [Vendors' Village](https://apps.apple.com/us/app/id6744030514), [booth-vendor](https://github.com/SillyHippy/booth-vendor), [booth-profit-tracker](https://github.com/thbsml1/booth-profit-tracker), [Flippd guide](https://intercom.help/flippd/en/articles/16828510-how-do-i-use-flippd-for-my-antique-booth), [Emergent](https://emergent.sh/ai-app-builder/antique-booth-inventory) |
| Funded software | 3 | Mall POS products (Quail, SimpleConsign, GoAntiquing, ConsignCloud) give each dealer a portal for that mall's sales. Quail's free vendor app switches between booths in several Quail stores. Nothing read joins malls that run different systems. | [Quail](https://quailhq.com/), [Quail for Vendors](https://apps.apple.com/us/app/id1494924515), [GoAntiquing](https://goantiquing.net/), [SimpleConsign](https://www.simpleconsign.com/pricing) |
| Buyers pay | 2 | The vendor-side tools found are free (Quail for Vendors, Vendors' Village) or $4.99 a month (VendStats). Margins are thin: a former dealer on a forum thought about 10% of sellers made money. No vendor was found paying for booth software. | [VendStats](https://apps.apple.com/us/app/id6759027702), [Scavenger Life forum, 2019](https://www.scavengerlife.com/forums/topic/crazy-antique-mall-numbers/) |
| Reach | 3 | Vendors sit inside malls in clusters, but malls don't publish dealer lists, and dealer Facebook groups weren't readable. Reaching vendors means going through mall owners or walking booths. | [IBISWorld antique stores](https://www.ibisworld.com/united-states/number-of-businesses/antique-stores/6467/) |
| Risk | 5 | Item photos, costs and sale prices; no customer data, no legal blocker. | |
| **Total** | **15** | The quick score was 19, so the change is **−4**: builder density (−2), funded software (−1) and reach (−1) came in lower. The New entrants pass is what moved builder density. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for booth vendors):

- [Vendors' Village](https://apps.apple.com/us/app/id6744030514): free App Store app; the listing says it helps
  "antique dealers effortlessly track sales reports and manage inventory". Version 1.0 on 2025-04-10, individual
  seller, 8 ratings.
- [Quail for Vendors](https://apps.apple.com/us/app/id1494924515): free; a dealer's view of sales in malls that run
  Quail. Version 1.2 notes say it "shows the store in which you sold each item" for vendors in several stores.
  1.0 on 2020-01-15.
- [VendStats](https://apps.apple.com/us/app/id6759027702): sales, inventory and profit per event for market and booth
  vendors; Pro $4.99 a month or $29.99 a year. First version "Feb 26", year not shown.
- [Flippd's antique booth guide](https://intercom.help/flippd/en/articles/16828510-how-do-i-use-flippd-for-my-antique-booth)
  (2026-09-05): a reseller inventory tool set up for booths: "If you rent in more than one mall, create a parent per
  booth." Sales are recorded item by item against the mall; there's no import of the mall's statement. Flippd's
  pricing page redirected to a domain-sale site and wasn't read.
- GitHub repos (see Gap 1): booth-vendor, booth-profit-tracker, Metis Antique Marketplace Plus.
- [Tunul](https://journalofantiques.com/?p=77984): a phone POS and inventory app for antique dealers, written up in
  Journal of Antiques (post date not shown). Price not read.

**Funded industry software** (bought by the mall owner; prices read from pricing pages):

| Product | Price | What the dealer gets |
|---|---|---|
| [Quail](https://quailhq.com/) | $40 (30 vendors), $70 (60), $135 (unlimited) a month | Vendor portal and app with sales per booth |
| [SimpleConsign](https://www.simpleconsign.com/pricing) | Vendor Mall Plus $379 a month ($199 intro) | "Vendors manage their own items, check sales, and track balances 24/7." |
| [GoAntiquing](https://goantiquing.net/) | License $799 + $99 a year per shop; Dealer Gateway $2 per dealer a month | Daily sales; month-end settlement PDF only if the shop buys Gateway and backup |
| [ConsignCloud](https://consigncloud.com/pricing) | $139; Pro $189 per location | Vendor logins to manage inventory |
| [PuppetVendors](https://puppetvendors.com/solutions/antique-mall-software) | From $49 a month (Shopify app) | Sales credited to each dealer's booth; rent netted against payouts |
| [AntiqueSoft](https://antiquesoft.com/content/Dealer_Management.aspx) | Not shown | Mall-side dealer settlements and checks |

Each portal covers one mall's system. A vendor in a Quail mall and a GoAntiquing mall logs in twice and adds the
numbers up by hand.

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Sales and rent reconciliation across booths in several malls (the quick score's gap) | 5 (filling), plus free mall-side vendor apps | $19,200 |
| 2. Stock aging and markdown schedule per booth | 0 dedicated; general booth inventory apps hold the dates | $16,020 |
| 3. Sourcing-trip purchase log with cost per item | 1 (a self-hosted dealer system) | $14,400 |

None is a strong gap. Gap 1 is the most clearly wanted and the most crowded; Gaps 2 and 3 have room but their
evidence is practice, not pain.

**Niche buyers for all three gaps: a stand-in, not a vendor count.** No count of U.S. booth vendors could be read.
IBISWorld's antique stores page says "There is 13,362 Antique Stores in the US businesses as of 2024"
([IBISWorld](https://www.ibisworld.com/united-states/number-of-businesses/antique-stores/6467/)). That counts stores,
not the dealers inside malls (a mall holds dozens to hundreds), so it understates vendors, but it also includes
single-owner shops with no booths. The tables use **13,362 as a stand-in**; re-run them once a vendor count is read.

### Gap 1: sales and rent reconciliation across booths in several malls

**Problem:** a vendor with booths in two or three malls gets a different statement from each (rent, commission, card
fees, sales) and has to add them up to know whether each booth earns its rent.

**Evidence:**

- A booth seller relaying an overheard mall renter: "She pays $3800 in rent for the three spaces and 15% commission."
  ([Scavenger Life forum, 2019-04-22](https://www.scavengerlife.com/forums/topic/crazy-antique-mall-numbers/)).
- A former mall dealer in the same thread says many dealers "didn't know what a P&L statement was".
- A booth blog's dealer advice on multiple booths: "treating each booth like it's your only one."
  ([Booth Crush, 2016](https://boothcrush.blogspot.com/2016/01/why-does-my-antique-booth-suck.html)); another dealer
  there: "I look at my profits in 3 month blocks".
- A dealer blog commenter's rule: "Divide your total number of monthly sales into your total monthly rent."
  ([Miss Mustard Seed, 2014-03-18](https://missmustardseed.com/show-business-part-3/)).
- A blogger on mall fees: commission "often around 10 percent", rising to "13 to 15 percent" with card fees
  ([Atomic Redhead, 2019-11-14](https://atomicredhead.com/2019/11/14/antique-mall-dos-donts/)).

Four outlets show dealers doing booth math by hand; none asks for software. The critic would cap evidence at 3–4 (a
practice shown, little pain voiced).

**What they use today:** each mall's portal or printed statement, Quail for Vendors where malls run Quail, Flippd
with one storage location per booth, notebooks and spreadsheets.

**Willingness to pay:** low. The closest tools for this buyer are free (Quail for Vendors, Vendors' Village) or $4.99
(VendStats). Critic band: 1–2, because free tools built for this buyer and job exist and five more appeared in two
years.

**New entrants**

- **Count: 5 since 2024-12, so the gap is filling.**
  - [Vendors' Village](https://apps.apple.com/us/app/id6744030514) (1.0 on 2025-04-10, individual): sales reports and
    inventory for antique dealers; free.
  - [booth-vendor](https://github.com/SillyHippy/booth-vendor) (repo created 2026-08-30): "built for antique mall and
    consignment booth vendors"; tags items by booth, R004 price labels, rent and commission for tax reports, and a
    described (unverified) sync with GoAntiquing sales. One-click Cloudflare deploy.
  - [booth-profit-tracker](https://github.com/thbsml1/booth-profit-tracker) (2026-09-27): "know if your antique mall
    or flea market booth is actually making money"; README is only the tagline.
  - [Metis Antique Marketplace Plus](https://github.com/bennie-shearer/Metis_Antique_Marketplace_Plus) (2026-08-07):
    self-hosted system for dealers and mall operators, with booth rent, consignor splits and settlements. The README
    says only "Retired" about its author.
  - [Flippd's booth guide](https://intercom.help/flippd/en/articles/16828510-how-do-i-use-flippd-for-my-antique-booth)
    (2026-09-05): a reseller tool adding a booth workflow, one location per booth.
  - Not counted: [Tunul](https://journalofantiques.com/?p=77984) (date not shown), and
    [Emergent's landing page](https://emergent.sh/ai-app-builder/antique-booth-inventory) ("Create your antique booth
    inventory app in minutes with AI."; no date), which shows an AI builder targeting this exact app.
- **Who built them:** individual developers and one funded reseller tool. None says its author is a booth vendor. A
  vendor at an Arkansas antiques store built the store's own site and paint mixer "using Claude Code"
  ([suburban-market](https://github.com/addisonnelms-source/suburban-market), 2026-07-15), which shows owners in
  this trade building with AI, though not for this job.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "antique booth" (5: booth-vendor, booth-profit-tracker, Metis, a store
    site, a flea market site), "antique mall" (14: mostly malls' marketing sites; two empty or zip-only repos), "booth
    vendor sales" (5: farmers-market and craft-fair tools, a consignment payout CLI), "booth profit" (17: one
    relevant), "consignment booth" (2).
  - Product Hunt and Indie Hackers by web search: nothing for booth vendors.
  - Mall POS rivals named by each other's comparison pages: GoAntiquing, Quail, SimpleConsign, ConsignCloud,
    AntiqueSoft, PuppetVendors (all mall-side).
  - App Store: Vendors' Village, Quail for Vendors, VendStats, and BoothBrain (listing returned 404). Few ratings on
    any (4–10). Google Play: not searched separately.
  - Forums and blogs for "spreadsheet": a dealer who tried one ("before the spreadsheet was a hot mess",
    Miss Mustard Seed) and Etsy booth templates (search results only, not read). "I built" with AI builders: the
    Claude Code store site above.

**Revenue potential**

- **Niche buyers:** 13,362, a stand-in (see above).
- **Share with this problem:** 30%, a guess: vendors with booths in more than one mall. The forum and blogs show
  multi-booth dealers but no count. App buyers: 4,008.
- **Price:** $8 a month, a guess between VendStats ($4.99) and general small-business tools; free rivals cap it.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 20 | $160 | $1,920 |
| Medium | 2% | 80 | $640 | $7,680 |
| High | 5% | 200 | $1,600 | $19,200 |

The high case is unlikely: free apps for this buyer already exist, and new ones keep appearing.

### Gap 2: stock aging and markdown schedule per booth

**Problem:** one-of-a-kind items sit in a booth for months; dealers date tags and mark down or pull stale pieces by
memory.

**Evidence:**

- A dealer blog commenter: "Date your tags with the date you purchased the item."
  ([Miss Mustard Seed, 2014](https://missmustardseed.com/show-business-part-3/)).
- A booth dealer: "I get antsy when things are in my booth" (after six or seven months), marking down "with my red
  pen" ([Adirondack Girl at Heart, 2017-01-23](https://adirondackgirlatheart.com/booth-sales-december/)).
- A booth blog's rotation advice: mark down after a month and pull after two or three
  ([Booth Crush, 2016](https://boothcrush.blogspot.com/2016/01/why-does-my-antique-booth-suck.html)).
- The same dealer blog: "I do not keep an inventory of my antique, one-of-a-kind type pieces."

A practice shown in three outlets, but nobody calls it a pain. Critic cap: evidence 3.

**What they use today:** dated tags, a red pen, memory. Inventory apps (Flippd, Tunul, booth-vendor) store dates, but
none of those read schedules markdowns.

**Willingness to pay:** weak; the job is a feature of free inventory apps. Critic band: 2–3.

**New entrants**

- **Count: 0 dedicated since 2024-12.** The five booth inventory tools under Gap 1 hold item dates; none was read
  offering markdown schedules or aging alerts. Flippd's guide compares "what should be there against what is", a
  restock check, not aging.
- **Who built them:** see Gap 1.
- **Searched:** the Gap 1 searches, plus the app listings and READMEs read there for aging or markdown features. No
  separate GitHub query for "markdown" or "aging" was run, because both words collide with unrelated software terms.

**Revenue potential**

- **Niche buyers:** 13,362, a stand-in.
- **Share with this problem:** 40%, a guess: dealers who mark down or rotate stock on a schedule (two blogs and a
  forum describe it). App buyers: 5,344.
- **Price:** $5 a month, a guess; it competes with free inventory apps.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 26 | $130 | $1,560 |
| Medium | 2% | 106 | $530 | $6,360 |
| High | 5% | 267 | $1,335 | $16,020 |

### Gap 3: a sourcing-trip purchase log with cost per item

**Problem:** dealers buy at yard sales, estate sales and auctions, often in cash, and lose the cost of each piece by
the time it sells.

**Evidence:**

- A dealer blog commenter: "I keep a note book in my truck" for yard-sale buys
  ([Miss Mustard Seed, 2014](https://missmustardseed.com/show-business-part-3/)); another: "mark it as 'Cost of Goods
  Sold'" for cash purchases.
- A booth dealer: "I like to keep the cost of goods sold at about 10%."; a two-booth commenter "stopped keeping track
  of my COGS" because "It's all I need for my taxes anyway"
  ([Adirondack Girl at Heart, 2017](https://adirondackgirlatheart.com/booth-sales-december/)).

Two outlets, both older. Critic cap: evidence 3.

**What they use today:** notebooks, receipts, total restock spend for taxes.

**Willingness to pay:** weak. Some dealers deliberately track only totals. Critic band: 2–3.

**New entrants**

- **Count: 1 since 2024-12.** [Metis Antique Marketplace Plus](https://github.com/bennie-shearer/Metis_Antique_Marketplace_Plus)
  (2026-08-07) records inventory, costs and P&L for dealers, self-hosted. StockNinja, linked from a collector-tools
  page as an antique dealers' tool, wasn't read (its own host wasn't fetched), so it isn't counted.
- **Who built them:** an individual developer.
- **Searched:** the Gap 1 searches; the [World Class Antiques tools page](https://worldclassantiques.com/StockNinja.aspx)
  (an index, not StockNinja's page).

**Revenue potential**

- **Niche buyers:** 13,362, a stand-in.
- **Share with this problem:** 30%, a guess: dealers who source in cash and track cost per item.
  App buyers: 4,008.
- **Price:** $6 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 20 | $120 | $1,440 |
| Medium | 2% | 80 | $480 | $5,760 |
| High | 5% | 200 | $1,200 | $14,400 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://intercom.help/flippd/en/articles/16828510-how-do-i-use-flippd-for-my-antique-booth | vendor help page | yes | no |
| https://flippd.com/pricing | vendor page | no | yes (redirect to a domain-sale site, not followed) |
| https://worldclassantiques.com/StockNinja.aspx | directory | no (index page) | no |
| https://worldclassantiques.com/blog/?p=175827 | blog | no (index page) | no |
| https://quailhq.com/ | vendor page | yes | no |
| https://quailhq.com/llms.txt | vendor page | yes | no |
| https://puppetvendors.com/solutions/antique-mall-software | vendor page | yes | no |
| https://www.simpleconsign.com/pricing | vendor page | yes | no |
| https://simpleconsign.com/antique-malls | vendor page | yes | no |
| https://goantiquing.net/ | vendor page | yes | no |
| https://antiquesoft.com/content/Dealer_Management.aspx | vendor page | yes | no |
| https://consigncloud.com/pricing | vendor page | yes | no |
| https://brassarmadillo.com/dealer-info/ | mall page | no (truncated to title) | no |
| https://www.capterra.com/p/146574/AntiqueSoft/reviews/ | review site | no | yes (403) |
| https://www.scavengerlife.com/forums/topic/crazy-antique-mall-numbers/ | forum | yes | no |
| https://adirondackgirlatheart.com/booth-sales-december/ | blog (booth dealer) | yes | no |
| https://boothcrush.blogspot.com/2016/01/why-does-my-antique-booth-suck.html | blog (booth dealers) | yes | no |
| https://atomicredhead.com/2019/11/14/antique-mall-dos-donts/ | blog (dealer) | yes | no |
| https://community.ebay.com/forum/selling-57920/topic/how-do-antique-stores-stay-open-475142/ | forum | no (navigation only) | no |
| https://community.squareup.com/t5/Feedback-Discussions/Commission-splits-booth-rent-month-end-reporting-tracking-sales/td-p/850746 | forum | no (empty 202) | yes |
| https://missmustardseed.com/show-business-part-3/ | blog (show and booth vendor) | yes | no |
| https://github.com/thbsml1/booth-profit-tracker | repo | yes | no |
| https://github.com/SillyHippy/booth-vendor | repo | yes | no |
| https://github.com/addisonnelms-source/suburban-market | repo | yes | no |
| https://github.com/bennie-shearer/Metis_Antique_Marketplace_Plus | repo | yes | no |
| https://github.com/jflores1391/antique-mall-app | repo | no (zip only) | no |
| https://github.com/dallowryllc/antique-mall-software | repo | no (empty) | no |
| https://github.com/OpenCode-Projects-AtlasRearden8/consignment-payout-splitter-cli | repo | no (mall-side) | no |
| https://apps.apple.com/us/app/id6744030514 | app store | yes | no |
| https://apps.apple.com/us/app/id1494924515 | app store | yes | no |
| https://apps.apple.com/ca/app/boothbrain/id6754667277 | app store | no | yes (404) |
| https://apps.apple.com/us/app/id6759027702 | app store | yes | no |
| https://emergent.sh/ai-app-builder/antique-booth-inventory | vendor page (AI builder) | yes | no |
| https://journalofantiques.com/?p=77984 | trade magazine | yes | no |
| https://www.ibisworld.com/united-states/number-of-businesses/antique-stores/6467/ | market data | yes | no |
| https://poidata.io/report/antique-store/united-states | market data | no | yes (403) |

**Totals:** 36 URLs; 24 gave evidence, 7 loaded without evidence, 5 refused or failed. By type: 11 vendor pages,
7 repos, 5 blogs, 4 app store pages, 3 forums, 2 market-data pages, and 1 each of directory, mall page, review site
and trade magazine.

**New entrants pass, 2026-12-07.** GitHub was searched through its API (repos created since 2024-12-01); the repos
above were read. App Store listings were found by web search and read.

**Bias note:** the dealer voices are from blogs and one forum thread, all 2014–2019; no current dealer voice was
read. Dealers mostly talk in Facebook groups and on Reddit, neither readable here. Vendor pages describe the mall
side only.

## 5. Reach notes

- **Through malls:** each mall holds many dealers (the forum renter above had three spaces in one mall); mall
  owners already buy dealer-portal software, so
  a vendor tool would likely reach vendors through their malls' desks and bulletin boards.
- **Mall directories:** many malls run small marketing sites (14 new mall sites on GitHub alone since 2024-12), but
  none lists its dealers.
- **Ten in a week?** Possible only in person: walk two or three malls, leave a card in booths, or ask the desk. No
  public dealer contact lists were found. Zach contacts them himself.

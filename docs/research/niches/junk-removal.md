# Junk removal: sourced niche score

Baseline pass, 2026-12-07. Web search, web fetch and the built-in browser; no Reddit and no accounts. Every quote below
was read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies to the three gaps below: nothing needs a
lawyer, moves money between users or serves financial services. Customer-to-hauler quote marketplaces exist in this
niche; they would move money between users and are left out.

No public trade forum for junk haulers was found. LawnSite's junk thread refused automated reading (HTTP 402), and
Thumbtack's junk removal group has 10 members. Operator voices here come from podcast transcripts and one coach's
community post.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 1 | About ten GitHub quote tools for junk removal since 2024-12, several from junk companies' own accounts, plus owner-built CRMs. One estimates the load from a phone photo with an on-device model. | [Iron Mule Quote](https://github.com/Hidude58/Iron-Mule-Quote), [junkquote-pro](https://github.com/CkoJunkRemoval/junkquote-pro), [own CRM](https://github.com/kpwhelan/junk-removal-crm-api) |
| Funded software | 2 | HaulHQ is built for junk removal and dumpster rental at $1.50 a job; Docket serves junk and dumpster firms; QuoteIQ starts at $29.99 with AI tools; Jobber and Housecall Pro run junk pages. | [HaulHQ](https://www.producthunt.com/products/haulhq), [QuoteIQ](https://myquoteiq.com/pricing/), [Jobber](https://getjobber.com/industries/junk-removal-software/) |
| Buyers pay | 4 | Owners on podcasts name their paid tools: Housecall Pro at a one-truck firm, Docket as "the software that we love". | [Superpro](https://www.housecallpro.com/resources/superpro-podcast-s3e94-aj-dehseraei-junk-fairy/), [Waste to Wealth](https://www.buzzsprout.com/2465859/episodes/18177200-from-side-hustle-to-junk-business) |
| Reach | 3 | A public directory lists 34,864 junk removal companies with their Google ratings and published prices. No association or open forum was found. | [Compare Junk Removal](https://comparejunkremoval.com/), [Thumbtack group](https://community.thumbtack.com/group/63-junk-removal-pros) |
| Risk | 4 | Photos of customers' homes and belongings, addresses. Hauling rules and disposal law are the operator's. | |
| **Total** | **14** | The quick score was 17, so the change is **−3**: builder density came in three points lower (−3). The other four factors match the quick score. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer):

- About ten GitHub quote calculators and estimators since 2024-12 (see Gap 1), including
  [Iron Mule Quote](https://github.com/Hidude58/Iron-Mule-Quote) (2026-08-24), a phone web app whose photo analysis
  "uses a free on-device TensorFlow.js / COCO-SSD model".
- Owner-built CRMs: "CRM API for my junk removal business"
  ([junk-removal-crm-api](https://github.com/kpwhelan/junk-removal-crm-api), 2026-06-07) and a cleanout company's job
  tracker with before-and-after photos ([junk-crm](https://github.com/aandpcleanoutsNJ/junk-crm), 2026-09-28).
- [junkflow-crm](https://github.com/BuiltByCobe/junkflow-crm) (2026-10-13): a CRM for junk removal with an "itemized
  quote builder, dump-fee aware profit check, and rate card prototype".
- Free open data: [dumpster-rental-market-data](https://github.com/Daniel1ux/dumpster-rental-market-data) (2026-11-15)
  publishes dumpster prices and landfill tipping fees.

**Funded industry software** (prices read from pricing pages and listings):

| Product | Price | Fit |
|---|---|---|
| [HaulHQ](https://www.producthunt.com/products/haulhq) | Free to start; $1.50 per job (Product Hunt listing, "Launched 6mo ago") | Built for junk removal and dumpster rental: scheduling, dispatch, AI chatbot, payments |
| [Docket](https://www.yourdocket.com/pricing) | Price not shown (page didn't render) | Junk removal and dumpster software; an owner on a podcast calls it "the software that we love" |
| [QuoteIQ](https://myquoteiq.com/pricing/) | $29.99 (1 user) to $699.99 a month | Quotes and scheduling, AI tools on every plan |
| [Jobber](https://www.getjobber.com/pricing/) | Core $49 a month ($29 billed annually) | General; runs a junk removal landing page |
| [Housecall Pro](https://www.housecallpro.com/pricing/) | Basic $79 a month ($59 billed annually) | General; a one-truck junk owner uses it |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Truck-volume quotes from customer photos (the quick score's gap) | 10+ (filling), several owner-built | $209,040 |
| 2. Profit per load: dump fees against scrap and resale offsets | 1 (junkflow-crm's "dump-fee aware profit check") | $125,460 |
| 3. A log of salvaged items to resell or donate | 0 for haulers | $52,200 |

Gap 1 is closed for the lab: owners are building it themselves. Gap 2 is the most specific to this trade and has one
entrant, but its evidence is two podcasts. The high cases are large because the directory count is large.

**Niche buyers for all three gaps:** Compare Junk Removal says it "lists 34,864 companies across the 50 states and DC",
with "ratings checked Dec 7, 2026" ([comparejunkremoval.com](https://comparejunkremoval.com/), read 2026-12-07). It
counts every company that serves a location, so it likely includes movers, dumpster firms and franchise branches. A
keyword database finds only "2,558 company matches for junk removal services"
([RevenueBase](https://revenuebase.ai/companies/junk-removal-services/united-states), November 2026), a narrower
match. No census-style count was readable (IBISWorld's waste collection page shows "xx"). Use 34,864 and read the
cases as upper bounds.

### Gap 1: truck-volume quotes from customer photos

**Problem:** customers describe a "small" cleanout by phone. Owners quote from photos, drive out to estimate, or
risk underpricing.

**Evidence:**

- The owner of a Georgia junk removal and demolition firm: "We either get photos from them to do an estimate", or a
  free in-person estimate; and "Never over the phone."
  ([Jobber podcast, date not shown](https://www.getjobber.com/podcast/s6e5-hunter-patrick/)).
- A junk removal coach and operator, on a photo-quoted "small garage cleanout": "This is where a lot of junk removal
  businesses get burned." ([Skool post, "Jun 25", year not shown](https://www.skool.com/junk-raider-university-9923/how-would-you-price-this-job)).
- A one-truck owner on closing rates: "A high close rate can mean you're undercharging."
  ([Housecall Pro Superpro podcast, 2026-02-02](https://www.housecallpro.com/resources/superpro-podcast-s3e94-aj-dehseraei-junk-fairy/)).

Three outlets, two of them vendor podcasts. The problem is shown; owners answer it by building their own tools rather
than asking for one. Evidence caps at 4.

**What they use today:** photos by text, on-site estimates, load tiers (Compare Junk Removal's median of 1,836
companies' published prices: minimum pickup $105, half truckload $349, full truckload $600).

**Willingness to pay:** owners pay for general tools, but free and owner-built photo quoters keep appearing. Critic
band: 1–2.

**New entrants**

- **Count: 10+ since 2024-12, so the gap is filling.**
  - [Iron Mule Quote](https://github.com/Hidude58/Iron-Mule-Quote) (2026-08-24): on-device photo analysis to "a fair
    starting range, with onsite verification before loading".
  - [nextjs-junk-hauler](https://github.com/tannerk711/nextjs-junk-hauler) (2025-11-01): "quote system with Cloudinary
    and AI estimation".
  - [junkquote-pro](https://github.com/CkoJunkRemoval/junkquote-pro) (2026-07-02): "estimating software for junk
    removal companies", from an account named for a junk removal company.
  - [Gordins-Junk-Removal-Quoter](https://github.com/jgordin12-ship-it/Gordins-Junk-Removal-Quoter) (2026-08-09, no
    README), [pickup-my-stuff-quote-app](https://github.com/Pirate1977/pickup-my-stuff-quote-app) (2026-04-10),
    [junk-quote](https://github.com/jose89sin/junk-quote) (2026-05-24),
    [quote-calculator](https://github.com/kevY-ux/quote-calculator) ("Junk removal pricing calculator", 2026-01-28),
    [junk-removal-app-.](https://github.com/HereNthere-maker/junk-removal-app-.) (quote and booking, 2026-05-28),
    [junkflow-crm](https://github.com/BuiltByCobe/junkflow-crm) (itemized quote builder, 2026-10-13) and
    [QuickQuote](https://github.com/jamesculp247-hub/QuickQuote) (several trades, $19 a month, 2026-04-21).
  - Not counted: [junk-removal-marketplace](https://github.com/fitzhall/junk-removal-marketplace) (2025-09-24), an AI
    photo-quote marketplace between customers and haulers;
    [My Easy Junk Removal](https://apps.apple.com/us/app/id6744930511) (App Store, 1.0 on 2025-06-05), where customers
    collect offers; [Junk Shot](https://apps.apple.com/us/app/id474444789), one hauler's own photo-quote app since 2015.
- **Who built them:** junk removal owners (judging by account and repo names) and individual developers. Several
  repos carry a business's name.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "junk removal quote" (40, about 10 relevant), "junk removal estimate" (8,
    3 relevant), "junk removal crm" (8, 4 owner or single-business CRMs), "junk removal" (rate-limited, not counted).
  - Product Hunt by web search: HaulHQ ("Launched 6mo ago"), no photo quoter.
  - "Best junk removal software" pages: Jobber, Housecall Pro and QuoteIQ market to haulers; Docket and HaulHQ are
    built for them.
  - App Store by web search and listing pages: My Easy Junk Removal, Junk Shot; ScanJunk, JunkHop and LoadUp
    listings returned 404.
  - Forums: no open forum; LawnSite refused (402); the Thumbtack group's posts need a sign-in.

**Revenue potential**

- **Niche buyers:** 34,864 (Compare Junk Removal).
- **Share with this problem:** 50%, a guess: haulers who quote from photos as well as on site (one owner does both).
  App buyers: 17,432.
- **Price:** $20 a month, a guess, under QuoteIQ's $29.99 and near QuickQuote's $19.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 87 | $1,740 | $20,880 |
| Medium | 2% | 348 | $6,960 | $83,520 |
| High | 5% | 871 | $17,420 | $209,040 |

Even the minimal case is doubtful: owners in this trade are building this tool themselves, often for free.

### Gap 2: profit per load, with dump fees against scrap and resale offsets

**Problem:** each load costs a dump fee that varies by site and state. Owners offset it with scrap metal and resold
furniture, but few see the net per load or per job type.

**Evidence:**

- The Georgia owner: dump fees there range "from 30 to $70", and on scrap metal, "Well, that just offset my dump
  fee." ([Jobber podcast](https://www.getjobber.com/podcast/s6e5-hunter-patrick/), date not shown).
- A podcast host to a junk removal guest: "if you're having to pay for dump fees on your end"
  ([Waste to Wealth, 2025-11-18](https://www.buzzsprout.com/2465859/episodes/18177200-from-side-hustle-to-junk-business)).
- The one-truck owner on tracking: "In the beginning, it was paper and pencil."
  ([Superpro, 2026-02-02](https://www.housecallpro.com/resources/superpro-podcast-s3e94-aj-dehseraei-junk-fairy/)).

Three podcast episodes; owners describe the cost and offsets but nobody asks for a per-load tool. Evidence caps at
3–4.

**What they use today:** Housecall Pro, Docket, Jobber, spreadsheets, paper.

**Willingness to pay:** owners pay $29–79 for general tools; a per-load margin view isn't shown in them. Critic band:
3–4.

**New entrants**

- **Count: 1 since 2024-12.** [junkflow-crm](https://github.com/BuiltByCobe/junkflow-crm) (2026-10-13) includes a
  "dump-fee aware profit check" as a prototype. Not counted: the free
  [dumpster-rental-market-data](https://github.com/Daniel1ux/dumpster-rental-market-data) (2026-11-15) publishes
  landfill tipping fees, which a tool could use.
- **Who built them:** an individual developer.
- **Searched:** GitHub "dump fee" (15, 1 relevant data set), "junk removal crm" (8), and the searches above; Product
  Hunt (HaulHQ lists payments and dispatch, not margin); the junk pages of Jobber and Housecall Pro.

**Revenue potential**

- **Niche buyers:** 34,864.
- **Share with this problem:** 40%, a guess: owners who haul to paid dump sites and scrap or resell part of the load.
  App buyers: 13,945.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 69 | $1,035 | $12,420 |
| Medium | 2% | 278 | $4,170 | $50,040 |
| High | 5% | 697 | $10,455 | $125,460 |

### Gap 3: a log of salvaged items to resell or donate

**Problem:** good furniture and scrap pulled from jobs is resold or donated, but the items, what they sold for and the
donation records live in the owner's head and phone.

**Evidence:**

- The Georgia owner: put it "on Facebook, sell it for a hundred, 150 bucks", and the episode notes say recycling and
  donating "help with marketing" ([Jobber podcast](https://www.getjobber.com/podcast/s6e5-hunter-patrick/)).

One outlet. Evidence caps at 2–3.

**What they use today:** Facebook Marketplace, a shop or storage unit, memory.

**Willingness to pay:** not shown. Critic band: 2–3.

**New entrants**

- **Count: 0 for haulers since 2024-12.** Not counted: [junksort](https://github.com/echocoredesigns/junksort)
  (2026-11-27), a personal inventory and resale assistant for consumers.
- **Who built them:** none for this buyer.
- **Searched:** GitHub "junk resale inventory" (3: junksort and two junkyard-parts scripts); the searches above.

**Revenue potential**

- **Niche buyers:** 34,864.
- **Share with this problem:** 25%, a guess resting on one owner's account. App buyers: 8,716.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 43 | $430 | $5,160 |
| Medium | 2% | 174 | $1,740 | $20,880 |
| High | 5% | 435 | $4,350 | $52,200 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.getjobber.com/podcast/s6e5-hunter-patrick/ | podcast transcript (vendor-run, owner guest) | yes | no |
| https://www.housecallpro.com/resources/superpro-podcast-s3e94-aj-dehseraei-junk-fairy/ | podcast transcript (vendor-run, owner guest) | yes | no |
| https://www.buzzsprout.com/2465859/episodes/18177200-from-side-hustle-to-junk-business | podcast transcript | yes | no |
| https://www.skool.com/junk-raider-university-9923/how-would-you-price-this-job | community post (coach) | yes | no |
| https://comparejunkremoval.com/ | directory | yes | no |
| https://revenuebase.ai/companies/junk-removal-services/united-states | business database | yes | no |
| https://community.thumbtack.com/group/63-junk-removal-pros | community | yes (10 members) | no |
| https://www.lawnsite.com/threads/junk-removal-business.487535/ | forum | no | yes (402) |
| https://www.ibisworld.com/industry-statistics/number-of-businesses/waste-collection-services-united-states/ | market data | no ("xx") | no |
| https://www.producthunt.com/products/haulhq | launch page | yes | no |
| https://www.yourdocket.com/pricing | vendor page | no (didn't render) | no |
| https://myquoteiq.com/pricing/ | vendor page | yes | no |
| https://getjobber.com/industries/junk-removal-software/ | vendor page | yes | no |
| https://www.getjobber.com/pricing/ | vendor page | yes | no |
| https://www.housecallpro.com/resources/junk-removal-app/ | vendor page | no | no |
| https://www.housecallpro.com/pricing/ | vendor page | yes | no |
| https://apps.apple.com/us/app/id6744930511 | app listing | yes | no |
| https://apps.apple.com/us/app/id474444789 | app listing | yes | no |
| https://apps.apple.com/us/app/id6754225550 and two other listings | app listings | no | yes (404) |
| https://jiffyjunk.com/?p=18178 | blog (hauler) | no (no count) | no |
| https://www.buzzsprout.com/2112266/episodes/19900309 | podcast page | no (no transcript) | no |

**Totals:** 23 URLs; 14 gave evidence, 5 loaded without evidence, 4 refused. By type: 6 vendor pages, 5 app
listings, 4 podcast pages, 1 launch page, 2 community pages, 1 directory, 1 business database, 1 forum, 1 market-data
page, 1 blog. GitHub repos were read through the API and are linked above.

**Found, not read:** the Trustpilot and ConsumerAffairs pages on quotes rising at pickup, 1-800-GOT-JUNK's FAQ,
Beancount's junk removal costing articles, the Trash Talk Business podcast, Taskade's junk quote template. Reddit
wasn't read.

**Bias note:** three of the four operator voices come from podcasts run by software vendors (Jobber, Housecall Pro) or
a business podcast; the fourth is a coach selling a course. No open owner forum was found.

## 5. Reach notes

- **Directory:** Compare Junk Removal lists companies by city with ratings and published prices; outreach would go to
  each company's own website, not through the directory.
- **Communities:** small paid or gated groups (Junk Raider University on Skool, 20 members; Thumbtack's group, 10
  members). Franchise networks (1-800-GOT-JUNK, College Hunks, Junk King) have their own software.
- **Podcasts:** Jobber's and Housecall Pro's shows feature junk owners; Waste to Wealth covers junk and dumpster firms.
- **Ten in a week?** Yes, through local search and the directory. Owners who build their own quote tools are also
  reachable through their GitHub-linked sites.

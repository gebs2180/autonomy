# Furniture upholsterers: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter applies: reupholstery needs no lawyer, and nothing here moves money
between users (customer deposits go to the shop through its own payment tools).

The Upholstery Forum, the most useful operator source, mixes furniture, marine and automotive trimmers. Quotes from
marine or auto threads are marked as such.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | Since 2025: an automotive upholsterer built and launched TrimQuote, two shops (by their repo names) built their own quote pages, and three free upholstery yardage calculators appeared on GitHub. Fabric sellers give away calculators too. | [TrimQuote](https://github.com/GuitarB/trimquote), [Seatloom yardage](https://github.com/luizvb/seatloom-yardage), [Revolution Fabrics](https://revolutionfabrics.com/products/reupholstery-yardage-guide) |
| Funded software | 4 | QUIPA ($249 a month and up) calculates yardage for drapery, cushions and pillows but not upholstery. QuoteIQ ($29.99 and up) is a multi-trade app with fabric-grade options and no yardage. RaftLabs builds custom shop software from $10K. Gaps remain for a one-person furniture shop. | [QUIPA pricing](https://quipa.com/pricing), [QuoteIQ](https://myquoteiq.com/industries/best-software-for-upholstery-businesses/), [RaftLabs](https://www.raftlabs.com/services/upholstery-shop-management) |
| Buyers pay | 2 | No furniture upholsterer was shown paying for software. Forum posters estimate in spreadsheets or in their heads; QUIPA's testimonials come from drapery and decorating workrooms. | [Forum, 2022–26](https://mail.theupholsteryforum.com/viewtopic.php?p=15910), [QUIPA](https://quipa.com/) |
| Reach | 4 | IBISWorld counts 18,834 furniture repair and reupholstery businesses in 2026; BBB lists 4,853 "Upholsterer" results. The Upholstery Forum is public. A National Upholstery Association exists (site not read). | [IBISWorld](https://www.ibisworld.com/united-states/number-of-businesses/furniture-repair-reupholstery/1713), [BBB](https://www.bbb.org/us/category/upholsterer) |
| Risk | 5 | Customer names, addresses and furniture photos. No legal blocker. | |
| **Total** | **17** | The quick score was 19, so the change is **−2**: builder density came in three points lower (owner-built quote tools and free yardage calculators), and reach one point higher. | |

## 2. Who already builds here

**Free, indie or owner-built tools** (built for this buyer):

- [TrimQuote](https://github.com/GuitarB/trimquote) (repo created 2026-06-29; trimquoteapp.com, not read): "built by a
  working automotive upholsterer". Quotes, estimates, customers, jobs in progress, invoices with deposits, photos,
  Stripe subscriptions (price not shown). No yardage.
- [Upholstery-Quote-Calculator](https://github.com/velmoraupholstery-afk/Upholstery-Quote-Calculator) (2025-11-13): a
  browser quote builder with materials, labor × complexity, markup, rush fee, 50% deposit line. The account name
  suggests a shop; the page doesn't say. Quantities are typed, not calculated.
- [Quality-Care-Upholstery-Quotes](https://github.com/maxr1118/Quality-Care-Upholstery-Quotes) (2025-08-20): one shop's
  quote template (company name prefilled), PDF export, 50% deposit terms.
- Free yardage calculators: [seatloom-yardage](https://github.com/luizvb/seatloom-yardage) (2026-07-15, furniture type,
  dimensions, fabric width, repeat, piping),
  [free-fabric-yardage-calc](https://github.com/dayu2333-jinyul/free-fabric-yardage-calc) (2026-07-31, upholstery,
  curtains, quilting) and its sibling yardage-calc (2026-08-03, description only). Fabric sellers' own calculators:
  [Revolution Fabrics](https://revolutionfabrics.com/products/reupholstery-yardage-guide) (about 35 furniture types,
  "plus a 10% overage"); Kovi and others found in search, not read.
- [TG_Peretyazhkoff](https://github.com/NarekMan21/TG_Peretyazhkoff) (2025-12-19): a Telegram bot for reupholstery
  requests with photos, built by a developer for one business.

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [QUIPA](https://quipa.com/pricing) | Basic $249 a month (solo workrooms, 25 order credits), Pro $379, Unlimited $579; $799 onboarding | Workroom estimates, work orders (including upholstery), fabric "Mark ordered / Mark received". Automated yardage for drapery, Roman shades, cushions and pillows only. |
| [QuoteIQ](https://myquoteiq.com/industries/best-software-for-upholstery-businesses/) | Essentials $29.99 a month (1 user) up to Max $699.99 | Multi-trade app: fabric-grade options on quotes, deposits, inventory and purchase orders (Elite and up), job costing (Pro and up). No yardage. |
| [RaftLabs](https://www.raftlabs.com/services/upholstery-shop-management) | Custom builds from $10K | Agency: yardage with repeat, fabric-roll store, staged invoicing |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Fabric yardage per piece (the quick score's gap) | 3 free calculators (filling, and free) | $8,460 |
| 2. A job quote with COM labor uplift, deposit and written terms | 3, two of them shop-built (filling) | $67,680 |
| 3. Jobs waiting on fabric: ordered, received, customer told | 1 partial (TrimQuote's job list) | $33,840 |

The high case is largest for gap 2 only because its share guess is largest; it is also the gap where upholsterers are
building their own tools. None of the three is a clear opening.

**Niche buyers for all three gaps:** IBISWorld puts furniture repair and reupholstery businesses at 18,834 in 2026
(NAICS 81142; excludes automotive upholstery)
([IBISWorld](https://www.ibisworld.com/united-states/number-of-businesses/furniture-repair-reupholstery/1713)). Use
18,834. It includes furniture repairers who don't upholster, so it overstates upholsterers.

### Gap 1: fabric yardage per piece

**Problem:** the upholsterer has to tell the customer how many yards to buy (or order it), allowing for pattern
repeat, fabric width and railroading. Too little means a second order and a mismatched dye lot; too much is wasted
money.

**Evidence:**

- A newer upholsterer on a boat job (marine): "I was way off." and asked "IS there some kind of formula or basic rule
  of thumb you follow" ([Forum, 2023](https://theupholsteryforum.com/viewtopic.php?p=16109)).
- Experienced replies to a beginner (auto): "Just over estimate a little." and "A yard or 2 extra won't make or break
  the deal with the customer." ([Forum, 2019](https://theupholsteryforum.com/viewtopic.php?p=5588)).
- A fabric seller's yardage guide: "Please verify with your upholsterer before ordering."
  ([Revolution Fabrics](https://revolutionfabrics.com/products/reupholstery-yardage-guide)).

Newer upholsterers struggle; experienced ones over-order and move on. Two forum threads, neither about furniture.
Critic cap: evidence 3–4.

**What they use today:** printed yardage charts, experience plus 10–20% overage (2023 thread), fabric sellers' free
calculators.

**Willingness to pay:** very low. Free calculators built for this job exist from fabric sellers and three new GitHub
projects. Critic band: 1–2.

**New entrants**

- **Count: 3 since 2024-12. Filling, and all free.**
  - [seatloom-yardage](https://github.com/luizvb/seatloom-yardage) (2026-07-15): "Free local upholstery fabric yardage
    calculator with explainable allowances", tied to a restoration-consultation product. Developer-built.
  - [free-fabric-yardage-calc](https://github.com/dayu2333-jinyul/free-fabric-yardage-calc) (2026-07-31) and
    yardage-calc (2026-08-03): a developer's free calculator site covering upholstery with pattern repeat.
- **Who built them:** outside developers. No upholsterer-built yardage tool was found.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "fabric yardage" (18: general and upholstery calculators), "upholstery
    yardage" (4), "upholstery" (500, mostly shop websites), "upholstery quote" (7), "reupholstery" (11), "upholstery
    shop" (13).
  - Product Hunt and Indie Hackers by web search: nothing for this job.
  - "QUIPA alternatives" and the tools in search results (Quoterite, for drapery): none does upholstery yardage.
  - App Store and Google Play by web search: no upholstery yardage app found.
  - Forums: The Upholstery Forum, for yardage and estimating: rules of thumb and spreadsheets, no "I built" post.

**Revenue potential**

- **Niche buyers:** 18,834 (IBISWorld, 2026).
- **Share with this problem:** 15%, a guess: newer shops, since experienced posters estimate by eye. App buyers: 2,825.
- **Price:** $5 a month, a guess; free tools cap it.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 14 | $70 | $840 |
| Medium | 2% | 56 | $280 | $3,360 |
| High | 5% | 141 | $705 | $8,460 |

### Gap 2: a job quote with COM labor uplift, deposit and written terms

**Problem:** upholstery quotes are hard to price (hidden frame damage, many pieces), shops underprice and get
price-shopped, and customer-supplied fabric (COM) removes the fabric margin unless labor goes up.

**Evidence:**

- An experienced trimmer: "Estimating is very difficult with upholstery because there are sooo many variables."
  ([Forum, 2022](https://www.theupholsteryforum.com/viewtopic.php?p=14352)).
- An established marine trimmer: "I get calls to price match, and it's a lot lower than my price." (same thread).
- An upholstery business owner: "in the beginning I charged too little for upholstery work"
  ([Forum, 2022–26](https://mail.theupholsteryforum.com/viewtopic.php?p=15910)).
- A consumer-advice nonprofit: when customers supply fabric, most shops "raise the price for labor by 25 percent or
  more", and deposits run 20–50% ([Checkbook, 2020](https://www.checkbook.org/san-francisco-bay-area/upholsterers/articles/How-to-Find-a-Good-Upholstery-Shop-4514)).
- A trimmer pricing labor for seats "the customer is supplying the vinyl" (marine)
  ([Forum, 2019](https://theupholsteryforum.com/viewtopic.php?p=4311)).

Several forum threads over four years, and shops building their own quote tools. Nobody asks for software in the
threads read, so the critic would score evidence at 5–6.

**What they use today:** spreadsheets, invoices with line items, shop-built HTML quote pages, QuoteIQ ($29.99) for
some.

**Willingness to pay:** QuoteIQ at $29.99 a month is the nearest paid tool; TrimQuote charges a subscription (price
not shown). Critic band: 3–4, because shops are building their own.

**New entrants**

- **Count: 3 since 2024-12. Filling, and two are shop-built.**
  - [TrimQuote](https://github.com/GuitarB/trimquote) (2026-06-29): "built by a working automotive upholsterer", live
    with subscriptions. Auto, not furniture.
  - [Upholstery-Quote-Calculator](https://github.com/velmoraupholstery-afk/Upholstery-Quote-Calculator) (2025-11-13):
    labor, materials, markup and deposit; the account name suggests a shop.
  - [Quality-Care-Upholstery-Quotes](https://github.com/maxr1118/Quality-Care-Upholstery-Quotes) (2025-08-20): one
    shop's quote template.
- **Who built them:** upholsterers building their own (one says so; two appear to be shops by name).
- **Searched:** GitHub as in gap 1, plus "upholstery quote" (7: four quote tools, two for cleaners); Product Hunt and
  Indie Hackers (nothing); "Jobber alternatives" via QuoteIQ's comparison (Jobber $49–399, a general tool); App Store
  (QuoteIQ only); forums (spreadsheets; no AI-builder post).

**Revenue potential**

- **Niche buyers:** 18,834.
- **Share with this problem:** 30%, a guess resting on four forum threads about pricing and COM. App buyers: 5,650.
- **Price:** $20 a month, between the shop-built free pages and QuoteIQ's $29.99.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 28 | $560 | $6,720 |
| Medium | 2% | 113 | $2,260 | $27,120 |
| High | 5% | 282 | $5,640 | $67,680 |

The high case is unlikely: upholsterers are building this for themselves, and QuoteIQ covers much of it for $29.99.

### Gap 3: jobs waiting on fabric

**Problem:** a job can't start until the customer picks fabric and it arrives; customers wait months without knowing
why, and supplied and ordered fabric get mixed up.

**Evidence:**

- A consumer quoted $4,000 for sofa labor, told the wait after fabric selection "could be months"
  ([Houzz](https://www.houzz.com/discussions/6542167/what-are-you-paying-for-upholstery), relative date only).
- QUIPA built "Mark ordered / Mark received" for workrooms ([QUIPA features](https://www.quipa.com/product-features)),
  and RaftLabs pitches "Supplied and ordered materials mixed up" as a pain
  ([RaftLabs](https://www.raftlabs.com/services/upholstery-shop-management)). Both are sellers of a fix.

No upholsterer was read describing this. Critic cap: evidence 3.

**What they use today:** not shown. Probably paper tickets and phone calls.

**Willingness to pay:** unknown. QUIPA's $249 is for larger workrooms. Critic band: 3.

**New entrants**

- **Count: 1 partial since 2024-12.** TrimQuote's dashboard shows jobs in progress and scheduled work, not fabric
  status. [UpholsteryShopTracker-Alerts](https://github.com/thatsmeeee/UpholsteryShopTracker-Alerts) (2026-01-07) has
  no description and wasn't read, so it isn't counted.
- **Searched:** as in gaps 1 and 2.

**Revenue potential**

- **Niche buyers:** 18,834.
- **Share with this problem:** 20%, a guess resting on one consumer thread and two vendors' pitches. App buyers: 3,766.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 18 | $270 | $3,240 |
| Medium | 2% | 75 | $1,125 | $13,500 |
| High | 5% | 188 | $2,820 | $33,840 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://theupholsteryforum.com/viewtopic.php?p=5588 | forum (auto) | yes | no |
| https://theupholsteryforum.com/viewtopic.php?p=16109 | forum (marine) | yes | no |
| https://www.theupholsteryforum.com/viewtopic.php?p=14352 | forum (business) | yes | no |
| https://www.theupholsteryforum.com/viewtopic.php?p=14344 | forum (same thread as above) | no | no |
| https://theupholsteryforum.com/viewtopic.php?p=4311 | forum (marine) | yes | no |
| https://mail.theupholsteryforum.com/viewtopic.php?p=15910 | forum (business) | yes | no |
| https://myquoteiq.com/industries/best-software-for-upholstery-businesses/ | vendor page | yes | no |
| https://quipa.com/ | vendor page | yes | no |
| https://www.quipa.com/product-features | vendor page | yes | no |
| https://quipa.com/pricing | vendor page | yes | no |
| https://www.raftlabs.com/services/upholstery-shop-management | vendor page | yes | no |
| https://beancount.io/blog/2026/07/13/upholstery-reupholstery-shop-bookkeeping-guide | blog (accounting vendor) | no | no |
| https://www.houzz.com/discussions/6542167/what-are-you-paying-for-upholstery | forum (consumers) | yes | no |
| https://revolutionfabrics.com/products/reupholstery-yardage-guide | vendor page (fabric seller) | yes | no (429, then loaded) |
| https://www.ibisworld.com/united-states/number-of-businesses/furniture-repair-reupholstery/1713 | other (market data) | yes | no |
| https://www.bbb.org/us/category/upholsterer | directory | yes | no |
| https://www.checkbook.org/san-francisco-bay-area/upholsterers/articles/How-to-Find-a-Good-Upholstery-Shop-4514 | other (consumer advice) | yes | no |
| https://github.com/luizvb/seatloom-yardage | repo | yes | no |
| https://github.com/velmoraupholstery-afk/Upholstery-Quote-Calculator | repo | yes | no |
| https://github.com/GuitarB/trimquote | repo | yes | no |
| https://github.com/maxr1118/Quality-Care-Upholstery-Quotes | repo | yes | no |
| https://github.com/NarekMan21/TG_Peretyazhkoff | repo | yes | no |
| https://github.com/dayu2333-jinyul/free-fabric-yardage-calc | repo | yes | no |

**Totals:** 23 URLs; 21 gave evidence, 2 loaded without evidence, none refused. By type: 7 forum pages (6 on The
Upholstery Forum, 1 Houzz), 6 vendor pages, 6 repos, 1 market-data page, 1 directory, 1 consumer-advice page, 1 blog.
GitHub was searched through its API, repos created since 2024-12-01; created dates come from the API.

**Bias note:** The Upholstery Forum's readable threads lean marine and automotive; no furniture-only operator thread
about yardage was read. Facebook groups for upholsterers and the National Upholstery Association's site weren't read.

## 5. Reach notes

- **Directories:** BBB lists 4,853 upholsterer results; Thumbtack and HomeAdvisor list local shops (found, not read).
- **Forum:** The Upholstery Forum is public, with business, marine and beginner boards.
- **Association:** the National Upholstery Association (nationalupholsteryassociation.org, named in search results,
  not read).
- **Ten in a week?** Yes. Upholstery shops are local businesses with phones and websites, and BBB and map listings find
  them by city. Zach contacts them himself.

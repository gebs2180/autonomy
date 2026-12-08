# Pool cleaning services: sourced niche score

Baseline pass, 2026-12-07. Web search, web fetch and the built-in browser; no Reddit and no accounts. Every quote below
was read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies: nothing here needs a lawyer, moves money
between users or serves financial services.

No public trade forum for pool service operators was found. Trouble Free Pool is mostly homeowners, and operator voices
here come from two operator-hosted podcasts with transcripts and from Skimmer's 2026 industry survey as reported by
Pool Magazine.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 1 | The most crowded niche in this batch. Since mid-2025: six App Store apps for pool techs, three Product Hunt launches, and about ten GitHub builds for techs' routes, readings and dosing. | [UpBuoy](https://apps.apple.com/us/app/id6747363268), [PoolOps](https://apps.apple.com/us/app/id6757132212), [PoolFlow](https://apps.apple.com/us/app/id6759516755), [SplashPilot Pro](https://www.producthunt.com/products/splashpilot-pro) |
| Funded software | 1 | Skimmer starts at $49 a month for up to 49 pools, with readings, dosages and service reports included. Pool Brain charges $65 per tech, PoolDial $2 per pool, SplashPilot Pro $20 flat. The smallest operators are served. | [Skimmer](https://www.getskimmer.com/pricing), [Pool Brain](https://www.poolbrain.com/pricing), [PoolDial](https://pooldial.com/pricing) |
| Buyers pay | 5 | Skimmer's report draws on "over 35,000 Skimmer users". A podcast host checks his techs' work "through Skimmer or Pool Brain". | [Pool Magazine](https://www.poolmagazine.com/pool-service-news/the-state-of-pool-service-in-2026-the-industry-isnt-slowing-down-its-tightening-up/amp/), [Talking Pools](https://www.buzzsprout.com/1752133/episodes/19530011-running-a-smarter-pool-business) |
| Reach | 3 | IBISWorld counts 75,480 pool cleaning businesses (2024). IPSSA has local chapters (member count not shown), and there are trade shows and podcasts, but no public operator forum was found. | [IBISWorld](https://www.ibisworld.com/industry-statistics/number-of-businesses/swimming-pool-cleaning-services-united-states/), [IPSSA](https://www.ipssa.com/) |
| Risk | 4 | Customer addresses, gate codes and pool photos. Dosing advice can damage plaster if wrong; a log that records what the tech did carries less of that than a calculator that tells them what to add. | [Talking Pools](https://www.buzzsprout.com/1752133/episodes/19530011-running-a-smarter-pool-business) |
| **Total** | **14** | The quick score was 17, so the change is **−3**: builder density (−2) and funded software (−1) came in lower. Pays, reach and risk match the quick score. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer):

- About ten GitHub builds since 2024-12 for pool techs, for example
  [poolservicelog](https://github.com/beurke1/poolservicelog) ("iOS app for solo pool techs", 2026-03-07),
  [Pool-Steward](https://github.com/tompinataro/Pool-Steward) (route technicians' dashboard, 2026-02-05),
  [water-tester-field-tech-app](https://github.com/thebnymc-png/water-tester-field-tech-app) (2026-05-19) and
  [pool_calculator](https://github.com/Gaetan1098/pool_calculator) (dosing for technicians, 2025-08-13).
- Free online dosing calculators, for example
  [pooldose](https://github.com/sanidpan001/pooldose-pool-chemical-dosing-calculator) ("free online tool", 2026-10-16).
- Free or cheap entry tiers in the new apps (see Gap 1).

**Funded industry software** (prices read from pricing pages and listings):

| Product | Price | Fit |
|---|---|---|
| [Skimmer](https://www.getskimmer.com/pricing) | $49 a month for up to 49 pools ($1 per pool); Scaling Up $98 plus $2 per pool | Routes, readings and dosages, service reports, customer portal, Heritage supplier integration |
| [Pool Brain](https://www.poolbrain.com/pricing) | $65 per tech a month (office users unlimited) | Routes, dosing, checklists |
| [PoolDial](https://pooldial.com/pricing) | "The Whole Platform for $2 per Pool" | Routes, chemistry and dosing, service logs |
| [SplashPilot Pro](https://www.producthunt.com/products/splashpilot-pro) | $20 a month flat (Product Hunt listing) | Routes, techs, aerial quotes, expenses and P&L |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Chemical dosing log per pool (the quick score's gap) | 15+ (filling), and Skimmer includes it at $49 | $226,440 |
| 2. Chemical cost per pool against a flat monthly rate | 1 (PoolFlow) | $316,920 |
| 3. Chemical accountability across techs: picked up against dosed | 0 for service companies; Skimmer links supplier accounts | $180,960 |

None is open in a way the lab could win. Gap 1 is the most crowded job found in any niche so far. Gaps 2 and 3 are
real money problems voiced by operators, but they sit inside the readings-and-dosing data that Skimmer and Pool Brain
already hold, so a new app would need their exports. The high cases are large only because the buyer count is large.

**Niche buyers for all three gaps:** IBISWorld's page states "There was 75,480 Swimmin[g Pool Cleaning Services]
businesses" in 2024
([IBISWorld](https://www.ibisworld.com/industry-statistics/number-of-businesses/swimming-pool-cleaning-services-united-states/),
read 2026-12-07; the count sits in the page's FAQ text). Skimmer alone reports over 35,000 users
([Pool Magazine](https://www.poolmagazine.com/pool-service-news/the-state-of-pool-service-in-2026-the-industry-isnt-slowing-down-its-tightening-up/amp/)).
Use 75,480, which likely counts many one-person and part-time operators.

### Gap 1: chemical dosing log per pool

**Problem:** techs test the water, add chemicals and move on; without a record per pool, the owner can't answer a
customer, a later tech or a claim about damaged plaster.

**Evidence:**

- A podcast's show notes on documentation: "why good documentation may be the most valuable tool you own"
  ([Talking Pools, 2026-07-23](https://www.buzzsprout.com/1752133/episodes/19530011-running-a-smarter-pool-business));
  in the episode, a host tells of a lawyer's letter about a pool he started up years before.
- Skimmer's survey, as reported: pool pros expect customers to want "Digital communication and photo/video reporting"
  ([Pool Magazine](https://www.poolmagazine.com/pool-service-news/the-state-of-pool-service-in-2026-the-industry-isnt-slowing-down-its-tightening-up/amp/),
  date not shown).
- A new tool's maker: "Pool routes run on memory, a clipboard and a group text."
  ([SplashPilot Pro](https://www.producthunt.com/products/splashpilot-pro), Product Hunt, "Launched 5mo ago").

Three outlets, one of them a vendor. The problem is shown; operators aren't shown asking for a new tool, because they
already have many. Evidence caps at 4.

**What they use today:** Skimmer, Pool Brain, PoolDial, the new apps below, paper logs.

**Willingness to pay:** buyers pay, but free and cheap tools built for this job exist and keep appearing. A host:
"Pool guys are extremely price sensitive"
([The Pool Guy Podcast, 2026-01-30](https://www.buzzsprout.com/110832/episodes/18547680-pool-pro-pricing-guide-are-you-charging-enough)).
Critic band: 1–2.

**New entrants**

- **Count: 15+ since 2024-12, so the gap is filling fast.** Each records readings and dosing for pool techs:
  - App Store (first version date from the listing's version history): [UpBuoy](https://apps.apple.com/us/app/id6747363268)
    (1.0 on 2025-07-08), [PoolOps](https://apps.apple.com/us/app/id6757132212) (1.0 on 2026-01-13; "LSI chemical
    calculator"), [Poolio](https://apps.apple.com/us/app/id6758306961) (1.0 on 2026-01-30, a company),
    [PoolFlow](https://apps.apple.com/us/app/id6759516755) (1.0 on 2026-03-11),
    [myPoolFlow](https://apps.apple.com/us/app/id6762401057) (1.0.0 on 2026-06-04, an individual; $49.99–379.99 in-app),
    and [Pooli Pro](https://apps.apple.com/us/app/id6741001541) (earliest version shown 2.3.0 on 2025-08-13).
  - Product Hunt: [Pool Service Log](https://www.producthunt.com/products/pool-service-log/launches) (launched
    2026-02-07), [SplashPilot Pro](https://www.producthunt.com/products/splashpilot-pro) ("5mo ago") and
    [Jett'd](https://www.producthunt.com/products/jett-d) ("4mo ago", a company: "chemistry logs, service records").
  - GitHub: [poolservicelog](https://github.com/beurke1/poolservicelog) (2026-03-07),
    [poolflow-app](https://github.com/BotsiusMaximus/poolflow-app) (2026-02-14),
    [Pool-Steward](https://github.com/tompinataro/Pool-Steward) (2026-02-05),
    [water-tester-field-tech-app](https://github.com/thebnymc-png/water-tester-field-tech-app) (2026-05-19),
    [chemipool](https://github.com/epiphenomena/chemipool) ("mobile first pool chemical log", 2026-03-16),
    [poolproof-landing](https://github.com/metalogixltd-dotcom/poolproof-landing) ("Service documentation built for
    pool technicians", 2026-08-31), [pool-service-app](https://github.com/Troymims08/pool-service-app) (2026-09-29).
- **Who built them:** small companies and individual developers; none says the maker runs a pool route, though
  SplashPilot's maker describes the trade from the inside.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "pool chemical" (65: calculators and logs), "pool service app" (67,
    about 12 relevant), "pool technician" (26, 6 relevant), "pool maintenance log" (3, homeowner and tech logs), "pool
    chemical inventory" (2, for a distributor), "pool route" (839, nearly all software "pools").
  - Product Hunt by web search: the three above, plus Splshly and PoolFluxData (found, not read).
  - "Skimmer alternatives": SplashPilot and Jett'd both pitch against per-tech pricing.
  - App Store by web search and listing pages: the six above; Pool Service Log's listing returned 404.
  - Forums: none public for operators; Trouble Free Pool is mostly homeowners.

**Revenue potential**

- **Niche buyers:** 75,480 (IBISWorld, 2024).
- **Share with this problem:** 50%, a guess: operators not yet on Skimmer or Pool Brain. App buyers: 37,740.
- **Price:** $10 a month, a guess, under Skimmer's $49 floor and near SplashPilot's $20.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 188 | $1,880 | $22,560 |
| Medium | 2% | 754 | $7,540 | $90,480 |
| High | 5% | 1,887 | $18,870 | $226,440 |

Even the minimal case is unlikely: a sixteenth entrant would compete with free tiers and Skimmer's $49.

### Gap 2: chemical cost per pool against a flat monthly rate

**Problem:** most operators bill a flat monthly rate with some or all chemicals included. Heavy-use pools eat the
margin in summer, and owners can't see which pools lose money until they look pool by pool.

**Evidence:**

- A podcast host and operator: "You really can't absorb dumping four gallons of liquid chlorine", and owners "may be
  losing a lot of your income for these chemical costs"
  ([The Pool Guy Podcast, 2026-01-30](https://www.buzzsprout.com/110832/episodes/18547680-pool-pro-pricing-guide-are-you-charging-enough));
  the show notes promise "a simple plan to stop giving away chemicals".
- Skimmer's survey, as reported: 45% include chemicals in the monthly price, 30% bill them separately and 25% use a
  hybrid; 24% plan to cut customers to raise profit per pool
  ([Pool Magazine](https://www.poolmagazine.com/pool-service-news/the-state-of-pool-service-in-2026-the-industry-isnt-slowing-down-its-tightening-up/amp/)).
- Another host: "that's what I'm giving away", on chemicals included in residential prices
  ([Talking Pools, 2026-07-23](https://www.buzzsprout.com/1752133/episodes/19530011-running-a-smarter-pool-business)).

Three outlets with a survey number. Operators describe the cost; nobody asks for a per-pool profit tool. Evidence
caps at 5.

**What they use today:** moving tablets and shock to separate billing (the Pool Guy's advice), Skimmer's surcharging
and reports, spreadsheets.

**Willingness to pay:** operators pay for Skimmer and Pool Brain, which hold the dosing data a cost view needs. A
standalone tool would have to import it. Critic band: 3–4.

**New entrants**

- **Count: 1 since 2024-12.** [PoolFlow](https://apps.apple.com/us/app/id6759516755) (1.0 on 2026-03-11, a company)
  keeps "service records, water readings, routes and chemical costs together". Not counted:
  [SplashPilot Pro](https://www.producthunt.com/products/splashpilot-pro) has "expenses and P&L" for the business, not
  per pool.
- **Who built them:** one small company.
- **Searched:** the GitHub, Product Hunt and App Store searches above; none of the GitHub builds' descriptions mention
  chemical cost per pool. Skimmer's pricing page lists surcharging and invoice reports, not per-pool margin.

**Revenue potential**

- **Niche buyers:** 75,480.
- **Share with this problem:** 70%, from Skimmer's survey: the 45% who include chemicals plus the 25% who include
  some. App buyers: 52,836.
- **Price:** $10 a month, a guess, as an add-on beside Skimmer or Pool Brain.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 264 | $2,640 | $31,680 |
| Medium | 2% | 1,056 | $10,560 | $126,720 |
| High | 5% | 2,641 | $26,410 | $316,920 |

The high case assumes buyers would pay for a cost view on top of the tool that already holds their dosing data.

### Gap 3: chemical accountability across techs

**Problem:** techs pick up chlorine and acid at the distributor on the company account and dose pools on their own.
Owners who rarely see them can't match chemicals bought against chemicals used.

**Evidence:**

- A host who runs crews: "keep a handle on all the chemicals that are going in and out", and "I don't see my guys
  for like two or three weeks"
  ([Talking Pools, 2026-07-23](https://www.buzzsprout.com/1752133/episodes/19530011-running-a-smarter-pool-business)).
- The same episode's notes list "Preventing costly inventory and chlorine losses" and "stronger chemical
  accountability" as topics, and a co-host credits accurate dosing math with large chlorine savings.

One outlet. Evidence caps at 3.

**What they use today:** trust, distributor statements and reviewing techs' entries in Skimmer or Pool Brain (the
host's own practice). Skimmer lists a Heritage supplier integration and a shopping list
([pricing](https://www.getskimmer.com/pricing)).

**Willingness to pay:** owners with crews pay for Skimmer's higher tiers. Critic band: 3.

**New entrants**

- **Count: 0 for service companies since 2024-12.** Not counted:
  [pool-ops](https://github.com/davidrm12/pool-ops) (2026-10-15), an operations platform for a pool-chemicals
  distributor, not a service company.
- **Who built them:** none for this buyer.
- **Searched:** GitHub "pool chemical inventory" (2, both for the distributor), the other searches above; Skimmer's
  pricing page.

**Revenue potential**

- **Niche buyers:** 75,480.
- **Share with this problem:** 20%, a guess: companies with employee techs who buy chemicals on the company account.
  App buyers: 15,096.
- **Price:** $20 a month, a guess for a multi-tech owner tool.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 75 | $1,500 | $18,000 |
| Medium | 2% | 301 | $6,020 | $72,240 |
| High | 5% | 754 | $15,080 | $180,960 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.poolmagazine.com/pool-service-news/the-state-of-pool-service-in-2026-the-industry-isnt-slowing-down-its-tightening-up/amp/ | trade magazine (survey report) | yes | no |
| https://www.buzzsprout.com/110832/episodes/18547680-pool-pro-pricing-guide-are-you-charging-enough | podcast transcript (operator host) | yes | no |
| https://www.buzzsprout.com/1752133/episodes/19530011-running-a-smarter-pool-business | podcast transcript (operator hosts) | yes | no |
| https://www.getskimmer.com/pricing | vendor page | yes | no |
| https://www.poolbrain.com/pricing | vendor page | yes | no |
| https://pooldial.com/pricing | vendor page | yes | no |
| https://www.ibisworld.com/industry-statistics/number-of-businesses/swimming-pool-cleaning-services-united-states/ | market data | yes | no |
| https://www.ipssa.com/ | association | yes (chapters, no count) | no |
| https://www.getskimmer.com/blog/skimmer-releases-2026-state-of-pool-service-report-highlighting-a-more-disciplined-digital-industry | vendor blog | no (body didn't render) | no |
| https://www.aquamagazine.com/news/community-news/article/15815140/skimmer-inc-skimmers-2026-state-of-pool-service-report | trade magazine | no (empty page) | no |
| https://apps.apple.com/us/app/id6762554502 | app listing | no | yes (404) |
| Six App Store listings linked under Gap 1 | app listings | yes | no |
| Three Product Hunt pages linked under Gap 1 | launch pages | yes | no |

**Totals:** 20 URLs; 17 gave evidence, 2 loaded without evidence, 1 refused. By type: 7 app listings, 3 launch pages, 3
vendor pages, 2 podcast transcripts, 2 trade-magazine pages, 1 vendor blog, 1 association, 1 market-data page. GitHub
repos were read through the API and are linked above.

**Found, not read:** PoolDial's guides on dosing records, Poolens' blog, Splshly and PoolFluxData on Product Hunt, the
full Skimmer report (behind a form), Trouble Free Pool threads. Reddit wasn't read.

**Bias note:** operator voices come from two podcasts and from a survey run by the market leader, Skimmer, reported
by a trade magazine. No independent operator forum was found.

## 5. Reach notes

- **IPSSA (Independent Pool and Spa Service Association):** local chapters run community events; the member count
  wasn't shown on its site.
- **Podcasts:** The Pool Guy Podcast Show (1,854 episodes by January 2026) and Talking Pools, both with transcripts.
- **Trade shows:** Pool Magazine lists the 2026 PSP Expo in New Orleans.
- **Ten in a week?** Yes: pool companies are local, listed and easy to find. The hard part isn't reach but standing
  out among fifteen-plus new apps and a market leader at $49.

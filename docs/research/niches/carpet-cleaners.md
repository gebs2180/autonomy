# Carpet and upholstery cleaners: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only; no Reddit and no accounts. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter applies: nothing here needs a lawyer, moves money between users or
serves financial services.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 4 | Few builders: three relevant GitHub repos since 2024-12 (an owner's CRM, a rug plant's intake app in Slovenia, a $29 file pack) and nothing on Product Hunt or the App Store. | [carpet-cleaning-crm](https://github.com/carpetcleaningcompany007-maker/carpet-cleaning-crm), [aladin-app](https://github.com/nalstegel/aladin-app) |
| Funded software | 3 | ServiceMonster was built for carpet cleaners but starts at $99.99 a month; Kickserv ($60 for 5 users), Housecall Pro ($59) and QuoteIQ ($29.99) are general. | [ServiceMonster](https://www.servicemonster.com/pricing), [Kickserv](https://www.kickserv.com/pricing) |
| Buyers pay | 3 | Paid tools exist at $30–100, but no readable page shows an operator naming what they pay; the forum posts found are from 2005–2011, and the review sites refused. | [KleenKuip, 2011](https://www.kleenkuip.com/forum/forum_posts.asp?TID=6966&title=carpet-cleaning-company-software) |
| Reach | 3 | IICRC has "more than 6,000 Certified Firms" and a public locator; Cleanfax covers the trade. The open forums are old (KleenKuip) or moved into an app (TruckMount Forums). | [IICRC on Credly](https://www.credly.com/organizations/iicrc/badges), [TMF](https://www.truckmountforums.com/), [Cleanfax](https://cleanfax.com/) |
| Risk | 5 | Customer addresses, room lists and pet notes; ordinary. No legal blocker. | |
| **Total** | **18** | Same as the quick score (18). Funded software came in one higher (+1) and pays one lower (−1). | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer): none found apart from the three GitHub repos under the gaps. Free
consumer price calculators exist on vendor sites (QuoteIQ, Housecall Pro) as marketing; not counted.

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [ServiceMonster](https://www.servicemonster.com/pricing) | Basic $99.99 a month (1 user); Grow $199.99 (5 users); 14-day trial. The page still shows a "Start 2024 strong" promotion, so it may be stale. | Built for carpet cleaners: customers, jobs, pricing, marketing |
| [Kickserv](https://www.kickserv.com/pricing) | $60 a month for 5 users ("Save 20%" annually) | General; "Automated email & text reminders" |
| [Housecall Pro](https://www.housecallpro.com/pricing/) | Basic $59 a month billed annually | General home-service tool |
| [Jobber](https://www.getjobber.com/pricing/) | Core $29 a month annual; automated reminders from $99 | General |
| [QuoteIQ](https://myquoteiq.com/pricing/) | $29.99 to $699.99 a month | Quotes and proposals; markets room-by-room quotes to carpet cleaners |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Room-by-room and per-piece quotes (the quick score's gap) | 1 | $14,400 |
| 2. Spot and stain history per home: what was there, what was used, what came back | 0 | $12,960 |
| 3. Yearly rebook reminders for households that mean to clean annually | 1 (owner-built CRM) | $21,600 |

The niche has few builders, but every gap's evidence is thin: trade-press articles and forum threads from 2005–2011.
None of the three would clear the critic's evidence bar without operator interviews.

**Niche buyers for all three gaps:** IICRC says it has "more than 6,000 Certified Firms around the world"
([Credly profile](https://www.credly.com/organizations/iicrc/badges), undated). Certified firms include restoration
companies, and many solo carpet cleaners aren't certified. The Census business count needs an API key and wasn't read;
IBISWorld wasn't tried. Use 6,000, which likely undercounts US carpet cleaners and overcounts the carpet-only ones.

### Gap 1: room-by-room and per-piece quotes

**Problem:** customers ask for a price per room or per chair before booking, and owners price by guess, by the hour
or by square foot.

**Evidence:**

- A cleaner asked to quote chairs for a hall: "I have no idea how to price this job."
  ([KleenKuip forum, 2010-09-02](https://www.kleenkuip.com/forum/forum_posts.asp?TID=6730)).

One old operator post. By the critic's rules (fewer than three real sources), evidence is 1–2.

**What they use today:** price sheets per room, ServiceMonster, QuoteIQ proposals, paper.

**Willingness to pay:** funded tools include it. Critic band: 3.

**New entrants**

- **Count: 1 since 2024-12.**
  - [cleaning-service](https://github.com/nashwasowelam84/cleaning-service) (2026-07-10): "calculate the carpet price";
    no README.
  - Not counted: [loomcraft-rug-spa](https://github.com/abdallah-azzam-ai/loomcraft-rug-spa) (2026-09-18), a rug
    cleaning landing page with a quote form.
- **Who built them:** individual developers.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "carpet cleaning" (535, mostly websites and robot-vacuum tools; 2 apps),
    "upholstery cleaning" (104, 1 file pack), "carpet cleaner quote" (0), "rug cleaning" (54, 1 app, 1 landing page).
  - Product Hunt and Indie Hackers by web search: nothing.
  - Software comparison pages (Capterra, GetApp, Software Advice) name ServiceMonster, Kickserv, Clean Calculator and
    Housecall Pro; found in search results only, not read.
  - App Store and Google Play by web search: nothing quote-only for carpet cleaners.
  - Forums: KleenKuip threads on software are from 2004–2011; TruckMount Forums moved its community into an app and
    wasn't read. No "I built" post found.

**Revenue potential**

- **Niche buyers:** 6,000 IICRC certified firms.
- **Share with this problem:** 40%, a guess: residential firms that quote by phone. App buyers: 2,400.
- **Price:** $10 a month, a guess below QuoteIQ's $29.99.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 12 | $120 | $1,440 |
| Medium | 2% | 48 | $480 | $5,760 |
| High | 5% | 120 | $1,200 | $14,400 |

### Gap 2: spot and stain history per home

**Problem:** spots come back after cleaning (wicking, residue, pet urine), and the customer calls back. The cleaner
needs to know what was on that spot, what was used and what the customer was told, often a year later.

**Evidence:**

- A trade article: wicking "is a common reason why professional cleaners have to return to the job"
  ([Cleanfax, 2012-09-06](https://cleanfax.com/the-ultimate-fix-for-wicking/), guest author).
- An operator in a wicking thread: "the spot in question is not visible till after cleaning"
  ([KleenKuip forum, 2005-06-22](https://www.kleenkuip.com/forum/printer_friendly_posts.asp?TID=1643)).
- An IICRC instructor's article on reappearing spots
  ([CMM, 2018-09-28](https://cmmonline.com/articles/how-to-remove-reoccurring-carpet-spots)) covers chemistry, not
  record-keeping; not counted.

The callbacks are shown; nobody asks for a record of them. By the critic's rule (a problem shown, not a demand), and
with two sources, evidence is 2–3.

**What they use today:** notes in ServiceMonster or Housecall Pro, invoices, memory.

**Willingness to pay:** unknown; no operator shown paying for this. Critic band: 2–3.

**New entrants**

- **Count: 0 since 2024-12.** [aladin-app](https://github.com/nalstegel/aladin-app) (2026-08-23) gives each rug its own
  QR label and history in a Slovenian rug plant, which is the nearest thing; it's for in-plant rug washing, not
  in-home spot treatment.
- **Who built them:** a developer for one rug-washing business.
- **Searched:** GitHub as above (no repo for spot records); web search for wicking callbacks (trade
  articles and old KleenKuip threads only); Product Hunt and App Store by web search: nothing.

**Revenue potential**

- **Niche buyers:** 6,000 IICRC certified firms.
- **Share with this problem:** 30%, a guess: residential firms with repeat pet and spot customers. App buyers: 1,800.
- **Price:** $12 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 9 | $108 | $1,296 |
| Medium | 2% | 36 | $432 | $5,184 |
| High | 5% | 90 | $1,080 | $12,960 |

### Gap 3: yearly rebook reminders

**Problem:** households mean to clean carpets every year but don't, and good customers drift away without
complaint.

**Evidence:**

- A study by ServiceMonster, reported by Cleanfax: 70% of consumers prefer annual cleaning, "but only 27% follow
  through" ([Cleanfax, 2025-08-11](https://cleanfax.com/people-say-visible-stains-and-odor-removal-top-reasons-for-carpet-cleaning/)).
  A vendor's study.
- A Cleanfax columnist: "forgettable doesn't get rebooked"
  ([Cleanfax, 2026-08-27](https://cleanfax.com/quietly-disappearing/)).
- Cleanfax's 2019 benchmarking survey ranked customer retention the most important challenge
  ([Cleanfax, 2020-01-09](https://cleanfax.com/cleanfax-survey-customer-retention-ranks-as-most-important-challenge/));
  the percentages didn't render.

Three trade-press items, one of them a vendor study; no operator voice. Critic cap: evidence 3.

**What they use today:** ServiceMonster and Kickserv reminders, postcards, email lists (a 2011 KleenKuip thread names
mail-merge tools).

**Willingness to pay:** the funded tools built for this buyer already send reminders. Critic band: 3.

**New entrants**

- **Count: 1 since 2024-12.**
  [carpet-cleaning-crm](https://github.com/carpetcleaningcompany007-maker/carpet-cleaning-crm) (2026-06-04, active to
  2026-12-06): a CRM on a GitHub account named for a carpet cleaning company, with Xero sync and an assistant intake
  endpoint; likely owner-built. Whether it sends reminders isn't stated in the README.
- **Who built them:** likely an owner.
- **Searched:** GitHub as above; KleenKuip "software" threads (2004–2011); Cleanfax for retention articles; App Store
  by web search: nothing.

**Revenue potential**

- **Niche buyers:** 6,000 IICRC certified firms.
- **Share with this problem:** 50%, a guess: residential firms without a CRM that reminds. App buyers: 3,000.
- **Price:** $12 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 15 | $180 | $2,160 |
| Medium | 2% | 60 | $720 | $8,640 |
| High | 5% | 150 | $1,800 | $21,600 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above. GitHub repos linked above were
read through the GitHub API and aren't repeated here.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.servicemonster.com/pricing | vendor page | yes | no |
| https://www.kickserv.com/pricing | vendor page | yes | no |
| https://www.housecallpro.com/pricing/ | vendor page | yes | no |
| https://www.getjobber.com/pricing/ | vendor page | yes | no |
| https://myquoteiq.com/pricing/ | vendor page | yes | no |
| https://www.credly.com/organizations/iicrc/badges | association (profile) | yes | no |
| https://iicrc.org/abouttheiicrc/ | association | no (menus only) | no |
| https://www.truckmountforums.com/ | forum | yes (moved to an app) | no |
| https://www.kleenkuip.com/forum/forum_posts.asp?TID=6730 | forum | yes | no |
| https://www.kleenkuip.com/forum/printer_friendly_posts.asp?TID=1643 | forum | yes | no |
| https://www.kleenkuip.com/forum/forum_posts.asp?TID=6966&title=carpet-cleaning-company-software | forum | yes | no |
| https://cleanfax.com/the-ultimate-fix-for-wicking/ | trade magazine | yes | no |
| https://cleanfax.com/people-say-visible-stains-and-odor-removal-top-reasons-for-carpet-cleaning/ | trade magazine (vendor study) | yes | no |
| https://cleanfax.com/quietly-disappearing/ | trade magazine | yes | no |
| https://cleanfax.com/cleanfax-survey-customer-retention-ranks-as-most-important-challenge/ | trade magazine | yes (headline only) | no |
| https://cleanfax.com/2025-carpet-floor-survey/ | trade magazine | no (labor and inflation, not software) | no |
| https://cmmonline.com/articles/how-to-remove-reoccurring-carpet-spots | trade magazine | no (chemistry) | no |
| https://www.carpetcleaningforum.com/ | forum | no | yes (certificate error) |
| https://sfs.jondon.com/4090/resources/quicktips/cut-your-complaints-with-this-spot-and-stain-card | vendor page | no | yes (TLS handshake failure) |
| https://api.census.gov/data/2022/cbp | other (census) | no | yes (needs an API key) |

**Totals:** 20 URLs; 15 gave evidence, 2 loaded without evidence, 3 refused. By type: 5 vendor pages (plus 1
refused), 6 trade-magazine pages, 5 forum pages, 2 association pages, 1 census API.

**Bias note:** there's no recent operator voice in this file. KleenKuip's threads are 2005–2011, TruckMount Forums (the
trade's main community) moved into an app, and the Cleanfax items are trade press, one a vendor's study. Facebook groups
weren't tried. Reddit wasn't read. Operator interviews would have to come before any gap here is tested.

## 5. Reach notes

- **IICRC** ([Credly profile](https://www.credly.com/organizations/iicrc/badges)): certification body with a public
  Global Locator of certified firms and technicians.
- **Cleanfax** ([cleanfax.com](https://cleanfax.com/)): trade magazine with an annual benchmarking survey sent to
  carpet-cleaning contractors.
- **TruckMount Forums** ([truckmountforums.com](https://www.truckmountforums.com/)): calls itself "The world's largest
  online professional carpet cleaning community"; now an app, not readable.
- **Ten in a week?** Yes. Carpet cleaners advertise on Google and their own sites in every metro, and the IICRC locator
  lists certified firms. Zach contacts them himself.

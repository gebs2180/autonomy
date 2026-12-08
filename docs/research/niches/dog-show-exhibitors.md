# Dog show exhibitors: sourced niche score

Baseline pass, 2026-12-07. Web search, web fetch and the GitHub API only, no Reddit and no browser. Every quote below
was read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies: no lawyer is needed, no money moves between
users, nothing gambling-like, not financial services. Points estimates are not grading or pricing. One design rule
from the brief holds throughout: no tool here may scrape a show superintendent's site against its terms. InfoDog
refused automated reading (403), so its terms weren't read; show data would have to come from the exhibitor or from
premium lists the clubs publish.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 1 | Crowded with new small builds. Since 2024-12: ShowPoints (1.0 on 2025-09-07), Dogshow Calendar (1.6 on 2025-12-30), Bucket Bitch (1.1.0 on 2025-12-02), Eager Dog, the GaitKeeper beta ("Built by an exhibitor who needed it first"), and GitHub repos for an AKC points calculator and an entry service. | [ShowPoints](https://apps.apple.com/us/app/showpoints/id6749648887), [Dogshow Calendar](https://apps.apple.com/us/app/id6751140557), [GaitKeeper](https://gaitkeeper-landing.pages.dev/), [15PTS](https://github.com/buschdoc/15PTS) |
| Funded software | 4 | No funded software serves the exhibitor's season. Superintendents and entry services take entries; the apps above are from small companies and individuals. | [Rau FAQ](https://raudogshows.com/faq), [Bucket Bitch](https://apps.apple.com/app/id6737156528) |
| Buyers pay | 3 | Paid tiers exist ($9.99 a month for ShowPoints Pro, $24.99 a month for Dogshow Calendar), but rating counts are small (24, 5, 2), so few are shown paying. Exhibitors spend heavily on the hobby itself. | [ShowPoints](https://apps.apple.com/us/app/showpoints/id6749648887), [Dogshow Calendar](https://apps.apple.com/us/app/id6751140557), [The Hustle](https://thehustle.co/originals/the-economics-of-dog-shows) |
| Reach | 4 | AKC lists "more than 5,000 licensed and member clubs" and "over 26,000 annual events"; exhibitors gather at recurring local shows. No exhibitor headcount was found. | [AKC facts](https://www.akc.org/press-center/facts-and-stats/), [AKC conformation](https://www.akc.org/sports/conformation/) |
| Risk | 4 | Hobby data: dogs, shows, results, costs. The risk is a data feed: show dates must not be scraped from superintendents' sites. | [InfoDog](https://www.infodog.com/) (refused) |
| **Total** | **16** | The quick score was 18, so the change is **−2**: builder density fell from 4 to 1 (−3), because at least six new tools target the quick score's own gap. Pays came in at 3 against a quick 2 (+1). Funded software, reach and risk held at 4. | |

## 2. Who already builds here

**Free or hobbyist tools.** Many, most of them new. All found on the App Store or GitHub, read on their pages:

- [GaitKeeper](https://gaitkeeper-landing.pages.dev/) (beta, © 2026, Studio Apricity): "Entry deadlines, upcoming
  shows, and results in one place." Free during beta. The page says it was built by an exhibitor.
- [15PTS](https://github.com/buschdoc/15PTS) (repo created 2026-10-03, individual): "AKC Conformation Points
  Calculator". README is only a title.
- [Remi](https://github.com/Pinger2024/dog-show-entries) (repo created 2026-02-26, individual): "The modern way to
  enter dog shows". The README is the Next.js starter.
- [fossedata-render](https://github.com/laurab04-design/fossedata-render) (repo created 2025-04-15, individual):
  "Automated dog show schedule analysis and JW tracking" (JW is the UK Junior Warrant). No README.
- [Ruff Title](https://apps.apple.com/us/app/id6467944278) (1.0.0 on 2024-04-28, before the window; Gallatin
  Applications LLC): entry dates and titles for performance sports. Free tier, $19.99 unlocks.

**Funded industry software.** None found for exhibitors. The paid apps (prices read on App Store pages):

| Product | Price | Fit |
|---|---|---|
| [ShowPoints](https://apps.apple.com/us/app/showpoints/id6749648887) | Free; Pro $9.99 a month or $99.99 a year | Shows, judges, ring times, titles, deadlines; AKC points estimates |
| [Dogshow Calendar](https://apps.apple.com/us/app/id6751140557) | Free; $24.99 a month or $249.99 a year | US show listings with "closing dates, superintendents, and judge changes" |
| [Bucket Bitch](https://apps.apple.com/app/id6737156528) | Free; All Access $5.99, $24.99 or $34.99 | Planning and results history; "not a show points calculator" |
| [Eager Dog](https://apps.apple.com/us/app/-/id6763110819) | Free | Entries, run orders and live updates; mostly performance events |
| [iJudges](https://apps.apple.com/ca/app/ijudges/id6737724429) | $9.99; $5.99 a month or $79.99 a year | For judges, not exhibitors: assignments and expenses |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Entry closing dates and points across shows | 6, filling | $18,000 |
| 2. A season cost log per dog (entries, fuel, hotels, handler fees) | 1 (GaitKeeper bundles it) | $4,500 |
| 3. Rate sheets and per-show bills for professional handlers | 0 | $2,880 |

**Niche buyers for all three gaps:** no count of exhibitors was found. AKC reports "more than 5,000 licensed and member
clubs" ([AKC facts](https://www.akc.org/press-center/facts-and-stats/)) and "over 26,000 annual events"
([AKC conformation](https://www.akc.org/sports/conformation/)), and its chairman wrote in 2016 that "All-breed and
conformation entries have been falling over the past ten years."
([AKC, 2016-09-12](https://www.akc.org/chairmans-reports/september-2016/)). Use **5,000**, a guess: about one active
conformation exhibitor the lab could reach per AKC club. It is likely low for exhibitors overall and high for those
the lab can contact.

### Gap 1: entry closing dates and points across shows

**Problem:** exhibitors plan a season across many shows run by different clubs and superintendents, each with its own
closing date, and lose entries when a date slips past. Points and majors are tracked by hand.

**Evidence:**

- A columnist and former exhibitor: "I do not like missing entries!"
  ([Canine Chronicle, 2023-04-26](https://caninechronicle.com/featured/table-talk-%c2%b7-april-26-2023/)).
- An exhibitor's App Store review of ShowPoints: "so you never accidentally miss an entry again."
  ([ShowPoints](https://apps.apple.com/us/app/showpoints/id6749648887), date not shown).
- An exhibitor-built tool's landing page leads with "Did I miss the closing date?"
  ([GaitKeeper](https://gaitkeeper-landing.pages.dev/)). Marketing, but written by a buyer.
- A superintendent's FAQ: "closing day is very busy" ([Rau](https://raudogshows.com/faq)).

Four sources, two from buyers who built or bought a fix. The critic would score evidence at 5–6: the problem is
clear and buyers are shown buying, but frequency is unmeasured.

**What they use today:** premium lists, calendar reminders, superintendents' sites, and the apps above.

**Willingness to pay:** shown, at $9.99–24.99 a month, but the market is filling fast. Critic band: 2–3, because two
or more new entrants for the same job is competition.

**New entrants**

- **Count: 6 since 2024-12, so filling.**
  - [ShowPoints](https://apps.apple.com/us/app/showpoints/id6749648887): 1.0 on 2025-09-07, ShowPoints, Inc.;
    24 ratings.
  - [Bucket Bitch](https://apps.apple.com/app/id6737156528): earliest shown version 1.1.0 on 2025-12-02, Brook-Schwartz
    Design, Inc.
  - [Dogshow Calendar](https://apps.apple.com/us/app/id6751140557): earliest shown version 1.6 on 2025-12-30,
    Rocketfy LLC.
  - [Eager Dog](https://apps.apple.com/us/app/-/id6763110819): 1.0 dated "May 11" with no year (app id suggests
    2026), Eager Dog Inc.; entries and run orders, mostly performance events.
  - [GaitKeeper](https://gaitkeeper-landing.pages.dev/): beta, © 2026, built by an exhibitor.
  - [15PTS](https://github.com/buschdoc/15PTS): repo created 2026-10-03, points calculator.
- **Who built them:** small companies and individuals; at least one exhibitor building their own (GaitKeeper).
- **Searched:**
  - GitHub, repos created since 2024-12-01: "dog show" (564, mostly unrelated), "akc points" (1: 15PTS), "dog show
    entries" (113, 1 relevant: Remi), "dog show tracker" (4, 1 relevant: fossedata-render), "dog show judge" (13, 1
    course project), "dog show planner" (0), "dog show calendar" (2, none).
  - Product Hunt: a search for "dog show" showed no dog-show products.
  - App Store by web search: ShowPoints, Dogshow Calendar, Bucket Bitch, Eager Dog, Ruff Title, iJudges.
    Google Play: not searched separately.
  - Forums for "I built" and AI builder names: GaitKeeper's own page; exhibitor forums weren't found in a readable
    form.

**Revenue potential**

- **Niche buyers:** 5,000, a guess (see above).
- **Share with this problem:** 60%, a guess: most exhibitors enter many shows a season; four sources describe missing
  closing dates. App buyers: 3,000.
- **Price:** $10 a month, ShowPoints Pro's price.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 15 | $150 | $1,500 |
| Medium | 2% | 60 | $600 | $7,200 |
| High | 5% | 150 | $1,500 | $18,000 |

The high case is unlikely: six tools entered in about 15 months, and a closing-date feed is the data risk the brief
rules out unless clubs' premium lists are entered by hand.

### Gap 2: a season cost log per dog

**Problem:** campaigning a dog costs entry fees, fuel, hotels, grooming and sometimes a handler, across many weekends.
Exhibitors want to see what a title or a season cost.

**Evidence:**

- An owner who grooms her own show dog: "plus the whole process takes around four hours every time"
  ([The Hustle, 2026-02-06](https://thehustle.co/originals/the-economics-of-dog-shows)). The article gives entry fees
  of "around $35" to "$100" a pop and handlers at "$500 and $1.5k per event" (secondhand).
- A club president explaining entry fees: "You might wonder where your money goes when you pay your entry fee"
  ([Canine Chronicle, 2025-02-25](https://caninechronicle.com/current-articles/understanding-the-real-costs-behind-a-dog-show-your-entry-fees/)).
- An exhibitor-built tool: "Log every tank of gas, hotel night, and entry fee."
  ([GaitKeeper](https://gaitkeeper-landing.pages.dev/)).

Three sources, but only one buyer describes cost tracking, and it is a product page. A Dog News reader letter on
costs loaded empty. The critic would cap evidence at 3–4.

**What they use today:** spreadsheets and general expense apps (a web search showed only household pet-budget
templates; none was read).

**Willingness to pay:** weak as a standalone tool. GaitKeeper bundles it free in beta. Critic band: 3.

**New entrants**

- **Count: 1 since 2024-12** ([GaitKeeper](https://gaitkeeper-landing.pages.dev/), © 2026, exhibitor-built, bundled
  with deadlines). Not filling by the two-entrant rule. [iJudges](https://apps.apple.com/ca/app/ijudges/id6737724429)
  (1.0.1 on 2024-12-08, individual) logs expenses for judges, not exhibitors; not counted.
- **Who built them:** an exhibitor.
- **Searched:** GitHub "dog show expenses" (0) and "dog show tracker" (4, none for costs); Product Hunt "dog show"
  (none); App Store listings above (Bucket Bitch and ShowPoints list no expense tracking); a web search for show
  budget spreadsheets (pet-budget and horse-show templates only, not read).

**Revenue potential**

- **Niche buyers:** 5,000, a guess.
- **Share with this problem:** 30%, a guess resting on cost articles, not on exhibitors asking. App buyers: 1,500.
- **Price:** $5 a month, a guess below the deadline apps.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 7 | $35 | $420 |
| Medium | 2% | 30 | $150 | $1,800 |
| High | 5% | 75 | $375 | $4,500 |

### Gap 3: rate sheets and per-show bills for professional handlers

**Problem:** professional handlers carry several clients' dogs to each show and split travel costs among them. They
must keep a current rate schedule and contract for AKC's handler program, and bill each owner after shows.

**Evidence:**

- AKC's Registered Handler Program requires a "Current rate schedule and handler/client contract"
  ([AKC](https://www.akc.org/sports/conformation/akc-registered-handlers/)).
- AKC says "more than 80% of show dogs are handled by their owners"
  ([AKC NOHS](https://www.akc.org/sports/conformation/national-owner-handled-series/about-the-akc-nohs/)), so handlers
  are a small group.
- A handler's rate page and a ShowSight guide to hiring a handler were found but refused (403 and 429).

Only a practice is shown, not a pain. The critic would cap evidence at 3.

**What they use today:** not found. General kennel software (DogBizPro, whose features page redirected to another
domain and wasn't read) and invoicing tools are likely.

**Willingness to pay:** unknown. Critic band: 3–4.

**New entrants**

- **Count: 0 since 2024-12.**
- **Who built them:** none found.
- **Searched:** GitHub "show dog" (564, none for handlers), "dog show judge" (13, none); web search for handler
  billing software (general kennel software only); Product Hunt "dog show" (none); App Store: none found.

**Revenue potential**

- **Niche buyers:** 5,000 exhibitors, a guess.
- **Share with this problem:** 5%, a guess: handlers show under 20% of dogs, and each carries several. App buyers: 250.
- **Price:** $20 a month, a guess near general invoicing tools.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 1 | $20 | $240 |
| Medium | 2% | 5 | $100 | $1,200 |
| High | 5% | 12 | $240 | $2,880 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://apps.apple.com/us/app/showpoints/id6749648887 | app listing | yes | no |
| https://apps.apple.com/us/app/id6751140557 | app listing | yes | no |
| https://apps.apple.com/app/id6737156528 | app listing (truncated) | yes | no |
| https://apps.apple.com/us/app/id6467944278 | app listing | yes | no |
| https://apps.apple.com/us/app/-/id6763110819 | app listing | yes | no |
| https://apps.apple.com/ca/app/ijudges/id6737724429 | app listing | yes | no |
| https://gaitkeeper-landing.pages.dev/ | vendor page (exhibitor-built) | yes | no |
| https://github.com/buschdoc/15PTS | repo | yes | no |
| https://github.com/Pinger2024/dog-show-entries | repo | yes | no |
| https://github.com/laurab04-design/fossedata-render | repo | yes | no |
| https://caninechronicle.com/featured/table-talk-%c2%b7-april-26-2023/ | trade magazine column | yes | no |
| https://caninechronicle.com/current-articles/understanding-the-real-costs-behind-a-dog-show-your-entry-fees/ | trade magazine | yes | no |
| https://thehustle.co/originals/the-economics-of-dog-shows | news | yes | no |
| https://raudogshows.com/faq | superintendent | yes | no |
| https://www.akc.org/sports/conformation/resources/faq/ | association (truncated) | no | no |
| https://www.akc.org/sports/conformation/ | association | yes | no |
| https://www.akc.org/press-center/facts-and-stats/ | association | yes | no |
| https://www.akc.org/sports/conformation/akc-registered-handlers/ | association | yes | no |
| https://www.akc.org/sports/conformation/national-owner-handled-series/about-the-akc-nohs/ | association | yes | no |
| https://www.akc.org/chairmans-reports/september-2016/ | association | yes | no |
| https://www.infodog.com/ | superintendent | no | yes (403) |
| https://dognews.com/news/question-of-the-week-33574 | trade magazine | no (loaded empty) | no |
| https://showsightmagazine.com/hiring-a-handler-101/ | trade magazine | no | yes (429) |
| https://valkyriekennels.yolasite.com/rates.php | handler rate page | no | yes (403) |
| https://www.dogbizpro.com/software/features/ | vendor page | no (redirected off-domain, not followed) | no |
| https://www.producthunt.com/search?q=dog%20show | launch site | yes (empty result) | no |

**Totals:** 26 URLs; 20 gave evidence, 3 loaded without evidence, 3 refused. By type: 6 app listings, 6 association
pages, 4 trade-magazine pages, 3 repos, 2 superintendent pages, 1 exhibitor-built product page, 1 news article, 1
handler rate page, 1 vendor page, 1 launch site.

**Bias note:** no exhibitor forum was readable, and Reddit wasn't read. Buyer voices come from one App Store review,
one columnist and one exhibitor-built product page. The exhibitor count is a guess.

## 5. Reach notes

- **AKC clubs and shows:** "more than 5,000" clubs and "over 26,000 annual events"; all-breed shows can have "over
  3,000 dogs entered" ([AKC conformation](https://www.akc.org/sports/conformation/)). Exhibitors are at the same
  local shows most weekends.
- **Trade magazines:** Canine Chronicle, ShowSight and Dog News carry columns and ads read by exhibitors.
- **AKC NOHS:** the owner-handler series is the natural audience for a self-managed season tool.
- **Ten in a week?** Yes, at shows or through breed clubs, but most would already have seen ShowPoints or Dogshow
  Calendar. Zach contacts them himself.

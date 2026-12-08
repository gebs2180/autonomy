# Pooper-scooper services: sourced niche score

Baseline pass, 2026-12-07. Web search, web fetch and the GitHub API only, no Reddit and no browser. Every quote below
was read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies: no lawyer is needed, no money moves between
users, nothing gambling-like, not financial services. (One new entrant, Scoopr, is a marketplace that moves money
between customers and scoopers; the lab wouldn't build that.)

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | A CRM vendor publishes free Claude skills "Written by operators, for operators" (2026), a scooper quote tool shipped (2025-12), and owners build their own sites. Few hobby tools, but buyers and small vendors are building with AI. | [Map the Day skills](https://github.com/maptheday/pooper-scooper), [TitanQuoteTool](https://github.com/markgromer/TitanQuoteTool) |
| Funded software | 1 | Sweep&Go is built only for scoopers, from $15 per active staff member a month, and Jobber, Time To Pet, QuoteIQ and FieldCamp all have scooper pages. Gate info, dog notes and routing are covered. | [Sweep&Go pricing](https://sweepandgo.com/pooper-scooper-app/pricing), [FieldCamp](https://fieldcamp.ai/pooper-scooper-software/), [Jobber](https://getjobber.com/industries/pooper-scooper-software/) |
| Buyers pay | 5 | Owners pay for scooper software and more: one owner says "I'm sweep and go." and another spent "close to $5,000" in a month on a virtual-assistant company. | [Sweep&Go pricing](https://sweepandgo.com/pooper-scooper-app/pricing), [The Scoop ep. 186](https://pod.wave.co/podcast/the-scoop-with-erica-krupin/ep-186-mastering-the-spring-rush-how-to-onboard-100-clients-in-90-days), [Quo story](https://www.quo.com/blog/kroopins-poopin-scoopin/) |
| Reach | 3 | Small and scattered: the trade association's president counted "roughly 550 such businesses operating nationwide" (2023). An operator podcast (The Scoop) and owners' public sites help. IBISWorld's count page loaded empty. | [Inquirer, 2023-09-03](https://inquirer.com/business/dogs-poop-lawns-pet-care-pennsylvania-new-jersey-20230903.html) |
| Risk | 4 | Gate codes, home addresses and dog notes are home-access data; no legal blocker. | [FieldCamp](https://fieldcamp.ai/pooper-scooper-software/) |
| **Total** | **15** | The quick score was 18, so the change is **−3**: builder density fell from 4 to 2 and funded software from 2 to 1; pays rose from 4 to 5; risk fell from 5 to 4. Reach held at 3. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [Map the Day's Claude skills](https://github.com/maptheday/pooper-scooper) (repo created 2026-07-11; an earlier
  [skills repo](https://github.com/maptheday/pooper-scooper-skills) on 2026-03-15): 19 free skills such as
  yard-quote-estimator, cancellation-handler, win-back-message and seasonal-communication. One skill is sponsored by an
  operator. Map the Day sells a scooper CRM; its site loaded nearly empty, so its prices weren't read.
- [TitanQuoteTool](https://github.com/markgromer/TitanQuoteTool) (repo created 2025-12-13): "A pooper scooper quote
  tool integrated to your CRM". The repo is a case study; the product is private.
- Owners' own websites on GitHub (several since 2025, for example
  [nhpoopscoop](https://github.com/rockinghampooperscooper/nhpoopscoop), 2026-07-25).
- [Scoopr](https://github.com/ybedwards/scoopr) (2026-10-08): an "Uber-style marketplace" in Philadelphia; a consumer
  marketplace, not an operator tool.

**Funded industry software** (prices read from pricing pages unless marked):

| Product | Price | Fit |
|---|---|---|
| [Sweep&Go](https://sweepandgo.com/pooper-scooper-app/pricing) | Per active staff member a month: EntreMANURE $15–29, Scoop&Go $29–69, POOfessional $59–99; plus a one-time fee of $39–79 by team size | Built only for scoopers: clients can change "gate info"; "unsafe dog notices"; routing; notifications |
| [Time To Pet](https://www.timetopet.com/pricing) | $25 / $50 / $72 / $79 a month | Pet care generally; yard-access instructions in client fields |
| [Jobber](https://getjobber.com/industries/pooper-scooper-software/) | Not on the page read ($49 Core per QuoteIQ's comparison) | Notes "like dogs on the property or where to park"; routing |
| [QuoteIQ](https://myquoteiq.com/best-customer-management-software-pet-waste-removal-2026/) | $29.99–699.99 a month | Routing; cancellation flow offers "a pause, a discount or a downgrade" |
| [FieldCamp](https://fieldcamp.ai/pooper-scooper-software/) | Not published | "Gate code + access notes per zone"; pet count and breed on record |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Gate and dog notes per stop, with gate-closed proof | 1 (FieldCamp's scooper page); already built in Sweep&Go | $3,960 |
| 2. Keeping customers through winter and summer dips | 1 (Map the Day skills) | $2,340 |
| 3. Qualifying leads and quoting yards fast | 2, filling | $3,840 |

**Niche buyers for all three gaps:** the president of aPAWS, the trade association, put the count at "roughly 550
such businesses operating nationwide" ([Inquirer, 2023-09-03](https://inquirer.com/business/dogs-poop-lawns-pet-care-pennsylvania-new-jersey-20230903.html)).
IBISWorld's business count page returned no content. Use **550**; the real number is likely higher in 2026, since
the industry is growing.

### Gap 1: gate and dog notes per stop, with gate-closed proof

**Problem:** techs serve many yards a day, each with a gate code, latch quirks and dogs to keep in. A gate left open
can lose a client's dog.

**Evidence:**

- A co-owner of a scooping company: "we'll also send a picture of the gate showing that it's securely shut"
  ([She Spark transcript](https://hosting-media.rs-prod.riverside.fm/media/podcasts/d257d624-afab-4950-ae0c-f4954951bc5f/episodes/030a2764-2b78-4d95-970d-cca3d6cffa4a/transcripts.txt),
  date not shown), so clients are "not worried about their dog getting out".
- An article on an owner who started a scooping company after a bad experience with one: "coming home to a yard where
  the gate had been left open" ([The Animal Rescue Site, 2024-06-04](https://theanimalrescuesite.com/blogs/news/poop-scooping-business)),
  the article's words, not the owner's.
- Sweep&Go lets clients "perform common tasks such as change of gate info"
  ([Sweep&Go](https://sweepandgo.com/pooper-scooper-app)), and FieldCamp stores "Gate code + access notes per zone"
  ([FieldCamp](https://fieldcamp.ai/pooper-scooper-software/)). Vendor pages.

Two operator-side sources describe the practice; nobody calls today's tools a failure. The critic would cap evidence
at 3.

**What they use today:** Sweep&Go's gate info and unsafe-dog notices, Jobber's job notes, Time To Pet's custom
fields, and gate photos sent to clients.

**Willingness to pay:** owners pay, but for the whole CRM, which already does this. Critic band: 1–2.

**New entrants**

- **Count: 1 since 2024-12.** [FieldCamp's scooper page](https://fieldcamp.ai/pooper-scooper-software/) (published
  2026-07-10 per its page data), a general field-service tool with typed gate-code fields. Not filling by the rule,
  but Sweep&Go, older than the window, already covers the job.
- **Who built them:** a funded general field-service company.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "pooper scooper" (43: owners' sites, Map the Day, Scoopr), "pet waste
    removal" (24: owners' sites), "dog poop route" (1, a dog-walker app), "dog waste route" (0), "scoop route" (5,
    none), "scooper crm" (3: TitanQuoteTool, an owner's site, an unrelated CLI), "pooper scooper app" (2).
  - Product Hunt and Indie Hackers by web search: nothing for operators.
  - "Sweep and Go alternatives": QuoteIQ's comparison names Sweep&Go, Jobber, Time To Pet and FieldCamp.
  - App Store by web search: consumer marketplaces (Scoopers, CleanPaws, whose listing returned 404); no operator
    tools. Google Play: not searched separately.
  - Forums for "I built" and AI builder names: Map the Day's skills say they were written by operators.

**Revenue potential**

- **Niche buyers:** 550 (aPAWS, 2023).
- **Share with this problem:** 80%, a guess: every recurring-route business handles gates. App buyers: 440.
- **Price:** $15 a month, Sweep&Go's cheapest per-staff price.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 2 | $30 | $360 |
| Medium | 2% | 8 | $120 | $1,440 |
| High | 5% | 22 | $330 | $3,960 |

### Gap 2: keeping customers through winter and summer dips

**Problem:** demand peaks in spring, and customers cancel or pause in winter and summer, so owners chase churn.

**Evidence:**

- An owner: "our churn is starting to go"
  ([Owned and Operated, 2026-06-09](https://www.buzzsprout.com/1679509/episodes/19300549-dirty-jobs-big-profits-inside-the-poop-scooping-business)).
- QuoteIQ's cancellation flow "offers a pause, a discount or a downgrade first"
  ([QuoteIQ](https://myquoteiq.com/best-customer-management-software-pet-waste-removal-2026/)), a vendor ranking itself.
- Map the Day ships "seasonal-communication" and "win-back-message" skills
  ([repo](https://github.com/maptheday/pooper-scooper)).
- A side-hustle site's article on seasonal churn was blocked by a bot check and isn't cited.

One operator, two vendors. The critic would cap evidence at 3.

**What they use today:** CRM pause features, emails, quarterly billing.

**Willingness to pay:** low as a standalone tool. Critic band: 2–3.

**New entrants**

- **Count: 1 since 2024-12** (Map the Day's two skills repos, 2026-03-15 and 2026-07-11, one vendor). Not filling.
- **Who built them:** a scooper CRM vendor, with operator input.
- **Searched:** the GitHub searches in Gap 1; web search for scooper churn and winter pauses (operator articles and
  podcasts, no tools).

**Revenue potential**

- **Niche buyers:** 550.
- **Share with this problem:** 50%, a guess: businesses in cold or hot climates. App buyers: 275.
- **Price:** $15 a month, a guess at Sweep&Go's floor.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 1 | $15 | $180 |
| Medium | 2% | 5 | $75 | $900 |
| High | 5% | 13 | $195 | $2,340 |

### Gap 3: qualifying leads and quoting yards fast

**Problem:** in the spring rush, owners field hundreds of requests, many from people who never book, and must quote
by yard size and dog count.

**Evidence:**

- An owner on leads: "They're definitely tire kickers. A lot of them." and "I actually put a qualifying question on my
  form." ([The Scoop ep. 186, 2026-01-19](https://pod.wave.co/podcast/the-scoop-with-erica-krupin/ep-186-mastering-the-spring-rush-how-to-onboard-100-clients-in-90-days)).
- Another owner, on calls: "I need something to answer my phones because it can't just be me."
  ([Owned and Operated, 2026-06-09](https://www.buzzsprout.com/1679509/episodes/19300549-dirty-jobs-big-profits-inside-the-poop-scooping-business));
  a vendor's story about her business counts "1,904 new service requests" in Q1 2026
  ([Quo, 2026-07-10](https://www.quo.com/blog/kroopins-poopin-scoopin/)).
- A quote tool's case study lists "business-specific pricing", "service areas" and "partial-lead capture"
  ([TitanQuoteTool](https://github.com/markgromer/TitanQuoteTool)).

Two operators on two podcasts describe the problem; one vendor story adds a number. The critic would score evidence
at 5.

**What they use today:** website quote forms, Sweep&Go onboarding, phone answering services, virtual assistants.

**Willingness to pay:** shown for help with calls (a VA at "close to $5,000" a month), but quote forms are in the
CRMs. Critic band: 2–3, with two new entrants.

**New entrants**

- **Count: 2 since 2024-12, so filling.**
  - [TitanQuoteTool](https://github.com/markgromer/TitanQuoteTool): repo created 2025-12-13, a hosted quote and
    lead-capture platform for scoopers (individual developer; production code private).
  - [yard-quote-estimator skill](https://github.com/maptheday/pooper-scooper-skills): repo created 2026-03-15,
    sponsored by an operator.
- **Who built them:** an individual developer and a CRM vendor with an operator.
- **Searched:** the GitHub searches in Gap 1; Product Hunt and Indie Hackers by web search (nothing); App Store (no
  operator tools).

**Revenue potential**

- **Niche buyers:** 550.
- **Share with this problem:** 60%, a guess: businesses still growing by ads. App buyers: 330.
- **Price:** $20 a month, a guess between Sweep&Go's tiers.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 1 | $20 | $240 |
| Medium | 2% | 6 | $120 | $1,440 |
| High | 5% | 16 | $320 | $3,840 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://sweepandgo.com/pooper-scooper-app/pricing | vendor page | yes | no |
| https://sweepandgo.com/pooper-scooper-app | vendor page | yes | no |
| https://www.timetopet.com/pooper-scooper-software | vendor page | yes | no |
| https://www.timetopet.com/blog/using-software-for-your-pooper-scooper-business | vendor blog | yes | no |
| https://www.timetopet.com/pricing | vendor page | yes | no |
| https://getjobber.com/industries/pooper-scooper-software/ | vendor page | yes | no |
| https://myquoteiq.com/best-customer-management-software-pet-waste-removal-2026/ | vendor ranking | yes | no |
| https://fieldcamp.ai/pooper-scooper-software/ | vendor page | yes | no |
| https://theanimalrescuesite.com/blogs/news/poop-scooping-business | blog | yes | no |
| https://hosting-media.rs-prod.riverside.fm/media/podcasts/d257d624-afab-4950-ae0c-f4954951bc5f/episodes/030a2764-2b78-4d95-970d-cca3d6cffa4a/transcripts.txt | podcast transcript | yes | no |
| https://pod.wave.co/podcast/the-scoop-with-erica-krupin/ep-186-mastering-the-spring-rush-how-to-onboard-100-clients-in-90-days | podcast transcript | yes | no |
| https://www.buzzsprout.com/1679509/episodes/19300549-dirty-jobs-big-profits-inside-the-poop-scooping-business | podcast transcript | yes | no |
| https://www.quo.com/blog/kroopins-poopin-scoopin/ | vendor customer story | yes | no |
| https://inquirer.com/business/dogs-poop-lawns-pet-care-pennsylvania-new-jersey-20230903.html | news | yes | no |
| https://www.ibisworld.com/united-states/number-of-businesses/pet-waste-management-services/6583/ | market data | no | yes (empty) |
| https://apppa.org/ | other (wrong association) | no | no |
| https://www.capterra.co.uk/software/1100219/Tidytail | review site | no | yes (403) |
| https://www.sidehustlenation.com/pet-waste-removal-business/ | blog | no | yes (bot check) |
| https://github.com/maptheday/pooper-scooper | repo | yes | no |
| https://github.com/maptheday/pooper-scooper-skills | repo | yes | no |
| https://github.com/markgromer/TitanQuoteTool | repo | yes | no |
| https://github.com/ybedwards/scoopr | repo | yes | no |
| https://github.com/rockinghampooperscooper/nhpoopscoop | repo | yes | no |
| https://maptheday.com | vendor page | no (redirected to pooper-scoop.com) | no |
| https://pooper-scoop.com | vendor page | no (loaded nearly empty) | no |
| https://scoopr-app.vercel.app | marketplace demo | no (loaded empty) | no |
| https://apps.apple.com/us/app/cleanpaws/id6746427673 | app listing | no | yes (404) |

**Totals:** 27 URLs; 19 gave evidence, 4 loaded without evidence, 4 refused or failed. By type: 11 vendor pages and
blogs, 5 repos, 3 podcast transcripts, 2 blogs, 1 news article, 1 market-data page, 1 review site, 1 wrong-association
page, 1 marketplace demo, 1 app listing.

**Bias note:** operator voices come from three podcast episodes. One owner hosts The Scoop and is the guest on Owned
and Operated, and Quo's story is about her business, so one person carries much of the evidence.
The buyer count is a 2023 estimate quoted in one article. Reddit wasn't read.

## 5. Reach notes

- **aPAWS (the trade association):** its site wasn't found by search; its president was quoted in the Inquirer.
- **The Scoop podcast and its host's YouTube channel ("nearly 10,000 subscribers" per Quo's story):** the main operator
  community found.
- **Sweep&Go and Map the Day:** both court operators directly; Map the Day's skills are sponsored by named operators.
- **Ten in a week?** Yes: scoopers run local websites with phone numbers. Most will already use Sweep&Go. Zach
  contacts them himself.

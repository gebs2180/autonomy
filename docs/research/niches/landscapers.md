# Landscapers: sourced niche score

Baseline pass, 2026-12-07. Web search, the built-in browser and the GitHub API. No Reddit and no accounts. Every quote
below was read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies: a warranty tracker records the landscaper's
own warranty terms and doesn't write them, no money moves between users, and nothing serves financial services.

LawnSite, the trade's main forum, refused automated reading (HTTP 402 from a paid-crawler gate) on every thread tried,
so its plant-warranty threads are listed as found, not read. Most operator voices here come from the National
Association of Landscape Professionals (NALP) blog.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | Nothing built for plant warranties since 2024-12, but landscapers build their own business apps: GitHub shows 46 "landscaping business management" and 46 "landscaping crm" repos created since 2024-12, many for one named company, and Crewtavo, a free open-source field-service app for lawn care (2026-10-17). | [Crewtavo](https://github.com/jviars/crewtavo), [Ark's Landscaping](https://github.com/gurkarenark-bit/arkslandscaping) |
| Funded software | 2 | Jobber runs $29–149 a month billed annually, and FieldProxy sells a plant-warranty automation by name. LMN and Aspire serve larger firms; their prices weren't read. | [Jobber](https://www.getjobber.com/pricing/), [FieldProxy](https://www.fieldproxy.ai/automations/landscaping-plant-warranty-tracking) |
| Buyers pay | 4 | Landscapers pay for general field-service tools (Jobber's pricing page quotes a landscaping owner), and one owner builds warranty cost into every contract: "seven to eight percent". No operator named a price for a warranty tool. | [NALP, 2023](https://blog.landscapeprofessionals.org/business-smarts-implementing-plant-warranty-policies/), [Jobber](https://www.getjobber.com/pricing/) |
| Reach | 3 | 556,238 landscaping businesses (IBISWorld, 2026), and NALP and its blog reach owners. LawnSite refused automated reading, and NALP's member count wasn't read on its own site. | [IBISWorld](https://www.ibisworld.com/industry-statistics/number-of-businesses/landscaping-services-united-states/) |
| Risk | 5 | Client addresses and plant photos. Warranty terms are the landscaper's own contract; the app only records them. | |
| **Total** | **17** | The quick score was 17, so the change is **0**: funded software came in higher (+1) because the field-service tools leave the warranty job open, and pays came in lower (−1) because no operator was shown paying for this job. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer):

- [Crewtavo](https://github.com/jviars/crewtavo) (repo created 2026-10-17, 35 stars): "Free, open-source field service
  software" for lawn care and other trades: requests, quotes, scheduling, crews, invoicing and a client portal. No
  warranty feature in its README.
- Owner-built business apps on GitHub, for example [Ark's Landscaping](https://github.com/gurkarenark-bit/arkslandscaping)
  (2026-03-01, staff and customer portals on Supabase) and
  [Groundwork Pro](https://github.com/crashton46/groundwork-pro) (2026-11-27, bids, jobs with photos and a time clock).
  None tracks plant warranties.
- Estimate calculators: 79 "landscaping estimate" repos created since 2024-12, for example
  [TurfEstimate-AI](https://github.com/zebdawson/TurfEstimate-AI) (2026-03-11).

**Funded industry software** (prices read from pricing pages where shown):

| Product | Price | Fit |
|---|---|---|
| [Jobber](https://www.getjobber.com/pricing/) | Core $29, Connect $99, Grow $149 a month billed annually ($49 / $139 / $199 monthly) | General home-service tool; automated client reminders from Connect |
| [FieldProxy](https://www.fieldproxy.ai/automations/landscaping-plant-warranty-tracking) | Not shown (demo) | Markets a plant-warranty automation: expiry alerts, claims, supplier terms. Date not shown. |
| LMN, Aspire | Not read | Landscape-specific estimating and operations for larger firms |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Plant warranty tracking after installs (the quick score's gap) | 0; one vendor automation page, date not shown | $200,160 |
| 2. Watering and aftercare reminders for new plantings | 0 | $133,440 |
| 3. Irrigation winterization booking in a short fall window | 0 for contractors | $250,200 |

**Read the revenue with care.** The base is IBISWorld's count of all landscaping businesses, most of them mowing
crews, so these figures aren't comparable with niches whose base is an association's membership (professional
organizers use NAPO's 4,000). The share-with-problem guesses carry the whole result.

**Niche buyers for all three gaps:** IBISWorld's page states "There is 556,238 Landscaping Services in the US
businesses as of 2026" ([IBISWorld](https://www.ibisworld.com/industry-statistics/number-of-businesses/landscaping-services-united-states/),
read 2026-12-07; the count sits in the page's FAQ text). The industry includes lawn care and maintenance as well as
planting. Use 556,238.

### Gap 1: plant warranty tracking after installs

**Problem:** design-build landscapers warrant installed trees and shrubs for one to three years. They have to know
which plants at which address are still covered, check on plants in decline, and schedule replacements at the right
season.

**Evidence:**

- A New Jersey owner on warranty rounds: "a couple days of warranty work every spring"
  ([NALP, 2023-03-23](https://blog.landscapeprofessionals.org/business-smarts-implementing-plant-warranty-policies/)).
- An Illinois owner who warrants woody plants three years: "we show up, the plant's dead" (same article).
- The same owner on why the term grew: they were "going back year two" to replace plants anyway (same article).
- LawnSite has at least four plant-warranty threads ("Warranty on plants", "Plant Warranty", "Do you guarantee the
  shrubs that you plant?", "Wording for plant warranty?"), found by search but refused on reading, so not cited.

One outlet read. The owners describe the practice and its cost, and nobody asks for software. By the critic's rule (a
practice nobody calls a pain) evidence caps at 3.

**What they use today:** the warranty terms sent with the proposal, a cost allowance in the contract (7–8% for one
owner), crew reports from maintenance visits, and scheduled warranty days twice a year.

**Willingness to pay:** unproven. Landscapers pay for Jobber, but nothing shows them paying for warranty tracking, and
a dated list of plants in the job record may be enough. Critic band: 3–4.

**New entrants**

- **Count: 0 since 2024-12.** No repo, app or launch for plant warranties was found.
  - Vendor, not counted: [FieldProxy's plant-warranty automation](https://www.fieldproxy.ai/automations/landscaping-plant-warranty-tracking)
    (date not shown), one page in a catalogue of AI automations for many trades.
- **Who built them:** no landscaper's own warranty build was found. Landscapers do build their own business apps
  (above), so the job could be absorbed into those.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "plant warranty" (7, none for landscaping), "plant warranty landscap" (0),
    "landscaping warranty" (0), "landscape warranty tracker" (0), "landscape plant replacement" (0), "landscaping
    crm" (46, owner and student CRMs, none with warranties in their descriptions).
  - Product Hunt and Indie Hackers by web search: nothing for this job.
  - Funded tools: Buildertrend and JobTread sell construction warranty modules (search results, not read).
  - App Store and Google Play by web search: nothing for plant warranties.
  - Forums: LawnSite refused; no "I built" post found elsewhere.

**Revenue potential**

- **Niche buyers:** 556,238 (IBISWorld, 2026).
- **Share with this problem:** 5%, a guess: design-build firms that install plants and give a written warranty, out of
  a count that is mostly mowing and maintenance. App buyers: 27,811.
- **Price:** $12 a month, a guess: under Jobber's $29 entry plan, for one narrow job.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 139 | $1,668 | $20,016 |
| Medium | 2% | 556 | $6,672 | $80,064 |
| High | 5% | 1,390 | $16,680 | $200,160 |

### Gap 2: watering and aftercare reminders for new plantings

**Problem:** new plantings die from the client's watering, mostly too much of it, and those deaths become warranty
work. Owners hand out care sheets, but nothing reminds the client what to do in week three or month two.

**Evidence:**

- The New Jersey owner: "more than half of the warranty work" comes from overwatering
  ([NALP, 2023-03-23](https://blog.landscapeprofessionals.org/business-smarts-implementing-plant-warranty-policies/)).
- The Illinois owner's written care document is "around 25 pages" (same article).
- The New Jersey owner won't warranty plants unless the firm maintains the garden and the irrigation (same article).

One outlet; the cause is shown, and nobody asks for a tool. Evidence caps at 3.

**What they use today:** printed and emailed care instructions, required irrigation, and maintenance contracts.

**Willingness to pay:** weak. The fix is client education, which a care sheet or a text from the owner covers. Critic
band: 3.

**New entrants**

- **Count: 0 since 2024-12.** Municipal watering-reminder texts exist for homeowners, not landscapers.
- **Who built them:** none found.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "watering reminder landscaper" (0), "plant care instructions client" (2,
    a gardening store and a personal plant tracker).
  - Product Hunt and Indie Hackers by web search: nothing.
  - "Jobber alternatives": not searched for this job; Jobber's Connect plan sends client reminders but not care
    schedules.
  - App Store and Google Play by web search: consumer plant-care apps only.
  - Forums: LawnSite refused.

**Revenue potential**

- **Niche buyers:** 556,238.
- **Share with this problem:** 5%, a guess: the same installers as Gap 1. App buyers: 27,811.
- **Price:** $8 a month, a guess: a reminder add-on, cheaper than Gap 1.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 139 | $1,112 | $13,344 |
| Medium | 2% | 556 | $4,448 | $53,376 |
| High | 5% | 1,390 | $11,120 | $133,440 |

### Gap 3: irrigation winterization booking in a short fall window

**Problem:** in cold regions, every irrigation customer needs a blowout between early October and the hard freeze.
Firms build a master schedule, then chase each customer to confirm a date.

**Evidence:**

- A Pennsylvania operations manager: "We will call, text, and email to reach customers"
  ([NALP, 2021-09-23](https://blog.landscapeprofessionals.org/optimizing-operations-scheduling-irrigation-winterizations/)).
- The same firm runs a "standard 7.5-week window" plus a week for stragglers (same article).
- A Washington contact-center director on late callers: "Delays on service delivery may cause us" to skip it (same
  article).

One outlet, and both firms already do this in their software. It's a practice, not a stated pain: evidence caps at 3.

**What they use today:** the firms' own field-service software (pending work orders, emailed confirmation links),
mail, texts and automated calls.

**Willingness to pay:** low for a separate tool: the general tools already batch and confirm. Critic band: 3.

**New entrants**

- **Count: 0 for contractors since 2024-12.**
  - Homeowner tool, not counted: [SprinklerBlowout](https://github.com/ryanpacker/SprinklerBlowout) (2026-11-07) runs
    a blowout through a home's own controller.
- **Who built them:** none found for contractors.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "irrigation winterization" (8, one company page, the rest farming and home
    automation), "sprinkler blowout" (2).
  - Product Hunt and Indie Hackers by web search: nothing.
  - Funded tools: QuoteIQ's irrigation page claims most firms run this on spreadsheets (search result, not read).
  - App Store and Google Play by web search: nothing.
  - Forums: LawnSite refused.

**Revenue potential**

- **Niche buyers:** 556,238.
- **Share with this problem:** 5%, a guess: firms that service irrigation in freeze regions. App buyers: 27,811.
- **Price:** $15 a month, a guess, seasonal use.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 139 | $2,085 | $25,020 |
| Medium | 2% | 556 | $8,340 | $100,080 |
| High | 5% | 1,390 | $20,850 | $250,200 |

The high case is unlikely: seasonal use means many would pay for two or three months, not twelve.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://blog.landscapeprofessionals.org/business-smarts-implementing-plant-warranty-policies/ | association blog (2023) | yes | no |
| https://blog.landscapeprofessionals.org/optimizing-operations-scheduling-irrigation-winterizations/ | association blog (2021) | yes | no |
| https://www.ibisworld.com/industry-statistics/number-of-businesses/landscaping-services-united-states/ | market data | yes | no |
| https://www.ibisworld.com/united-states/number-of-businesses/landscape-design/1402 | market data | no (count masked) | no |
| https://www.getjobber.com/pricing/ | vendor page | yes | no |
| https://www.fieldproxy.ai/automations/landscaping-plant-warranty-tracking | vendor page | yes | no |
| https://www.lawnsite.com/threads/warranty-on-plants.498864/ | forum | no | yes (402) |
| https://www.lawnsite.com/threads/plant-warranty.316785/ | forum | no | yes (402) |
| https://www.walterreeves.com/landscaping/landscape-companys-excessive-watering-instructions/ | blog | no (article text didn't load) | no |
| https://github.com/jviars/crewtavo and the other repos linked above | repos | yes | no |

**Totals:** 9 pages plus the linked repos; 5 pages gave evidence, 2 loaded without evidence, 2 refused. By type: 2
association blog posts, 2 market-data pages, 2 vendor pages, 2 forum threads (refused), 1 blog.

**Found, not read:** LawnSite threads "Do you guarantee the shrubs that you plant?" and "Wording for plant warranty?",
NALP's membership page, LMN and Aspire pricing, QuoteIQ's irrigation page, Buildertrend and JobTread warranty pages.
Reddit wasn't read.

**Bias note:** every operator voice comes from NALP's own blog, which interviews established firms. Small and solo
landscapers, who are most of IBISWorld's count, aren't heard, and their forum (LawnSite) refused automated reading.

## 5. Reach notes

- **NALP:** the national association, with The Edge blog; its member count wasn't read on its own site.
- **LawnSite:** the main operator forum, closed to automated reading. Zach could read it by hand.
- **Trade press:** Lawn & Landscape magazine's articles loaded in this pass (its snow articles are cited in
  `snow-plowing.md`).
- **Ten in a week?** Yes. Landscapers are local, run public websites and show up in local search and on Jobber's
  customer pages. Design-build firms with written plant warranties are fewer and easier to spot: many post their
  warranty pages publicly.

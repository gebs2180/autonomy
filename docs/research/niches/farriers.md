# Farriers: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter applies. Invoicing a horse owner is the farrier billing their own
client; an app here would record bills, not move money.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 1 | At least seven farrier apps were started on GitHub since 2025 (one under an account named after a farrier service), a new iPad app (Hoofy) has a route optimizer, and Google Play lists about ten farrier apps. | GitHub (see Gap 1), [Hoofy](https://apps.apple.com/ca/app/hoofy/id6760443944) |
| Funded software | 2 | Cheap tools for this buyer already schedule recurring shoeing, route a day and invoice: Best Farrier ($30.99), Hoofy ($12.99–17.99), EQUINET by Mustad ($29), The Farriers App ($59 a month), QuoteIQ ($29.99–699.99), FarrierPlanner (free; €35 Pro). | [Best Farrier](https://apps.apple.com/us/app/best-farrier/id1500314269), [EQUINET](https://apps.apple.com/us/app/equinet/id1459492568), [QuoteIQ](https://myquoteiq.com/?p=33224) |
| Buyers pay | 2 | AFJ's 2026 survey says farriers still prefer pen and paper for scheduling, invoicing and horse records, and moved away from phones and computers since 2024. The paid apps have 8–11 App Store ratings each. | [AFJ 2026 survey](https://www.americanfarriers.com/articles/15546-farrier-business-trends-reveal-shifting-priorities) |
| Reach | 4 | AFA had 2,332 members (Dec. 5, 2025), IAPF 605, and 44% of surveyed farriers belong to a local group. Conventions and a trade journal with a weekly survey feed. | [AFJ member numbers](https://www.americanfarriers.com/articles/15529-us-farrier-group-member-numbers-vary-greatly), [AFJ 2026 survey](https://www.americanfarriers.com/articles/15546-farrier-business-trends-reveal-shifting-priorities) |
| Risk | 5 | Owner names, barn addresses and horse records. No legal blocker. | |
| **Total** | **14** | The quick score was 19, so the change is **−5**: builder density (−3), funded software (−1) and buyers pay (−1). The quick score's gap is already built several times over, cheaply, for buyers who mostly prefer paper. | |

## 2. Who already builds here

**Free or hobbyist tools:** [FarrierPlanner](https://farrierplanner.com) has a free forever plan (Spanish-language,
EUR): unlimited horses and owners, weekly schedule, WhatsApp reminders. GitHub has several individual builds (Gap 1).
A free farrier cost calculator splits a visit between owners
([RaftLabs](https://www.raftlabs.com/tools/horse-shoeing-cost-calculator)), from a software agency.

**Funded or paid farrier software** (prices read from listings and pricing pages):

| Product | Price | Fit |
|---|---|---|
| [Best Farrier](https://apps.apple.com/us/app/best-farrier/id1500314269) (Best Mobile Professional, LLC) | Free trial, then "Best Farrier subscription $30.99" | Recurring appointments (2023), day route on Google Maps, horse history, invoices, SMS reminders and balance reminders. First version 2020. 10 ratings. |
| [Hoofy](https://apps.apple.com/ca/app/hoofy/id6760443944) (individual developer) | Hoofy Pro $12.99 (US) or $17.99 (Canada store) | Recurring scheduling, "Route Optimizer", mileage, invoices, SMS reminders. Version dates show no year. |
| [EQUINET](https://apps.apple.com/us/app/equinet/id1459492568) (Mustad Hoofcare) | Premium $29; teams $69; business seats $389–509 | Shared horse records, calendar with reminders, invoices with Xero and QuickBooks sync. |
| [The Farriers App](https://apps.apple.com/us/app/-/id1587307883) (Big Rattle Technologies) | $59 a month or $649 a year | Horse records with shoeing frequency, invoicing, SMS reminders. 8 ratings, 2.3 average. |
| [QuoteIQ](https://myquoteiq.com/?p=33224) | $29.99–699.99 a month | General field-service tool with a farrier page; recurring jobs on every plan, route optimization from $299.99. |
| [FarrierPlanner](https://farrierplanner.com) | Free; Pro €35 a month or €350 a year | Schedule, reminders, photos; Pro adds invoicing (Spain). |

A 2019 AFJ roundup ([AFJ](https://americanfarriers.com/articles/11233)) listed older paid apps: iForgeAhead ($20 a
month), BT Farrier ($24.95), PonyApp ($9.99), Hoofmanager ($15), Hoofproof ($18.85).

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Shoeing-cycle route planner across barns (the quick score's gap) | 2+ (filling): Hoofy and several GitHub builds | $10,440 |
| 2. Splitting the trip charge between owners at one barn | 0 | $2,208 |
| 3. Getting paid by owners who aren't at the barn | 2 (GitHub invoice tools) | $4,080 |

None is a good candidate. Gap 1 is built cheaply many times; Gaps 2 and 3 are features of the tools that already
exist.

**Niche buyers for all three gaps:** the American Farrier's Association had 2,332 members as of Dec. 5, 2025
([AFJ, 2026-06-09](https://www.americanfarriers.com/articles/15529-us-farrier-group-member-numbers-vary-greatly)).
The same article uses an estimate of 27,500 U.S. farriers with no stated source; no agency counts farriers. AFA is used
because it is countable and reachable.

### Gap 1: shoeing-cycle route planner across barns

**Problem:** farriers drive long days between barns, each horse on a 6–8 week cycle, and plan the order by hand.

**Evidence:**

- AFJ's 2026 survey: farriers average 418 miles a week, 84 a day, up from 370 the year before
  ([AFJ 2026 survey](https://www.americanfarriers.com/articles/15546-farrier-business-trends-reveal-shifting-priorities)).
- A farrier on trip fees: "Time is money and the time you spend behind the windshield is not productive."
  ([AFJ, 2008](https://www.americanfarriers.com/articles/6456-get-paid-for-driving)).
- A writer on a short booking: "your profit is eaten up by the cost of driving to the barn."
  ([AFJ, 2001](https://www.americanfarriers.com/articles/7157-dont-cheat-yourself)).
- An App Store reviewer of Best Farrier: "The scheduling and invoicing is saving me tons of time and headache."
  (2021-11-09, [Best Farrier](https://apps.apple.com/us/app/best-farrier/id1500314269)).

All from one trade journal plus one review, and the driving cost is shown, not a demand for routing software. Critic
cap: evidence 3–4.

**What they use today:** pen and paper (AFJ 2026), phone calendars, Best Farrier's day route on Google Maps, Hoofy's
route optimizer.

**Willingness to pay:** Hoofy charges $12.99–17.99 and Best Farrier $30.99 for this plus invoicing. Critic band: 1–2
(the same job is built for this buyer, cheaply, with 2+ new entrants).

**New entrants**

- **Count: 2 or more since 2024-12, so the gap is filling.**
  - [Hoofy](https://apps.apple.com/ca/app/hoofy/id6760443944) (individual developer): versions 3.1 ("Apr 7") to 7.1
    ("Sep 24") with no year shown; App Store ID 6760443944 is in the range of recent listings, but its first year
    isn't shown. Route optimizer, recurring scheduling, mileage. 4 ratings.
  - GitHub farrier apps, created since 2024-12: [FarrierPro](https://github.com/paynesfarrierservice-cmd/FarrierPro)
    (2025-09-25, under an account named after a farrier service: likely owner-built), [farrierpro](https://github.com/dasdigitalai/farrierpro)
    (2025-12-09), [Hoofie](https://github.com/hashkid/Hoofie) (2025-11-03, "farrier app"),
    [Srhfarrier](https://github.com/srharmstrong6-rgb/Srhfarrier) (2026-02-28),
    [FarrierFlow](https://github.com/Devo888/FarrierFlow) (2026-05-19, clients and farriers),
    [FarrierFlow](https://github.com/Clotho-ex/FarrierFlow) (2026-07-26, pushed 2026-12-08) and
    [FarrierOS](https://github.com/CEOFarrierOS/FarrierOS) (2026-08-25; its site shows "FarrierOS Prototype 0"). Most
    have no README, so whether they route isn't known.
- **Who built them:** individual developers, at least one likely a farrier; a single developer behind Hoofy.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "farrier" (70; 9 farrier apps, the rest unrelated tools named Farrier),
    "horseshoe" (201, none), "farrier route" (0).
  - Product Hunt "farrier": nothing relevant.
  - Alternatives: AFJ's software roundups (2018, 2019) and QuoteIQ's farrier page; Capterra's FarrierPlanner page
    refused (403).
  - App Store: Best Farrier, Hoofy, EQUINET, The Farriers App. Google Play "farrier": The Farriers App, Best Farrier,
    Farriers, FarrierDesk, Farrier Round Book, Farrier Schedule & Invoices ($4.99), My Farrier, Farrier Pro Manager,
    HoofBook (dates not shown on the search page).
  - Forums for "I built" and AI builder names: no farrier forum was read; nothing found by search.

**Revenue potential**

- **Niche buyers:** AFA, 2,332 members (Dec. 5, 2025).
- **Share with this problem:** 50%, a guess: farriers covering several barns a day (AFJ: about 3 clients a day).
  App buyers: 1,166.
- **Price:** $15 a month, near Hoofy's price.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 5 | $75 | $900 |
| Medium | 2% | 23 | $345 | $4,140 |
| High | 5% | 58 | $870 | $10,440 |

The high case is unlikely: the job is built cheaply many times, and most farriers prefer paper.

### Gap 2: splitting the trip charge between owners at one barn

**Problem:** one barn visit serves several owners; the farrier splits the trip fee between them, and a no-show leaves
the farrier short.

**Evidence:**

- A writer's scenario: "You encourage customers to get together so they can split the charge."
  and "Then one customer doesn't show up for the appointment." ([AFJ, 2001](https://www.americanfarriers.com/articles/7157-dont-cheat-yourself)).
- AFJ's 2026 survey: farriers charge a fuel charge averaging $33
  ([AFJ 2026 survey](https://www.americanfarriers.com/articles/15546-farrier-business-trends-reveal-shifting-priorities)).
- A free calculator splits "the whole visit total evenly between the owners sharing it"
  ([RaftLabs](https://www.raftlabs.com/tools/horse-shoeing-cost-calculator), vendor).

One 2001 scenario and a practice; nobody asks for a tool. Critic cap: evidence 3.

**What they use today:** a per-stop minimum or flat barn call on each invoice (AFJ 2008); the invoicing apps above.

**Willingness to pay:** none shown for this alone; it's a line on an invoice. Critic band: 1–2.

**New entrants**

- **Count: 0.** The RaftLabs calculator (date not shown) is a lead magnet from a software agency.
- **Searched:** GitHub since 2024-12-01 ("farrier", "farrier invoice"); web search for barn-call splitting (AFJ
  articles, the calculator); the App Store and Google Play listings in Gap 1 (none advertises splits).

**Revenue potential**

- **Niche buyers:** AFA, 2,332 members.
- **Share with this problem:** 20%, a guess. AFJ's survey feed shows 20% add trip charges to invoices (an Oct. 22, 2025
  item read only in a summary, so unverified). App buyers: 466.
- **Price:** $8 a month, a guess for a narrow tool.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 2 | $16 | $192 |
| Medium | 2% | 9 | $72 | $864 |
| High | 5% | 23 | $184 | $2,208 |

### Gap 3: getting paid by owners who aren't at the barn

**Problem:** owners often aren't present at the visit; farriers chase checks and carry balances.

**Evidence:**

- AFJ's 2026 survey: 98% take checks and 97% cash; 21% take cards
  ([AFJ 2026 survey](https://www.americanfarriers.com/articles/15546-farrier-business-trends-reveal-shifting-priorities)).
- A farrier on emailed invoices: "Sometimes I'll get paid within minutes of sending the invoice."
  and another: "Now I have minimal outstanding balances." ([AFJ, 2018](https://www.americanfarriers.com/articles/10385)).
- A farrier on his app: "it keeps me shoeing horses and not doing bookwork"
  ([AFJ, 2019](https://americanfarriers.com/articles/11233)).

These are farriers praising tools that already solve it. Critic cap: evidence 3.

**What they use today:** checks, PayPal invoices, Best Farrier's balance reminders, Hoofmanager and PonyApp (2018).

**Willingness to pay:** served by every farrier app above. Critic band: 1–2.

**New entrants**

- **Count: 2 since 2024-12** (generic invoice builds): [leos-farriery-invoice](https://github.com/LianivdWalt/leos-farriery-invoice)
  (2026-07-03, likely for one farriery) and [invoice](https://github.com/lcastrobeilicke/invoice) (2026-08-15, tickets
  for "trimmers, farriers"). Individual developers. Filling, on top of the funded tools.
- **Searched:** GitHub since 2024-12-01 ("farrier invoice", 3 results, 2 relevant); the app listings in Gap 1.

**Revenue potential**

- **Niche buyers:** AFA, 2,332 members.
- **Share with this problem:** 30%, a guess: farriers with many absent-owner clients and no invoicing app. App buyers:
  699.
- **Price:** $10 a month, a guess below Best Farrier.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 3 | $30 | $360 |
| Medium | 2% | 13 | $130 | $1,560 |
| High | 5% | 34 | $340 | $4,080 |

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://apps.apple.com/us/app/best-farrier/id1500314269 | app listing | yes | no |
| https://apps.apple.com/us/app/-/id1587307883 | app listing | yes | no |
| https://apps.apple.com/ca/app/hoofy/id6760443944 | app listing | yes | no |
| https://apps.apple.com/us/app/equinet/id1459492568 | app listing | yes | no |
| https://www.capterra.com/p/10183106/FarrierPlanner/ | review site | no | yes (403) |
| https://farrierplanner.com | vendor page | yes | no |
| https://myquoteiq.com/?p=33224 | vendor page | yes | no |
| https://farrier-os.vercel.app | prototype page | yes (prototype only) | no |
| https://www.americanfarriers.com/articles/15529-us-farrier-group-member-numbers-vary-greatly | trade journal | yes | no |
| https://www.americanfarriers.com/articles/7224-so-how-many-horseshoers-are-there-in-the-united-states | trade journal (1999, paywalled) | no | no |
| https://www.americanfarriers.com/articles/15546-farrier-business-trends-reveal-shifting-priorities | trade journal (survey) | yes | no |
| https://www.americanfarriers.com/articles/14720-footcare-and-farrier-business-insights | trade journal (survey feed) | yes (counts used only where read verbatim) | no |
| https://americanfarriers.com/articles/11233 | trade journal (2019) | yes | no |
| https://www.americanfarriers.com/articles/6675-your-business-by-the-numbers | trade journal (2002, paywalled) | no | no |
| https://americanfarriers.com/articles/820-the-hoof-care-bottom-line-the-logic-behind-charging-service-call-fees | trade journal (2009, paywalled) | no | no |
| https://www.americanfarriers.com/articles/6456-get-paid-for-driving | trade journal (2008, paywalled) | yes | no |
| https://www.americanfarriers.com/articles/6729-drive-time-travel-expenses-can-break-a-farrier-business | trade journal (2003, paywalled) | no | no |
| https://www.americanfarriers.com/articles/7157-dont-cheat-yourself | trade journal (2001, paywalled) | yes | no |
| https://www.americanfarriers.com/articles/11075-enter-a-new-era-of-business-management | trade journal (2019, paywalled) | no (repeats 11233) | no |
| https://www.americanfarriers.com/articles/10385 | trade journal (2018) | yes | no |
| https://americanfarriers.com/articles/2296-consider-charging-service-call-fees | trade journal (2010) | no | no |
| https://www.raftlabs.com/tools/horse-shoeing-cost-calculator | vendor tool | yes | no |
| https://www.producthunt.com/search?q=farrier | launch site | no (nothing relevant) | no |
| https://play.google.com/store/search?q=farrier&c=apps | app store search | yes | no |

**Totals:** 24 URLs; 16 gave evidence, 7 loaded without evidence, 1 refused. By type: 13 trade-journal pages (one
outlet), 4 App Store listings, 3 vendor pages or tools, 1 prototype page, 1 Play Store search, 1 review site and 1
launch site.

**New entrants pass, 2026-12-07.** GitHub was searched through its API (repos created since 2024-12-01) and each
repo's metadata and README read where one exists.

**Bias note:** every operator voice comes from one outlet, American Farriers Journal, and its older articles are
paywalled after the intro. Farrier Facebook groups, forums and Reddit weren't read.

## 5. Reach notes

- **AFA:** 2,332 members (Dec. 2025); AFJ also lists BWFA (8,000, likely lifetime), IAPF (605), World Championship
  Blacksmiths (552 active).
- **Local groups:** 44% of surveyed farriers belong to one (AFJ 2026).
- **AFJ:** runs a weekly survey-chart feed and an annual business practices survey; a sponsor channel.
- **Ten in a week?** Possible through state associations and local groups, but few farriers have websites (AFJ's feed
  says 85% never use their own website), so contact is by phone. Zach contacts them himself.

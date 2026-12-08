# Appliance repair techs: sourced niche score

Baseline pass, 2026-12-07. Web search, web fetch and the built-in browser; no Reddit and no accounts. Every quote below
was read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies to Gaps 1 and 3. Gap 2 touches home-warranty
companies, which some states regulate as service contracts; the app would only track the shop's own invoices to them,
with no money moving through it, so it isn't filtered, but it is flagged for Zach.

The trade's forum, Appliantology, gates its business sections behind a paid tech membership, and its search returned
nothing to a guest. Operator voices here come from an owner-built product's launch post, a trade magazine and owners'
own repos and apps.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | Owners build here: a former shop owner launched ApplianceOps (built with Claude Code), and a repair company runs its own parts and dispatch hub on top of BlueFolder (2026). A company's own tech app dates from 2023. Outside builds are few. | [ApplianceOps](https://www.producthunt.com/products/applianceops), [ops-hub](https://github.com/ARCofMe/ops-hub), [UltraFix Pro](https://apps.apple.com/us/app/id6471381329) |
| Funded software | 3 | BlueFolder starts at $62.50 a user with a 2-user minimum; Housecall Pro and Jobber are general. The ApplianceOps maker says general tools don't handle service-call fees or warranty split billing. | [BlueFolder](https://www.bluefolder.com/pricing), [Housecall Pro](https://www.housecallpro.com/pricing/), [ApplianceOps](https://www.producthunt.com/products/applianceops) |
| Buyers pay | 3 | One company pays for BlueFolder and builds on it; ApplianceOps charges $35 a month. A trade guide says a spreadsheet is enough for a one-to-three tech shop. | [ops-hub](https://github.com/ARCofMe/ops-hub), [ServiceMag](https://www.servicemag.org/guides/managing-parts-inventory-repair-shop) |
| Reach | 2 | ConsumerAffairs puts the industry at "a little over 60,000 businesses" (2023), garden-equipment repair included. UASA's member count isn't public; Appliantology's business forum is paid. | [ConsumerAffairs](https://www.consumeraffairs.com/homeowners/appliance-repair-industry-statistics.html), [UASA](https://unitedservicers.com/) |
| Risk | 4 | Customer addresses, appliance model numbers and warranty claim numbers. Gap 2 deals with warranty companies' paperwork (see the flag above). | |
| **Total** | **15** | The quick score was 17, so the change is **−2**: builder density (−1), pays (−1) and reach (−1) came in lower, and funded software came in higher (+1). | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer):

- [ops-hub](https://github.com/ARCofMe/ops-hub) (repo created 2026-03-22, an organization account): "the shared
  operations backend for ARCoM", built for "appliance repair workflows", with a "PartsDesk" for "parts board, case workflow,
  tracked requests, and dispatch handoff" alongside dispatch and field apps. Owner-built; BlueFolder stays "the main
  business record".
- [UltraFix Pro](https://apps.apple.com/us/app/id6471381329) (App Store, 1.0 on 2023-11-07, 2.0 on 2026-07-02): an
  appliance repair company's own app for its technicians: appointments, orders, invoices, work history.
- [appliance-service-operations](https://github.com/DrWilliams1/appliance-service-operations) (2026-12-06): a
  portfolio demo with "parts reservations" built on EPA product records.
- [ApplianceDB-public](https://github.com/ApplianceDB/ApplianceDB-public) (2026-07-16): a "free developer sample" of
  438 appliance error codes with ranked repairs.

**Funded industry software** (prices read from pricing pages and listings):

| Product | Price | Fit |
|---|---|---|
| [ApplianceOps](https://www.producthunt.com/products/applianceops) | $35 a month, every feature (Product Hunt listing) | Built for appliance shops by a former shop owner: dispatch, parts and backorders, warranty split billing, error codes |
| [BlueFolder](https://www.bluefolder.com/pricing) | $62.50 a user a month (2-user minimum); $92 (3-user minimum); $110 (5-user minimum) | Field service; one appliance company builds on it |
| [Housecall Pro](https://www.housecallpro.com/pricing/) | Basic $79 a month ($59 billed annually) | General home-service tool |
| [Jobber](https://www.getjobber.com/pricing/) | Core $49 a month ($29 billed annually) | General home-service tool |
| [Rossware](https://www.rossware.com/pricing) | Page returned no text | Long-standing appliance-service software; not read |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Parts on order between visits (the quick score's gap) | 2, both owner-built (filling) | $324,000 |
| 2. Home-warranty split billing and claim tracking | 1 (ApplianceOps, owner-built) | $216,000 |
| 3. Model and symptom intake so the tech brings the likely part | 1 (an error-code data set) | $180,000 |

Gap 1 has the clearest problem, and two owners have built it for themselves in 2026, one as a $35 product. Gap 2 is
the trade's most specific job, but its evidence is one launch post and an HVAC contractor's complaint. The high cases
are large because the buyer count is large and overcounts.

**Niche buyers for all three gaps:** ConsumerAffairs says the industry "had a revenue of $6.3 billion in 2023, which
was shared by a little over 60,000 businesses"
([ConsumerAffairs](https://www.consumeraffairs.com/homeowners/appliance-repair-industry-statistics.html), read
2026-12-07, date not shown). Its definition includes repair of garden equipment such as snowblowers. IBISWorld's
appliance repair count shows "xx"; the Census API needs a key and BLS refused (403). Use 60,000 and read the cases as
upper bounds.

### Gap 1: parts on order between visits

**Problem:** many repairs need a part the tech doesn't carry. The shop orders it, waits, chases backorders and
re-books the customer, often from a spreadsheet, while the customer calls to ask when.

**Evidence:**

- A trade guide: "The two-trip job is the profit killer that no one talks about"
  ([ServiceMag, 2026-04-08](https://www.servicemag.org/guides/managing-parts-inventory-repair-shop); sponsored by
  Mitsubishi Electric, written by a former warranty claims adjuster).
- A former shop owner on why he built ApplianceOps: "So we'd end up running the actual shop out of a spreadsheet
  anyway." Its feature list includes "Parts, inventory, backorders and returns"
  ([Product Hunt](https://www.producthunt.com/products/applianceops), "Launched 8mo ago").
- An appliance repair operation built a "PartsDesk" with "tracked requests" for its own work
  ([ops-hub](https://github.com/ARCofMe/ops-hub), 2026-03-22).
- The largest servicer tells customers: "We will keep you informed of the status via email and text message"
  ([Sears Home Services FAQ](https://searshomeservices.com/help/repair-faq/the-tech-ordered-parts-when-will-the-tech-be-back-to-complete-the-repair),
  updated 2026-01-19), which sets what customers expect from small shops.

Four sources, but two are owners' builds (practice), one is sponsored and one is a large company's FAQ. Owners act on
the problem by building tools; none is shown asking for one. Evidence caps at 4.

**What they use today:** spreadsheets (the guide recommends one), BlueFolder, general tools, owner-built systems.

**Willingness to pay:** the owner-built product charges $35 a month. The same trade guide says "There is no software
that is meaningfully better than a well-maintained spreadsheet" for small shops. Critic band: 3, with two owner-built
entrants.

**New entrants**

- **Count: 2 since 2024-12, both owner-built, so the gap is filling.**
  - [ApplianceOps](https://www.producthunt.com/products/applianceops) (Product Hunt, "Launched 8mo ago", about April
    2026): built by a tech with about 20 years on the bench who ran his own shop; Product Hunt lists Claude Code,
    Supabase and Resend under "Built With".
  - [ops-hub](https://github.com/ARCofMe/ops-hub) (2026-03-22): one company's parts and dispatch layer over BlueFolder.
  - Not counted: [appliance-service-operations](https://github.com/DrWilliams1/appliance-service-operations)
    (2026-12-06, a portfolio demo) and [UltraFix Pro](https://apps.apple.com/us/app/id6471381329) (first version
    2023-11-07, before the window).
- **Who built them:** buyers: a former shop owner (sold to others) and an operator building for its own shop, judging
  by the README.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "appliance repair" (1,429, mostly company websites), "appliance repair
    parts" (28, 2 relevant), "appliance technician" (180, websites and 3 small CRMs), "appliance parts tracking" (7, 1
    booking system), "parts backorder" (4, none for repair shops).
  - Product Hunt by web search: ApplianceOps.
  - "Appliance repair software" pages: Jobber, Housecall Pro, ServiceTitan, Smart Service, ServiceWorks, Orderry and
    FieldProxy market parts tracking to appliance shops (search results, not read).
  - App Store: UltraFix Pro; ServiceMate and ServiceLive Pro listings returned 404.
  - Forums: Appliantology's guest search returned nothing; its DIY section is public, its business forums paid.

**Revenue potential**

- **Niche buyers:** 60,000 (ConsumerAffairs, 2023).
- **Share with this problem:** 60%, a guess: shops doing household appliance repair that order parts per job, not the
  garden-equipment shops in the count. App buyers: 36,000.
- **Price:** $15 a month, a guess, under ApplianceOps' $35 for the whole shop.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 180 | $2,700 | $32,400 |
| Medium | 2% | 720 | $10,800 | $129,600 |
| High | 5% | 1,800 | $27,000 | $324,000 |

The buyer count is an upper bound, and a narrower tool would compete with an owner-built $35 product that already
covers parts.

### Gap 2: home-warranty split billing and claim tracking

**Problem:** warranty companies send shops jobs, then pay part of the bill while the customer pays the rest. Shops
track authorizations, what each party owes and slow or refused payments by hand.

**Evidence:**

- The ApplianceOps maker on general tools: "None of it knew what a service call fee was", nor how to bill "a home
  warranty company for part of a job" ([Product Hunt](https://www.producthunt.com/products/applianceops)).
- An HVAC contractor (an adjacent trade) on a warranty company: "They owe me money for work performed and refuse to
  pay!" ([ComplaintsBoard, 2018-06-19](https://www.complaintsboard.com/complaints/choice-home-warranty-home-warranty-c1008686.html)).

Two sources, one from another trade. Evidence caps at 3.

**What they use today:** the warranty companies' own portals, spreadsheets, ApplianceOps.

**Willingness to pay:** one owner-built product charges $35 for this among other things. Critic band: 3.

**New entrants**

- **Count: 1 since 2024-12.** ApplianceOps lists "Split billing for home warranty companies and property managers".
- **Who built them:** a former shop owner.
- **Searched:** the GitHub, Product Hunt and App Store searches above; no repo mentions warranty billing.

**Revenue potential**

- **Niche buyers:** 60,000.
- **Share with this problem:** 30%, a guess: shops that take home-warranty work. App buyers: 18,000.
- **Price:** $20 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 90 | $1,800 | $21,600 |
| Medium | 2% | 360 | $7,200 | $86,400 |
| High | 5% | 900 | $18,000 | $216,000 |

Flag for Zach: warranty companies are a regulated industry in some states. The app only records the shop's own
invoices and claims, which keeps it outside the financial-services filter, but this is a judgment, not settled.

### Gap 3: model and symptom intake so the tech brings the likely part

**Problem:** a tech who arrives without the make, model and symptom diagnoses, orders a part and comes back. Capturing
them at booking lets the tech load the likely part.

**Evidence:**

- The trade guide on two-trip jobs ([ServiceMag, 2026-04-08](https://www.servicemag.org/guides/managing-parts-inventory-repair-shop)),
  advising shops to stock the parts that cover most calls.
- A booking-software guide: "Walk in blind and you diagnose, order the part, and come back"
  ([SchedulingKit](https://schedulingkit.com/hub/industry-guides/appliance-repair-same-day-booking-guide), date not
  shown; a vendor).
- ApplianceOps' error-code lookup "gives you likely causes and the parts to bring"
  ([Product Hunt](https://www.producthunt.com/products/applianceops)).

All three are sellers of a fix or sponsored guides. By the critic's rule they don't count as independent sources.
Evidence caps at 2–3.

**What they use today:** phone intake, booking forms, manufacturers' service data, Encompass parts lookups (found in
a search, not read).

**Willingness to pay:** shown only inside larger tools. Critic band: 3.

**New entrants**

- **Count: 1 since 2024-12.** [ApplianceDB-public](https://github.com/ApplianceDB/ApplianceDB-public) (2026-07-16):
  error codes with ranked repairs and OEM parts, a free sample for developers. ApplianceOps' error-code lookup is
  counted under Gap 1. Not counted: a DIY troubleshooting guide,
  [Fix-Finder](https://github.com/Mrgrimm-bot/Fix-Finder) (2026-11-13).
- **Who built them:** a data vendor's free sample.
- **Searched:** the searches above; GitHub "appliance repair parts" (28).

**Revenue potential**

- **Niche buyers:** 60,000.
- **Share with this problem:** 50%, a guess. App buyers: 30,000.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 150 | $1,500 | $18,000 |
| Medium | 2% | 600 | $6,000 | $72,000 |
| High | 5% | 1,500 | $15,000 | $180,000 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.producthunt.com/products/applianceops | launch page (owner-built) | yes | no |
| https://www.servicemag.org/guides/managing-parts-inventory-repair-shop | trade magazine (sponsored) | yes | no |
| https://searshomeservices.com/help/repair-faq/the-tech-ordered-parts-when-will-the-tech-be-back-to-complete-the-repair | company FAQ | yes | no |
| https://www.complaintsboard.com/complaints/choice-home-warranty-home-warranty-c1008686.html | complaint site | yes | no |
| https://schedulingkit.com/hub/industry-guides/appliance-repair-same-day-booking-guide | vendor guide | yes | no |
| https://www.consumeraffairs.com/homeowners/appliance-repair-industry-statistics.html | market data | yes | no |
| https://www.ibisworld.com/united-states/number-of-businesses/appliance-repair/1710/ | market data | no ("xx") | no |
| https://www.bls.gov/ooh/installation-maintenance-and-repair/home-appliance-repairers.htm | government | no | yes (403) |
| https://api.census.gov/data/2022/cbp | census API | no | yes (needs a key) |
| https://unitedservicers.com/ | association | yes (no count shown) | no |
| https://appliantology.org/ and its guest search | forum | no | partly (search empty to guests) |
| https://appliantology.org/topic/71597-quick-question-to-appliance-repair-techs | forum (DIY section) | no | no |
| https://community.getjobber.com/discussions/service-based-skilled-trades/starting-an-appliance-repair-business-/3868 | forum (vendor-run) | no (replies hidden) | no |
| https://academy.fredsappliance.com/news/three-things-every-appliance-repair-job/ | blog (training) | no (off topic) | no |
| https://www.bluefolder.com/pricing | vendor page | yes | no |
| https://www.housecallpro.com/pricing/ | vendor page | yes | no |
| https://www.getjobber.com/pricing/ | vendor page | yes | no |
| https://www.rossware.com/pricing | vendor page | no (no text) | no |
| https://apps.apple.com/us/app/id6471381329 | app listing | yes | no |
| https://apps.apple.com/us/app/id899811332 and one other listing | app listings | no | yes (404) |
| https://poidata.io/report/appliance-repair-service/united-states | business data | no | yes (bot check) |

**Totals:** 22 URLs; 11 gave evidence, 5 loaded without evidence, 6 refused or partly refused. By type: 4 vendor
pages, 3 forum pages, 3 market-data pages, 3 app listings, 1 launch page, 1 trade magazine, 1 company FAQ, 1
complaint site, 1 vendor guide, 1 association, 1 government page, 1 census API, 1 blog. GitHub repos were read
through the API and are linked above.

**Found, not read:** the Encompass and FieldProxy parts articles, Master Samurai Tech podcast episodes (no transcripts
found), Capterra and GetApp listings for ApplianceOps. Reddit wasn't read.

**Bias note:** the strongest operator voice is one owner's launch post for his own product. The trade's real
conversation is in Appliantology's paid forums, UASA's members-only forum and Facebook groups, none of them readable.

## 5. Reach notes

- **UASA (United Appliance Servicers Association):** members-only forum, peer groups, a member directory and an annual
  training event; the member count isn't shown.
- **Appliantology / Master Samurai Tech:** the trade's main online forum and training school; business discussion is
  for paid members.
- **ServiceMag:** a trade magazine for appliance and HVAC service with a directory.
- **Ten in a week?** Yes, through local search: repair shops are listed and take calls. Owners who build their own
  tools (ApplianceOps, ARCoM) are reachable through their sites.

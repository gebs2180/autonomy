# Residential window cleaners: sourced niche score

Baseline pass, 2026-12-07. Web search, web fetch and the Window Cleaning Resource forum's public pages only; no Reddit
and no accounts. Every quote below was read on the linked page. Quotes are under 15 words, with roles in place of
names. Factors and anchors follow `docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies: nothing
here needs a lawyer, moves money between users or serves financial services.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | At least 11 window-cleaning business or round apps on GitHub created since 2024-12, one built on the Claude API, plus a free-plan App Store app (Windule). A window-cleaning owner announced his own CRM in 2023. | [Window CRM](https://github.com/zacton19/CRM-project), [Wyndos](https://github.com/tmcmahonnn92/wyndos), [Windule](https://apps.apple.com/us/app/id6757824315), [forum: own CRM](https://community.windowcleaner.com/t/new-window-cleaning-crm/54644) |
| Funded software | 2 | Squeegee is built for window-cleaning rounds (from £15.83 a month). General field-service tools cover reminders: The Customer Factor ($44.95) builds "not serviced since" lists; Jobber gates automated reminders to its $99 plan. | [Squeegee](https://squeeg.ee/pricing), [Customer Factor](https://www.thecustomerfactor.com/pricing/), [Jobber](https://www.getjobber.com/pricing/) |
| Buyers pay | 4 | Forum operators name the paid tools they run: Jobber, Housecall Pro, The Customer Factor, Pipedrive. | [Reminder programs](https://community.windowcleaner.com/t/reminder-programs-you-use/50947), [Appt reminders](https://community.windowcleaner.com/t/appt-reminders-pain-in-my-a/54449) |
| Reach | 4 | A public trade forum claims "over 30,000" members and is readable; IWCA is an association with a 2027 convention. Residential cleaners run public websites. | [Forum](https://community.windowcleaner.com/t/getting-clients-to-schedule/48355), [IWCA](https://www.iwca.org/) |
| Risk | 5 | Customer names, addresses and phone numbers; ordinary business data. No legal blocker. | |
| **Total** | **17** | The quick score was 18, so the change is **−1**: builder density came in two points lower (−2) and reach one higher (+1). Funded software and pays match the quick score. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer):

- [Windule](https://apps.apple.com/us/app/id6757824315) (App Store, individual developer, date not shown on the fetched
  page): free plan for 1 user and 25 customers with recurring jobs and reminders; Pro $19 a month, Team $39.
- GitHub repos for window-cleaning businesses created since 2024-12 (listed under Gap 1 and Gap 3): CRMs, round books
  and quote calculators, nearly all from individual developers.
- [An Excel route sheet thread](https://community.windowcleaner.com/t/anybody-have-an-excel-route-spreadsheet-they-are-willing-to-share/43191)
  (2017, 53 posts): operators share spreadsheets and paper route books.

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [Squeegee](https://squeeg.ee/pricing) | "Starting at £15.83/mo + VAT"; Core, Advanced, Ultimate and Infinite plans (UK) | Built for rounds: group jobs into rounds, replan jobs, appointment reminders, bulk messages, marketing campaigns |
| [Jobber](https://www.getjobber.com/pricing/) | Core $29 a month annual ($49 monthly); Connect $99 ($139); Grow $149 ($199) | Automated client reminders start at Connect, not Core |
| [Housecall Pro](https://www.housecallpro.com/pricing/) | Basic $59 a month billed annually | General home-service tool with a window-cleaning landing page |
| [The Customer Factor](https://www.thecustomerfactor.com/pricing/) | $44.95 a month (the page says tiers are coming) | General; operators use it for "not serviced since" email lists |
| [QuoteIQ](https://myquoteiq.com/pricing/) | $29.99 (1 user) to $699.99 a month | Quotes, scheduling, AI tools; markets to window and exterior cleaners |
| [ResponsiBid](https://responsibid.com/pricing/) | Startup free; Scaling $179; Pro $229 a month | Quoting calculator by building size and service |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Rebook reminders for once- or twice-a-year customers (the quick score's gap) | 7 (filling), plus a free App Store plan | $43,200 |
| 2. Rain-day reshuffle of booked routes | 0 for this job; Squeegee's "Replan Jobs" is funded | $27,000 |
| 3. Phone and photo quotes from a window count | 3 (filling) | $36,000 |

None of the three is open: Gap 1 and Gap 3 are filling, and Gap 2's evidence is older and thinner. The high cases rest
on a forum's member claim, which overcounts (see below).

**Niche buyers for all three gaps:** the Window Cleaning Resource forum says operators can "join over 30,000 other
professional window cleaners from around the world"
([forum header](https://community.windowcleaner.com/t/getting-clients-to-schedule/48355)). Its public about page counts
34,150 accounts but only 34 active in the last 30 days
([about.json](https://community.windowcleaner.com/about.json), read 2026-12-07), so this is a worldwide, mostly inactive
account count. IWCA's member count wasn't readable ([iwca.org/welcome-to-the-iwca](https://iwca.org/welcome-to-the-iwca) refused,
403). IBISWorld's window-washing business count rendered as "xx". Use 30,000 and read the cases as upper bounds.

### Gap 1: rebook reminders for once- or twice-a-year residential customers

**Problem:** residential customers say they'll call when the windows need doing, then don't for a year or more. Owners
remember them by hand, on paper calendars, or not at all.

**Evidence** (all from one forum, [Window Cleaning Resource](https://community.windowcleaner.com/)):

- An operator: "I wish my scheduling software had automatic scheduling reminder emails for my residential clients."
  ([2018-10-10](https://community.windowcleaner.com/t/getting-clients-to-schedule/48355)).
- Another, same thread: "I sent reminder cards in the spring and fall with a small coupon"
  ([2018-10-10](https://community.windowcleaner.com/t/getting-clients-to-schedule/48355)).
- An operator asking for a reminder program: "But people tend to lose our info."
  ([2019-12-05](https://community.windowcleaner.com/t/reminder-programs-you-use/50947)).
- An owner on long-standing customers who forget: "oops I forgot to schedule"
  ([2024-05-24](https://community.windowcleaner.com/t/being-booked-out/55631)).
- An operator: manual reminders mean "reminders fall through the cracks"
  ([2022-09-25](https://community.windowcleaner.com/t/appt-reminders-pain-in-my-a/54449)).

Four threads over six years, one outlet, and most of it before 2023. Several replies say the tools they pay for
already do this (Housecall Pro, The Customer Factor, Jobber). Critic cap: evidence 3–4.

**What they use today:** Google Calendar and a call or text "around the same time" as last year, printed postcards,
The Customer Factor's "not serviced since" lists, Housecall Pro and Jobber automated emails (all in the 2019 thread),
Squeegee in the UK.

**Willingness to pay:** operators pay $45–99 a month for general tools that include this. A single-job tool would sit
near Windule's $19 Pro plan, which also has a free tier. Critic band: 2–3 (free tool built for this buyer and job, and 7
new entrants).

**New entrants**

- **Count: 7 since 2024-12, so the gap is filling.** Each handles recurring jobs or reminders for window cleaners:
  - [Window CRM](https://github.com/zacton19/CRM-project) (created 2026-11-03): mobile CRM "for a window-cleaning
    business" with jobs that "repeat every N weeks or months" and reminders, AI features on the Claude API.
  - [Wyndos](https://github.com/tmcmahonnn92/wyndos) (2026-03-27): multi-tenant round manager with recurrence; SMS
    disabled during hardening.
  - [MyPurePlan](https://github.com/RBData1/MyPurePlan) (2026-10-20): scheduling and customers for UK window cleaners.
  - [window-cleaning-crm](https://github.com/bryandeleon1/window-cleaning-crm) (2026-11-06): solo residential loop
    ending in a "recurring offer"; a portfolio demo.
  - [wc-round](https://github.com/scros18/wc-round) (2025-10-09): iOS round app with weekly to 2-monthly frequencies.
  - [window-cleaning](https://github.com/oblight1/window-cleaning) (2026-06-01): "Window Cleaning reminder app", no
    README.
  - [Windule](https://apps.apple.com/us/app/id6757824315): App Store, free plan with recurring jobs and reminders;
    first version date not shown on the fetched page.
  - Not counted (no README or not this job): [Round-book](https://github.com/dmbennison/Round-book) (2026-07-28),
    [sparkles-window-management](https://github.com/marktalbot580/sparkles-window-management) (2026-10-13),
    [crystal-pro](https://github.com/fb58627-crypto/crystal-pro) (2026-10-23),
    [round-boss](https://github.com/LucasLogan24/round-boss) (2025-08-04),
    [clearroute](https://github.com/dlmtthws-oss/clearroute) (2026-04-20).
  - Owner-built, before the window: a window-cleaning owner announced "PureCrm" on the forum: "so I have decided to
    build my own" ([2023-01-10](https://community.windowcleaner.com/t/new-window-cleaning-crm/54644)).
- **Who built them:** individual developers, several clearly for one business; one owner (2023). One builder used the
  Claude API. The Blink AI builder hosts a "Clean Streaks CRM" for window cleaning
  ([page](https://blink.new/p/markate-crm-app-42bbivjo)), but the fetched text showed only Blink's menus; not counted.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "window cleaning business" (476, about 12 relevant apps, the rest
    websites), "window cleaning round" (26, 6 relevant), "window cleaning reminder" (15, 1), "window cleaning
    scheduling" (84, 3), "window cleaner crm" (0).
  - Product Hunt and Indie Hackers by web search: nothing for window cleaners.
  - Alternatives: Squeegee alternatives pages are listicles (not read); the forum names Jobber, Housecall Pro and The
    Customer Factor as the incumbents.
  - App Store by web search: Windule, Doing Windows (older; listing not read), Squeegee, CleanerPlanner. Google Play:
    Squeegee only.
  - Forum search for "built my own", "chatgpt app", "spreadsheet customers", "rebook": the 2023 PureCrm post and the
    2017 Excel route sheets; no post naming ChatGPT, Claude, Lovable or Bolt.

**Revenue potential**

- **Niche buyers:** 30,000, the forum's member claim (an overcount, see above).
- **Share with this problem:** 20%, a guess: residential cleaners with annual or twice-yearly customers who don't
  already pay for a tool that does this. App buyers: 6,000.
- **Price:** $12 a month, a guess below Windule's $19 Pro plan.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 30 | $360 | $4,320 |
| Medium | 2% | 120 | $1,440 | $17,280 |
| High | 5% | 300 | $3,600 | $43,200 |

The high case is unlikely: a free App Store plan and seven new builds do this job, and the buyer count is inflated.

### Gap 2: rain-day reshuffle of booked routes

**Problem:** a wet week pushes a booked route back. Owners choose between bumping everyone and squeezing the missed
jobs in, then re-contact each customer, and customers booked months ahead forget the date.

**Evidence** (one forum):

- An operator: "This week has been really bad being unable to work 5 days straight."
  ([2016-04-07](https://community.windowcleaner.com/t/how-do-you-handle-weather-delays/36715)).
- A reply on keeping open days: "leaving 'rain days' to make up work"
  ([2016-04-07](https://community.windowcleaner.com/t/how-do-you-handle-weather-delays/36715)).
- An operator: customers "booked way out need like a 10 day and 24 hr reminder"
  ([2022-09-25](https://community.windowcleaner.com/t/appt-reminders-pain-in-my-a/54449)).
- A company that calls ahead on delays still meets an angry customer
  ([2021-11-13](https://community.windowcleaner.com/t/dealing-with-rescheduling-customers/53489)); no quote used.

Old and thin: two of four sources are one 2016 thread, and the operators describe workarounds that work for them. By the
critic's rule (a practice shown, little called a pain), evidence caps at 3.

**What they use today:** open "rain days" in the calendar, doing insides on wet days, Squeegee's "Replan Jobs",
Jobber's two-step reminders (7 days and 24 hours).

**Willingness to pay:** low. Paid tools already reschedule and remind. Critic band: 3.

**New entrants**

- **Count: 0 since 2024-12 for weather rescheduling.** The round apps above handle recurrence; none mentions weather.
- **Who built them:** none found. Funded: Squeegee's "Replan Jobs" and "Forward Capacity" on its pricing page.
- **Searched:** GitHub "window cleaning weather" and "rain reschedule" in the general searches above (no hits for this
  job); forum search "weather reschedule" (8 threads, read 2); App Store and Product Hunt: nothing.

**Revenue potential**

- **Niche buyers:** 30,000 (forum claim).
- **Share with this problem:** 15%, a guess: owners in wet climates with routes booked weeks ahead. App buyers: 4,500.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 22 | $220 | $2,640 |
| Medium | 2% | 90 | $900 | $10,800 |
| High | 5% | 225 | $2,250 | $27,000 |

### Gap 3: phone and photo quotes from a window count

**Problem:** driving out to count windows costs time; phone quotes miss hard water, screens and tracks. Owners want a
consistent quote from a count, photos or square footage that a team lead can also use.

**Evidence** (one forum):

- An operator: "I estimate the number of windows based on square footage"
  ([2022-10-29](https://community.windowcleaner.com/t/phone-estimates-vs-in-person-proposal/54498), 47 posts).
- An owner with a team lead doing bids: "scouring the web for a decent template"
  ([2021-05-20](https://community.windowcleaner.com/t/bidding-templates/53025)); the owner didn't want to pay for
  ResponsiBid or QuoteFlare.
- An owner quoting from photos: "a $1036 job based on pictures sent to me"
  ([2024-05-24](https://community.windowcleaner.com/t/being-booked-out/55631)).

One outlet, three threads. The 2021 poster refused to pay for a tool. Critic cap: evidence 3–4.

**What they use today:** spreadsheets and printed bid forms, a price per window by style, photos by text, ResponsiBid
and QuoteIQ.

**Willingness to pay:** weak at this buyer's size: ResponsiBid has a free Startup plan and the forum's bid-sheet poster
wanted to avoid paying. Critic band: 2–3 (3 new entrants).

**New entrants**

- **Count: 3 since 2024-12, so the gap is filling.**
  - [Window-cleaning-app](https://github.com/friedrichrittenour-design/Window-cleaning-app) (2026-07-07): clients
    upload photos, "an AI vision model estimates the windows visible", and a priced quote is generated (Anthropic API).
  - [squeeky-clean-windows](https://github.com/codybohin/squeeky-clean-windows) (2026-06-19): a window and gutter
    business site "built around an instant, real-time quote calculator"; looks owner-commissioned for one firm.
  - [Quoter](https://github.com/august-kumpula/Quoter) (2026-07-19): "Window cleaning job scheduler and tracker", no
    README.
- **Who built them:** individual developers, at least one for a single business.
- **Searched:** GitHub as above; forum search "quote per pane" (8 threads, read 2); ResponsiBid and QuoteIQ pricing
  pages; Product Hunt and Indie Hackers by web search (nothing); App Store by web search (nothing quote-only).

**Revenue potential**

- **Niche buyers:** 30,000 (forum claim).
- **Share with this problem:** 20%, a guess: residential cleaners who quote by phone or photo. App buyers: 6,000.
- **Price:** $10 a month, a guess held down by ResponsiBid's free plan.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 30 | $300 | $3,600 |
| Medium | 2% | 120 | $1,200 | $14,400 |
| High | 5% | 300 | $3,000 | $36,000 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above. GitHub repos and the App
Store listing linked above were read through the GitHub API and the listing page, and aren't repeated here.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://community.windowcleaner.com/t/getting-clients-to-schedule/48355 | forum | yes | no |
| https://community.windowcleaner.com/t/reminder-programs-you-use/50947 | forum | yes | no |
| https://community.windowcleaner.com/t/appt-reminders-pain-in-my-a/54449 | forum | yes | no |
| https://community.windowcleaner.com/t/new-window-cleaning-crm/54644 | forum | yes | no |
| https://community.windowcleaner.com/t/anybody-have-an-excel-route-spreadsheet-they-are-willing-to-share/43191 | forum | yes | no |
| https://community.windowcleaner.com/t/being-booked-out/55631 | forum | yes | no |
| https://community.windowcleaner.com/t/how-do-you-handle-weather-delays/36715 | forum | yes | no |
| https://community.windowcleaner.com/t/dealing-with-rescheduling-customers/53489 | forum | yes | no |
| https://community.windowcleaner.com/t/phone-estimates-vs-in-person-proposal/54498 | forum | yes | no |
| https://community.windowcleaner.com/t/bidding-templates/53025 | forum | yes | no |
| https://community.windowcleaner.com/t/ahh-the-great-call-back-to-rebook/25113 | forum | no (jokes) | no |
| https://squeeg.ee/pricing | vendor page | yes | no |
| https://www.getjobber.com/pricing/ | vendor page | yes | no |
| https://www.housecallpro.com/pricing/ | vendor page | yes | no |
| https://www.thecustomerfactor.com/pricing/ | vendor page | yes | no |
| https://myquoteiq.com/pricing/ | vendor page | yes | no |
| https://responsibid.com/pricing/ | vendor page | yes | no |
| https://apps.apple.com/us/app/id6757824315 | app listing | yes | no |
| https://blink.new/p/markate-crm-app-42bbivjo | other (AI builder showcase) | no (menus only) | no |
| https://community.windowcleaner.com/about.json | forum (stats) | yes | no |
| https://www.iwca.org/ | association | yes (convention, join page) | no |
| https://iwca.org/welcome-to-the-iwca | association | no | yes (403) |
| https://www.ibisworld.com/industry-statistics/number-of-businesses/window-washing-united-states/ | other (market data) | no (figures shown as "xx") | no |
| https://www.windowcleaner.com/pages/window-cleaning-business-software | vendor page | no | yes (404) |

**Totals:** 24 URLs; 19 gave evidence, 3 loaded without evidence, 2 refused or missing. By type: 11 forum threads, 1 forum stats page, 7
vendor pages, 1 app listing, 2 association pages, 1 market-data page, 1 AI-builder page. Forum threads were read through
the forum's public topic pages (Discourse); the forum search was used to find them.

**Bias note:** every operator voice comes from one forum, and most threads are from 2016–2022; the forum's activity
dropped after 2023 (34 active users in the last 30 days). Facebook groups, where the 2022 estimates thread says the discussion started, weren't reachable.
Reddit wasn't read.

## 5. Reach notes

- **Window Cleaning Resource forum** ([community.windowcleaner.com](https://community.windowcleaner.com/)): public,
  readable, run by a supply store; residential, marketing and sales categories.
- **IWCA** ([iwca.org](https://www.iwca.org/)): trade association with a 2027 convention and member-only pages; skews
  toward commercial and high-rise companies.
- **Facebook groups:** named in forum threads as where pricing and estimate debates happen; not read.
- **Ten in a week?** Yes. Residential window cleaners advertise on public websites and Google listings in every metro;
  Zach contacts them himself.

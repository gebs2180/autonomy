# Next niches to activate, December 2026

Research session, 2026-12-20, for Zach's "expand to more niches quickly" (`decisions.md`, 2026-12-20). It ranks the
76 niches that already have sourced research in [niches/](niches/), adds a 2x-cost check and a reach note to each, and
re-checks the top of the list for anything newer than its research. **Which niches become active is Zach's call;**
this is advice. Web sources added here were read on 2026-12-20.

## The answer

Pick two or three of these:

1. **Carpet and upholstery cleaners**, gap: a pre-clean condition record (photos on arrival, spots marked per room,
   the customer's sign-off, the same record on a callback). Funded tools lock this behind $99–189 tiers, nobody sells
   it alone for in-home cleaners, and Ohio alone has well over 100 owner-run cleaners with their own websites.
2. **Independent florists**, gap: a rental log for vases, arches and stands lent to events (out, back, missing,
   deposit kept). One small paid kit exists; the funded tool shows it only from $150 a month; Columbus and Cleveland
   alone show about 130 wedding florists with their own sites.
3. **Residential window cleaners**, gap: reshuffling booked routes on a rain day. No new tool in 24 months, the
   only seller charges $129 a user with a five-user minimum, and each Ohio metro has 30–60 residential cleaners.

**Avoid: farmers-market vendors.** Rated first in the 2026-12-07 batch at 20, it scores 14 with sources: seven small
tools for the load-list job appeared since late 2025, buyers pay about $5 a month, many small farms have only a
Facebook page, and the season ended in November.

Close behind: **escape rooms** (17, no new entrant for the reset checklist, but only about 30 rooms in Ohio's three
big metros, so outreach would have to go national) and **piano tuners** (17, buyers pay the most, but three tools for
the institutional-fleet gap appeared in 2026). The evidence for all three picks is thin in the same way: vendors and
trade writers describe the problem, and no operator was readable saying it in their own words. Each needs operator
replies before a build, which is what the lab's tests are for.

## How this was made

1. **Ranked** all 76 files in [niches/](niches/) by their sourced total: 2026-12-07 baselines, and deep checks from
   2026-12-08 and 2026-12-09 for 13 of them. The full ranking is the last section.
2. **Skipped:** the two active niches (professional organizers, pet sitters), the eight dropped by a deep check
   (boarding kennels, Christmas lights, dryer vents, laundromats, limo, quilt shops, wedding decor rentals, yarn
   shops) and Pokémon collecting (parked, no file). Landscapers, tent rentals and trash-can cleaning are on **hold**
   from their deep checks and are ranked but flagged.
3. **Re-scored 12 niches** on 2026-12-20 (four research agents, before the scope narrowed): florists, screen
   printers, farmers-market vendors, booth-rental salon owners, bridal hair and makeup, yoga and martial-arts studios,
   mobile groomers, wedding DJs, window cleaners, piano tuners, carpet cleaners, senior move managers. Their files are
   **not** changed; the differences are in [their own section](#where-the-2026-12-20-re-scores-differ-from-the-files).
   The write-ups stay in the session notes, outside the repo, because they link GitHub repositories whose handles look
   like people's names.
4. **Fresh check** of the top niches no agent had re-scored (escape rooms, tent rentals, longarm quilting), plus a new
   entrant search for carpet cleaners, piano tuners and florists: only what is newer than each file.
5. **2x-cost check and reach note** from each file's own price, revenue table and reach row, with the arithmetic below.

**One finding across niches:** Taskade, a funded AI app builder, published free "app kits" for many of these trades
between 2026-10-27 and 2026-11-22: salon license tracking, bridal schedules, studio instructor pay, escape-room
bookings and hints, party and tent rentals, carpet-cleaning quotes, and an event load-out checker. They are generic and
none was found for the three picks' exact jobs, but the 2026-12-07 files predate them. Scouts don't search Taskade
today; adding it to the New entrants list is a scout change, which waits for Gate 1.

## The 2x-cost check

The aim (`plan.md`): each app brings in at least double its own cost. Cost here is per app, per month, at today's
prices:

| Cost | Per month | Basis |
|---|---|---|
| Hosting: Workers Paid | $5.00 | $5 minimum per account ([Cloudflare](https://developers.cloudflare.com/workers/platform/pricing/)), counted in full against one app; it is shared across the lab's apps |
| Database: D1 | $0 | Free and Paid allowances (5 GB, millions of rows) far exceed a small app ([same page](https://developers.cloudflare.com/workers/platform/pricing/)) |
| Email: Resend | $0 | Free plan: 3,000 a month, 100 a day ([Resend](https://resend.com/pricing)); Pro is $20 past that |
| Monitoring: Sentry | $0 | Developer plan: 5,000 errors a month ([Sentry](https://sentry.io/pricing/)) |
| Agent tokens to build | $8.84 | About $106 once, spread over 12 months: a scout run ($5.13) and a critic run ($1.06) from [`metrics.md`](../metrics.md), plus a guessed $100 to build and fix a first version from the template at Opus 5.5 API prices ($4 in, $20 out per million tokens, [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Agent tokens to run | $5.00 | A guess: dependency updates, fixes and health checks |
| **Fixed cost** | **about $19** | |
| Payment fees, per paying customer | 7.1% of the price + $0.30 | Card 2.9% + $0.30 ([Stripe](https://stripe.com/pricing)), Managed Payments 3.5% ([Stripe](https://support.stripe.com/questions/managed-payments-pricing)), Billing 0.7% for subscriptions |

Agent runs are on the Max plan today, so the token lines are not cash yet; they are counted at API prices because the
aim counts them.

**Arithmetic.** With *n* paying customers at price *p*, revenue is *np* and cost is 19 + *n*(0.071*p* + 0.30). The
aim holds when *np* ≥ 2 × cost, which gives *n* ≥ 38 ÷ (0.858*p* − 0.60).

| Price a month | $5 | $8 | $10 | $12 | $15 | $20 | $25 | $30 |
|---|---|---|---|---|---|---|---|---|
| Paying customers needed | 11 | 7 | 5 | 4 | 4 | 3 | 2 | 2 |

Example at $12: 4 customers bring $48; cost is $19 + 4 × $1.15 = $23.60; $48 ≥ $47.20, so it passes (3 customers
would not).

**What it means.** Every niche with a revenue table passes at the medium case (2% of app buyers), and most pass at
the minimal case (0.5%); the full ranking shows each. So the check doesn't separate niches on paper. What binds is
getting the first 4 or 5 paying customers by hand: Tallybin's prediction is about 2 real users from 30 contacts, so an
app at $12 needs roughly 120 contacts with a fair share of them paying, and an app at $5–8 needs 7–11 paying
customers. Price at $12 or more, and a pool of 100 or more contactable buyers, matter more than the niche total.

## Shortlist

Eligible niches with a total of 16 or more, ranked by total after the 2026-12-20 checks, then by reach. "Needed" is
the paying customers the aim needs at that price; "Min / med" is the file's minimal and medium paying customers.

| Rank | Niche | Total (file → 12-20) | Likely gap | Price | Needed | Min / med | 2x | Reach: where 30 buyers are | Ohio? | New entrants, 24 months |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [Carpet cleaners](niches/carpet-cleaners.md) | 18 → 18 | Pre-clean condition record | $12 | 4 | 34 / 136 | yes, at minimal | Owner-run cleaners' own sites by metro search, about 40–80 per Ohio metro; names also from the [IICRC Global Locator](https://iicrc.org/iicrcgloballocator/) (no terms on the page; email from each site) | Ohio | 2, both for rug plants; the quote job is filling (a Taskade kit, an owner's estimator 2026-12-16) |
| 2 | [Florists](niches/florists.md) | 17 → 18 | Rental hard-goods log | $10 | 5 | 17 / 70 | yes, at minimal | Florists' own sites; Zola shows 46–53 wedding florists in Columbus, The Knot 80 in Cleveland (counts only). [SAF](https://safnow.org/?p=1739) and Ohio Florists' Association terms unread | Ohio | 1 (a $9 printable kit), plus Taskade's generic load-out kit |
| 3 | [Window cleaners](niches/window-cleaners.md) | 17 → 16 | Rain-day reshuffle of booked routes | $10 | 5 | 26 / 106 | yes, at minimal | Cleaners' own sites; 30–60 residential firms per Ohio metro (a guess from BBB counts that mix in janitorial). No IWCA directory found | Ohio | 0 for this gap; the quote gap has about 7 |
| 4 | [Escape rooms](niches/escape-rooms.md) | 17 → 17 | Reset checklist with sign-off per room | $15 | 4 | 4 / 17 | yes, just at minimal | Every room's public booking site: about 13 in Columbus, 8–10 in Cleveland, 10 in Cincinnati; [Room Escape Artist](https://roomescapeartist.com/2025/12/29/us-escape-room-industry-report-december-2025/) counts about 2,000 US facilities | National (Ohio too small) | 0 for this gap; Taskade booking and hints kits touch other jobs |
| 5 | [Piano tuners](niches/piano-tuners.md) | 18 → 17 | Fleet log for school and church contracts | $15 | 4 | 4 / 16 | yes, just at minimal | [PTG](https://www.ptg.org/about/who-we-are) chapters and its public technician finder (no terms shown); 5 chapters in Ohio | National | 3 in 2026 (one guild member's open-source app): filling |
| 6 | [Tent rentals](niches/tent-event-rentals.md) | 18 → 17, **hold** | 811 ticket and permit status per install | $20 | 3 | 4 / 17 | yes, at minimal | Rental companies' own sites; only 5–7 tent renters per Ohio metro; ATA's Tent Rental Division lists 270 members (terms unread) | National | 0 tent-specific; Irth 811spotter tracks tickets for free but not per install. Still waits on the GoodEvent check |
| 7 | [Screen printers](niches/screen-printers.md) | 17 → 17 | Quote-only calculator with current blank prices | $19 | 3 | 8 / 34 | yes, at minimal | Shops' own sites; 95 BBB-accredited around Columbus, 180 in Ohio | Ohio | 8 quote tools and 4 shop systems: filling fast |
| 8 | Mobile pet groomers (no file) | 18 → 17 | Vaccine-record intake and expiry reminders | $8 | 7 | 83 / 335 | yes, at minimal | Groomers' own sites; 20–40 real mobile groomers per Ohio metro | Ohio | 1, but the job is an existing feature (Groomsoft, a free app since 2024) |
| 9 | [Longarm quilting](niches/longarm-quilting.md) | 17 → 16 | Quilt intake and queue | $13 | 4 | 6 / 24 | yes, at minimal | Guild lists of longarmers in business; only 2–4 services per Ohio metro by search; QuiltMap refuses reading | National | 2 dated (SewTracker, Feb 2026) and 1 undated |
| 10 | [Senior move managers](niches/senior-move-managers.md) | 16 → 16 | Room inventory the family can see | $25 | 2 | 2 / 8 | yes, at minimal | [NASMM](https://www.nasmm.org/) directory by state, terms read (no ban on solicitation); emails from each site | Ohio and national | 1 (2026-11-11). NASMM 360 stops new sign-ups 2027-01-01. Buyers overlap Tallybin's organizers |
| 11 | [Wedding DJs](niches/wedding-djs.md) | 17 → 16 | Couple's planning form finished before the deadline | $8 | 7 | 26 / 105 | yes, at minimal | DJs' own sites; WeddingWire shows 38 / 28 / 39 in the three metros (counts only). ADJA's directory terms forbid marketing | Ohio | 5, three DJ-built: filling |
| 12 | Booth-rental salon owners (no file) | 19 → 16 | Renter license, insurance and agreement file with expiry reminders | $10 | 5 | 58 / 235 | yes, at minimal | Salons' own sites; booth listings are thin (about 19 across the three metros on one board); no owners' association | National | 2, one a free Taskade kit: filling |

**Below the line:** bridal hair and makeup (17 → 15: four new entrants, three of them free Taskade kits), yoga and
martial-arts studios (19 → 15: four new entrants, most studio software already computes pay) and farmers-market
vendors (20 → 14, the avoid). The other 16s in the full ranking (bike shops, campgrounds, chimney sweeps, cut-flower
farms, dog-show exhibitors, fishing charters, glamping, hobby shops, laser engraving, pickleball, pottery, pressure
washers, real-estate photographers, small auto repair, u-pick farms) were not re-checked; their files are from
2026-12-07 and predate the Taskade kits.

## Where the 2026-12-20 re-scores differ from the files

The files stay as they are; these are the differences found, for whoever next edits them.

| Niche | File | Re-score | What changed |
|---|---|---|---|
| Carpet cleaners | 18 (4/3/3/3/5) | 18 (3/4/3/4/4) | New gap (pre-clean condition record; the file's three gaps are all CRM features). Five owner-built CRMs since 2024-12; funded tools gate inspection forms at $99.99–189; reach up with own-site lists; risk down for the sign-off's use in disputes. Buyer count 17,000 (a list vendor) against the file's 2,400 app buyers |
| Florists | 17 | 18 | Scored on the file's rental gap (its gap 2) instead of recipe costing. Agiled seen in a snippet from about $275 a month. Taskade's generic load-out kit (2026-10-29) is new |
| Window cleaners | 17 | 16 | Gap moved to the rain-day reshuffle; the quote gap now has about 7 entrants. Buyer count 35,344 US firms (IBISWorld 2024) replaces a forum's 30,000 worldwide |
| Escape rooms | 17 | 17 | No change. Taskade booking and hints kits (2026-10-28, 10-29) were missed by the file |
| Piano tuners | 18 | 17 | Builder density 2 → 1: nine technician tools since 2024-12, and technicians trying Replit and Base44. Gap moved to the institutional fleet log |
| Tent rentals | 18, hold | about 17, hold | GoodEvent still shows no 811 tracking; Irth's free 811spotter tier tracks tickets but not per install or permits. The Columbus Safe Tenting date has passed |
| Longarm quilting | 17 | about 16 | SewTracker (Product Hunt, about 2026-02) missed; LongArm Assistant Pro seen at $10.99 in a snippet, not read |
| Screen printers | 17 (16 after its Reddit pass) | 17 | Gap moved to a quote-only calculator; YoPrint's $59–69 plan and the free PrintShopCRM now carry supplier catalogs |
| Senior move managers | 16 | 16 | Builder density 4 → 3, funded software 2 → 3. NASMM 360 closes to new sign-ups 2027-01-01 |
| Wedding DJs | 17 | 16 | Gap moved to the planning-form deadline; ADJA directory terms read and forbid marketing |
| Bridal hair and makeup | 17 | 15 | Three free Taskade kits for the chair schedule; risk down because rosters can hold children's names |
| Farmers-market vendors | none (20 in the 2026-12-07 table) | 14 | Seven new tools; about $5 a month; no public Ohio directory |
| Booth-rental salon owners | none (19) | 16 | Taskade license tracker (2026-10-30); rent collection would be money between users, a hard filter |
| Yoga and martial-arts studios | none (19) | 15 | Four new entrants; most studio platforms already compute instructor pay |
| Mobile groomers | none (18 as "pet services") | 17 | The vaccine-reminder job is an existing paid and free feature |

## Not verified

- Ohio counts are rough, from search result pages and directories that mix categories; none was counted by hand.
- Association directory terms were read only for NASMM and ADJA. PTG, IICRC, SAF, ATA and the Ohio Florists'
  Association were not, so each list would use the directory for names only and take emails from each business's site.
- Capterra, G2, Reddit and Facebook groups weren't read, by rule or because they refuse automated reading.
- The build-token figure is a guess; no app's build has been costed at API prices yet.

## Full ranking: all 76 sourced niches

From each file's own score table and its first gap's revenue table (2026-12-07, or the deep check's file). "Needed" uses
the formula above at the file's price. B/F/P/R/Rk: builders, funded software, buyers pay, reach, risk.

| Total | Niche | B/F/P/R/Rk | Status | Gap #1 in the file | Price | Needed for 2x | Minimal / medium customers | Medium passes 2x? |
|---|---|---|---|---|---|---|---|---|
| 19 | [christmas light installers](niches/christmas-light-installers.md) | 3/3/4/4/5 | dropped (deep check) | Quoting time wasted on jobs that never book | $10 | 5 | 16 / 64 | yes, and at minimal |
| 19 | [laundromats](niches/laundromats.md) | 3/3/4/4/5 | dropped (deep check) | a machine downtime and repair log | $15 | 4 | 26 / 105 | yes, and at minimal |
| 18 | [boarding kennels](niches/boarding-kennels.md) | 4/1/5/4/4 | dropped (deep check) | playgroup compatibility tracking | $15 | 4 | 16 / 64 | yes, and at minimal |
| 18 | [carpet cleaners](niches/carpet-cleaners.md) | 4/3/3/3/5 |  | room-by-room and per-piece quotes | $10 | 5 | 12 / 48 | yes, and at minimal |
| 18 | [dryer vent cleaners](niches/dryer-vent-cleaners.md) | 5/3/3/2/5 | dropped (deep check) | unit-by-unit service reports for apartment complexes | $29 | 2 | 9 / 37 | yes, and at minimal |
| 18 | [limo chauffeur](niches/limo-chauffeur.md) | 3/3/4/4/4 | dropped (deep check) | wedding-day run sheet across vehicles | $15 | 4 | 6 / 25 | yes, and at minimal |
| 18 | [pet sitters](niches/pet-sitters.md) | 3/2/5/4/4 | active | holiday capacity, waitlist and regulars-first booking | $8 | 7 | 10 / 42 | yes, and at minimal |
| 18 | [piano tuners](niches/piano-tuners.md) | 2/2/5/4/5 |  | A flat-priced tool for technicians who outgrow Gazelle's per-piano pri | none: gap judged served | |  /  | n/a |
| 18 | [professional organizers](niches/professional-organizers.md) | 4/3/4/3/4 | active | a ledger of product bought for each client, with receipts and returns | $12 | 4 | 10 / 40 | yes, and at minimal |
| 18 | [quilt shops](niches/quilt-shops.md) | 4/3/3/4/4 | dropped (deep check) | BOM club tracking | $15 | 4 | 7 / 30 | yes, and at minimal |
| 18 | [tent event rentals](niches/tent-event-rentals.md) | 3/3/4/4/4 | hold (deep check) | site survey with 811 ticket and permit status per install | $20 | 3 | 4 / 17 | yes, and at minimal |
| 18 | [trash can cleaning](niches/trash-can-cleaning.md) | 4/2/4/3/5 | hold (deep check) | Proving route density before and after buying the rig | $15 | 4 | 2 / 9 | yes, not at minimal |
| 18 | [wedding decor rentals](niches/wedding-decor-rentals.md) | 3/2/4/4/5 | dropped (deep check) | per-piece availability calendar | $15 | 4 | 8 / 34 | yes, and at minimal |
| 18 | [yarn shops](niches/yarn-shops.md) | 4/2/3/4/5 | dropped (deep check) | class signups with kit reservations and a waitlist | $15 | 4 | 9 / 36 | yes, and at minimal |
| 17 | [bridal hair makeup](niches/bridal-hair-makeup.md) | 3/2/4/4/4 |  | the wedding-morning chair schedule, by person | $10 | 5 | 34 / 136 | yes, and at minimal |
| 17 | [escape rooms](niches/escape-rooms.md) | 2/2/4/4/5 |  | reset checklist with sign-off per room | $15 | 4 | 4 / 17 | yes, and at minimal |
| 17 | [florists](niches/florists.md) | 2/2/4/4/5 |  | per-stem recipe costing for wedding and event quotes | $15 | 4 | 23 / 93 | yes, and at minimal |
| 17 | [furniture upholsterers](niches/furniture-upholsterers.md) | 2/4/2/4/5 |  | fabric yardage per piece | $5 | 11 | 14 / 56 | yes, and at minimal |
| 17 | [landscapers](niches/landscapers.md) | 3/2/4/3/5 | hold (deep check) | plant warranty tracking after installs | $12 | 4 | 139 / 556 | yes, and at minimal |
| 17 | [longarm quilting](niches/longarm-quilting.md) | 3/4/2/3/5 |  | quilt intake and queue from drop-off to pickup | $13 | 4 | 6 / 24 | yes, and at minimal |
| 17 | [record stores](niches/record-stores.md) | 3/3/3/4/4 |  | RSD order planning, store-side only | $10 | 5 | 4 / 16 | yes, not at minimal |
| 17 | [screen printers](niches/screen-printers.md) | 2/2/5/3/5 |  | proofs that customers actually read before they approve | none: gap judged served | |  /  | n/a |
| 17 | [voice teachers](niches/voice-teachers.md) | 3/2/4/4/4 |  | Studio recital logistics, including the hired accompanist | none: gap judged served | |  /  | n/a |
| 17 | [wedding djs](niches/wedding-djs.md) | 2/1/5/4/5 |  | must-play and do-not-play list intake | $10 | 5 | 26 / 105 | yes, and at minimal |
| 17 | [window cleaners](niches/window-cleaners.md) | 2/2/4/4/5 |  | rebook reminders for once- or twice-a-year residential customers | $12 | 4 | 30 / 120 | yes, and at minimal |
| 16 | [bike shops](niches/bike-shops.md) | 2/1/5/4/4 |  | service-queue status texts | $25 | 2 | 7 / 28 | yes, and at minimal |
| 16 | [campgrounds rv parks](niches/campgrounds-rv-parks.md) | 3/2/4/4/3 |  | metered electric billing for seasonal and monthly sites | $29 | 2 | 6 / 24 | yes, and at minimal |
| 16 | [chimney sweeps](niches/chimney-sweeps.md) | 3/2/4/3/4 |  | NFPA 211 inspection reports with photos | $49 | 1 | 4 / 19 | yes, and at minimal |
| 16 | [cut flower farms](niches/cut-flower-farms.md) | 3/2/3/4/4 |  | weekly availability list sent to florists | $15 | 4 | 5 / 23 | yes, and at minimal |
| 16 | [dog show exhibitors](niches/dog-show-exhibitors.md) | 1/4/3/4/4 |  | entry closing dates and points across shows | $10 | 5 | 15 / 60 | yes, and at minimal |
| 16 | [fishing charters](niches/fishing-charters.md) | 3/3/3/3/4 |  | trip reports and catch photos for repeat clients | $10 | 5 | 8 / 34 | yes, and at minimal |
| 16 | [glamping sites](niches/glamping-sites.md) | 3/3/4/2/4 |  | add-on bookings (firewood, hot tub, hampers) | $15 | 4 | 2 / 10 | yes, not at minimal |
| 16 | [hobby shops](niches/hobby-shops.md) | 4/2/2/3/5 |  | special orders and pre-orders per customer | $12 | 4 | 3 / 12 | yes, not at minimal |
| 16 | [laser engraving](niches/laser-engraving.md) | 2/3/3/3/5 |  | personalization intake with proof and approval | $16 | 3 | 1 / 7 | yes, not at minimal |
| 16 | [pickleball facilities](niches/pickleball-facilities.md) | 1/2/5/4/4 |  | skill-rated open-play rotation | $20 | 3 | 4 / 18 | yes, and at minimal |
| 16 | [pottery studios](niches/pottery-studios.md) | 2/2/4/4/4 |  | kiln firing queue for members' pieces | $29 | 2 | 0 / 3 | yes, not at minimal |
| 16 | [pressure washers](niches/pressure-washers.md) | 1/2/4/4/5 |  | square-footage quotes from a satellite view | $10 | 5 | 26 / 104 | yes, and at minimal |
| 16 | [real estate photographers](niches/real-estate-photographers.md) | 4/1/4/3/4 |  | the shoot-day route across listings | $15 | 4 | 3 / 15 | yes, not at minimal |
| 16 | [senior move managers](niches/senior-move-managers.md) | 4/2/3/4/3 |  | a room inventory with keep, donate and sell tags that the family can s | $30 | 2 | 2 / 10 | yes, and at minimal |
| 16 | [small auto repair](niches/small-auto-repair.md) | 2/1/5/4/4 |  | core-return tracking | $20 | 3 | 135 / 540 | yes, and at minimal |
| 16 | [u pick farms](niches/u-pick-farms.md) | 3/3/2/4/4 |  | timed-entry slots with live field status | $15 | 4 | 12 / 48 | yes, and at minimal |
| 15 | [antique mall vendors](niches/antique-mall-vendors.md) | 2/3/2/3/5 |  | sales and rent reconciliation across booths in several malls | $8 | 7 | 20 / 80 | yes, and at minimal |
| 15 | [appliance repair](niches/appliance-repair.md) | 3/3/3/2/4 |  | parts on order between visits | $15 | 4 | 180 / 720 | yes, and at minimal |
| 15 | [classic car restorers](niches/classic-car-restorers.md) | 1/4/2/3/5 |  | parts and receipts log per restoration (hobbyist) | $5 | 11 | 25 / 100 | yes, and at minimal |
| 15 | [coffee roasters](niches/coffee-roasters.md) | 1/2/3/4/5 |  | turning the week's orders into a roast plan and green-coffee needs | none: gap judged served | |  /  | n/a |
| 15 | [csa farms](niches/csa-farms.md) | 2/1/4/4/4 |  | share swaps and vacation holds | $15 | 4 | 12 / 48 | yes, and at minimal |
| 15 | [dance studios](niches/dance-studios.md) | 2/1/5/4/3 |  | recital costume sizing and order tracking | $15 | 4 | 51 / 204 | yes, and at minimal |
| 15 | [dog trainers](niches/dog-trainers.md) | 1/1/5/4/4 |  | homework logs between sessions | $10 | 5 | 12 / 50 | yes, and at minimal |
| 15 | [gutter cleaners](niches/gutter-cleaners.md) | 3/2/3/2/5 |  | spring and fall rebook reminders | $15 | 4 | 12 / 49 | yes, and at minimal |
| 15 | [horse boarding stables](niches/horse-boarding-stables.md) | 2/2/4/3/4 |  | per-horse extras billing (blanketing, supplements, turnout) | $30 | 2 | 37 / 148 | yes, and at minimal |
| 15 | [interior designers](niches/interior-designers.md) | 2/1/4/3/5 |  | a product sourcing board with markup | $15 | 4 | 40 / 162 | yes, and at minimal |
| 15 | [pest control](niches/pest-control.md) | 3/1/5/3/3 |  | state pesticide application records and monthly reports | $15 | 4 | 16 / 66 | yes, and at minimal |
| 15 | [pooper scooper services](niches/pooper-scooper-services.md) | 2/1/5/3/4 |  | gate and dog notes per stop, with gate-closed proof | $15 | 4 | 2 / 8 | yes, not at minimal |
| 15 | [self storage](niches/self-storage.md) | 2/2/4/4/3 |  | a unit-walk lock audit reconciled to the rent roll | $15 | 4 | 104 / 419 | yes, and at minimal |
| 15 | [tile setters](niches/tile-setters.md) | 2/3/2/3/5 |  | material check-in per job, with lot and shade numbers and customer-sup | $10 | 5 | 16 / 64 | yes, and at minimal |
| 15 | [wedding photographers](niches/wedding-photographers.md) | 1/2/4/4/4 |  | the family-formals list and shot order | $5 | 11 | 84 / 336 | yes, and at minimal |
| 15 | [white glove delivery](niches/white-glove-delivery.md) | 3/2/3/3/4 |  | store-to-delivery handoff with photo condition proof | $30 | 2 | 3 / 14 | yes, and at minimal |
| 14 | [bed and breakfasts](niches/bed-and-breakfasts.md) | 2/2/4/3/3 |  | a breakfast roster per morning | $15 | 4 | 13 / 52 | yes, and at minimal |
| 14 | [bouldering gyms](niches/bouldering-gyms.md) | 1/2/4/3/4 |  | route-setting rotation and wall-reset schedule | $40 | 2 | 1 / 7 | yes, not at minimal |
| 14 | [costume formalwear rentals](niches/costume-formalwear-rentals.md) | 2/2/3/3/4 |  | return dates and overdue follow-up per piece | $10 | 5 | 3 / 12 | yes, not at minimal |
| 14 | [deck fence builders](niches/deck-fence-builders.md) | 1/3/3/3/4 |  | an HOA approval packet per job | $15 | 4 | 6 / 25 | yes, and at minimal |
| 14 | [farriers](niches/farriers.md) | 1/2/2/4/5 |  | shoeing-cycle route planner across barns | $15 | 4 | 5 / 23 | yes, and at minimal |
| 14 | [flooring installers](niches/flooring-installers.md) | 2/2/3/3/4 |  | a moisture and acclimation record with customer sign-off | $10 | 5 | 17 / 71 | yes, and at minimal |
| 14 | [home inspectors](niches/home-inspectors.md) | 1/1/5/4/3 |  | a repair-request list from the report, for agents | $5 | 11 | 13 / 53 | yes, and at minimal |
| 14 | [hvac service](niches/hvac-service.md) | 2/1/4/3/4 |  | maintenance-plan renewals and tune-up reminders | $20 | 3 | 148 / 595 | yes, and at minimal |
| 14 | [junk removal](niches/junk-removal.md) | 1/2/4/3/4 |  | truck-volume quotes from customer photos | $20 | 3 | 87 / 348 | yes, and at minimal |
| 14 | [kids art studios](niches/kids-art-studios.md) | 4/2/3/3/2 |  | make-up credits and class waitlists | $15 | 4 | 3 / 15 | yes, not at minimal |
| 14 | [masonry hardscape](niches/masonry-hardscape.md) | 2/2/3/3/4 |  | material price changes between bid and install | $10 | 5 | 27 / 109 | yes, and at minimal |
| 14 | [mobile mechanics](niches/mobile-mechanics.md) | 1/2/4/3/4 |  | on-site diagnostic photo quotes | $20 | 3 | 76 / 305 | yes, and at minimal |
| 14 | [party rentals](niches/party-rentals.md) | 2/1/4/3/4 |  | delivery route and setup-crew day sheet | $15 | 4 | 8 / 34 | yes, and at minimal |
| 14 | [pool cleaning](niches/pool-cleaning.md) | 1/1/5/3/4 |  | chemical dosing log per pool | $10 | 5 | 188 / 754 | yes, and at minimal |
| 14 | [small engine repair](niches/small-engine-repair.md) | 2/2/3/3/4 |  | a spring queue with status and pickup texts | $25 | 2 | 10 / 43 | yes, and at minimal |
| 14 | [wash and fold](niches/wash-and-fold.md) | 2/2/3/3/4 |  | customer preferences with bag weights | $15 | 4 | 13 / 52 | yes, and at minimal |
| 13 | [dumpster rentals](niches/dumpster-rentals.md) | 1/1/4/3/4 |  | a can-location map with days-on-site billing | $29 | 2 | 29 / 117 | yes, and at minimal |
| 13 | [snow plowing](niches/snow-plowing.md) | 1/2/4/3/3 |  | timestamped per-property service logs | $15 | 4 | 167 / 669 | yes, and at minimal |
| 12 | [tailors](niches/tailors.md) | 1/2/2/3/4 |  | garment tickets with pickup texts | $15 | 4 | 12 / 51 | yes, and at minimal |

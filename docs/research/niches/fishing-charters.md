# Fishing charter captains: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter applies: nothing here needs a lawyer or moves money between users.
Tournaments with cash prizes were left out on purpose (gambling-like mechanics).

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | Captains and small developers build here: a captain built FishIntel, a daily fishing report with a WordPress plugin for charter sites (2026); an individual's logbook app has a captain's mode with shareable trip pages; GitHub has dozens of single-charter websites since 2025, some by the owner. | [FishIntel](https://fishintel.ai/), [FishIntel plugin](https://github.com/CaptKitCarson/fishintel-for-wordpress), [Get Hooked!](https://apps.apple.com/us/app/get-hooked/id6754113291) |
| Funded software | 3 | Booking is well served (Charterfy, FareHarbor, Xola, Reservety, FishingBooker); none of the pages read offers trip reports sent to past clients. FishingBooker lets captains send photos in messages up to a month after a trip. | [Charterfy](https://charterfy.com/), [Xola](https://www.xola.com/fishing-charters/), [FishingBooker blog](https://fishingbooker.com/blog/?p=10605) |
| Buyers pay | 3 | Captains pay $59–99 a month for some booking tools, but the big ones (FareHarbor, Xola) pass fees to customers, and FishingBooker's captain app is free. | [Charterfy](https://charterfy.com/), [Xola pricing](https://www.xola.com/pricing/), [Reservety guide](https://reservety.com/guides/fishing-charters/fishing-charter-booking-software.html) |
| Reach | 3 | No national captains' association was found. IBISWorld estimates 5,773 charter businesses (2026). Captains list on FishingBooker and publish their own sites; federal permit lists exist by fishery. | [IBISWorld](https://www.ibisworld.com/industry-statistics/number-of-businesses/fishing-boat-charter-united-states/) |
| Risk | 4 | Client names, phone numbers and photos of clients are personal data. Federal trip reports are filed by the captain to approved apps; the lab wouldn't file them. | [NOAA SEFHIER FAQ](https://www.fisheries.noaa.gov/southeast/recreational-fishing/frequently-asked-questions-southeast-hire-integrated-electronic) |
| **Total** | **16** | The quick score was 18, so the change is **−2**: builder density (−1) and reach (−1) came in lower. Funded software, pays and risk match the quick score. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [FishingBooker for Captains](https://apps.apple.com/us/app/id1282278504): free app from the marketplace; "Post fishing
  reports" publicly and message customers. Photos can go to customers "up to a month after the trip date"
  ([FishingBooker blog](https://fishingbooker.com/blog/?p=10605), updated 2025-08-25).
- [Get Hooked!](https://apps.apple.com/us/app/get-hooked/id6754113291): an individual's fishing logbook with a captain's
  mode; it can "generate a branded shareable web page summarizing one trip". $29.99 a year. First version date not
  shown on the page read.
- [FishIntel](https://fishintel.ai/): a daily offshore report from NOAA buoy and satellite data, built by a Florida
  Keys captain; free tier, then $29 a month or $279 a year. Its
  [WordPress plugin](https://github.com/CaptKitCarson/fishintel-for-wordpress) (repo created 2026-07-09) embeds
  conditions on charter sites, Pro at $49 a year.
- Free government apps for federal trip reports: SAFIS eTrips/mobile 2 and VESL are named by NOAA and the Mid-Atlantic
  council ([MAFMC](https://www.mafmc.org/for-hire-evtr)).

**Funded industry software** (prices read from pricing pages unless noted):

| Product | Price | Fit |
|---|---|---|
| [Charterfy](https://charterfy.com/) | $99 a month flat, or 4% per booking shown to guests; cards 2.9% + $0.30 | Booking, deposits and refunds, waivers, crew access; no trip reports or client history listed |
| [Xola](https://www.xola.com/pricing/) | "No subscriptions"; a partner fee charged to customers; plans "Contact for pricing" | Booking, waivers, review requests "24 hours after their experience", repeat-business marketing |
| [FareHarbor](https://www.fareharbor.com/pricing/) | Page didn't render; Reservety's guide says about 6% passed to the customer | Booking |
| [Reservety](https://reservety.com/guides/fishing-charters/fishing-charter-booking-software.html) | $59 or $99 a month (its own guide, which ranks itself first) | Booking website for captains |
| [Fishing Chaos](https://apps.apple.com/us/app/fishing-chaos/id1494960277) | Free app | Booking, tournaments, catch log; no client trip reports described |
| [Guidesly Pro](https://apps.apple.com/us/app/id1514216448) | Free app | Guide business app; public "expert reports" for marketing |

Reservety's guide also lists Bokun ($49 a month + 1.5%), Rezdy ($49–249 + 3%), Checkfront ($99 + 3%), CaptainBook
(about $53) and Bookeo (from $14.95); these weren't checked on the vendors' own pages.

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Trip reports and catch photos for repeat clients | 1 (Get Hooked! captain's mode), plus FishIntel's report plugin nearby | $10,320 |
| 2. Weather calls: cancel, reschedule and deposits | 3 (filling): two weather-aware booking builds and FishIntel's forecast booking prompt | $25,920 |
| 3. Federal per-trip logbook reporting | 0 | $8,256 |

**Niche buyers for all three gaps:** IBISWorld estimates 5,773 US fishing boat charter businesses "as of 2026"
([IBISWorld](https://www.ibisworld.com/industry-statistics/number-of-businesses/fishing-boat-charter-united-states/)).
It is a paid-research estimate, not a government count, and no association membership was found to check it. Use
5,773.

### Gap 1: trip reports and catch photos for repeat clients

**Problem:** captains win repeat trips by staying in touch: photos after the trip, reports on what's biting. They do it
by hand from their phone and social accounts.

**Evidence:**

- A captain on follow-up: "I'll send pictures from the day with my thank you."
  ([FishingBooker blog](https://fishingbooker.com/blog/?p=36661), updated 2025-08-25).
- The same captain: "It's a personal touch that keeps that momentum there."
- A captain-operator on bookings from photos: "I get contacted on Facebook and Instagram all the time." (same page).
- A captain who "uploads fishing reports every couple of weeks"
  ([Captain Intel](https://fishingbooker.com/blog/captain-intel-how-to-stay-booked-all-season), updated 2025-08-25).

All four come from one marketplace's blog, which sells the fix (its own photo messaging and reports). Nobody calls
the work a pain. By the critic's rules (one outlet, a practice not a pain, a seller's blog), evidence caps at 3.

**What they use today:** texting photos, Facebook and Instagram, FishingBooker's messages and public reports, Guidesly's
feed, Xola's review requests.

**Willingness to pay:** weak. The free marketplace app and social media already do the job; Get Hooked! charges $29.99
a year with the captain's mode included. Critic band: 2–3.

**New entrants**

- **Count: 1 for captains since 2024-12.** Not filling by the two-entrant rule, but free substitutes are strong.
  - [Get Hooked!](https://apps.apple.com/us/app/get-hooked/id6754113291) (individual; first version date not shown
    on the page read): captain's mode "trip postcards" and a shareable trip page.
  - Nearby, not counted: [FishIntel's plugin](https://github.com/CaptKitCarson/fishintel-for-wordpress) (2026-07-09,
    built by a captain) publishes forecast reports on charter websites, not trip reports for clients.
- **Who built them:** an individual developer and a captain. Captains also build their own websites: one GitHub
  description reads "my fishing charter company website"
  ([MoneyManChartersLLC](https://github.com/caliberwebsolutions/MoneyManChartersLLC), 2026-04-19).
- **Searched:**
  - GitHub, repos created since 2024-12-01: "fishing charter" (61, nearly all single-charter websites, one booking SaaS
    with no README), "fishing report" (89, local and consumer report sites), "charter captain" (14, marketing sites,
    a weather app, a tournament), "fishing logbook" (27, consumer logbooks), "fishing guide app" (8, consumer).
  - Product Hunt and Indie Hackers by web search: none for charter captains.
  - Booking vendors' comparison pages (Reservety's guide, Bókun's guide by search): booking tools only.
  - App Store: FishingBooker for Captains, Get Hooked!, Fishing Chaos, Guidesly Pro, BoatBooker for Owners (1.0 on
    2024-09-10, FishingBooker; messaging only). Google Play: Chartrr's listing rendered empty.
  - Trade blogs for "I built" and AI builder names: FishIntel's site credits a captain; nothing else found.

**Revenue potential**

- **Niche buyers:** 5,773 charter businesses (IBISWorld estimate).
- **Share with this problem:** 30%, a guess. It rests on captains who run their own repeat book rather than selling
  only through marketplaces. App buyers: 1,731.
- **Price:** $10 a month, a guess; Get Hooked! charges $29.99 a year for a related captain's mode.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 8 | $80 | $960 |
| Medium | 2% | 34 | $340 | $4,080 |
| High | 5% | 86 | $860 | $10,320 |

The high case is unlikely: free photo messaging and social media do most of this job.

### Gap 2: weather calls: cancel, reschedule and deposits

**Problem:** the captain decides on weather the day before or the morning of; each call means contacting the party,
offering a new date or refunding the deposit, and refilling the boat.

**Evidence:**

- An operator's policy on a captain's weather call: "You will be rescheduled or refunded if unable to reschedule."
  Late cancellations by the customer are charged in full or get a gift card
  ([Vero policy](https://verowatersports.com/cancellation-policy), date not shown).
- FishingBooker, updated 2025-06-16: "If a Vendor cancels, the Customer will receive a full refund." A weather refund
  applies when the captain confirms conditions were unsuitable
  ([refund policy](https://fishingbooker.com/terms/refund_policy)).
- Builders aim at it: a "Weather-aware booking microservice for fishing charters"
  ([underserved-fishing-charter-api](https://github.com/mikewithoutthemechanics/underserved-fishing-charter-api),
  2026-06-17).

These show a practice and builders' interest, not a captain calling it a pain. Evidence caps at 3.

**What they use today:** phone calls and texts, booking software's refunds (Charterfy refunds through the captain's
own Stripe), marketplace rules.

**Willingness to pay:** indirect: captains pay for booking software that already handles refunds and rescheduling.
Three new entrants. Critic band: 2–3.

**New entrants**

- **Count: 3 since 2024-12, so filling.**
  - [underserved-fishing-charter-api](https://github.com/mikewithoutthemechanics/underserved-fishing-charter-api)
    (2026-06-17, individual; no README).
  - [captains-charter-weather](https://github.com/jamesavanfleet-cpu/captains-charter-weather) (2026-03-07,
    individual): "Professional marine weather for Florida and Bahamas charter captains" (repo description; no README).
  - [FishIntel plugin](https://github.com/CaptKitCarson/fishintel-for-wordpress) (2026-07-09, captain-built): a
    booking prompt "that flips language based on today's forecast quality".
- **Who built them:** individual developers and one captain.
- **Searched:** GitHub since 2024-12-01, "charter fishing booking" (9, the microservice above and charter websites) and
  "charter captain" (14); web search for weather cancellation policies (operator and marketplace policy pages);
  Product Hunt and Indie Hackers by web search (none); App Store (booking apps above, none weather-specific).

**Revenue potential**

- **Niche buyers:** 5,773 charter businesses.
- **Share with this problem:** 50%, a guess: every captain cancels for weather, but captains on marketplaces or booking
  software already have refunds handled. App buyers: 2,886.
- **Price:** $15 a month, a guess below Charterfy's $99 for a narrower tool.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 14 | $210 | $2,520 |
| Medium | 2% | 57 | $855 | $10,260 |
| High | 5% | 144 | $2,160 | $25,920 |

The high case is unlikely: evidence is capped at 3 and the gap is filling.

### Gap 3: federal per-trip logbook reporting

**Problem:** federally permitted for-hire vessels must file an electronic logbook for every trip (species kept and
released, anglers, fuel, fee), weekly no-fishing reports, and in the Mid-Atlantic within 48 hours.

**Evidence:**

- NOAA, South Atlantic: "Reporting is now required for all charter/headboat trips" ([SEFHIER
  FAQ](https://www.fisheries.noaa.gov/southeast/recreational-fishing/frequently-asked-questions-southeast-hire-integrated-electronic);
  the page's date is unclear).
- The Gulf program "is currently not in effect" after the Fifth Circuit set aside the rule on 2023-02-23 (same page).
- Mid-Atlantic: vessels "must submit VTRs electronically within 48 hours" ([MAFMC](https://www.mafmc.org/for-hire-evtr)).

Only regulators are sources; no captain's voice was found. A requirement shown is a practice shown: evidence caps at 3.

**What they use today:** free government apps (eTrips/mobile 2, VESL, Fish Online) and NOAA-approved vendor apps.

**Willingness to pay:** low. Free official apps do the filing; a tool could only prefill from bookings. Critic band:
1–2.

**New entrants**

- **Count: 0 since 2024-12.**
- **Who built them:** none found.
- **Searched:** GitHub since 2024-12-01, "evtr" (118, unrelated) and "fishing logbook" (27, consumer logbooks); App
  Store by web search (consumer and boating logbooks: Boating Suite, Ship's Log Book, none for federal reports);
  NOAA's approved-software page was linked but not read.

**Revenue potential**

- **Niche buyers:** 5,773 charter businesses.
- **Share with this problem:** 30%, a guess: only vessels with federal for-hire permits in reporting regions (South
  Atlantic and Mid-Atlantic). App buyers: 1,731.
- **Price:** $8 a month, a guess; the official apps are free.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 8 | $64 | $768 |
| Medium | 2% | 34 | $272 | $3,264 |
| High | 5% | 86 | $688 | $8,256 |

The high case is unlikely: free official apps meet the requirement.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://fishingbooker.com/blog/?p=36661 | marketplace blog (captains quoted) | yes | no |
| https://fishingbooker.com/blog/captain-intel-how-to-stay-booked-all-season | marketplace blog | yes | no |
| https://fishingbooker.com/blog/?p=2497 | marketplace blog | no (no captain quotes) | no |
| https://fishingbooker.com/blog/?p=10605 | marketplace blog | yes | no |
| https://charterfy.com/ | vendor page | yes | no |
| https://www.capterra.com/p/10045429/Charterfy/ | review site | no | yes (403) |
| https://www.capterra.com/p/10048472/Fishing-Outfitter/ | review site | no | yes (403) |
| https://www.xola.com/fishing-charters/ | vendor page | yes | no |
| https://www.xola.com/pricing/ | vendor page | yes | no |
| https://reservety.com/guides/fishing-charters/fishing-charter-booking-software.html | vendor comparison | yes | no |
| https://www.fareharbor.com/pricing/ | vendor page | no | yes (page didn't render) |
| https://www.ibisworld.com/industry-statistics/number-of-businesses/fishing-boat-charter-united-states/ | market data | yes | no |
| https://www.fisheries.noaa.gov/southeast/recreational-fishing/frequently-asked-questions-southeast-hire-integrated-electronic | regulator | yes | no |
| https://www.mafmc.org/for-hire-evtr | regulator | yes | no |
| https://www.deq.nc.gov/marine-fisheries/social-and-economic-survey-hire-fishing-industry-north-carolina-2022/open | regulator survey (PDF) | no (text not extracted) | no |
| https://apps.apple.com/us/app/id1282278504 | app listing | yes | no |
| https://apps.apple.com/us/app/get-hooked/id6754113291 | app listing | yes | no |
| https://play.google.com/store/apps/details?id=com.chartrr.app | app listing | no (empty page) | no |
| https://apps.apple.com/us/app/fishing-chaos/id1494960277 | app listing | yes | no |
| https://apps.apple.com/us/app/id1514216448 | app listing | yes | no |
| https://apps.apple.com/us/app/id6478220774 | app listing | yes | no |
| https://fishintel.ai/ | vendor page (captain-built) | yes | no |
| https://www.biggamefishingri.com/cancellations.php | operator policy | no | yes (403) |
| https://verowatersports.com/cancellation-policy | operator policy | yes | no |
| https://fishingbooker.com/terms/refund_policy | marketplace policy | yes | no |

**Totals:** 25 URLs; 18 gave evidence, 3 loaded without evidence, 4 refused or didn't render. By type: 5 marketplace
pages, 6 vendor pages, 6 app listings, 3 regulator pages, 2 operator policies (1 refused), 2 review sites (refused),
1 market-data page. GitHub repos named above were read through the GitHub API (metadata and READMEs; several have no
README).

**Bias note:** every captain quote comes from FishingBooker's blog, a marketplace that sells photo messaging and
reports. No independent captains' forum was reached, and Reddit wasn't read.

## 5. Reach notes

- **No national association** for charter captains was found in this pass. Captains cluster by port and are listed
  on FishingBooker, Captain Experiences and Guidesly.
- **Federal permit lists** exist by fishery (South Atlantic snapper-grouper for-hire permits, Mid-Atlantic for-hire
  permits); the council summary PDF was found by search, not read.
- **State surveys:** North Carolina published a 2022 social and economic survey of its for-hire industry (PDF loaded,
  text not extracted).
- **Ten in a week?** Yes. Captains publish phone numbers on their own sites and listings, and cluster at marinas.
  Zach contacts them himself. Marketplace messaging shouldn't be used for outreach.

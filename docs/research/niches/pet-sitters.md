# Pet sitters: sourced niche score

Baseline pass, 2026-12-07. Web search, web fetch and the GitHub API only, no Reddit and no browser. Every quote below
was read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies: no lawyer is needed, nothing gambling-like,
not financial services. Gap 2 (referring overflow to other sitters) stays clear of the money filter only if no
referral fee or payment passes between sitters through the app.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | Sitters build their own booking apps (two business-named repos in 2026), and individuals ship sitter tools (SitSignal, PawVault). None found for holiday capacity or waitlists. | [The Pastures](https://github.com/thepasturespetsitting/The-Pastures-Pet-Sitting), [Paws & Passions](https://github.com/mossx13/paws-passions), [SitSignal](https://apps.apple.com/app/id6751265361) |
| Funded software | 2 | Time To Pet, Pet Sitter Plus, Precise Petcare and PetPocketbook cover scheduling, keys and billing at $20–79. Time To Pet says "we do not have a waitlist feature"; Revelation Pets and MoeGo have waitlists for boarding. | [Time To Pet pricing](https://www.timetopet.com/pricing), [Time To Pet holidays](https://www.timetopet.com/blog/how-to-prepare-for-the-holidays), [Revelation Pets](https://www.revelationpets.com/blog/get-ready-for-the-holidays) |
| Buyers pay | 5 | Sitters pay $20–79 a month for software built for them; Time To Pet claims "5,000+ pet care businesses". | [Time To Pet pricing](https://www.timetopet.com/pricing), [Pet Sitter Plus](https://www.petsitterplus.com/pricing), [Precise Petcare](https://www.precisepetcare.com/pricing) |
| Reach | 4 | PSI surveyed "nearly 4,000" pet sitters in 2026, runs holiday surveys of members, and charges $155 a year for US membership. Sitters run public local sites. | [PSI 2026 data](https://www.petsit.com/new-pet-sitting-data-highlights-strong-career-outlook), [PSI join](https://www.petsit.com/join) |
| Risk | 4 | Home addresses, keys, lockbox and alarm codes. No legal blocker, but access codes need care. | [Time To Pet keys](https://www.timetopet.com/blog/key-management-for-pet-sitters-and-dog-walkers) |
| **Total** | **18** | The quick score was 17, so the change is **+1**: reach rose from 3 to 4 (PSI is easy to find and surveys its members). Builder density, funded software, pays and risk held. | |

## 2. Who already builds here

**Free or hobbyist tools.** None found for holiday capacity or waitlists. Other new builds:

- [The Pastures Pet Sitting](https://github.com/thepasturespetsitting/The-Pastures-Pet-Sitting) (repo created
  2026-02-08, on a business-named account): "Booking app for pet sitting services".
- [Paws & Passions](https://github.com/mossx13/paws-passions) (2026-09-21): a booking app built for one sitting
  business.
- [pet_sitter_estimate](https://github.com/cocoaruco/pet_sitter_estimate) (2025-12-28): a quote calculator and
  booking request.
- [PawVault](https://github.com/RaphBagetAI/baget-pawvault) (2026-04-13): a waitlist page for "pet sitter
  records-first SaaS".
- [SitSignal](https://apps.apple.com/app/id6751265361) (earliest shown version 2025-12-31, individual): free client
  app with pet profiles; "Better protection for access codes and Wi-Fi details".

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [Time To Pet](https://www.timetopet.com/pricing) | Lite $25, Solo $50, Team $72, Facility $79 a month | Scheduling, client requests, keys; "Schedule blocks"; no waitlist |
| [Pet Sitter Plus](https://www.petsitterplus.com/pricing) | Solo $30; Team $24 + $13 per staff (affiliate rates shown) | Client portal, payments, invoicing |
| [Precise Petcare](https://www.precisepetcare.com/pricing) | $20 solo up to $390 a month by staff | Requests, GPS, late-arrival alerts |
| [Revelation Pets](https://www.revelationpets.com/blog/get-ready-for-the-holidays) | Not on the page read | Boarding-first; waiting list and blackout dates |
| [Petsly](https://apps.apple.com/us/app/petsly/id6758918375) | Free | For groomers and pet hotels; "a limit per service per day" on holidays |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`), and Rover's community threads refused automated reading (403).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Holiday capacity, waitlist and regulars-first booking | 0 for sitters (1 for groomers and hotels) | $10,176 |
| 2. Referring overflow to trusted nearby sitters | 0 | $10,200 |
| 3. Key and access-code custody | 1 | $6,000 |

**Niche buyers for all three gaps:** PSI's 2026 industry survey "contacted nearly 4,000 pet sitters" among its
members ([PSI, 2026-06-16](https://www.petsit.com/new-pet-sitting-data-highlights-strong-career-outlook)). Use
**4,000**. Members are in the US, Canada and other countries, and some are walkers rather than sitters.

### Gap 1: holiday capacity, waitlist and regulars-first booking

**Problem:** sitters fill up weeks before Christmas and Thanksgiving, turn away requests, and want regular clients
booked first, with a waitlist for cancellations. Their main software has no waitlist.

**Evidence:**

- PSI's 2024 survey of "more than 450 member businesses": 53% "expect to be fully booked and unable to accept new
  requests" 2–3 weeks before the holiday; 53% start taking holiday bookings six months ahead
  ([PSI, 2024-10-17](https://www.petsit.com/pet-sitters-international-releases-2024-pet-sitter-holiday-survey)).
- A full-time sitter: "I've had to turn down many clients because their dates overlap."
  ([RNZ, 2025-11-17](https://www.rnz.co.nz/news/chinese/579059/holiday-pet-care-demand-soars-as-options-dry-up-before-christmas)).
- An owner who keeps a waiting list: "Even though I'm fully booked for services, I market like I need the business"
  ([PetPocketbook, 2022-12-22](https://www.petpocketbook.com/blog/client-spotlight-annies-woof-pack)), a vendor's
  customer story.
- PSI on holiday burnout: "Remember, you do not have to accept every client who contacts you."
  ([PSI, updated 2024-12](https://www.petsit.com/avoiding-pet-sitter-burnout-this-holiday-season)).
- Time To Pet's help center gives workarounds: a note on the pending request, or a client task, with priority levels
  ([Time To Pet, 2025-11-12](https://help.timetopet.com/en/articles/11571027-best-practices-for-creating-a-waitlist)).

Five sources, with a survey number, a sitter's own words and a vendor publishing workarounds (a sign customers asked).
Nobody is shown asking for a waitlist tool by name. The critic would score evidence at 5–6.

**What they use today:** Time To Pet's schedule blocks and pending-request notes, paper or spreadsheet waitlists,
first-come booking, referrals elsewhere.

**Willingness to pay:** sitters pay $25–79 for their main software, so a waitlist would be an add-on beside it.
Revelation Pets includes one for boarding. Critic band: 4–5.

**New entrants**

- **Count: 0 for sitters since 2024-12, so not filling.** One adjacent tool:
  [Petsly](https://apps.apple.com/us/app/petsly/id6758918375) (1.0 dated "Feb 27" with no year; app id suggests 2026;
  individual seller, Petsly Pet Services Ltd.) lets groomers and pet hotels set "public holidays on the calendar and a
  limit per service per day". No waitlist; not for sitters.
- **Who built them:** an individual developer, for facilities.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "pet sitter" (381, mostly course projects and marketplaces), "pet sitting"
    (438, the same), "pet sitting booking" (30: two owner-built booking apps), "pet sitting waitlist" (0), "pet sitter
    waitlist" (1: PawVault's own beta waitlist page), "pet sitter holiday" (1, a marketplace), "pet sitter capacity"
    (0), "pet sitting holiday" (1, unrelated).
  - Product Hunt and Indie Hackers by web search: nothing for sitter waitlists.
  - "Time To Pet alternatives": Precise Petcare's pricing page compares itself to Time To Pet; neither lists a
    waitlist. MoeGo has one for boarding and daycare (search result, not read).
  - App Store: Petsly, SitSignal, Sittsy (a marketplace with "2K Ratings" that charges sitters a joining fee; not a
    business tool). Google Play: not searched separately.
  - Forums: Rover's community threads on waitlists and holiday regulars refused (403). PSI's articles above.

**Revenue potential**

- **Niche buyers:** 4,000 (PSI, 2026).
- **Share with this problem:** 53%, from PSI's 2024 survey share expecting to be fully booked 2–3 weeks out. App
  buyers: 2,120.
- **Price:** $8 a month, a guess for an add-on beside a $25–79 main tool.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 10 | $80 | $960 |
| Medium | 2% | 42 | $336 | $4,032 |
| High | 5% | 106 | $848 | $10,176 |

A holiday tool is used a few months a year, so some payers would cancel between seasons; the yearly figures assume
they don't.

### Gap 2: referring overflow to trusted nearby sitters

**Problem:** when booked, sitters send callers to other sitters they trust, from memory or a text thread, and don't
know who still has room.

**Evidence:**

- PSI's 2024 survey: 85% "provide referrals to other pet-care providers when they are already booked for the
  holidays" ([PSI, 2024-10-17](https://www.petsit.com/pet-sitters-international-releases-2024-pet-sitter-holiday-survey)).
- An owner: "I'll recommend another pet care provider in my area who is a better fit."
  ([PetPocketbook, 2022-12-22](https://www.petpocketbook.com/blog/client-spotlight-annies-woof-pack)).
- A New Zealand sitting association's founder, on owners left without care: "as people scatter to try and find a
  solution for them" ([RNZ, 2025-11-17](https://www.rnz.co.nz/news/chinese/579059/holiday-pet-care-demand-soars-as-options-dry-up-before-christmas)).

The practice is well shown (85%), but nobody calls the referral step itself a pain. The critic would cap evidence at
3.

**What they use today:** phone and text; local Facebook groups were not read.

**Willingness to pay:** unshown. A referral list works only if nearby sitters join, which makes early value low.
Critic band: 2–3.

**New entrants**

- **Count: 0 since 2024-12.** Marketplaces (Rover, Sittsy, PawSit) match owners with sitters, but none is a
  sitter-to-sitter overflow list.
- **Who built them:** none found.
- **Searched:** GitHub "pet sitter referral" (0) and the searches in Gap 1; Product Hunt by web search (nothing); App
  Store (marketplaces only).

**Revenue potential**

- **Niche buyers:** 4,000.
- **Share with this problem:** 85%, PSI's referral share. App buyers: 3,400.
- **Price:** $5 a month, a guess; a free tier would likely be needed to build the network.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 17 | $85 | $1,020 |
| Medium | 2% | 68 | $340 | $4,080 |
| High | 5% | 170 | $850 | $10,200 |

The paying shares are likely too high: a referral list needs many free members before anyone pays.

### Gap 3: key and access-code custody

**Problem:** sitters hold many clients' keys, lockbox codes and alarm codes, and a lost key or wrong code locks them
out of a home with pets inside.

**Evidence:**

- Time To Pet: "Lockouts or lost keys put your clients' pets and their home security at risk."
  ([Time To Pet, 2022-03-18](https://www.timetopet.com/blog/key-management-for-pet-sitters-and-dog-walkers)) and
  "Lockboxes aren't always reliable."
- SitSignal's release notes: "Better protection for access codes and Wi-Fi details"
  ([SitSignal](https://apps.apple.com/app/id6751265361)).
- PSI on what booking a new sitter takes: "an in-home meeting and a check of references"
  ([PSI, 2017-11-07](https://www.petsit.com/pet-sitters-international-advises-booking-holiday-pet-care-early)).

Vendor pages only; no sitter voice. The critic would cap evidence at 3.

**What they use today:** Time To Pet's key tracking and lockbox codes in client profiles; key tags and paper logs.

**Willingness to pay:** covered inside the main tools. Critic band: 1–2.

**New entrants**

- **Count: 1 since 2024-12.** [SitSignal](https://apps.apple.com/app/id6751265361) (earliest shown version
  2025-12-31, individual developer), free, stores access codes for sitters. Not filling by the rule.
- **Who built them:** an individual developer.
- **Searched:** GitHub "pet sitter key" (0) and the searches in Gap 1; web search for pet sitter key management
  (Time To Pet and general key lockers such as Keycafe, not read).

**Revenue potential**

- **Niche buyers:** 4,000.
- **Share with this problem:** 50%, a guess: sitters who hold keys or codes rather than meeting owners at the door.
  App buyers: 2,000.
- **Price:** $5 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 10 | $50 | $600 |
| Medium | 2% | 40 | $200 | $2,400 |
| High | 5% | 100 | $500 | $6,000 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.petsit.com/pet-sitters-international-releases-2024-pet-sitter-holiday-survey | association | yes | no |
| https://www.petsit.com/new-pet-sitting-data-highlights-strong-career-outlook | association | yes | no |
| https://www.petsit.com/avoiding-pet-sitter-burnout-this-holiday-season | association | yes | no |
| https://www.petsit.com/pet-sitters-international-advises-booking-holiday-pet-care-early | association | yes | no |
| https://www.petsit.com/join | association | yes | no |
| https://www.petsit.com/pet-sitting-during-the-holidays-what-you-need-to-know | association | no | yes (404) |
| https://www.petsit.com/psi-overview | association | no | yes (404) |
| https://petsit.com/industry-stats-and-facts | association | no | yes (404) |
| https://www.petsit.com/last-minute-pet-sitting-requests-should-pet-sitters-accept-them | association | no | yes (404) |
| https://www.rover.com/community/question/4579/time-limits-and-waiting-lists | forum | no | yes (403) |
| https://www.rover.com/community/question/4268/holiday-bookings-repeat-clients/?sort=votes | forum | no | yes (403) |
| https://www.rover.com/blog/holiday-pet-sitting/ | vendor blog | no | yes (403) |
| https://www.timetopet.com/blog/how-to-prepare-for-the-holidays | vendor blog | yes | no |
| https://help.timetopet.com/en/articles/11571027-best-practices-for-creating-a-waitlist | vendor help page | yes | no |
| https://www.timetopet.com/blog/key-management-for-pet-sitters-and-dog-walkers | vendor blog | yes | no |
| https://www.timetopet.com/pricing | vendor page | yes | no |
| https://www.revelationpets.com/blog/get-ready-for-the-holidays | vendor blog | yes | no |
| https://www.petsitterplus.com/pricing | vendor page (truncated) | yes | no |
| https://www.precisepetcare.com/pricing | vendor page | yes | no |
| https://www.petpocketbook.com/blog/client-spotlight-annies-woof-pack | vendor customer story | yes | no |
| https://petpals.squarespace.com/bookingandfees | operator page | no | yes (404) |
| https://www.rnz.co.nz/news/chinese/579059/holiday-pet-care-demand-soars-as-options-dry-up-before-christmas | news | yes | no |
| https://www.madpaws.com.au/blog/peak-season-badge/ | marketplace blog | no | yes (405) |
| https://apps.apple.com/app/id6744258979 | app listing | yes | no |
| https://apps.apple.com/us/app/petsly/id6758918375 | app listing | yes | no |
| https://apps.apple.com/app/id6751265361 | app listing | yes | no |
| https://github.com/thepasturespetsitting/The-Pastures-Pet-Sitting | repo | yes | no |
| https://github.com/mossx13/paws-passions | repo | yes | no |
| https://github.com/cocoaruco/pet_sitter_estimate | repo | yes | no |
| https://github.com/RaphBagetAI/baget-pawvault | repo | yes | no |

**Totals:** 30 URLs; 21 gave evidence, 0 loaded without evidence, 9 refused or failed. By type: 9 association pages,
9 vendor pages and blogs, 4 repos, 3 app listings, 2 forum threads, 1 news article, 1 operator page, 1 marketplace
blog.

**Bias note:** the numbers come from PSI's own member surveys, and the sitter voices from one news article and one
vendor customer story. Rover's community, where sitters discuss waitlists and holiday regulars, refused automated
reading, and Reddit wasn't read.

## 5. Reach notes

- **PSI (Pet Sitters International):** "nearly 4,000" sitters contacted for its 2026 survey; members pay $155 a
  year in the US.
- **Holiday timing:** 53% of PSI's surveyed sitters start taking holiday bookings at least six months ahead, so a
  holiday tool would be sold in summer, not December.
- **Software vendors' communities:** Time To Pet's blog and help center serve thousands of sitting businesses.
- **Ten in a week?** Yes: sitters run local websites with contact forms. Zach contacts them himself.

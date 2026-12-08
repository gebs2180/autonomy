# Furniture and white-glove delivery: sourced niche score

Baseline pass, 2026-12-07. Web search, web fetch and the in-app browser (to read two Business of Home articles) only;
no Reddit and no accounts. Every quote below was read on the linked page. Quotes are under 15 words, with roles in
place of names. Factors and anchors follow `docs/niches.md`; caps follow `agents/critic.md`.

**Hard filters:** none applies. A condition-photo log doesn't move money between users, and the operator keeps it for
their own disputes, so no lawyer is needed to launch. Damage liability between stores, carriers and customers stays
in their own contracts; the app wouldn't decide it.

**Who the buyer is:** three overlapping groups. Independent furniture stores that run their own trucks; small
final-mile and white-glove contractors that deliver for stores; and "receiving" warehouses that receive, inspect, store
and deliver furniture for interior designers. The best evidence found is for the third group.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | Generic photo proof-of-delivery apps keep appearing on GitHub (four since 2024-12), plus a few furniture-delivery prototypes. A designer-owned receiving firm hired an engineer to build its own portal. | [Bowers-E-Pod](https://github.com/Bowersd86/Bowers-E-Pod-), [DockToDoor](https://github.com/soumyakantpadhee/DockToDoor), [BOH, 2026](https://businessofhome.com/articles/why-designers-are-taking-shipping-and-receiving-into-their-own-hands) |
| Funded software | 2 | Photo proof of delivery is standard in routing tools: SmartRoutes includes it from $54 a vehicle, Upper from $40 a user, and Onfleet, WorkWave and Track-POD market it for furniture. | [SmartRoutes](https://smartroutes.io/pricing), [Upper](https://www.upperinc.com/pricing/) |
| Buyers pay | 3 | Routing tools sell at $32–54 a vehicle, and designers pay $55–75 a month for DesignFiles, but no page shows a small delivery or receiving operator naming what they pay. | [SmartRoutes](https://smartroutes.io/pricing), [DesignFiles](https://designfiles.co/plans) |
| Reach | 3 | HFA has "more than 1,400 members representing more than 10,000 storefronts". Receivers and final-mile contractors have no readable forum or directory found. | [High Point Market](https://www.highpointmarket.org/exhibitor/4363) |
| Risk | 4 | Customer addresses and photos inside homes; the photos are evidence in damage disputes. | |
| **Total** | **15** | The quick score was 18, so the change is **−3**: builder density (−1), funded software (−1) and pays (−1) came in lower. | |

## 2. Who already builds here

**Free or hobbyist tools:** none built for furniture delivery or designer receiving. General photo proof-of-delivery
repos on GitHub (see Gap 1). The free fallback is phone photos sent by text or email.

**Funded industry software** (prices read from pricing pages where shown):

| Product | Price | Fit |
|---|---|---|
| [SmartRoutes](https://smartroutes.io/pricing) | Basic $32 a vehicle a month; Essentials $54 (adds proof of delivery and customer notifications) | Routing with photo and signature POD; a furniture page |
| [Upper](https://www.upperinc.com/pricing/) | Starter $40 a user a month; Professional $48 | Routing; markets furniture-delivery notifications |
| [Onfleet](https://onfleet.com/furniture) | Pricing page didn't load (certificate error) | Furniture page: photos, signatures, notes in the driver app |
| [Deliveright](https://apps.shopify.com/deliveright) | Not shown (found in search only; not read) | White-glove delivery network for retailers |
| BringPro | Not shown (licensing page returned 404) | A receiving-warehouse system for designers; found in search only |
| [DesignFiles](https://designfiles.co/plans) | $55 and $75 a month, +$30 per extra user | Designer software with purchasing and receiving; for the designer, not the receiver |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Store-to-delivery handoff with photo condition proof (the quick score's gap) | 4 general POD apps (filling), none for furniture | $12,600 |
| 2. Receiving reports for interior designers: inspect, photograph, store, release | 1 (owner-built, private) | $9,000 (placeholder buyer count) |
| 3. Damage-to-replacement tracking: claim, return window, redelivery | 1 | $6,720 |

All three are small. Gap 2 has the clearest evidence and an owner who built their own, but no count of receivers.

**Niche buyers:** HFA says it has "more than 1,400 members representing more than 10,000 storefronts globally"
([High Point Market exhibitor page](https://www.highpointmarket.org/exhibitor/4363), undated). Members are businesses,
so 1,400 is used for Gaps 1 and 3. No count of designer receiving warehouses or small final-mile contractors was found;
the Census business count needs an API key and wasn't read.

### Gap 1: store-to-delivery handoff with photo condition proof

**Problem:** a piece passes from vendor to warehouse to truck to home. When it arrives damaged, nobody can show where it
happened, so the store, the carrier or the designer eats the cost.

**Evidence:**

- The general manager of a Denver receiving warehouse: "to inspect a piece of furniture the right way takes a lot of
  time" ([Business of Home, 2023-04-12](https://businessofhome.com/articles/why-are-your-deliveries-still-arriving-damaged.html)).
- The founder of a North Carolina receiving company: "Stuff we would never check years ago, we're checking now"
  (same article).
- A retailer's carrier rules: drivers "should take multiple photos at both locations"
  ([uShip carrier guidelines](https://connect.uship.com/retreathomefurniture-carrier-guidelines/), date not shown).
- A designer who opened a receiving firm, on her old receivers: "they didn't take photos of all of the pieces"
  ([Business of Home, 2026-08-05](https://businessofhome.com/articles/why-designers-are-taking-shipping-and-receiving-into-their-own-hands)).

Two trade-press articles and one carrier rule page. The pain is shown; nobody asks for software, and funded tools
already take delivery photos. Critic cap: evidence 4–5.

**What they use today:** phone photos, paper delivery slips marked "damaged", routing tools with POD (SmartRoutes,
Onfleet, Upper), extra warehouse staff for inspections (2023 article).

**Willingness to pay:** routing tools with photo POD cost $32–54 a vehicle; a handoff-only tool would have to be
cheaper or furniture-specific. Critic band: 3 (general tools cover the photos; 4 general POD entrants).

**New entrants**

- **Count: 4 general photo-POD apps since 2024-12, so photo POD is filling; 0 for furniture handoffs.**
  - [Bowers-E-Pod](https://github.com/Bowersd86/Bowers-E-Pod-) (2026-11-02): "Electronic proof of delivery with photos
    and signature proof", with mileage tracking; reads like a driver's own build.
  - [ProofOfDelivery](https://github.com/homereach01-a11y/ProofOfDelivery) (2025-12-30): "For the delivery driver to use
    to take the proof of delivery photo and customer signature".
  - [dispute-proof-epod-otp-photo](https://github.com/Sreenivas-Sadhu-Prabhakara/dispute-proof-epod-otp-photo)
    (2026-12-08): offline POD with photo, signature, GPS and time.
  - [qr-shipment-proof](https://github.com/R0n4ldErnest0/qr-shipment-proof) (2026-01-24): scan a package QR and snap a
    photo.
  - Furniture prototypes, not this job: [DockToDoor](https://github.com/soumyakantpadhee/DockToDoor) (2026-05-12,
    delivery-day scheduling for "a small furniture warehouse", made-up data) and
    [Fusion-Furniture-Logistics](https://github.com/mausamcihe/Fusion-Furniture-Logistics) (2026-10-05, no README).
- **Who built them:** individual developers, one apparently a driver.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "white glove delivery" (13, 3 furniture analytics or routing projects),
    "furniture delivery" (216, mostly shop sites; 4 delivery apps), "proof of delivery photos" (21, 4 POD apps),
    "receiving warehouse" (188, generic warehouse receiving).
  - Product Hunt and Indie Hackers by web search: nothing for furniture delivery.
  - Vendor furniture pages (Onfleet, SmartRoutes, Upper, WorkWave, Track-POD, Locate2u) name each other as rivals;
    only SmartRoutes' and Upper's pricing pages were read.
  - App Store and Google Play by web search: Deliveright's Shopify app only.
  - Trade forums: none found for furniture delivery; a TruckersReport search turned up unrelated threads (not read).
    No "I built" post from a store or carrier, apart from the receiving firm below.

**Revenue potential**

- **Niche buyers:** 1,400 HFA member retailers.
- **Share with this problem:** 50%, a guess: members that run their own trucks or hand off to a local carrier. App
  buyers: 700.
- **Price:** $30 a month, a guess below SmartRoutes' $54 POD tier.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 3 | $90 | $1,080 |
| Medium | 2% | 14 | $420 | $5,040 |
| High | 5% | 35 | $1,050 | $12,600 |

### Gap 2: receiving reports for interior designers

**Problem:** receiving warehouses take in furniture for designers' projects, sometimes for months. Designers want
every piece unboxed, photographed and reported as it arrives, while the return window is still open; receivers
report by email, if at all.

**Evidence:**

- A New Orleans designer who opened a receiving firm: "It was a struggle to get damage reports."
  ([Business of Home, 2026-08-05](https://businessofhome.com/articles/why-designers-are-taking-shipping-and-receiving-into-their-own-hands)).
- A Rhode Island designer who opened her own warehouse: "they didn't take photos of all of the pieces" (same
  article).
- The 2023 article's receivers on inspection time and extra staff (Gap 1).
- A designer quoted on damage handling: "frustrating delivery companies, then dealing with the vendors"
  ([Business of Home, 2023-04-12](https://businessofhome.com/articles/why-are-your-deliveries-still-arriving-damaged.html)).

Several operators and designers in two articles from one trade outlet. The 2026 article reports designers building
their own receiving firms, which shows demand for the service, and one built software. Critic cap: evidence 4–5.

**What they use today:** email and photos from the receiver; custom portals at larger receivers; BringPro's system
(not read); designers' own DesignFiles receiving.

**Willingness to pay:** designers pay $55–75 a month for DesignFiles; receivers charge for the service itself (one
firm bills an 18% fee on every line item, per the 2026 article). No receiver is shown paying for software. Critic band:
3–4.

**New entrants**

- **Count: 1 since 2024-12 (owner-built, private).** Crescent City Receiving and Logistics, launched "last year" per the
  2026-08-05 article: "One of the pair's first hires was a software engineer", who helped
  "custom-build an inventory management system and client portal".
- **Who built them:** designers turned receivers, with a hired engineer.
- **Searched:** GitHub "receiving warehouse" (188, generic) and "white glove delivery" (13); web search for receiving
  software for designers (DesignFiles, Studio Designer and other designer suites; BringPro); App Store and Product Hunt
  by web search: nothing for receivers.

**Revenue potential**

- **Niche buyers:** no count of designer receiving warehouses was found. The table uses **500, a placeholder guess**
  with no source, so read it as illustration only.
- **Share with this problem:** 60%, a guess: receivers that serve designers and lack a portal. App buyers: 300.
- **Price:** $50 a month, a guess near DesignFiles' plans.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 1 | $50 | $600 |
| Medium | 2% | 6 | $300 | $3,600 |
| High | 5% | 15 | $750 | $9,000 |

A count of receivers (for example from designer associations' vendor lists) would have to come before this gap goes
further.

### Gap 3: damage-to-replacement tracking

**Problem:** after a damaged delivery, someone has to file the vendor claim, track the replacement and book the
redelivery before the return window closes; a lost replacement starts it again.

**Evidence:**

- The 2023 article's photo caption, on a designer's scratched table: "the vendor lost the replacement during the next
  delivery" ([Business of Home, 2023-04-12](https://businessofhome.com/articles/why-are-your-deliveries-still-arriving-damaged.html)).
- A designer: "frustrating delivery companies, then dealing with the vendors" (same article).
- The 2026 article: a late find "may force the designer to eat the costs" once the return window passes
  ([Business of Home, 2026-08-05](https://businessofhome.com/articles/why-designers-are-taking-shipping-and-receiving-into-their-own-hands)).

One outlet, mostly the writer's summary. Critic cap: evidence 3.

**What they use today:** email and phone with vendors; designer project software; spreadsheets (not shown).

**Willingness to pay:** unknown. Critic band: 2–3.

**New entrants**

- **Count: 1 since 2024-12.** [furniture-tracker](https://github.com/mittalpurnima1301-ctrl/furniture-tracker)
  (2026-02-05): "Delivery Failure Tracker", no further README.
- **Who built them:** an individual developer.
- **Searched:** GitHub as in Gap 1; web search for furniture damage claim tracking (retailer help pages only).

**Revenue potential**

- **Niche buyers:** 1,400 HFA member retailers.
- **Share with this problem:** 40%, a guess. App buyers: 560.
- **Price:** $20 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 2 | $40 | $480 |
| Medium | 2% | 11 | $220 | $2,640 |
| High | 5% | 28 | $560 | $6,720 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above. GitHub repos linked above were
read through the GitHub API and aren't repeated here.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://businessofhome.com/articles/why-are-your-deliveries-still-arriving-damaged.html | trade magazine | yes | no |
| https://businessofhome.com/articles/why-designers-are-taking-shipping-and-receiving-into-their-own-hands | trade magazine | yes | no |
| https://connect.uship.com/retreathomefurniture-carrier-guidelines/ | other (carrier rules on a marketplace) | yes | no |
| https://smartroutes.io/pricing | vendor page | yes | no |
| https://www.upperinc.com/pricing/ | vendor page | yes | no |
| https://designfiles.co/plans | vendor page | yes | no |
| https://www.highpointmarket.org/exhibitor/4363 | association (exhibitor page) | yes | no |
| https://www.truckinginfo.com/articles/dont-let-cargo-claims-take-your-final-profit-on-your-final-mile-shipments | trade magazine | no (intro only) | no |
| https://fhio.org/blogs/what-retailers-need-to-know-about-damage-to-property-during-delivery-1 | other (UK ombudsman) | no (UK consumer law) | no |
| https://www.furninfo.com/furniture-world-archives/8007 | trade magazine | no (survey figures didn't render) | no |
| https://homenewsnow.com/blog/2023/12/18/deliveright-survey-addresses-negative-reviews-relating-to-furniture-deliveries/ | trade news | no (figures didn't render) | no |
| https://onfleet.com/pricing | vendor page | no | yes (certificate error) |
| https://www.track-pod.com/pricing/ | vendor page | no | yes (404) |
| https://www.bringpro.com/technology-licensing | vendor page | no | yes (404) |

**Totals:** 14 URLs; 7 gave evidence, 4 loaded without evidence, 3 refused or missing. By type: 5 trade-press pages, 6
vendor pages, 1 association page, 2 other.

**Bias note:** every operator and designer voice is from one trade outlet, Business of Home, which writes for designers;
store owners and final-mile contractors aren't heard at all. No readable forum was found for this trade. Reddit wasn't
read.

## 5. Reach notes

- **HFA** (Home Furnishings Association): "more than 1,400 members" and 10,000 storefronts
  ([High Point Market](https://www.highpointmarket.org/exhibitor/4363)); High Point Market is the trade's main event.
- **Designer receivers:** found through designers' trade press (Business of Home) and local "designer receiving"
  service pages; no directory found.
- **Final-mile contractors:** listed by retailer networks and marketplaces; no association or forum found in this
  pass.
- **Ten in a week?** Probably, for receivers and independent stores: both run public websites. Zach contacts them
  himself.

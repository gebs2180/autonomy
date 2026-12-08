# Wash-and-fold pickup services: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`.

**Scope.** This niche overlaps `docs/research/niches/laundromats.md`, which covers machine repair and maintenance for
self-serve stores and reads Cents, UpKeep and Laundry Boss. This file covers the wash-and-fold and pickup side: orders,
bags, customer preferences and routes, for laundromats that offer the service and for home-based pickup operators
with no store. It doesn't repeat the laundromat file's gaps.

**Hard filters.** None applies. Customers pay the operator for a service; an app that tracks orders moves no money
between users. Nothing here needs a lawyer.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | Many small builds: at least five wash-and-fold business repos started in 2025–2026 (one tracks "orders, expenses, and income"), two pickup-route repos (one is a prompt written for an AI app builder), an individual's App Store app for pickup operators, and owners' own intake forms on Tally and Jotform. | [Wash-and-Fold](https://github.com/dat1mike86/Wash-and-Fold), [cap-negret-laundry-routes](https://github.com/ediyandier-dev/cap-negret-laundry-routes), [Washday](https://apps.apple.com/us/app/-/id6760132577) |
| Funded software | 2 | Cents ($89–599) keeps "customer preferences and history" and runs dispatch, routes and subscriptions; CleanCloud lists pickup and delivery, route optimization, bag labels and barcode tags; Curbside, Wash-Dry-Fold POS and others are priced from $85 a month. Home-based operators use none of them. | [Cents](https://www.trycents.com/pricing-by-product), [CleanCloud](https://cleancloudapp.com/pricing), [Guideflow, 2026-09-02](https://www.guideflow.com/blog/laundromat-software) |
| Buyers pay | 3 | Laundromats pay $85–599 a month for POS and delivery tools. The home-based operators read run on free forms and take Venmo, Cash App or Zelle. No operator was read naming what they pay. | [Cents](https://www.trycents.com/pricing-by-product), [operator form](https://form.jotform.com/262894839677078) |
| Reach | 3 | The Laundry Association (formerly the CLA) shows no member count; American Coin-Op and Laundromat Resource publish operator interviews. Home-based operators are findable only one by one. | [Laundry Association](https://www.laundryassociation.org/), [American Coin-Op](https://www.americancoinop.com) |
| Risk | 4 | Customers' home addresses, gate codes, pickup windows and skin sensitivities. No legal blocker. | [operator form](https://tally.so/r/GxjeVp) |
| **Total** | **14** | The quick score was 17, so the change is **−3**: builder density (−2) and buyers pay (−1) came in lower. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer):

- Owners' own intake forms. Four were read: two on Tally and two on Jotform, each collecting detergent, temperature,
  dryer sheets, bag count and pickup windows (see Gap 1).
- GitHub builds for single wash-and-fold businesses (see the New entrants blocks).
- [Washday](https://apps.apple.com/us/app/-/id6760132577) (App Store, individual developer): free with a 30-day
  trial; an ordering site, Stripe payments, subscriptions, driver assignment and route planning.
- [Bubblē Vendor](https://apps.apple.com/app/id6760261004) (App Store, a New York company): free staff app with
  pickup and delivery lanes, garment tags and proof-of-delivery photos.

**Funded industry software** (prices read from pricing pages unless marked):

| Product | Price | Fit |
|---|---|---|
| [Cents](https://www.trycents.com/pricing-by-product) | Starter $89, Growth $249, Ultimate $399 a month; multi-service $149–599; hardware $2,000–3,500 | Preferences on Starter; "Receipt + bag tag printer"; scale add-on; drivers, routes and windows on Ultimate |
| [Cents Dispatch](https://www.trycents.com/solutions/cents-dispatch) | Part of the plans above | "Save preferences, notes, and details for every customer"; subscriptions; zone pricing |
| [CleanCloud](https://cleancloudapp.com/pricing) | Lite, Pro, Grow; prices not in the page text (Guideflow lists Lite from $50, Pro $65) | Pickup and delivery, route optimization, driver app, bag in/out labels, barcode tags, subscriptions |
| Curbside Laundries ([Guideflow](https://www.guideflow.com/blog/laundromat-software)) | From $260 a month (Capterra figure, per Guideflow; Curbside's pricing page returned 404) | Wash-and-fold and pickup software for laundromats |
| Wash-Dry-Fold POS ([Guideflow](https://www.guideflow.com/blog/laundromat-software)) | $85 a month (Capterra figure) | POS with delivery |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Customer preferences with bag weights (the quick score's gap) | 2 apps plus owners' own forms: filling | $23,580 |
| 2. Keeping each order's bags together: tags, weights in and out, missing items | 1 (Bubblē Vendor) | $41,040 |
| 3. Pickup routes and subscriptions for home-based operators | 3 (two route repos, Washday): filling | $31,500 |

Gap 2 is the best candidate: the only one with an operator calling it a common mistake, and the least crowded with new
builds, though the funded tools all sell tags.

**Niche buyers:** IBISWorld counts 17,570 laundromat businesses for 2026 (as read for `laundromats.md`). American
Coin-Op's reader poll found 65% offer drop-off wash-and-fold and 30% offer pickup and delivery; it calls itself an
"unscientific snapshot" ([American Coin-Op, 2022-04-06](https://americancoinop.com/node/121071)). Gaps 1 and 3 use
pickup operators, 17,570 × 30% = 5,271. Gap 2 uses every store with drop-off, 17,570 × 65% = 11,420. Home-based
operators with no store aren't counted anywhere; no count of them was found.

### Gap 1: customer preferences with bag weights

**Problem:** each customer wants a detergent, a temperature, dryer sheets or none, and some items hung dry. The order
is priced by the pound or the bag. Staff have to see both at intake.

**Evidence:**

- Four operators' own intake forms collect the same fields: detergent (free and clear, scented, hypoallergenic, bring
  your own), temperature, softener or dryer sheets, hang dry, bag count, and a price per pound or per 13-gallon bag
  ([Oklahoma City form](https://tally.so/r/GxjeVp), [Pennsylvania form](https://form.jotform.com/262894839677078),
  [Sacramento-area form](https://form.jotform.com/261158449229060), [New Jersey form](https://tally.so/r/4497gd)).
- Cents lists preferences on its cheapest plan, and its dispatch page says it saves "preferences, notes, and details
  for every customer" ([Cents Dispatch](https://www.trycents.com/solutions/cents-dispatch)).

The forms show a practice, not a pain: no operator was read saying preferences get lost. By the critic's rule,
evidence caps at 3.

**What they use today:** Tally and Jotform forms, Cents, CleanCloud, notes in a phone.

**Willingness to pay:** low for a stand-alone tool. Cents includes it at $89, and home operators already collect it
for free in a form. Critic band: 2.

**New entrants**

- **Count: 2 apps since 2024-12, plus owners' own forms. Filling.**
  - [Washday](https://apps.apple.com/us/app/-/id6760132577) (individual developer; first version "Mar 11", year not
    shown): an ordering site for pickup operators with Stripe payments, subscriptions and driver assignment.
  - [Bubblē Vendor](https://apps.apple.com/app/id6760261004) (company; first version "Apr 9", year not shown):
    customer lookup and garment tags.
  - Owners' forms on Tally and Jotform (four above; creation dates not shown).
- **Who built them:** an individual developer, a small company, and owners themselves with form builders.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "wash and fold" (53; at least five business builds, see Gap 3),
    "laundry customer preferences" (0), "laundry bag weight" (0).
  - Product Hunt and Indie Hackers by web search: laundry POS and pickup tools named in `laundromats.md`; nothing new.
  - "Cents alternatives": Guideflow's list (Cents, CleanCloud, Wash-Dry-Fold POS, Curbside, Laundroworks, Laundry
    Boss, EasyClean, Rinse).
  - App Store: Washday, Bubblē Vendor, LaundryTask (a consumer pickup service, not a tool), Fabklean. Google Play by
    web search: nothing new.
  - Forums for "I built" and AI builder names: one route app written as an AI builder prompt (Gap 3).

**Revenue potential**

- **Niche buyers:** 5,271 pickup operators (see above).
- **Share with this problem:** 50%, a guess: operators without Cents or CleanCloud. App buyers: 2,635.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 13 | $195 | $2,340 |
| Medium | 2% | 52 | $780 | $9,360 |
| High | 5% | 131 | $1,965 | $23,580 |

### Gap 2: keeping each order's bags together

**Problem:** a morning's drop-offs arrive in look-alike bags. Orders get split across machines and tables, items go
missing, and the customer's weight at pickup doesn't match drop-off.

**Evidence:**

- A laundromat owner's newsletter: "One of the most common of those mistakes is missing clothing from client
  orders." The fix it gives: "Match the weights of the order pre- and post-processing"
  ([Wash Weekly, 2023-05-20](https://washweekly.beehiiv.com/p/handling-and-preventing-missing-items)).
- A co-owner of a pickup operation on tracking each order through the plant: "this is folding table 6, this is
  machine 112." ([American Coin-Op, 2022-02-03](https://www.americancoinop.com/articles/incorporating-pud-todays-laundry-labor-and-workflow-part-2)).
- A podcast guest, a laundromat owner, on a wash-and-fold mistake that "almost cost him several lucrative commercial
  laundry accounts" ([State of the Laundry Industry, 2025-10-01](https://www.buzzsprout.com/1837340/episodes/17935622-the-wash-dry-fold-mistake-that-can-cost-you-thousands);
  notes only, and the host co-founded Curbside, so not independent).

Curbside's own page names "mixed up orders, incorrect weight" and "illegible tickets"
([Curbside](https://www.curbsidelaundries.com/wash-and-fold/meeting-customer-expectations)); it sells the fix, so it
doesn't count. Two independent operator sources, one dated 2022: critic band 4.

**What they use today:** paper tickets and slips, store-logo bags, CleanCloud bag labels and barcode tags, Cents bag
tags, Curbside's order audit trail.

**Willingness to pay:** operators pay for POS suites that include tags. A tag-and-weigh tool for stores without one
would sit at $15–25. Critic band: 3–4, with one new entrant.

**New entrants**

- **Count: 1 since 2024-12.** Not filling.
  - [Bubblē Vendor](https://apps.apple.com/app/id6760261004) (company; first version "Apr 9", year not shown):
    garment tags, itemized receipts, proof-of-delivery photos.
- **Who built them:** a small company.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "wash fold order" (2: a prototype and an API profile of Cents),
    "laundry bag weight" (0), "wash and fold" (53; order trackers, not bag tags).
  - Product Hunt and Indie Hackers by web search: nothing for bag tagging.
  - "Cents alternatives": all list tags inside POS suites.
  - App Store: Bubblē Vendor; [Laundry Processing](https://apps.apple.com/us/app/laundry-processing/id1553552102)
    (tied to two chains, older than the window; not read). Google Play by web search: nothing new.
  - Forums: Wash Weekly and American Coin-Op above; no "I built".

**Revenue potential**

- **Niche buyers:** 11,420 stores with drop-off wash-and-fold (see above).
- **Share with this problem:** 30%, a guess: stores without a POS that tags bags. App buyers: 3,426.
- **Price:** $20 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 17 | $340 | $4,080 |
| Medium | 2% | 68 | $1,360 | $16,320 |
| High | 5% | 171 | $3,420 | $41,040 |

This gap is about the store's workroom, so it overlaps the laundromat niche's buyers; it isn't one of
`laundromats.md`'s gaps.

### Gap 3: pickup routes and subscriptions for home-based operators

**Problem:** a home-based pickup operator takes orders through a form, plans the drive by hand, and collects by Venmo.
Recurring customers are tracked in their head or a sheet.

**Evidence:**

- Lessons from an operator who built a pickup business without a laundromat: "Automate notifications and route
  planning." and "Offer subscription rates or flat-fee bags."
  ([Laundromat Resource, modified 2026-11-27](https://www.laundromatresource.com/how-to-build-a-laundry-pickup-delivery-business-without-a-laundromat-10-lessons-from-brian-hofer/)).
- A pickup co-owner on pricing routes: "owners are trying to figure out what that sweet spot is."
  ([American Coin-Op, 2022-02-03](https://www.americancoinop.com/articles/incorporating-pud-todays-laundry-labor-and-workflow-part-2)).
- The four operators' forms above ask for pickup windows and recurring service, and take payment by Venmo, Cash App,
  Zelle or cash.

Advice and practice, not a stated pain: critic band 3.

**What they use today:** Tally and Jotform, Google Maps, Venmo, Cents Ultimate ($399+), CleanCloud Pro, Washday.

**Willingness to pay:** home operators run on free tools; the paid options start around $50–65 (CleanCloud, per
Guideflow) and Washday has a free trial. Critic band: 2–3.

**New entrants**

- **Count: 3 since 2024-12. Filling.**
  - [laundry-optimizer](https://github.com/nadhifhirba/laundry-optimizer) (2026-05-07): "Laundry pickup, delivery, and
    route optimization"; individual.
  - [cap-negret-laundry-routes](https://github.com/ediyandier-dev/cap-negret-laundry-routes) (2026-12-05): its README
    is a prompt for an AI app builder, asking for a one-handed mobile app for a laundry's driver to run the daily route.
    A laundry building its own tool.
  - [Washday](https://apps.apple.com/us/app/-/id6760132577) (first version "Mar 11", year not shown): route planning,
    driver assignment, subscriptions.
  - Single-business builds, not counted as tools: [Wash-and-Fold](https://github.com/dat1mike86/Wash-and-Fold)
    (2026-03-15; "keep track of orders, expenses, and income"), [EliteWashAndFold](https://github.com/je464/EliteWashAndFold)
    (2026-09-22), [Cottonrootswash](https://github.com/kylepolk07-ops/Cottonrootswash) (2026-10-21; a staging app with
    two mobile interfaces), [LavishLoads](https://github.com/OlivasRu/LavishLoads) (2026-10-23),
    [timeback-wash-fold-app](https://github.com/bkahl1984/timeback-wash-fold-app) (2025-08-05; advertising site).
- **Who built them:** operators and their developers for single businesses, one laundry through an AI builder prompt,
  individual developers.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "wash and fold" (53), "laundry pickup" (339) and "laundry delivery" (355,
    mostly student marketplace apps), "laundry route" (24, 2 relevant).
  - Product Hunt and Indie Hackers by web search: nothing new beyond `laundromats.md`'s list.
  - "Cents alternatives": Guideflow's list.
  - App Store: Washday, LaundryTask, Bubblē Vendor. Google Play by web search: nothing new.
  - Forums for AI builder names: the route prompt above.

**Revenue potential**

- **Niche buyers:** 5,271 pickup operators (home-based operators not counted).
- **Share with this problem:** 40%, a guess: small operators without Cents or CleanCloud. App buyers: 2,108.
- **Price:** $25 a month, a guess between free forms and CleanCloud's paid tiers.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 10 | $250 | $3,000 |
| Medium | 2% | 42 | $1,050 | $12,600 |
| High | 5% | 105 | $2,625 | $31,500 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.trycents.com/pricing-by-product | vendor page | yes | no |
| https://www.trycents.com/solutions/cents-dispatch | vendor page | yes | no |
| https://cleancloudapp.com/pricing | vendor page | yes | no |
| https://www.guideflow.com/blog/laundromat-software | blog (software list) | yes | no |
| https://www.curbsidelaundries.com/wash-and-fold/meeting-customer-expectations | vendor page | yes (not counted as evidence of the problem) | no |
| https://curbsidelaundries.com/pick-up-and-delivery/should-i-offer-pick-up-and-delivery | vendor page | no (unsourced survey figure) | no |
| https://www.trycents.com/our-2-cents/into-the-fold-2025 | vendor report | no (no share offering pickup) | no |
| https://tally.so/r/GxjeVp | operator form | yes | no |
| https://form.jotform.com/262894839677078 | operator form | yes | no |
| https://form.jotform.com/261158449229060 | operator form | yes | no |
| https://tally.so/r/4497gd | operator form | yes | no |
| https://washweekly.beehiiv.com/p/handling-and-preventing-missing-items | newsletter (owner) | yes | no |
| https://www.americancoinop.com/articles/incorporating-pud-todays-laundry-labor-and-workflow-part-2 | trade press | yes | no |
| https://americancoinop.com/node/121071 | trade press (reader poll) | yes | no |
| https://www.americancoinop.com | trade press | yes (reach) | no |
| https://www.laundromatresource.com/how-to-build-a-laundry-pickup-delivery-business-without-a-laundromat-10-lessons-from-brian-hofer/ | blog (podcast summary) | yes | no |
| https://www.laundromatresource.com/ | blog | no | no |
| https://www.buzzsprout.com/1837340/episodes/17935622-the-wash-dry-fold-mistake-that-can-cost-you-thousands | podcast notes (vendor-linked host) | yes | no |
| https://www.laundryassociation.org/ | association | yes (no count) | no |
| https://apps.apple.com/us/app/-/id6760132577 | app listing | yes | no |
| https://apps.apple.com/us/app/laundrytask/id6759533538 | app listing | yes (consumer service) | no |
| https://apps.apple.com/app/id6760261004 | app listing | yes | no |
| https://app.starchup.com/pricing | vendor page | no | yes (certificate expired) |
| https://www.curbsidelaundries.com/pricing | vendor page | no | yes (404) |
| https://www.getapp.com/customer-management-software/a/wash-dry-fold-pos | review site | no | yes (403) |
| https://planetlaundry.com/?p=2470 | trade press | no | yes (redirected to a section index) |
| https://planetlaundry.com/?p=13338 | trade press | no | yes (redirected to a section index) |

**Totals:** 27 URLs; 19 gave evidence, 3 loaded without evidence, 5 refused or failed. By type: 8 vendor pages, 4
operator forms, 5 trade press, 3 blogs, 3 app listings, 1 newsletter, 1 podcast, 1 association, 1 review site. The
laundromat count is from `laundromats.md`'s IBISWorld read, not re-read. GitHub repos linked under each gap were read
through GitHub's API (repos created since 2024-12-01).

**Bias note:** two of the three operator voices are from 2022–2023, and the newest podcast is hosted by a vendor's
co-founder. The share of stores offering pickup comes from a self-selected reader poll. Home-based operators, the
smallest buyers, were seen only through their order forms.

## 5. Reach notes

- **Laundry Association** (formerly the Coin Laundry Association): no member count or directory on its home page.
- **Trade press:** American Coin-Op (operations articles, reader polls), Laundromat Resource (podcast and blog), Wash
  Weekly (owner newsletter).
- **Home-based operators:** public order forms on Tally and Jotform and local listings; each has a contact route.
- **Ten in a week?** Yes. Local search finds pickup services in any metro, and their order forms carry contact details.
  Zach contacts them himself.

# Small auto repair shops: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter applies to core tracking: it is the shop's own parts ledger, and no
money moves between users. California requires core charges to be itemized on the estimate
([BAR](https://www.bar.ca.gov/arsc/newsletters/newsletter/fall-2021/core-charges-explained)); a tracker that only
records cores doesn't change what the shop's invoice must show. Loaner agreements (Gap 3) raise liability questions,
so that gap stops at a check-out log.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | GitHub has 142 "auto repair shop management" repos created since 2024-12, solo developers sell shop apps on the App Store, and a core-deposit tracker appeared on GitHub in 2026-09. | [CoreBack](https://github.com/adityaaman-2120/CoreBack), [Side Wrench](https://apps.apple.com/us/app/side-wrench/id6742713495) |
| Funded software | 1 | Shop management is crowded and well funded: Tekmetric $179–439, Shopmonkey $215–499, Shop-Ware $251–999 a month. WickedFile ($299 a month) sells core and vendor-credit recovery specifically. | [Tekmetric](https://www.tekmetric.com/pricing), [Shopmonkey](https://www.shopmonkey.io/pricing), [Shop-Ware](https://shop-ware.com/packages/), [WickedFile](https://www.wickedfile.com/) |
| Buyers pay | 5 | Shops pay $200–500 a month for shop software, and a shop's general manager says of WickedFile at $299: "It definitely pays for itself." | [Ace Auto Doctor](https://www.wickedfile.com/case-studies/ace-auto-doctor/), [Tekmetric](https://www.tekmetric.com/pricing) |
| Reach | 4 | "An estimated 270,300 independent repair shops" in the U.S., per AAPEX (2025-08-26, citing the Auto Care Factbook). Trade magazines (Ratchet+Wrench, FenderBender) and the Auto Care Association reach owners. | [AAPEX](https://www.aapexshow.com/blog/automotive-aftermarket-economy/) |
| Risk | 4 | Customer and vehicle records; state repair-disclosure rules (BAR) that the shop's main system already handles. | [BAR](https://www.bar.ca.gov/arsc/newsletters/newsletter/fall-2021/core-charges-explained) |
| **Total** | **16** | The quick score was 18, so the change is **−2**: builder density came in two points lower (new shop apps and a core tracker in the last 24 months). The other four factors held. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer):

- [CoreBack](https://github.com/adityaaman-2120/CoreBack) (repo created 2026-09-21, individual, MIT): "a voice-first
  workspace for repair shops" that matches each core to its purchase, prepares the supplier return and tracks the
  credit. Scoped to "dry alternator and starter cores". 0 stars.
- [Side Wrench](https://apps.apple.com/us/app/side-wrench/id6742713495) (oldest version 2025-08-19, individual): work
  orders, invoices and parts for "mobile mechanics, technicians, and small garage owners"; $6.99 a month or $199.99
  lifetime.
- [Auto Repair Pro](https://apps.apple.com/us/app/auto-repair-pro-mechanic-shop/id6759627573) (© 2025, individual):
  work orders and inventory, $4.99 a month.
- GitHub shop-management builds since 2024-12, e.g. [BayFlow](https://github.com/ZohaibCodez/bayflow-auto-repair-shop-management)
  (2026-10-09), [TuxRepair](https://github.com/m-esag/TuxRepair) (2026-07-11),
  [workshop-tracker-app](https://github.com/mateojsamaniego-cmd/workshop-tracker-app) (2026-10-18, Spanish, a customer
  tracking page; no shop named).

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [Tekmetric](https://www.tekmetric.com/pricing) | $199 / $349 / $439 a month ($179 / $309 / $409 annual); "We don't charge by user or by repair order." | Shop management; core tracking not confirmed (its help-center article on cores refused, 403) |
| [Shopmonkey](https://www.shopmonkey.io/pricing) | $239 / $399 / $499 a month ($215 / $359 / $449 annual); +$20 per extra user | Shop management |
| [Shop-Ware](https://shop-ware.com/packages/) | $279–999 a month (lower figures $251–899, read as annual) | Shop management, per location |
| [WickedFile](https://www.wickedfile.com/) | Free trial (500 pages), Grow $299 a month | "The auto-repair-native accounts payable platform": matches invoices, cores and credits |
| [ShopView](https://shopview.com/blog/managing-parts-warranties-cores), [Fullbay](https://www.fullbay.com/blog/part-cores/) | Not read | Heavy-duty shops; core modules and dirty-core reports |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`). No owner forum was found that loaded.

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Core-return tracking: each core tagged, returned and credited | 2 (filling) | $324,240 |
| 2. Vendor credit and parts-return reconciliation | 1 (WickedFile) | $794,388 |
| 3. Loaner car check-out log (fuel, damage, tickets) | 0 for small shops; 1 for dealers | $162,000 |

The high cases are large only because the niche is: each assumes at least 675 paying shops, more than the lab could reach
by hand. Compare gaps by their minimal cases.

**Niche buyers for all three gaps:** "an estimated 270,300 independent repair shops" in the U.S.
([AAPEX, 2025-08-26](https://www.aapexshow.com/blog/automotive-aftermarket-economy/)), citing the 2026 Auto Care
Factbook and the 2025 Joint Channel Forecast. An Orbital page said to give 227,418 shops redirected to a 404. Use
270,300.

### Gap 1: core-return tracking

**Problem:** the old part (the core) must go back to the parts store for the deposit. Cores get scrapped, go back to
the wrong vendor or miss the window, and the credit is never checked.

**Evidence:**

- A Colorado shop owner: "there are certain cores that can be $200"
  ([Ratchet+Wrench, 2018](https://www.ratchetandwrench.com/articles/4828-tips-for-tracking-returns-and-cores)).
- A columnist and former shop owner found "almost $2,000 worth of lost or missing cores, credits and returns"
  ([Ratchet+Wrench, 2016](https://www.ratchetandwrench.com/articles/3879-core-concerns)).
- A shop's general manager on losses before WickedFile: "probably losing about $1,000 a month"
  ([vendor case study, date not shown](https://www.wickedfile.com/case-studies/ace-auto-doctor/)).
- A dealer-software vendor: "Many dealers don't have a process in place to track their dirty cores."
  ([Auto/Mate, date not shown](https://automate.com/rocks-rants-dirty-cores/)); dealers, not independents.
- A dealership parts director: "There's not a core that stays here more than overnight."
  ([Ratchet+Wrench, 2018](https://www.ratchetandwrench.com/site-placement/article/11471643/tracking-and-managing-cores));
  a dealer, not an independent shop.

Four outlets, two with independent-shop owners, but the owner articles are 2016–2018 and the recent loss figures come
from a vendor (WickedFile's "$8,000 to $20,000 a year" for a two-bay shop is its own estimate). The critic would score
evidence at 4–5.

**What they use today:** a core bin and paper tags; core lines in Tekmetric or Shopmonkey; WickedFile for invoice
matching.

**Willingness to pay:** shops clearly pay for software, but the shop system they already pay for, or WickedFile, covers
this. A $20 add-on would have to beat "it's already in Tekmetric." Critic band: 4–5.

**New entrants**

- **Count: 2 since 2024-12, so the gap is filling.**
  - [WickedFile](https://www.wickedfile.com/) (funded company; first-seen: its blog post of 2026-01-16,
    ["return and forget"](https://wickedfile.com/blogs/return-and-forget-loophole-destroys-your-bottom-line); launch
    date not shown): core and credit recovery as part of accounts payable, $299 a month. Its founder is described as a
    long-time shop owner who lost money to returns (unsourced, vendor page).
  - [CoreBack](https://github.com/adityaaman-2120/CoreBack) (2026-09-21, individual developer): core deposits for
    alternators and starters. The author doesn't say they run a shop.
- **Who built them:** a funded vendor that presents itself as owner-founded, and an individual developer.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "core return" (766; none for auto parts), "core charge" (235; none),
    "repair order parts" (34; a collision parts-reconciliation engine, 2026-11-26, not counted), "auto repair shop
    management" (142; shop systems, none centred on cores). CoreBack was found by web search. A second repo,
    "corecash", appeared only in a search snippet and was not read, so it isn't counted.
  - Product Hunt and Indie Hackers by web search: nothing for cores.
  - "Tekmetric alternatives" pages: not read (review sites refuse automated reading).
  - App Store by web search: shop apps (Side Wrench, Auto Repair Pro), none for cores. Google Play: not searched
    separately.
  - Forums for "I built", "spreadsheet", AI builder names: no owner forum loaded; nothing found.

**Revenue potential**

- **Niche buyers:** 270,300.
- **Share with this problem:** 10%, a guess: every general repair shop handles cores, but most pay for a shop system
  that has a core line. The 10% stands for shops on paper or a system without core tracking. App buyers: 27,030.
- **Price:** $20 a month, a guess for an add-on far under WickedFile's $299.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 135 | $2,700 | $32,400 |
| Medium | 2% | 540 | $10,800 | $129,600 |
| High | 5% | 1,351 | $27,020 | $324,240 |

### Gap 2: vendor credit and parts-return reconciliation

**Problem:** beyond cores, wrong and unused parts go back to several parts stores, and credits arrive short, late or
never, with nobody matching them to the repair order.

**Evidence:**

- The Colorado owner: "Inventory and parts are half of your business."
  ([Ratchet+Wrench, 2018](https://www.ratchetandwrench.com/articles/4828-tips-for-tracking-returns-and-cores)).
- The former-owner columnist's $2,000 figure covers "credits and returns" too
  ([Ratchet+Wrench, 2016](https://www.ratchetandwrench.com/articles/3879-core-concerns)).
- WickedFile's case study: cores scrapped and warranty parts written off before reconciliation
  ([Ace Auto Doctor](https://www.wickedfile.com/case-studies/ace-auto-doctor/)). The other figures (a 96% average
  credit, $65 labor per return) are WickedFile's citations of an article not read here.

Mostly the same sources as Gap 1, and the newest are a vendor's. Critic evidence 3–4.

**What they use today:** monthly statements checked by a bookkeeper; WickedFile.

**Willingness to pay:** proven at $299 (WickedFile), which also sets the bar a small tool must undercut. Critic band:
5–6, with one funded entrant already in place.

**New entrants**

- **Count: 1 since 2024-12:** WickedFile (above). Not filling by the two-entrant rule.
- **Who built it:** a funded company.
- **Searched:** as in Gap 1, plus "repair order parts" on GitHub.

**Revenue potential**

- **Niche buyers:** 270,300.
- **Share with this problem:** 10%, a guess, as in Gap 1. App buyers: 27,030.
- **Price:** $49 a month, a guess at a sixth of WickedFile's price.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 135 | $6,615 | $79,380 |
| Medium | 2% | 540 | $26,460 | $317,520 |
| High | 5% | 1,351 | $66,199 | $794,388 |

The build is harder than it looks: matching invoices and credit memos means reading supplier PDFs, which is
WickedFile's whole product.

### Gap 3: a loaner car check-out log

**Problem:** shops that lend cars lose track of which car is out, and absorb fuel, tolls, tickets and damage.

**Evidence:**

- An Indiana shop owner running loaners: "all of a sudden, you're out of cars."
  ([Ratchet+Wrench, 2014](https://www.ratchetandwrench.com/articles/1578-managing-a-fleet-of-loaner-vehicles)).
- An Illinois body-shop owner on insurance: "If you only have liability coverage, we can't let you use"
  ([FenderBender, 2018](https://www.fenderbender.com/running-a-shop/article/11500777/preventing-liability-through-a-loaner-fleet-contract-2018-07-10)).
- A dealer-software vendor: "You can charge for anything your written policy covers."
  ([Kimoby, 2026-10-19](https://www.kimoby.com/blog/loaner-fee-recovery)).

Old owner articles and a vendor. Few small shops run loaners. Critic evidence 3.

**What they use today:** paper agreements; ShopLoaner ("$10/VIN or less"); Kimoby Go ($20–35 per vehicle a month) for
dealers.

**Willingness to pay:** shown at $10–35 per car, mostly by dealers. Critic band: 4.

**Legal note:** the loaner agreement's terms (liability, insurance) differ by state; FenderBender quotes insurance
counsel on lawsuits. The app would log check-out, fuel and photos only and leave the agreement's wording to the shop.

**New entrants**

- **Count: 0 for small independent shops since 2024-12; 1 for dealers.**
  - [Dealership-Loaner-Management-Platform](https://github.com/ReverendBayes/Dealership-Loaner-Management-Platform)
    (2025-04-16, individual): "paperless loaner car management" for dealerships.
  - Not counted: [LoanerCar](https://github.com/meetingmintues-cmyk/LoanerCar) (2026-11-21), no description.
- **Who built them:** individual developers, aimed at dealers.
- **Searched:** GitHub "loaner car" since 2024-12-01 (618; mostly car-loan calculators, the two above); web search for
  loaner software (ShopLoaner, Kimoby); App Store: nothing found for small shops.

**Revenue potential**

- **Niche buyers:** 270,300.
- **Share with this problem:** 5%, a guess: the 2014 and 2018 articles profile shops with loaner fleets as unusual.
  App buyers: 13,515.
- **Price:** $20 a month, a guess (two cars at ShopLoaner's $10 per car).

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 67 | $1,340 | $16,080 |
| Medium | 2% | 270 | $5,400 | $64,800 |
| High | 5% | 675 | $13,500 | $162,000 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.wickedfile.com/blogs/core-charges-profit-leakage-auto-shops/ | vendor blog | yes | no |
| https://wickedfile.com/blogs/return-and-forget-loophole-destroys-your-bottom-line | vendor blog | yes | no |
| https://www.wickedfile.com/case-studies/ace-auto-doctor/ | vendor case study | yes | no |
| https://www.wickedfile.com/pricing | vendor page | no | yes (404) |
| https://www.wickedfile.com/ | vendor page | yes | no |
| https://www.ratchetandwrench.com/articles/4828-tips-for-tracking-returns-and-cores | trade magazine | yes | no |
| https://www.ratchetandwrench.com/articles/3879-core-concerns | trade magazine (column) | yes | no |
| https://www.ratchetandwrench.com/site-placement/article/11471643/tracking-and-managing-cores | trade magazine | yes | no |
| https://automate.com/rocks-rants-dirty-cores/ | vendor blog | yes | no |
| https://support.tekmetric.com/hc/en-us/articles/360039834833 | vendor help | no | yes (403) |
| https://shopview.com/blog/managing-parts-warranties-cores | vendor blog | yes | no |
| https://www.fullbay.com/blog/part-cores/ | vendor blog | yes | no |
| https://www.tekmetric.com/pricing | vendor page | yes | no |
| https://www.shopmonkey.io/pricing | vendor page | yes | no |
| https://shop-ware.com/pricing/ | vendor blog | no (no prices) | no |
| https://shop-ware.com/packages/ | vendor page | yes | no |
| https://www.motor.com/2025/07/the-state-of-auto-repair-by-the-numbers/ | trade magazine | no (no shop count) | no |
| https://www.autocare.org/detail-pages/blog/market-insights-with-mike/2026/03/23/repair-shop-trends-amidst-a-challenging-consumer-environment | association | no | no |
| https://www.ratchetandwrench.com/running-a-shop/operations/article/55296200/numbers-introducing-the-2025-ratchetwrench-industry-survey | trade magazine | no | no |
| https://www.bar.ca.gov/arsc/newsletters/newsletter/fall-2021/core-charges-explained | government | yes | no |
| https://www.aapexshow.com/blog/automotive-aftermarket-economy/ | trade show (association) | yes | no |
| https://www.withorbital.com/data/how-many-auto-repair-shops-in-the-us/ | market data | no | yes (redirect to 404) |
| https://engineerfix.com/how-many-auto-repair-shops-are-in-the-us/ | blog | no (no source for its count) | no |
| https://www.brakeandfrontend.com/shop-management-loaner-cars/ | trade magazine | no | yes (403) |
| https://www.ratchetandwrench.com/articles/1578-managing-a-fleet-of-loaner-vehicles | trade magazine | yes | no |
| https://www.fenderbender.com/running-a-shop/article/11500777/preventing-liability-through-a-loaner-fleet-contract-2018-07-10 | trade magazine | yes | no |
| https://www.kimoby.com/blog/loaner-fee-recovery | vendor blog | yes | no |
| https://shoploaner.com | vendor page | yes | no |
| https://github.com/adityaaman-2120/CoreBack | repo | yes | no |
| https://github.com/mateojsamaniego-cmd/workshop-tracker-app | repo | yes | no |
| https://github.com/topics/auto-repair | repo index | no (no core repos on page 1) | no |
| https://apps.apple.com/us/app/side-wrench/id6742713495 | app listing | yes | no |
| https://apps.apple.com/us/app/auto-repair-pro-mechanic-shop/id6759627573 | app listing | yes | no |

**Totals:** 33 URLs; 23 gave evidence, 6 loaded without evidence, 4 refused or missing. By type: 15 vendor pages or
blogs, 8 trade magazine pages, 5 repos and app listings, 1 government page, 1 trade-show page, 1 association page,
1 market-data page, 1 blog. GitHub was searched through its API (repos created since 2024-12-01); the
BayFlow, TuxRepair and loaner repos are cited from that search's metadata (name, date, description).

**Bias note:** the owner voices are from Ratchet+Wrench and FenderBender articles of 2014–2018. Everything recent comes
from vendors who sell the fix, and WickedFile's loss figures are its own arithmetic.

## 5. Reach notes

- **Size:** about 270,300 independent shops (AAPEX). Every town has several, and all list a phone and address.
- **Trade press and groups:** Ratchet+Wrench and FenderBender (owner profiles), the Auto Care Association's new Vehicle
  Service Experts community (2026), and ASA (not read). Shop-owner Facebook groups exist but weren't read.
- **Ten in a week?** Yes, easily, by visiting or calling local shops. The harder question is whether a shop on
  Tekmetric or Shopmonkey would add a second tool; target shops still on paper or QuickBooks.

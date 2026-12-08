# Costume and formalwear rentals: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter applies: deposits and late fees are a renter paying the shop, not money
between users.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | Four new tools for small clothing-rental shops since 2025: two Shopify apps (one built for dress hire) and two dress-rental repos, one replacing a shop's Google Sheets. GitHub also has 118 "costume rental" repos since 2024-12, mostly student projects. | [Dress Rental App](https://apps.shopify.com/dress-rental-app), [dress rental ERP](https://github.com/moyshiginzburg/dress-rental-business-management) |
| Funded software | 2 | Reservety ($59 a month) has a size matrix with its own count and calendar per style and size, plus late-return fees. BridalLive sells a Tuxedo Rentals add-on ($99 a month). Booqable, InTempo and TWICE also sell to clothing rental. | [Reservety costume](https://reservety.com/solutions/costume-rental-software.html), [BridalLive pricing](https://bridallive.com/pricing.html) |
| Buyers pay | 3 | Formalwear shops pay BridalLive; small costume shops are shown on index cards and paper files. | [BridalLive rentals](https://www.bridallive.com/rentals), [Upstage Review](https://www.upstagereview.org/post/rental-procedures) |
| Reach | 3 | The National Costumers Association runs a "Find a Costume Shop" directory, but no count was readable; the census and IBISWorld counts refused or returned empty pages. | [NCA](https://www.costumers.org/) |
| Risk | 4 | Renters' names, phones, cards on file and sometimes ID checks (Reservety charges $0.30 a check); measurements. No legal blocker. | [Reservety pricing](https://reservety.com/pricing) |
| **Total** | **14** | The quick score was 18, so the change is **−4**: builder density (−2), funded software (−1) and risk (−1) came in lower. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [The Dress Rental App](https://apps.shopify.com/dress-rental-app) (Shopify, launched 2026-07-13, The Checkout Studio):
  "built for fashion rental businesses"; bookings, returns and try-ons; $4.99–54.99 a month; 2 reviews.
- [Rentshelf](https://apps.shopify.com/rentshelf-product-rentals) (Shopify, launched 2026-05-11): free plan, then
  $9.99–49.99; dresses among other rentals.
- [Dress rental business management](https://github.com/moyshiginzburg/dress-rental-business-management) (repo created
  2026-02-21): a full system "for a dress rental and sewing business, replacing a legacy Google Sheets workflow". An
  individual's build for one shop; whether the owner built it isn't stated.
- [dress-rent](https://github.com/danielmenachem/dress-rent) (2026-10-09): dress inventory, bookings and availability.

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [Reservety](https://reservety.com/pricing) | Starter $59, Professional $99 a month | Size matrix, late-return fees (per-day fee in beta), deposits |
| [BridalLive](https://bridallive.com/pricing.html) | Tiers by users (dollar amounts not in the page text); Tuxedo Rentals add-on $99 a month | Formalwear shops; rentals on Standard+ and Elite |
| [Booqable](https://booqable.com/industries/clothing-rental-software/) | $29–187 a month ([pricing](https://booqable.com/pricing)) | Availability per garment, cleaning buffers |
| [InTempo](https://intemposoftware.com/industries/costume-prop-rental-software) | Demo only | Costume and prop rental, kits |
| [TWICE](https://www.twicecommerce.com/rent/costumes) | Demo only | Serialized tracking per costume |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Return dates and overdue follow-up per piece | 4 (filling) | $3,720 |
| 2. Size-by-date availability per piece | 4 (filling); Reservety ships it | $4,500 |
| 3. Wedding and prom party fittings by person | 0 | $2,700 |

**Niche buyers for all three gaps:** about 1,035 US formal wear and costume rental businesses (IBISWorld, 2026, as
cited by [Guideflow](https://www.guideflow.com/blog/costume-rental-software)). IBISWorld's own page returned empty and
the census-based page refused, so this number is second-hand. It leaves out theatre costume shops that rent on the
side.

### Gap 1: return dates and overdue follow-up per piece

**Problem:** prom gowns, tuxes and costumes go out for a weekend and don't all come back. Shops track due dates on
cards or in their heads and chase by phone.

**Evidence:**

- A Massachusetts prom gown rental owner had "Between 40 and 60" dresses she struggled to get back; she says "I totally
  understand that I don't have a late fee"
  ([CBS Boston](https://www.cbsnews.com/boston/news/miss-louise-prom-closet-gown-rental-shop-julie-lovell-dresses-bridgewater/),
  2024-02-20). Her fix: cards on file, a letter after two weeks, late fees.
- A community theatre costume shop files rental slips by return date, and "Each costume has a store label sewn into it"
  ([Upstage Review](https://www.upstagereview.org/post/rental-procedures), 2020-11-27).
- Reservety sells "Automatic late-return fee tracking", with the per-day fee still "In beta testing"
  ([Reservety costume](https://reservety.com/solutions/costume-rental-software.html)). A vendor page.

One owner clearly in pain (news story), one practice page and one vendor. Critic cap: evidence 4.

**What they use today:** index cards and slips filed by date, texts and calls, cards on file; Reservety or Booqable at
larger shops.

**Willingness to pay:** low for the smallest shops (the gown shop is a prom closet), and new Shopify apps start at
$4.99. Critic band: 2–3.

**New entrants**

- **Count: 4 since 2024-12, so the gap is filling.**
  - [The Dress Rental App](https://apps.shopify.com/dress-rental-app) (2026-07-13, company): tracks returns.
  - [Rentshelf](https://apps.shopify.com/rentshelf-product-rentals) (2026-05-11, company): general rentals.
  - [Dress rental business management](https://github.com/moyshiginzburg/dress-rental-business-management)
    (2026-02-21, individual, for one dress rental and sewing business).
  - [dress-rent](https://github.com/danielmenachem/dress-rent) (2026-10-09, individual).
- **Who built them:** two small companies on Shopify and two individuals; one build replaces a shop's own Google
  Sheets.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "costume rental" (118, mostly identical student repos and shop sites),
    "dress rental inventory" (11, 2 for real shops), "tuxedo rental" (4, no README or student work).
  - Product Hunt and Indie Hackers by web search: nothing for this buyer.
  - Alternatives: the [Guideflow roundup](https://www.guideflow.com/blog/costume-rental-software) (2026-07-23) lists
    Rentman, Square, Odoo, Zoho Inventory, Sortly and others; mostly general inventory tools.
  - Shopify App Store: The Dress Rental App, Rentshelf. App Store: "Tonights Dress" found, not read. Google Play: not
    searched separately.
  - Forums for "spreadsheet" and AI builder names: the dress-rental repo above names Google Sheets; no "I built" post
    found.

**Revenue potential**

- **Niche buyers:** about 1,035 (IBISWorld via Guideflow).
- **Share with this problem:** 60%, a guess: shops that rent rather than only sell. App buyers: 621.
- **Price:** $10 a month, a guess between the new Shopify apps ($4.99–24.99) and Reservety ($59).

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 3 | $30 | $360 |
| Medium | 2% | 12 | $120 | $1,440 |
| High | 5% | 31 | $310 | $3,720 |

### Gap 2: size-by-date availability per piece

**Problem:** the same costume or tux comes in many sizes, each out on different dates. Shops need to know which size
is free for a date before they promise it.

**Evidence:**

- Reservety: "Costumes by style and size, each counted on its own," each with its own calendar
  ([Reservety costume](https://reservety.com/solutions/costume-rental-software.html)). A vendor.
- In 1997 a Spokane costume shop owner wanted bar codes but "its not cost effective to rewrite the computer program"
  ([Spokane Journal](https://www.spokanejournal.com/local-news/costume-shop-suits-needs), 1997-02-26). Too old to show
  today's need.

No current operator voice. Critic cap: evidence 2.

**What they use today:** Reservety, Booqable, BridalLive, paper.

**Willingness to pay:** covered by $29–59 tools built for this job. Critic band: 1–2.

**New entrants**

- **Count: 4 since 2024-12, the same four as gap 1**: each tracks availability per garment.
- **Who built them:** as for gap 1.
- **Searched:** as for gap 1.

**Revenue potential**

- **Niche buyers:** about 1,035.
- **Share with this problem:** 50%, a guess: shops with sized stock. App buyers: 517.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 2 | $30 | $360 |
| Medium | 2% | 10 | $150 | $1,800 |
| High | 5% | 25 | $375 | $4,500 |

The high case is unlikely: a built-for-this tool costs $59 and four new ones appeared this year.

### Gap 3: wedding and prom party fittings by person

**Problem:** a groom's party of six orders matching tuxes; each person is measured somewhere else, and the shop must
collect sizes, pickups and returns by person.

**Evidence:**

- BridalLive sells a Tuxedo Rentals add-on at $99 a month ([pricing](https://bridallive.com/pricing.html)). Its help
  article on tux rentals refused reading (403).
- Nothing else found. No operator voice.

Critic cap: evidence 1–2.

**What they use today:** tux supplier systems and BridalLive (per BridalLive's own pages).

**Willingness to pay:** shops pay $99 for the add-on, but the evidence that small shops lack this is none. Critic
band: 3.

**New entrants**

- **Count: 0 since 2024-12.**
- **Who built them:** none found.
- **Searched:** as for gap 1, plus GitHub "tuxedo rental" (4 repos, none for party fittings).

**Revenue potential**

- **Niche buyers:** about 1,035.
- **Share with this problem:** 30%, a guess: formalwear rather than costume shops. App buyers: 310.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 1 | $15 | $180 |
| Medium | 2% | 6 | $90 | $1,080 |
| High | 5% | 15 | $225 | $2,700 |

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://reservety.com/solutions/costume-rental-software.html | vendor page | yes | no |
| https://reservety.com/pricing | vendor page | yes | no |
| https://www.bridallive.com/rentals | vendor page | yes | no |
| https://bridallive.com/pricing.html | vendor page | yes | no |
| https://help.bridallive.com/hc/en-us/articles/360022656252-Tuxedo-Rentals | vendor help | no | yes (403) |
| https://intemposoftware.com/industries/costume-prop-rental-software | vendor page | yes | no |
| https://booqable.com/industries/clothing-rental-software/ | vendor page | yes | no |
| https://booqable.com/pricing | vendor page | yes | no |
| https://www.bookthatapp.com/solutions/dress-rental-software | vendor page | no | yes (404) |
| https://www.cbsnews.com/boston/news/miss-louise-prom-closet-gown-rental-shop-julie-lovell-dresses-bridgewater/ | news | yes | no |
| https://data.mewayz.com/industry/532281 | market data | no | yes (403) |
| https://www.ibisworld.com/united-states/number-of-businesses/formal-wear-costume-rental/1369 | market data | no | yes (empty page) |
| https://www.upstagereview.org/post/rental-procedures | blog (theatre) | yes | no |
| https://chainstoreage.com/technology/csa-exclusive-bootique-makes-sure-its-rental-process-isnt-a-scary-one | trade press | no | yes (403) |
| https://www.spokanejournal.com/local-news/costume-shop-suits-needs | news (1997) | yes | no |
| https://costumers.org/q-a-meet-brandon-lilly-new-nca-board-member-owner-of-the-lif | association | no (no tracking) | no |
| https://www.costumers.org/ | association | yes | no |
| https://www.twicecommerce.com/rent/costumes | vendor page | yes | no |
| https://www.guideflow.com/blog/costume-rental-software | vendor blog | yes | no |
| https://ezo.io/ezrentout/case-studies/pickle-props-shop/ | vendor case study | no (props) | no |
| https://apps.shopify.com/dress-rental-app | app listing | yes | no |
| https://apps.shopify.com/rentshelf-product-rentals | app listing | yes | no |

**Totals:** 22 URLs; 15 gave evidence, 2 loaded without evidence, 5 refused or failed. GitHub was searched through its
API, repos created since 2024-12-01.

**Bias note:** the only current owner voice is one prom-closet owner in a news story. Costume shop owners' groups and
the NCA's member pages weren't reachable, and Reddit wasn't read. The buyer count is second-hand.

## 5. Reach notes

- **National Costumers Association:** a "Find a Costume Shop" directory and featured member stores (Chicago Costume,
  Arlene's Costumes, Eastern Costume and others); no member count shown.
- **Formalwear:** shops are mostly listed on wedding directories and tux suppliers' dealer lists (not read).
- **Season:** costume rental peaks in October and formalwear in prom and wedding season, so a test should avoid both.
- **Ten in a week?** Probably, from the NCA directory and shops' own sites. Zach contacts them himself.

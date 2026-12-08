# Horse boarding stables: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter applies: billing a boarder is between the barn and its customer, not
money between users, and nothing needs a lawyer. The farrier research (`farriers.md`) covers a neighboring buyer.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | Barns and individuals build their own barn apps: since 2025 GitHub has a feed-room board for one ranch, a private owner-updates app for one boarding barn, a barn team's feed and task app, an iOS barn app with accounting, and several more. Stables (founded 2026) is free. | [dreamscape-carehub](https://github.com/KarlT-maker/dreamscape-carehub), [rebel-woods-updates](https://github.com/dustinfudge/rebel-woods-updates), [Stables](https://sourceforge.net/software/product/Stables/) |
| Funded software | 2 | Many barn tools bill extras: BarnOps Command ($99) lists "Service charges (blanketing, fly spray, trailer storage, etc.)", BarnManager Pro ($70) has quick-add and split charges, Horsebills ($34.99–84.99) has line-item templates, and cheaper tools exist (Stable Secretary from $8). | [BarnOps](https://barnops.com/pricing), [BarnManager](https://www.barnmanager.com/pricing), [Horsebills](https://www.horsebills.com/), [Guideflow list](https://www.guideflow.com/blog/equine-management-software) |
| Buyers pay | 4 | Barn software sells at $35–99 a month across several vendors, and a 2025 survey found a mean board of $446 a month per horse. No review site could be read to confirm what owners pay. | [BarnManager](https://www.barnmanager.com/pricing), [Survey](https://pmc.ncbi.nlm.nih.gov/articles/PMC12400024) |
| Reach | 3 | No association of boarding barns was found. Barns publish their own sites with rate sheets; USDA counts 370,000 equine-dedicated farms (cited in the survey), but not boarding barns. | [Survey](https://pmc.ncbi.nlm.nih.gov/articles/PMC12400024) |
| Risk | 4 | Owners' contacts, horses' health and medication records and photos are personal data. No legal blocker. | |
| **Total** | **15** | The quick score was 17, so the change is **−2**: builder density (−2) and funded software (−1) came in lower, and pays came in higher (+1). | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [Stables](https://sourceforge.net/software/product/Stables/) (Stables, LLC, listing says "Founded: 2026"): "Starting
  Price: $0/month"; "Work completed flows directly into billing." The listing's feature table contradicts its own
  description on billing.
- Single-barn builds on GitHub since 2025 (see gap 2's Searched list): a ranch's feed-room boards, a boarding barn's
  private owner-updates app, a feed chart and task board for a sport-horse barn, a team feeding-shift app, and a
  "simple barn management app" for barns "under 20 horses".
- EquineM (core free for 1–9 accounts) and Stablebuzz (free Basic plan), per
  [Guideflow's list](https://www.guideflow.com/blog/equine-management-software) (vendor marketing, 2026-08-25).

**Funded industry software** (prices read from pricing pages unless noted):

| Product | Price | Fit |
|---|---|---|
| [BarnOps](https://barnops.com/pricing) | Core $79 a month; Command $99 (adds billing); flat per barn | Care tracking on Core; service charges for extras, board packages and invoices on Command |
| [BarnManager](https://www.barnmanager.com/pricing) | Essentials $40 or $400 a year; Pro $70 or $700 a year | Feed and supplement management on Essentials; invoicing, recurring invoices, quick-add and split charges on Pro |
| [Horsebills](https://www.horsebills.com/) | Vendors $34.99–84.99 a month; owners free | Billing packages and line-item templates; aimed at racing and training businesses |
| Stable Secretary | $8–78.50 a month by horse count | Per Guideflow's list; not checked on the vendor's page |
| equineGenie | One-time $199–499 | Per Guideflow's list; not checked on the vendor's page |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Per-horse extras billing (blanketing, supplements, turnout) | 2+ (filling): Stables, plus single-barn builds with invoicing | $133,200 |
| 2. Feed board and care instructions per horse | 4 (filling): owner and individual builds | $99,900 |
| 3. Updates and messages to each horse's owner | 2 (filling) | $33,240 |

**Niche buyers for all three gaps:** no count of boarding barns was found. A 2025 survey cites USDA's "only 370,000
equine-dedicated farms" ([Survey](https://pmc.ncbi.nlm.nih.gov/articles/PMC12400024)); most keep their own horses.
Use 18,500, a guess: 5% of those farms board other people's horses. USDA's NAHMS demographics PDF, which may give the
boarding share, loaded but its text couldn't be extracted. This input is the weakest in the file and drives every
revenue figure below; the high cases look large for that reason.

### Gap 1: per-horse extras billing (blanketing, supplements, turnout)

**Problem:** barns sell extras per horse on top of board; staff do them daily, and the owner has to remember which
horse got what when the monthly bill goes out.

**Evidence:**

- A Colorado barn prices blanketing at "$5 per blanketing" or $75 a month, and extra turnout per session; boarders
  "text [the manager] to include monthly, recurring services"
  ([The Four Winds](https://fourwinds.squarespace.com/equine-services), date not shown).
- A barn's rate sheet (effective 2024-11-01): field-board blanketing $125 a month; training board "calculated on an
  individual monthly basis" ([Acorn Hill Farm](https://s-hovde-d2zx.squarespace.com/services)).
- A barn lists blanketing, extra grain and medication management as à la carte without prices
  ([Woodbury](https://www.sites.google.com/site/woodburyec/about-woodbury-ec/boarding-services)).
- A bookkeeping guide: "Clearly separate base board from add-ons"
  ([beancount.io](https://beancount.io/blog/2026/07/29/horse-boarding-stable-bookkeeping-guide), author not shown).

These show the practice, not a barn owner calling it a pain. The forum threads where owners describe billing
(Chronicle of the Horse) and Stable Management's article on à la carte billing were refused (403). Evidence caps at 3.

**What they use today:** texts and rate sheets, spreadsheets, QuickBooks, and barn software (BarnOps Command,
BarnManager Pro, Horsebills, Stables).

**Willingness to pay:** shown for the bundle: barns pay $70–99 for software that includes extras billing. Two or more
new entrants. Critic band: 3.

**New entrants**

- **Count: 2 or more since 2024-12, so filling.**
  - [Stables](https://sourceforge.net/software/product/Stables/) (founded 2026, company): free, billing tied to
    logged work.
  - [horse-boarding-stable](https://github.com/imranbru99/horse-boarding-stable) (2026-11-28, individual): a Laravel
    platform for one boarding stable with invoices and payments.
  - [BarnHub](https://github.com/atomantic/BarnHub) (2026-03-13, individual): an iOS barn app tracking horses,
    clients and accounting.
- **Who built them:** a new company and individual developers; one build is for a named stable.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "horse boarding" (13, mostly single-barn websites, plus the two apps
    above), "barn management" (20, horse barn apps and unrelated farm games), "horse barn" (16), "stable management
    horse" (21, several barn apps and many horse games), "equine management" (12), "boarding barn" (1, a barn
    directory with 543 barns in 19 states).
  - Product Hunt and Indie Hackers by web search: nothing for boarding barns.
  - Vendor lists: Guideflow's 2026 list (Stables, BarnManager, Stable Secretary, Stablebuzz, equineGenie, EquineM,
    Hippovibe). Capterra's HayNet and Stables pages were refused.
  - App Store and Google Play by web search: BarnManager's free apps; nothing new for extras billing.
  - Forums for "spreadsheet": Chronicle of the Horse threads were found but refused (403), so not cited.

**Revenue potential**

- **Niche buyers:** 18,500 boarding barns, a guess (see above).
- **Share with this problem:** 40%, a guess. It rests on rate sheets that price extras separately; many barns fold
  extras into full board (73% of surveyed facilities offer mainly full board). App buyers: 7,400.
- **Price:** $30 a month, a guess below BarnManager Pro ($70) and BarnOps Command ($99) for extras billing alone.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 37 | $1,110 | $13,320 |
| Medium | 2% | 148 | $4,440 | $53,280 |
| High | 5% | 370 | $11,100 | $133,200 |

The high case is unlikely: the buyer count is a guess, evidence is capped at 3, and a free entrant (Stables) does the
same job.

### Gap 2: feed board and care instructions per horse

**Problem:** each horse has its own grain, hay, supplements and medications, and they change; staff need one current
chart in the feed room, and owners need to know it was done.

**Evidence:**

- A barn's full care includes "daily supplement administration" and medication management as an extra
  ([Woodbury](https://www.sites.google.com/site/woodburyec/about-woodbury-ec/boarding-services)).
- One ranch's own app: add "feed/mash, supplements or medication instructions with a start date"
  ([dreamscape-carehub](https://github.com/KarlT-maker/dreamscape-carehub), 2026-09-10).
- A sport-horse barn's app: a "Scannable list of all horses with AM/PM grain, hay type, supplements"
  ([Imperial-Sporthorses](https://github.com/davidaoliver/Imperial-Sporthorses), 2026-02-20).

Barns building it for themselves is a sign of need, but nobody describes the pain in words. Evidence caps at 3.

**What they use today:** whiteboards and feed charts, BarnManager Essentials' feed and supplement management, BarnOps'
feeding rounds, and the owner builds above.

**Willingness to pay:** low for this alone: it is included in BarnManager's $40 tier, and barns build it for free.
Four new entrants. Critic band: 1–2.

**New entrants**

- **Count: 4 since 2024-12, so filling.**
  - [dreamscape-carehub](https://github.com/KarlT-maker/dreamscape-carehub) (2026-09-10): feed-room boards for one
    named ranch.
  - [Imperial-Sporthorses](https://github.com/davidaoliver/Imperial-Sporthorses) (2026-02-20): feed chart,
    inventory and task board for one barn.
  - [petercare](https://github.com/NettaIsraely/petercare) (2026-06-05): shared feeding shifts and treatments for a
    stable team.
  - [BarnHub](https://github.com/atomantic/BarnHub) (2026-03-13): feeding schedules per horse.
- **Who built them:** barns building their own (two named barns) and individual developers.
- **Searched:** GitHub since 2024-12-01 ("horse barn", "barn management", "stable management horse", "feed chart
  horse" (0)); Product Hunt and Indie Hackers by web search (none); vendor pages above.

**Revenue potential**

- **Niche buyers:** 18,500 boarding barns, a guess.
- **Share with this problem:** 60%, a guess: every full-care barn feeds to a chart. App buyers: 11,100.
- **Price:** $15 a month, a guess below BarnManager Essentials ($40), which includes it.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 55 | $825 | $9,900 |
| Medium | 2% | 222 | $3,330 | $39,960 |
| High | 5% | 555 | $8,325 | $99,900 |

The high case is unlikely: barns already build this for free, and the buyer count is a guess.

### Gap 3: updates and messages to each horse's owner

**Problem:** owners who aren't at the barn want to know their horse ate, went out and is sound; the manager answers
the same texts from every owner.

**Evidence:**

- A barn's own app for "Private horse boarding updates, care information, and owner conversations"
  ([rebel-woods-updates](https://github.com/dustinfudge/rebel-woods-updates), 2026-09-02); staff dashboards show
  days since the last message to each owner.
- Another build for one stable: "client messaging hub"
  ([horse-boarding-stable](https://github.com/imranbru99/horse-boarding-stable), 2026-11-28).
- A barn asks boarders to text the manager to add services ([The Four Winds](https://fourwinds.squarespace.com/equine-services)).

Builder interest only; no owner or manager voice was read. Evidence caps at 3.

**What they use today:** texting and group chats, Stables' client portal, BarnManager's apps.

**Willingness to pay:** weak: texting is free. Critic band: 2.

**New entrants**

- **Count: 2 since 2024-12, so filling.** rebel-woods-updates (a barn's own) and horse-boarding-stable (individual).
- **Who built them:** one barn for itself, one individual developer.
- **Searched:** GitHub since 2024-12-01 ("horse boarding", 13); Product Hunt and Indie Hackers by web search (none);
  App Store by web search (none for barn-to-owner updates).

**Revenue potential**

- **Niche buyers:** 18,500 boarding barns, a guess.
- **Share with this problem:** 30%, a guess: barns with owners who rarely visit. App buyers: 5,550.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 27 | $270 | $3,240 |
| Medium | 2% | 111 | $1,110 | $13,320 |
| High | 5% | 277 | $2,770 | $33,240 |

The high case is unlikely: texting does the job for free.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://barnops.com/pricing | vendor page | yes | no |
| https://www.barnmanager.com/pricing | vendor page | yes | no |
| https://www.horsebills.com/ | vendor page | yes | no |
| https://horsebills.com/category/feature-spotlight/feed/ | vendor blog | yes | no |
| https://sourceforge.net/software/product/Stables/ | vendor listing | yes | no |
| https://stables.app | vendor page | no | yes (connection refused) |
| https://www.capterra.com/p/10038522/HayNet/ | review site | no | yes (403) |
| https://www.guideflow.com/blog/equine-management-software | vendor blog | yes | no |
| https://beancount.io/blog/2026/07/29/horse-boarding-stable-bookkeeping-guide | blog (bookkeeping) | yes | no |
| https://horsenetwork.com/2023/01/how-to-monitor-your-businesss-financial-health-with-barnmanager-pro/ | sponsored article | no (no operator voice) | no |
| https://fourwinds.squarespace.com/equine-services | barn page | yes | no |
| https://s-hovde-d2zx.squarespace.com/services | barn page | yes | no |
| https://www.sites.google.com/site/woodburyec/about-woodbury-ec/boarding-services | barn page | yes | no |
| https://forum.chronofhorse.com/t/thought-experiment-boarders-would-you-pay-by-the-service/799252?page=15 | forum | no | yes (403) |
| https://forum.chronofhorse.com/t/barn-fees-trainer-fees-for-extras/432543 | forum | no | yes (403) |
| https://forum.chronofhorse.com/t/owners-who-offer-boarding-what-is-your-expense-breakdown/771984 | forum | no | yes (403) |
| https://stablemanagement.com/?p=7710 | trade article | no | yes (403) |
| https://equisearch.com/articles/successful-horse-boarding-your-barn/ | trade article | no | yes (403) |
| https://pmc.ncbi.nlm.nih.gov/articles/PMC12400024 | research survey | yes | no |
| https://bmcvetres.biomedcentral.com/articles/10.1186/s12917-017-1103-7 | research | no | yes (login redirect) |
| https://www.aphis.usda.gov/sites/default/files/equine15_is_demographics.pdf | government survey | no (text not extracted) | no |
| https://www.ibisworld.com/united-states/number-of-businesses/horse-training-services/6498/ | market data | no (empty page) | no |

**Totals:** 22 URLs; 12 gave evidence, 3 loaded without evidence, 7 refused or failed. By type: 8 vendor pages and
listings, 3 barn pages, 3 forums (refused), 2 trade articles (refused), 1 sponsored article, 1 bookkeeping blog,
2 research papers (1 refused), 1 government survey, 1 market-data page, 1 review site (refused). GitHub repos were
read through the GitHub API (READMEs of the repos named above).

**Bias note:** no barn owner's own words about billing were read: the Chronicle of the Horse forum and Stable
Management refused automated reading, and Reddit wasn't read. The evidence is rate sheets, vendor pages and barns'
own code.

## 5. Reach notes

- **No national association** for boarding barns was found. Barns publish websites with rate sheets, and a GitHub
  barn directory lists 543 barns in 19 states ([barnbook](https://github.com/bex1021/barnbook), 2026-02-17).
- **Extension and survey channels:** the 2025 board-price survey reached 112 facility owners through Extension and
  social media ([Survey](https://pmc.ncbi.nlm.nih.gov/articles/PMC12400024)).
- **Neighboring buyers:** farriers (see `farriers.md`) and riding lesson barns visit the same barns.
- **Ten in a week?** Yes. Barns publish phone numbers and rate sheets, and cluster around horse areas. Zach contacts
  them himself.

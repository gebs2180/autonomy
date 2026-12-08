# Classic car restorers: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter applies: nothing here needs a lawyer or moves money between users, and
nothing values cars. One flag: Iowa's top court applied the state's auto repair law to a restoration shop (gap 2).

The buyer is mostly the hobby restorer working on their own car; gap 2 looks at restoration shops instead.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 1 | The quick score's gap is crowded: at least five App Store apps for project-car parts and costs carry 2026 or late-2025 dates, GitHub has several restoration and build trackers created in 2026, and forum members have shared free cost spreadsheets since 2005. | [BuildSheet](https://apps.apple.com/us/app/id6758694985), [Torq Vault](https://apps.apple.com/app/id6759394298), [Restoration-Tracker](https://github.com/clyde117/Restoration-Tracker), [CorvetteForum](https://www.corvetteforum.com/forums/c3-general/2806803-restorations-spreadsheet-version-1-1-released.html) |
| Funded software | 4 | No funded company was found in the hobby restorer's log; the apps are from individuals and small LLCs. Shop software for restorations exists (My Shop Assist and Rodify at $199 and up). | [My Shop Assist](https://www.myshopassist.com/pricing), [Rodify](https://sourceforge.net/software/product/Rodify/) |
| Buyers pay | 2 | Hobbyists pay a few dollars at most: BuildSheet Pro $29.99 a year, Trackara $24.99 a year, The Pit Log $1.99. A forum poll counted Excel 10, nothing 2, "cardboard and magic marker" 1. | [BuildSheet](https://apps.apple.com/us/app/id6758694985), [Trackara](https://apps.apple.com/us/app/trackara/id6483934607), [ClassicOldsmobile](https://classicoldsmobile.com/forums/major-builds-projects-72/software-your-car-projects-174077/?nojs=1) |
| Reach | 3 | AACA has "over 350 active Regions and Chapters nationwide"; marque forums and car shows cluster hobbyists. No member count could be read. | [AACA](https://www.aaca.org/) |
| Risk | 5 | Car records, receipts and photos; little personal data. The shop gap touches state auto repair law (flagged there). | [Sports Car Market](https://www.sportscarmarket.com/columns/legal-files/the-collision-of-auto-repair-lawsand-restorations) |
| **Total** | **15** | The quick score was 18, so the change is **−3**: builder density came in three points lower. The other four factors match the quick score. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- Forum spreadsheets: a C3 Corvette owner's free restoration cost spreadsheet (2011, updated to v1.2), a Z-car owner's
  parts-and-cost sheet (2005) ([CorvetteForum](https://www.corvetteforum.com/forums/c3-general/2806803-restorations-spreadsheet-version-1-1-released.html),
  [Classic Z Car Club](https://www.classiczcars.com/forums/topic/17680-restoration-spreadsheets)).
- Manila, a free browser app with a file per vehicle, dated notes, part numbers and photos, praised by an automotive
  editor in 2025 ([The Drive](https://www.thedrive.com/news/this-free-app-is-a-godsend-for-anyone-with-a-project-car)).
- Free tiers of the apps below, and free self-hosted GitHub builds (gap 1's Searched list).

**Paid apps and software** (prices read from App Store listings and pricing pages):

| Product | Price | Fit |
|---|---|---|
| [BuildSheet](https://apps.apple.com/us/app/id6758694985) | Free; Pro $4.99 a month or $29.99 a year | "scan receipts, log mods, expenses"; 52 ratings (4.9); individual, © 2026 |
| [Torq Vault](https://apps.apple.com/app/id6759394298) | Free; Pro $9.99 a month, $59.99 a year, $179.99 lifetime | Parts with numbers, prices, install dates; cost summary; individual, © 2026 |
| [Classic Auto Journal](https://apps.apple.com/us/app/classic-auto-journal/id6759112966) | Free; Pro $49.99 once | "Attach receipts and photos"; budgets, labor hours; small LLC, © 2026 |
| [Trackara](https://apps.apple.com/us/app/trackara/id6483934607) | Free; $2.99 a month or $24.99 a year (listing and description disagree) | Budgets, tasks, inventory; 1.0 on 2024-07-11; small LLC |
| [Tinker Tracker](https://apps.apple.com/app/tinker-tracker/id6740008900) | Free | "Parts and Expenses Management"; earliest visible version 2025-01-09; small LLC |
| [The Pit Log](https://apps.apple.com/app/id6761210335) | $1.99 | Parts cabinet and service costs; individual, © 2026 |
| [My Shop Assist](https://www.myshopassist.com/pricing) | $199 a month or $1,999 a year | For shops: progress billing, photos, customer portal |
| [Rodify](https://sourceforge.net/software/product/Rodify/) | $199 or $249 a month | For shops: milestone invoices, portal with progress photos; founded 2026 |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Parts and receipts log per restoration (hobbyist) | 9+ (filling): App Store apps and GitHub trackers | $15,000 |
| 2. Shop progress updates and itemized time-and-materials billing | 1 (Rodify) | $35,280 |
| 3. Restoration history file to hand to the next owner | 2 (filling) | $9,000 |

**Niche buyers:** no count of hobby restorers or restoration shops could be read. AACA's member counter didn't render;
it lists "over 350 active Regions and Chapters". Gaps 1 and 3 use 10,000 active hobby restorers, a guess resting on
AACA's chapter count and the many one-make clubs. Gap 2 uses 2,000 restoration shops, a guess. Both are the weakest
inputs here.

### Gap 1: parts and receipts log per restoration (hobbyist)

**Problem:** a restoration runs for years across dozens of vendors; owners lose track of what each part cost, where it
came from and what the car has in it.

**Evidence:**

- An automotive editor with nine old vehicles, 2025-08-19: "keeping all my receipts in big binders dedicated to each
  car" ([The Drive](https://www.thedrive.com/news/this-free-app-is-a-godsend-for-anyone-with-a-project-car)).
- A Corvette owner, 2011-03-31: "I've saved all the receipts and will go back and input the figures"
  ([CorvetteForum](https://www.corvetteforum.com/forums/c3-general/2806803-restorations-spreadsheet-version-1-1-released.html)).
- An Oldsmobile forum poll, 2023-08-18: Excel 10, nothing 2, cardboard 1. Another member: "I don't keep track of
  expenses because it would be too discouraging"
  ([ClassicOldsmobile](https://classicoldsmobile.com/forums/major-builds-projects-72/software-your-car-projects-174077/?nojs=1)).
- A Z-car owner, 2005: "Seems to help out quite a bit for tracking purposes." Another: "I really don't know if I want
  to know." ([Classic Z Car Club](https://www.classiczcars.com/forums/topic/17680-restoration-spreadsheets)).

Four independent outlets with hobbyists describing the job, two of them asking for or sharing a tool. But several
owners say they'd rather not know the total. The critic would score evidence at 5–6.

**What they use today:** Excel and Google Sheets, binders and sheet protectors, phone scanning apps, Manila, and the
paid apps above.

**Willingness to pay:** low. Excel and free spreadsheets dominate, and the paid apps cost $2–10 a month. Nine or more
new entrants. Critic band: 1–2.

**New entrants**

- **Count: 9 or more since 2024-12, so filling.**
  - App Store: BuildSheet (© 2026, individual), Torq Vault (© 2026, individual), Classic Auto Journal (© 2026, small
    LLC), The Pit Log (© 2026, individual), Tinker Tracker (earliest visible version 2025-01-09, small LLC).
  - GitHub: [Restoration-Tracker](https://github.com/clyde117/Restoration-Tracker) (2026-07-24),
    [automobile_restoration_tracker](https://github.com/dstolee/automobile_restoration_tracker) (2026-07-23),
    [project-sixty-eight](https://github.com/16-Bitz-Studios/project-sixty-eight) (2026-11-16, a 1968 C10 restoration
    tracker), [Dream-Build-Drive](https://github.com/Bbeierle12/Dream-Build-Drive) (2026-03-03, parts tracking and
    kanban), [car-build-planner](https://github.com/misscheckengine/car-build-planner) (2026-07-27), and more build
    and mod trackers (modlog, car-mod-planner, chudbox, Vehicle-Tracker, gearman).
- **Who built them:** individual developers and small LLCs, several plainly for their own car (a 1968 C10 tracker;
  a repo for "Progress of my car restorations"). Hobbyists building their own is the norm here.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "restoration tracker" (260, mostly unrelated image restoration; 3 car
    restoration trackers), "car build tracker" (69, several build and cost trackers), "build log car" (21), "garage
    parts tracker" (22, home garage and shop tools), "car restoration" (72, mostly shop websites), "classic car" (494,
    mostly sites and games).
  - Product Hunt and Indie Hackers by web search: nothing beyond the apps above.
  - Vendor comparison pages: listicles of auto restoration software (Gitnux, ZipDo) name shop software, not hobby
    logs; not read.
  - App Store: the apps above; RetroBook, Resto-Rat and My Car Project listings returned 404.
  - Forums for "spreadsheet": CorvetteForum, Classic Z Car Club and ClassicOldsmobile above. Stovebolt, First Gen
    Firebird, Forbidden Mopar and Hagerty's comments refused (403). A Gumroad restoration logbook template loaded with
    no price shown.

**Revenue potential**

- **Niche buyers:** 10,000 hobby restorers, a guess (see above).
- **Share with this problem:** 50%, a guess: most track parts somehow (the Oldsmobile poll), some refuse to. App
  buyers: 5,000.
- **Price:** $5 a month, about BuildSheet Pro's monthly price.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 25 | $125 | $1,500 |
| Medium | 2% | 100 | $500 | $6,000 |
| High | 5% | 250 | $1,250 | $15,000 |

The high case is unlikely: nine or more apps and free spreadsheets already serve this job.

### Gap 2: shop progress updates and itemized time-and-materials billing

**Problem:** restoration shops bill long builds by the hour; owners far away get monthly invoices with little detail,
and disputes over hours and totals end up in court.

**Evidence:**

- An attorney-columnist, 2022-08-09: an Iowa shop billed time and materials at $65 an hour with no written estimate;
  after the owners asked for an itemization, a $25,000 invoice followed, and the state's top court applied Iowa's auto
  repair law ([Sports Car Market](https://www.sportscarmarket.com/columns/legal-files/the-collision-of-auto-repair-lawsand-restorations)).
- A podcast host on a restoration billing fraud case, 2023-02-02: "make sure you're managing your restorations
  properly", with "constant updates"
  ([The Expert Podcast](https://theexpertpodcast.transistor.fm/episodes/classic-car-restoration-billing-fraud/transcript)).
- Shop software sells the fix: "Progress billing by date range, manual or automatic" and a portal "for status and
  photos" ([My Shop Assist](https://www.myshopassist.com/verticals/restoration-hot-rods)).

The pain is the car owner's, told by a lawyer and a podcast host; no shop owner was read asking for a tool. Evidence
3–4.

**What they use today:** general shop software (Tekmetric, Shop-Ware, by search), My Shop Assist and Rodify,
QuickBooks invoices, texted photos.

**Willingness to pay:** shops pay $199–249 a month for restoration-specific software, so a narrower tool has room
below. One new entrant. Critic band: 4–5.

**Legal flag, for Zach:** Iowa's top court held the auto repair law covered a restoration (per the column). The tool
wouldn't need a lawyer, but written estimates and itemized invoices may be required by state repair laws, which a
tool should support rather than work around.

**New entrants**

- **Count: 1 since 2024-12.** [Rodify](https://sourceforge.net/software/product/Rodify/) (Rodify LLC, founded 2026):
  milestone invoices and a customer portal with progress photos. Not filling by the two-entrant rule.
- **Who built them:** a new company.
- **Searched:** GitHub since 2024-12-01 ("car restoration", 72: shop websites, one "autorestoration" product with no
  README; "garage parts tracker", 22: general garage systems); Product Hunt and Indie Hackers by web search (none);
  software listicles naming restoration shop tools (Rodify, My Shop Assist, Tekmetric, R.O. Writer; listicles not
  read); App Store (none for restoration shops).

**Revenue potential**

- **Niche buyers:** 2,000 restoration shops, a guess.
- **Share with this problem:** 60%, a guess: shops that bill long builds by the hour. App buyers: 1,200.
- **Price:** $49 a month, a guess well below My Shop Assist and Rodify ($199).

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 6 | $294 | $3,528 |
| Medium | 2% | 24 | $1,176 | $14,112 |
| High | 5% | 60 | $2,940 | $35,280 |

The high case rests on a guessed shop count; no shop owner's voice was read.

### Gap 3: restoration history file to hand to the next owner

**Problem:** when a restored car is sold or judged, the work done, parts used and photos of the process are the
car's story; they live in binders and phone photos.

**Evidence:**

- The editor's binders per car and a searchable file per vehicle in Manila
  ([The Drive](https://www.thedrive.com/news/this-free-app-is-a-godsend-for-anyone-with-a-project-car)).
- An app selling "CATALOG PARTS WITH FULL LINEAGE" ([Torq Vault](https://apps.apple.com/app/id6759394298)).

A practice and a vendor's pitch; nobody calls it a pain. Evidence caps at 3.

**What they use today:** binders, photo albums, Manila, the apps in gap 1.

**Willingness to pay:** weak; the gap 1 apps include it. Critic band: 1–2.

**New entrants**

- **Count: 2 since 2024-12, so filling.** Torq Vault (© 2026) and Classic Auto Journal (© 2026) both keep photos and
  receipts per car; Manila's launch date wasn't shown.
- **Who built them:** an individual and a small LLC.
- **Searched:** the same GitHub, App Store and forum searches as gap 1; nothing built only for handing a history to a
  buyer.

**Revenue potential**

- **Niche buyers:** 10,000 hobby restorers, a guess.
- **Share with this problem:** 30%, a guess: restorers who plan to sell or show. App buyers: 3,000.
- **Price:** $5 a month, a guess matching gap 1.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 15 | $75 | $900 |
| Medium | 2% | 60 | $300 | $3,600 |
| High | 5% | 150 | $750 | $9,000 |

The high case is unlikely: gap 1's apps already keep this record.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.thedrive.com/news/this-free-app-is-a-godsend-for-anyone-with-a-project-car | news | yes | no |
| https://www.corvetteforum.com/forums/c3-general/2806803-restorations-spreadsheet-version-1-1-released.html | forum | yes | no |
| https://www.classiczcars.com/forums/topic/17680-restoration-spreadsheets | forum | yes | no |
| https://classicoldsmobile.com/forums/major-builds-projects-72/software-your-car-projects-174077/?nojs=1 | forum | yes | no |
| https://www.stovebolt.com/ubbthreads/ubbthreads.php/topics/584463/shmoo | forum | no | yes (403) |
| https://www.stovebolt.com/ubbthreads/ubbthreads.php/topics/1504843/cmayna | forum | no | yes (403) |
| https://firstgenfirebird.org/forums/ubbthreads.php/topics/8305.html | forum | no | yes (403) |
| https://www.forbbodiesonly.com/moparforum/threads/restoration-project-management-anyone-have-a-excel-or-pm-tool-to-share.48303 | forum | no | yes (403) |
| https://hagerty.com/media/opinion/mechanical-sympathy/car-people-are-lying-to-you-about-their-budgets-and-i-have-the-receipts/comment-page-3 | magazine | no | yes (403) |
| https://spreadsheetserenity.gumroad.com/l/restorationlog | template shop | no (title only) | no |
| https://www.sportscarmarket.com/columns/legal-files/the-collision-of-auto-repair-lawsand-restorations | magazine (legal column) | yes | no |
| https://theexpertpodcast.transistor.fm/episodes/classic-car-restoration-billing-fraud/transcript | podcast transcript | yes | no |
| https://apps.apple.com/app/tinker-tracker/id6740008900 | app listing | yes | no |
| https://apps.apple.com/app/id6759394298 | app listing | yes | no |
| https://apps.apple.com/us/app/trackara/id6483934607 | app listing | yes | no |
| https://apps.apple.com/us/app/id6758694985 | app listing | yes | no |
| https://apps.apple.com/us/app/classic-auto-journal/id6759112966 | app listing | yes | no |
| https://apps.apple.com/app/id6761210335 | app listing | yes | no |
| https://apps.apple.com/us/app/-/id6483364280 | app listing | no | yes (404) |
| https://apps.apple.com/us/app/resto-rat/id1247642457 | app listing | no | yes (404) |
| https://apps.apple.com/us/app/my-car-project/id6471839182 | app listing | no | yes (404) |
| https://www.myshopassist.com/verticals/restoration-hot-rods | vendor page | yes | no |
| https://www.myshopassist.com/pricing | vendor page | yes | no |
| https://sourceforge.net/software/product/Rodify/ | vendor listing | yes | no |
| https://www.aaca.org/ | club | yes | no |

**Totals:** 25 URLs; 16 gave evidence, 1 loaded without evidence, 8 refused or 404. By type: 9 app listings (3
failed), 7 forums (4 refused), 3 vendor pages, 2 magazines (1 refused), 1 news article, 1 podcast transcript, 1 template
shop, 1 club. GitHub repos were read through the GitHub API (metadata; READMEs where present).

**Bias note:** the forum voices are hobby restorers on marque forums, some from 2005 and 2011; newer threads on
Stovebolt, Firebird and Mopar forums refused automated reading, and Reddit wasn't read. No restoration shop owner was
read; gap 2 rests on a lawyer's column, a podcast and vendors.

## 5. Reach notes

- **AACA:** "over 350 active Regions and Chapters nationwide"; annual dues $45 ([AACA](https://www.aaca.org/)).
- **Marque forums:** CorvetteForum, Classic Z Car Club, ClassicOldsmobile and others host restoration threads with
  shared spreadsheets.
- **Shows and swap meets:** hobbyists gather at regional car shows and swap meets through the season.
- **Ten in a week?** Yes for hobbyists, through club chapters and shows; Zach contacts them himself. Forum posting
  for outreach would need each forum's rules checked first.

# Dance studios: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`.

**Hard filter and data notes:**

- **Children's data.** Every gap here touches dancers who are mostly children: names, classes, body measurements,
  photos of costumes on them. That puts the niche's risk factor at 3 of 5 (on the critic's 1–10 scale, its 5–6 anchor:
  "a data risk (such as children's data) that guardrails reduce but don't remove"). A design that stores measurements against a costume size and a first
  name, with the parent as the account holder, reduces it; COPPA and state rules would need checking before launch,
  which is flagged for Zach, not settled.
- **Money.** Costume fees are paid by parents to the studio. Any app here leaves charging to the studio's own billing
  and never sits in that flow. A used-costume resale board between families would move money between users and is
  excluded.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | Recital and costume tools are a busy GitHub topic since 2025: a costume order form built in Apps Script for a studio's recital, a multi-studio teacher app with costumes and recitals, a show-order optimizer built for one named studio, and at least three more recital running-order builders. | [costume-order-form](https://github.com/dancestudiovanz/costume-order-form), [Dance-Manager](https://github.com/KeithTuttle/Dance-Manager), [show-optimizer](https://github.com/PE3663/show-optimizer), [recital-order](https://github.com/aiyoto-myth/recital-order) |
| Funded software | 1 | The quick score's gap is a stock feature: Jackrabbit picks "costume sizes based on girth measurements from your vendor's sizing chart"; Studio Pro's Robo-Sizer recommends sizes for popular vendors and tracks orders and distribution ($49 flat); Akada includes "sizing and billing for costumes" at $60. | [Jackrabbit costumes](https://www.jackrabbitdance.com/features/list/costume-recital-management/), [Studio Pro](https://gostudiopro.com/dance), [Akada](https://akadasoftware.com/pricing/) |
| Buyers pay | 5 | Studios pay for management software at $49–329 a month, priced by students or flat. | [Studio Pro pricing](https://gostudiopro.com/pricing), [The Studio Director](https://www.thestudiodirector.com/pricing), [Jackrabbit pricing](https://www.jackrabbitclass.com/dance/pricing/) |
| Reach | 4 | IBISWorld: "There is 14,622 Dance Studios in the US businesses as of 2025". Studios have public sites, and Dance Teacher magazine serves owners. The owners' association sites failed to load. | [IBISWorld](https://www.ibisworld.com/united-states/number-of-businesses/dance-studios/5350/), [Dance Teacher](https://dance-teacher.com/) |
| Risk | 3 | Children's names, measurements and photos (see notes above). | |
| **Total** | **15** | The quick score was 18, so the change is **−3**: builder density (−2) and funded software (−1) came in lower. The costume gap is both built into every studio suite read and a common hobby build. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for studios):

- GitHub repos since 2025 (see gaps): a costume order web app on Google Sheets, a multi-studio teacher app with
  costumes and recital logistics, and five recital running-order or checklist builders.
- [recital-order](https://github.com/aiyoto-myth/recital-order): "Free recital running-order builder for dance
  studios" (2026-11-24).
- [Prosody Backstage](https://apps.apple.com/us/app/id1630477102): free App Store app for recital backstage
  assignments and quick changes (company; earliest version shown 2025-12-04, © 2022).
- CostumeManager.com, which a 2012 and a 2014 Dance Teacher article describe as free to studios with parents ordering
  directly, now redirects to an unrelated dancewear shop (not followed).

**Funded industry software** (prices read from pricing pages):

| Product | Price | Costume and recital fit |
|---|---|---|
| [Studio Pro](https://gostudiopro.com/pricing) | $49 / $79 / $165 a month, unlimited students | Robo-Sizer from measurements by class; "Manage costume sales, process payments, track orders, print labels, and handle distribution." Recital lineup and ticketing. |
| [Jackrabbit Dance](https://www.jackrabbitdance.com/features/list/costume-recital-management/) | From $49 a month, tiered by students; Plus from $93 ([pricing](https://www.jackrabbitclass.com/dance/pricing/), a Jackrabbit Class page) | Measurement worksheets, auto-sizing from vendor charts, costume deposits and payments; AI "Recital Order Generator" that flags costume-change conflicts |
| [Akada](https://akadasoftware.com/pricing/) | $60 a month, one flat rate | "sizing and billing for costumes" |
| [The Studio Director](https://www.thestudiodirector.com/pricing) | $65–329 a month by student count ($39–319 with payments) | Studio management; costume features not on the pricing page |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Recital costume sizing and order tracking (the quick score's gap) | 2 (filling), and built into every suite read | $91,980 |
| 2. Recital running order that avoids quick changes | 4 (filling), plus Jackrabbit's AI generator | $61,320 |
| 3. Costume closet: spares and past costumes by size, for lost or late orders | 0 | $21,024 |

The high cases are large only because there are many studios; Gaps 1 and 2 are crowded and the critic would put
willingness to pay at 1–2. Gap 3 is the only one with room, and its evidence is thin. None is a good pick.

**Niche buyers for all three gaps:** IBISWorld: "There is 14,622 Dance Studios in the US businesses as of 2025"
([IBISWorld](https://www.ibisworld.com/united-states/number-of-businesses/dance-studios/5350/), FAQ text; the page's
charts are placeholders). Use 14,622. Not all run a costumed recital.

### Gap 1: recital costume sizing and order tracking

**Problem:** each fall a studio measures every dancer, converts measurements to each costume company's size chart,
orders by a winter deadline, collects fees from parents, and sorts costumes by class when they arrive.

**Evidence:**

- A trade writer quoting owners: "Missing a deadline because you don't have all the measurements means losing money."
  ([Dance Teacher, 2012-11-01](https://dance-teacher.com/costume-ordering-made-easy/)).
- An owner in a 2014 article: "Be sure to have all measurements complete by the end of November."
  ([Dance Teacher, 2014-11-01](https://dance-teacher.com/everything-you-wanted-to-know-about-costumes-but-were-afraid-to-ask/));
  another: "If parents haven't paid, I'll hold the costume."
- A costume vendor: "Remember that there is no universal size measurement."
  ([Dance Teacher, 2018-11-13](https://dance-teacher.com/?p=7859)).
- A parent's viral complaint about costume markup: "they charged her 10 times the cost."
  ([Daily Dot, 2024-05-23](https://dailydot.com/shein-dance-recital-costume-markup)).
- A back-ordered costume and angry parents, with advice to add "Costumes are subject to change" to order forms
  ([Dance Teacher, 2014-12-29](https://dance-teacher.com/?p=3027)).

Two outlets (one magazine across four articles and dates, and a news site) describe the work and its failures.
Owners describe a hard process, but nobody asks for a new tool, and the suites above already sell one. Critic cap:
evidence 4.

**What they use today:** Jackrabbit, Studio Pro, Akada or The Studio Director; spreadsheets ("Create a spreadsheet to
compile all of your information", a costume vendor's blog,
[The Line Up, 2016-09-23](https://blog.thelineup.com/6-tips-for-making-dance-costume-reorders-a-breeze)); Google
Forms and Jotform sizing forms (search results only).

**Willingness to pay:** studios pay, but for suites that include this. A standalone costume tool would compete with a
feature of the $49–60 product the studio already owns. Critic band: 1–2.

**New entrants**

- **Count: 2 since 2024-12, so the gap is filling** (on top of the suites).
  - [costume-order-form](https://github.com/dancestudiovanz/costume-order-form) (repo created 2026-04-21): a Google
    Apps Script costume order app "for dance studio recitals" (README in Japanese), with sibling sign-up, costume
    branching and automatic fee totals into Google Sheets. The account name suggests a studio built it for itself;
    the page doesn't say.
  - [Dance-Manager](https://github.com/KeithTuttle/Dance-Manager) (2026-07-12): "Custom web app for managing dance
    classes across multiple studios", with costumes and recital logistics. The repo holds a `.claude` folder, which
    suggests it was built with Claude Code, though the README doesn't say.
  - Not counted: [an empty repo](https://github.com/sanvigian/dance-costume---recital-package-manager-for-studio)
    named "Dance Costume & Recital Package Manager for Studios" (2026-04-21), and
    [recitalready](https://github.com/bayleebuchanan2/recitalready) (2026-04-07, costume and order pages, no README).
- **Who built them:** individual builders, at least one likely studio-side; funded suites already ship it.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "recital costume" (2), "dance costume" (33: costume shops, rental and
    resale projects, the two above), "dance recital" (14: see Gap 2), "costume order" (54: mostly "costumer" typos
    plus the order form above), "dance studio" (1,016: mostly studio marketing sites).
  - Product Hunt and Indie Hackers by web search: nothing.
  - "Jackrabbit alternatives": Studio Pro, Akada, The Studio Director, CompuDance and DanceBiz (Capterra comparison
    pages, not read).
  - App Store: Prosody Backstage and studios' own branded apps. Google Play: not searched separately.
  - Forums for "spreadsheet" and AI builders: vendor advice to use a spreadsheet; no studio "I built" post read.

**Revenue potential**

- **Niche buyers:** 14,622.
- **Share with this problem:** 70%, a guess: studios that put on a costumed recital (all the owners quoted do).
  App buyers: 10,235.
- **Price:** $15 a month, a guess well below the suites.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 51 | $765 | $9,180 |
| Medium | 2% | 204 | $3,060 | $36,720 |
| High | 5% | 511 | $7,665 | $91,980 |

The high and medium cases are clearly wrong for this app: studios already own this feature in the suite they pay for.

### Gap 2: a recital running order that avoids quick changes

**Problem:** with dozens of dances, the show order must give each dancer time to change costumes between numbers;
owners build it by hand and post it backstage.

**Evidence:**

- Owners' backstage advice: posters of the show order at stage left and right, and "Don't count on parent volunteers"
  ([Dance Teacher, 2015-11-01](https://dance-teacher.com/5-last-minute-recital-mishaps-and-how-to-fix-them/)).
- Jackrabbit's new generator promises to "Catch costume change conflicts early"
  ([Jackrabbit](https://www.jackrabbitdance.com/features/recital-order-generator/)); a seller of a fix, not counted.
- Five independent builders since 2025 built order tools for this exact job (below), one for a named studio.

One owner source; the rest is builders. Critic cap: evidence 3–4.

**What they use today:** paper and spreadsheets; Jackrabbit's generator; Prosody Backstage's quick-change flow.

**Willingness to pay:** low. Free builders exist and the largest suite added the feature. Critic band: 1–2.

**New entrants**

- **Count: 4 since 2024-12, so the gap is filling.**
  - [show-optimizer](https://github.com/PE3663/show-optimizer) (2026-02-05): "Dance recital show optimizer for Pure
    Energy Dance Studio", in Python and Streamlit. Built for one studio.
  - [dance-recital-planner](https://github.com/vaidehig5/dance-recital-planner) (2026-10-01): orders dances "to
    minimize quick changes and back-to-back performances", then builds a timed production schedule. Work in progress.
  - [recital-order](https://github.com/aiyoto-myth/recital-order) (2026-11-24): a free single-page builder.
  - [Jackrabbit's Recital Order Generator](https://www.jackrabbitdance.com/features/recital-order-generator/): AI-built
    order with locked dances; launch date not shown (its image path says 2026/09, not counted as a date).
  - Not counted: [dance-recital-checklist](https://github.com/murdocke/dance-recital-checklist) (2026-04-15, no
    README), [dance-recital-form-2026](https://github.com/4SightProperties/dance-recital-form-2026) (2026-04-18,
    title only), [Prosody Backstage](https://apps.apple.com/us/app/id1630477102) (first release not shown).
- **Who built them:** individual developers, one for a named studio; a funded suite.
- **Searched:** GitHub "dance recital" (14) and "recital costume" (2), since 2024-12-01; Jackrabbit and Studio Pro
  pages; App Store by web search.

**Revenue potential**

- **Niche buyers:** 14,622.
- **Share with this problem:** 70%, a guess: studios with a recital of many numbers. App buyers: 10,235.
- **Price:** $10 a month, a guess; it's used once or twice a year, so a per-show price would fit better.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 51 | $510 | $6,120 |
| Medium | 2% | 204 | $2,040 | $24,480 |
| High | 5% | 511 | $5,110 | $61,320 |

The high case is unlikely: free builders and a suite feature already exist, and the job is seasonal.

### Gap 3: a costume closet for spares and past costumes

**Problem:** costumes get lost, back-ordered or arrive wrong weeks before the show; owners scramble for a
same-size spare from past years or another class.

**Evidence:**

- A shipment ordered in January never came before a June show; remedies included borrowing from last year's classes
  and "costume closets" ([Dance Teacher, 2006-11-01](https://dance-teacher.com/costume-catastrophe/)). An owner
  there: "I have always had parents who are willing to come to the rescue."
- An owner keeps spare accessories in a suitcase; if a loss is found on the day, "the child does not dance in that
  particular routine" ([Dance Teacher, 2017-06-12](https://dance-teacher.com/studio-business-5-costume-complications-resolved/)).
- Owners advise borrowing a same-size costume from a duplicate show
  ([Dance Teacher, 2015-11-01](https://dance-teacher.com/5-last-minute-recital-mishaps-and-how-to-fix-them/)).
- Against it: on a parents' forum, "Re-using costumes for recitals is virtually impossible for a number of reasons."
  ([DISboards, 2011-01](https://www.disboards.com/threads/dance-costume-costs.2638463/page-3)).

One magazine across three dates, plus a dissenting forum post. Critic cap: evidence 3.

**What they use today:** a closet, a suitcase, memory, parents with sewing machines.

**Willingness to pay:** weak; no product for it found. Critic band: 2–3.

**New entrants**

- **Count: 0 since 2024-12.** Found in the GitHub search but not read: a dance costume rental system (2025-03-13)
  and a used dance costume resale app (2026-06-14). A resale board between families is excluded by the hard filter.
- **Who built them:** individual developers.
- **Searched:** GitHub "dance costume" (33) since 2024-12-01; studio suites' costume pages (no closet inventory
  named).

**Revenue potential**

- **Niche buyers:** 14,622.
- **Share with this problem:** 30%, a guess: studios that keep past costumes. App buyers: 4,386.
- **Price:** $8 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 21 | $168 | $2,016 |
| Medium | 2% | 87 | $696 | $8,352 |
| High | 5% | 219 | $1,752 | $21,024 |

This gap can store costumes by size and class without children's names, which would lift risk to about 7.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://dance-teacher.com/costume-ordering-made-easy/ | trade magazine | yes | no |
| https://dance-teacher.com/everything-you-wanted-to-know-about-costumes-but-were-afraid-to-ask/ | trade magazine | yes | no |
| https://dance-teacher.com/?p=2942 | trade magazine | no (duplicate of the above) | no |
| https://dance-teacher.com/costume-call/ | trade magazine | no (not used) | no |
| https://dance-teacher.com/?p=7859 | trade magazine | yes | no |
| https://dance-teacher.com/studio-business-5-costume-complications-resolved/ | trade magazine | yes | no |
| https://dance-teacher.com/costume-catastrophe/ | trade magazine | yes | no |
| https://dance-teacher.com/5-last-minute-recital-mishaps-and-how-to-fix-them/ | trade magazine | yes | no |
| https://dance-teacher.com/?p=4137 | trade magazine | no (duplicate) | no |
| https://dance-teacher.com/?p=3027 | trade magazine | yes | no |
| https://dance-teacher.com/ | trade magazine | yes (reach) | no |
| https://danceteacherdashboard.simplero.com/blog/94351-stay-on-top-of-costume-orders-organize | blog | no | yes (404) |
| https://blog.thelineup.com/6-tips-for-making-dance-costume-reorders-a-breeze | vendor blog | yes | no |
| https://www.thelineup.com/sizing | vendor page | no (sizing only) | no |
| https://sites.google.com/movementonmain.net/recital/home | studio page | no (show-day rules only) | no |
| https://www.justforkix.com/danceclasses/public/upload/provider/forms/COSTUME_ORDERS_AND_SIZING_BGWeAJJ.pdf | studio form | no (text not extractable) | no |
| https://forums.welltrainedmind.com/topic/289058-are-all-dance-studios-like-this | forum | no | yes (403) |
| https://www.disboards.com/threads/dance-costume-costs.2638463/page-3 | forum | yes | no |
| https://dailydot.com/shein-dance-recital-costume-markup | news | yes | no |
| https://www.jackrabbitdance.com/features/list/costume-recital-management/ | vendor page | yes | no |
| https://www.jackrabbitclass.com/dance/pricing/ | vendor page | yes | no |
| https://www.jackrabbitdance.com/features/recital-order-generator/ | vendor page | yes | no |
| https://gostudiopro.com/pricing | vendor page | yes | no |
| https://gostudiopro.com/dance | vendor page | yes | no |
| https://akadasoftware.com/pricing/ | vendor page | yes | no |
| https://www.thestudiodirector.com/pricing | vendor page | yes | no |
| https://www.costumemanager.com/ | vendor page | no | yes (500; http version redirects off-site) |
| https://www.barresafe.com/ | shop page | no (unrelated dancewear shop) | no |
| https://www.ibisworld.com/united-states/number-of-businesses/dance-studios/5350/ | market data | yes | no |
| https://dancestudioowners.org/ | association | no | yes (DNS failure) |
| https://www.dancemasters.org/ | association | no | yes (connection closed) |
| https://help.momence.com/en/articles/9020662-recitals | vendor help page | no | yes (404) |
| https://apps.apple.com/us/app/id1630477102 | app store | yes | no |
| https://github.com/sanvigian/dance-costume---recital-package-manager-for-studio | repo | no (empty) | no |
| https://github.com/KeithTuttle/Dance-Manager | repo | yes | no |
| https://github.com/dancestudiovanz/costume-order-form | repo | yes | no |
| https://github.com/murdocke/dance-recital-checklist | repo | no (no README) | no |
| https://github.com/aiyoto-myth/recital-order | repo | yes | no |
| https://github.com/PE3663/show-optimizer | repo | yes | no |
| https://github.com/bayleebuchanan2/recitalready | repo | no (no README) | no |
| https://github.com/4SightProperties/dance-recital-form-2026 | repo | no (title only) | no |
| https://github.com/vaidehig5/dance-recital-planner | repo | yes | no |

**Totals:** 42 URLs; 25 gave evidence, 11 loaded without evidence, 6 refused or failed. By type: 11 trade-magazine
pages, 11 vendor pages and blogs, 9 repos, 2 forums, 2 associations, 2 studio pages and forms, and 1 each of blog,
news, shop page, market-data page and app store listing.

**New entrants pass, 2026-12-07.** GitHub was searched through its API (repos created since 2024-12-01) and the repos
above read.

**Bias note:** most owner voices come from one trade magazine across 2006–2018; the only recent voices are a parent
(2024) and builders. Studio owners' Facebook groups and Reddit weren't readable. Vendor pages describe what suites
include, not how well it works.

## 5. Reach notes

- **Studios:** 14,622 U.S. businesses (IBISWorld, 2025), with public sites and recital pages.
- **Trade press:** Dance Teacher magazine runs a studio-business section; associations (Dance Masters of America,
  owners' groups) didn't load.
- **Suites' user bases:** studios cluster on Jackrabbit, Studio Pro, Akada and The Studio Director, so a standalone
  tool must fit beside one of them.
- **Ten in a week?** Yes: studios list owners and phone numbers publicly. Zach contacts them himself, avoiding
  recital season (April–June).

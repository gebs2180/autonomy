# Potters and ceramic studios: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`.

The buyer is a community or membership pottery studio: members pay monthly for shelf space and wheel time, and pay
firing fees on top. Solo potters selling their own work are a different buyer and aren't scored here.

**Hard filter note:** studios bill members for firings and dues. That is the studio charging its own customers, not
money between users, but an app built here should only work out the fee and leave charging to the studio's own POS or
payment account, as `quilt-shops.md` does for block-of-the-month clubs.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | Since 2025: Kilnfox (listed 2026-06) and WheelOwl (listed 2026-09) launched for this buyer; Taskade published a free kiln-firing-queue template (2026-11); a developer is building KilnTracker for one studio (2025-10); open-source openglaze adds firing logs. | [Kilnfox](https://alternativeto.net/software/kilnfox/about/), [WheelOwl](https://alternativeto.net/software/wheelowl/about/), [Taskade](https://www.taskade.com/app/kiln-firing-queue-06jyr2am5yox6nmk) |
| Funded software | 2 | Kiln Fire ($199–599 a month, since 2023) bills firing fees from member photos and measurements; Classly, Zenamu and MudBuddy cover memberships and booking. RaftLabs names two more maintained products, KilnSeat and Ceramik. | [Kiln Fire](https://alternativeto.net/software/kiln-fire/about), [Ceramics Now on Kiln Fire](https://www.ceramicsnow.org/news/introducing-kiln-fire-a-new-app-for-pottery-studio-management), [Classly](https://ceramicsnow.org/?p=29210), [RaftLabs](https://www.raftlabs.com/services/pottery-studio-management) |
| Buyers pay | 4 | Studios charge members $255–975 a month and run on paid booking tools (Acuity, SimplyBook.me, Square, Wix, CourseStorm). Studio software is priced $19–599 a month. | [Powerhouse Arts](https://powerhousearts.org/programs/community-ceramics-studio), [Digitalfire survey](https://digitalfire.com/article/studio+management+software+2026+%28booking%29) |
| Reach | 4 | A free directory lists about 303 U.S. studios; studios publish firing pages and fee sheets; NCECA holds an annual conference (Baltimore, March 2027); Ceramic Arts Network publishes for studio owners. | [Pottery Studio Finder](https://potterystudios.pages.dev/about), [NCECA](https://www.nceca.net/) |
| Risk | 4 | Members' names, payment status and photos of their work. The billing guardrail above keeps the lab out of the money flow. | |
| **Total** | **16** | The quick score was 18, so the change is **−2**: builder density (−2) and funded software (−1) came in lower, and pays came in higher (+1). The quick score's gap is the one new tools are aimed at. | |

## 2. Who already builds here

**Free, indie or open-source tools:**

- [Kiln Firing Queue](https://www.taskade.com/app/kiln-firing-queue-06jyr2am5yox6nmk) (Taskade template, published
  2026-11-12): free to clone. Members submit pieces with a claim code; "the studio loads the kiln oldest first with a
  Monday email of what waits."
- [KilnTracker](https://github.com/jdin9/KilnTracker) (repo created 2025-10-11): "a web app for pottery studios to
  coordinate kiln firings, glaze projects, and shared reference libraries", scoped to one studio of about 10 users.
  Mostly planned features; 285 commits.
- [openglaze](https://github.com/KyaniteLabs/openglaze) (2026-03-16, MIT): glaze chemistry with firing logs and studio
  groups; no kiln queue.
- [KilnLog](https://alexeysamosadov.github.io/kilnlog/kiln-firing-log-app.html): a single potter's firing log, free
  with a one-time Pro unlock. Date not shown.
- [Ceramispace](https://apps.apple.com/us/app/-/id1526050930) (App Deco Studio Inc., earliest version shown
  2022-07-07): a potter's piece tracker "from greenware to glaze", Pro $19.99–34.99 a year. 3 ratings, 2.7.

**Funded industry software** (prices from listings; no vendor pricing page was read):

| Product | Price | Fit |
|---|---|---|
| [Kiln Fire](https://alternativeto.net/software/kiln-fire/about) (Switchback Interactive) | $199–599 a month (AlternativeTo) | Members photograph and measure pieces, approve the fee, and are billed weekly to monthly from cards on file. No queue view described. |
| [Kilnfox](https://alternativeto.net/software/kilnfox/about/) | $29–130 a month (AlternativeTo) | Classes, memberships, QR-code piece tracking through drying, glazing and firing, email on every status change, self-booked pickup. |
| [WheelOwl](https://alternativeto.net/software/wheelowl/about/) (ByteZoo Labs, Hamburg) | "from 19 EUR" a month; listing says $19–79 | Firing billing per kilo or piece with member and guest rates, member portal with firing history and ready notices, courses. |
| [Classly](https://ceramicsnow.org/?p=29210) | Not shown | Memberships, open-studio reservations, classes and waitlists. |
| [Zenamu](https://zenamu.com/for-studio/ceramics/) | Plans named, prices not on page; 3% / 1.5% / 0% payment fee by plan | Wheel and kiln time slots, memberships, waitlists. |
| MudBuddy | Not read (Capterra 403) | Named in search results as piece tracking, classes and members. |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Kiln firing queue for members' pieces (the quick score's gap) | 4 (filling), plus Kiln Fire from 2023 | $3,132 |
| 2. Firing fees measured per piece without paper tickets | 1 (WheelOwl), plus Kiln Fire from 2023 | $1,260 |
| 3. Class and membership waitlists | 1 studio-specific (Kilnfox), plus general booking tools | $2,520 |

**Niche buyers for all three gaps:** Pottery Studio Finder, a free directory, lists 302 or 303 U.S. studios (its own
two figures differ) ([about page](https://potterystudios.pages.dev/about), © 2026, runner not named). Use 300. It is a
young, unverified directory, and it mixes membership studios with class-only and paint-your-own studios, so the count
is rough in both directions.

### Gap 1: kiln firing queue for members' pieces

**Problem:** members leave greenware and glazed work on shelves; staff load kilns, and nobody can easily see what's
waiting, what's fired and whose piece is whose.

**Evidence:**

- A studio-software article: "Most studios use a combination of online tools, clipboards and spreadsheets"
  ([Ceramics Now, 2023-09-01](https://www.ceramicsnow.org/news/introducing-kiln-fire-a-new-app-for-pottery-studio-management)).
  The article introduces a product, so it's close to a seller.
- A community studio owner tracks each piece with "a triplicate carbon-copy sales ticket booklet"
  ([Ceramic Arts Network, 2023-10-02](https://ceramicartsnetwork.org/daily/article/a-super-handy-way-to-calculate-firing-fees)).
- A nonprofit studio: "on average, all kilns are booked about two weeks out"
  ([Belger Arts](https://belgerarts.org/kiln-firings)).
- An agency selling builds: "The clipboard by the kiln stops matching the shelves by Tuesday."
  ([RaftLabs](https://www.raftlabs.com/services/pottery-studio-management)). A seller of the fix.

The practice is shown (tickets, clipboards, booked kilns); only sellers call it a pain. Critic cap: evidence 3–4.

**What they use today:** paper tickets and binders, clipboards, Google Forms (Powerhouse Arts links a firing form),
Kiln Fire, Kilnfox.

**Willingness to pay:** studios pay for software, but four new tools target this exact job, one free. Critic band: 2–3.

**New entrants**

- **Count: 4 since 2024-12. Filling.**
  - [Kilnfox](https://alternativeto.net/software/kilnfox/about/) (listed 2026-06-29): piece tracking through firing,
    $29–130 a month. Builder not named.
  - [WheelOwl](https://alternativeto.net/software/wheelowl/about/) (listed 2026-09-24): ready notices and firing
    history. ByteZoo Labs.
  - [Kiln Firing Queue](https://www.taskade.com/app/kiln-firing-queue-06jyr2am5yox6nmk) (2026-11-12): a free template
    from Taskade.
  - [KilnTracker](https://github.com/jdin9/KilnTracker) (2025-10-11): a developer building for one studio.
  - RaftLabs names KilnSeat and Ceramik as maintained products that track pieces and kiln loads; not found or read, not
    counted.
- **Who built them:** small software companies, a no-code platform's template team and one developer. No studio owner
  was found building their own.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "pottery studio" (206, mostly studio websites; glazepulse's description
    says pottery but its README describes a tailoring SaaS), "kiln firing" (114: KilnTracker, kiln-note, firing logs,
    hardware), "ceramics studio" (108, websites and one front-end membership site), "kiln" (2,378, mostly unrelated).
  - Product Hunt and Indie Hackers by web search: nothing for this job.
  - "Kiln Fire alternatives" on AlternativeTo: Kilnfox, WheelOwl. Capterra (MudBuddy) refused (403).
  - App Store: Ceramispace (potter-side, before the window). Google Play: nothing found.
  - Forums: the Ceramic Arts Network forum didn't appear in searches; no "I built" post by a studio owner was found.

**Revenue potential**

- **Niche buyers:** 300 (Pottery Studio Finder).
- **Share with this problem:** 60%, a guess: studios with members firing their own work, not class-only studios.
  App buyers: 180.
- **Price:** $29 a month, Kilnfox's lowest listed price.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 0 | $0 | $0 |
| Medium | 2% | 3 | $87 | $1,044 |
| High | 5% | 9 | $261 | $3,132 |

### Gap 2: firing fees measured per piece without paper tickets

**Problem:** studios charge firing by cubic inch, shelf or weight; members measure pieces at greenware, staff write
tickets, and someone totals them into a bill.

**Evidence:**

- A community studio owner: "studio owners and operators seem to struggle with how to charge"
  ([Ceramic Arts Network, 2023-10-02](https://ceramicartsnetwork.org/daily/article/a-super-handy-way-to-calculate-firing-fees)),
  with $0.06 per cubic inch, rounding up and a $1.00 minimum
  ([Ceramics Monthly, 2018](https://ceramicartsnetwork.org/ceramics-monthly/ceramics-monthly-article/Tips-and-Tools-Firing-Fee-Calculator-197715)).
- A Brooklyn nonprofit studio charges $0.04 per cubic inch per firing, separately from $255–975 monthly memberships
  ([Powerhouse Arts](https://powerhousearts.org/programs/community-ceramics-studio)).
- Kiln Fire's pitch: "You can finally get rid of the firing clipboard or spreadsheet"
  ([AlternativeTo](https://alternativeto.net/software/kiln-fire/about)). A seller of the fix.

One owner's article (published twice) and fee sheets. Critic cap: evidence 3–4.

**What they use today:** triplicate tickets, measuring boxes, spreadsheets, Kiln Fire, WheelOwl.

**Willingness to pay:** Kiln Fire charges $199+ for this, so studios that adopt it pay well; a fee calculator alone
competes with a spreadsheet. Critic band: 3–4.

**New entrants**

- **Count: 1 since 2024-12.** [WheelOwl](https://alternativeto.net/software/wheelowl/about/) (listed 2026-09-24):
  per-kilo or per-piece firing billing with "an auditable billing snapshot per firing". Kiln Fire (2023) is before the
  window.
- **Who built them:** small software companies.
- **Searched:** as in gap 1, plus a web search for firing-fee calculators (a paid Etsy spreadsheet refused with 403).

**Revenue potential**

- **Niche buyers:** 300.
- **Share with this problem:** 50%, a guess: studios that charge per piece rather than including firing in dues. App
  buyers: 150.
- **Price:** $15 a month, a guess for a calculator that leaves charging to the studio's POS.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 0 | $0 | $0 |
| Medium | 2% | 3 | $45 | $540 |
| High | 5% | 7 | $105 | $1,260 |

### Gap 3: class and membership waitlists

**Problem:** popular studios fill classes and memberships and keep waitlists by hand or not at all.

**Evidence:**

- A studio owner on a Shopify setup: "the current setup has no waiting-list system"
  ([Digitalfire, 2026](https://digitalfire.com/article/studio+management+software+2026+%28booking%29)).
- A Georgia studio owner: "And now we have a waitlist for membership,"
  ([Square, 2023-11-16](https://squareup.com/us/en/the-bottom-line/reaching-customers/business-resilience-mudfire)).
- Digitalfire's survey: "Some teachers are still coordinating registration by email."

The need is real but general to class businesses. Classly and Zenamu list waitlists. Critic cap: evidence 4.

**What they use today:** Acuity, SimplyBook.me, Bookwhen, CourseStorm, Wix and Square bookings, email.

**Willingness to pay:** studios already pay for general booking tools that include waitlists. Critic band: 3, a general
tool's job.

**New entrants**

- **Count: 1 studio-specific since 2024-12** (Kilnfox, classes and memberships). General booking tools cover the rest.
- **Searched:** as in gap 1.

**Revenue potential**

- **Niche buyers:** 300.
- **Share with this problem:** 50%, a guess resting on two studios. App buyers: 150.
- **Price:** $30 a month, in line with booking tools.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 0 | $0 | $0 |
| Medium | 2% | 3 | $90 | $1,080 |
| High | 5% | 7 | $210 | $2,520 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.ceramicsnow.org/news/introducing-kiln-fire-a-new-app-for-pottery-studio-management | other (magazine, product intro) | yes | no |
| https://alternativeto.net/software/wheelowl/about/ | review site (listing) | yes | no |
| https://alternativeto.net/software/kilnfox/about/ | review site (listing) | yes | no |
| https://alternativeto.net/software/kiln-fire/about | review site (listing) | yes | no |
| https://www.capterra.co.uk/software/1107549/MudBuddy | review site | no | yes (403) |
| https://www.taskade.com/app/kiln-firing-queue-06jyr2am5yox6nmk | vendor page (template) | yes | no |
| https://alexeysamosadov.github.io/kilnlog/kiln-firing-log-app.html | app page | yes | no |
| https://ceramicartsnetwork.org/daily/article/a-super-handy-way-to-calculate-firing-fees | other (magazine, owner author) | yes | no |
| https://ceramicartsnetwork.org/ceramics-monthly/ceramics-monthly-article/Tips-and-Tools-Firing-Fee-Calculator-197715 | other (magazine, owner author) | yes | no |
| https://digitalfire.com/article/studio+management+software+2026+%28booking%29 | blog (ceramics consultant) | yes | no |
| https://www.raftlabs.com/services/pottery-studio-management | vendor page | yes | no |
| https://joinit.com/blog/pottery-club-management | vendor page | no | no |
| https://squareup.com/us/en/the-bottom-line/reaching-customers/business-resilience-mudfire | vendor page (owner interview) | yes | no |
| https://apps.apple.com/us/app/-/id1526050930 | app listing | yes | no |
| https://zenamu.com/for-studio/ceramics/ | vendor page | yes | no |
| https://beancount.io/blog/2026/07/20/pottery-ceramics-studio-bookkeeping-kiln-glaze-cogs-guide | blog (accounting vendor) | no | no |
| https://powerhousearts.org/programs/community-ceramics-studio | operator page | yes | no |
| https://belgerarts.org/kiln-firings | operator page | yes | no |
| https://www.etsy.com/listing/4600302096 | other (paid spreadsheet) | no | yes (403) |
| https://ceramicsnow.org/?p=29210 | other (magazine, product intro) | yes | no |
| https://potterystudios.pages.dev/about | directory | yes | no |
| https://www.nceca.net/ | association | yes | no |
| https://www.nceca.net/about | association | no | yes (404) |
| https://www.berkeleypottersstudio.com/firing-faqs | operator page | no | yes (301 to another domain, not followed) |
| https://github.com/jdin9/KilnTracker | repo | yes | no |
| https://github.com/KyaniteLabs/openglaze | repo | yes | no |
| https://github.com/gorkemkyolai06/glazepulse | repo | no (README describes a tailoring SaaS) | no |
| https://github.com/aBrainBox/Ceramics_Pottery_Studio | repo | no (front-end site, no firing feature) | no |

**Totals:** 28 URLs; 20 gave evidence, 4 loaded without evidence, 4 refused or failed. By type: 5 vendor pages, 4
review-site pages (1 refused), 4 magazine pages, 4 repos, 3 operator pages (1 not followed), 2 blogs, 2 association
pages (1 failed), 2 app pages, 1 directory, 1 Etsy listing (refused). GitHub was searched through its API, repos
created since 2024-12-01.

**Bias note:** almost every page calling this a pain is selling a fix or introducing one (Ceramics Now's product
pieces, RaftLabs, Kiln Fire). The one studio owner with a method (the cubic-inch article) describes a working paper
system. The Ceramic Arts Network forum and Reddit weren't read.

## 5. Reach notes

- **Directory:** Pottery Studio Finder lists about 303 U.S. studios with Google ratings. Studios publish firing pages
  and fee sheets on their own sites.
- **Conference:** NCECA's 61st conference, Baltimore, March 10–13, 2027 ([NCECA](https://www.nceca.net/)).
- **Publishers:** Ceramic Arts Network (Ceramics Monthly, Pottery Making Illustrated) and Ceramics Now publish for
  studio owners, and run sponsored product pieces.
- **Ten in a week?** Yes. Community studios list staff emails and contact forms; Zach contacts them himself.

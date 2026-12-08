# Kids art class studios: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter applies. Any app here stores children's names, ages, allergies and
often photos of children or their work, entered by parents and owners. Children must never hold accounts: that would
bring in COPPA and likely a lawyer, which the hard filters rule out.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 4 | Few builders for art studios: GitHub since 2024-12 shows studio websites and student registration forms, not tools. The nearest owner-style build is a make-up credit ledger for music teachers. | [studio-makeup-ledger](https://github.com/Mourad-Soltani/studio-makeup-ledger) (GitHub description) |
| Funded software | 2 | Sawyer shipped make-up tokens families redeem themselves (May 2026) and lists make-ups on all plans and waitlists on Grow and Scale ($71–399 a month). Jackrabbit Class starts at $49; Class Manager is free plus card fees. The quick score's gap is built. | [Sawyer pricing](https://www.hisawyer.com/for-business/pricing), [Sawyer changelog](https://www.hisawyer.com/for-business/changelog), [Jackrabbit](https://www.jackrabbitclass.com/pricing/) |
| Buyers pay | 3 | One art studio owner credits Sawyer with "the infrastructure that helps me put together new classes", but that's Sawyer's own blog. Sawyer's cheapest plan also takes a 30% marketplace fee. Other studios run on Jotform, Squarespace and Google Sites. | [Sawyer spotlight](https://www.hisawyer.com/for-business/blog/provider-spotlight-open-window-studio), [Confetti Canvases](https://sites.google.com/view/confetti-canvases-art-studio/about-us/policies-procedures) |
| Reach | 3 | Studios publish their policies and contact pages, but no count of studios could be read (IBISWorld's art-class pages returned empty responses). | [Artworks policy](https://artworks.squarespace.com/absence-and-make-up-policy) |
| Risk | 2 | Children's names, ages, allergies, pickup contacts and photos, plus parents' payment details. No legal blocker while only adults use the app, but a breach exposes children's data. | [Sawyer pricing](https://www.hisawyer.com/for-business/pricing) |
| **Total** | **14** | The quick score was 17, so the change is **−3**: funded software (−1), reach (−1) and risk (−1) came in lower. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [Class Manager](https://classmanager.com/blog/how-much-does-class-management-software-really-cost-uk-usa-and-aus-pricing-compared):
  $0 a month plus 3.9% + 30¢ per payment in the US (from its own comparison post). A company, not a hobbyist.
- Form builders: studios run enrolment and policy agreements on Jotform (search results showed several studio forms;
  not read) and publish policies on Squarespace and Google Sites.
- GitHub since 2024-12: [studio-makeup-ledger](https://github.com/Mourad-Soltani/studio-makeup-ledger) (2026-10-07,
  "Makeup-credit ledger for independent music teachers") and
  [kids-class-manager](https://github.com/drewk/kids-class-manager) (2025-06-16, "kids class registration, check-in,
  check-out"), both known from GitHub's descriptions only. Searches for kids art studios return studio websites and
  student exercises.

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [Sawyer](https://www.hisawyer.com/for-business/pricing) | Launch $71, Grow $189, Scale $379 a month annually ($79 / $219 / $399 monthly), plus processing; marketplace fee 30% on Launch (required), 20% or 15% opt-in | Registration, make-ups on all plans, waitlists on Grow and Scale |
| [Jackrabbit Class](https://www.jackrabbitclass.com/pricing/) | From $49 a month by student count; Plus from $93 ($169 setup); Enterprise $245 | Class management for activity businesses |
| [Studio Pro](https://classmanager.com/blog/how-much-does-class-management-software-really-cost-uk-usa-and-aus-pricing-compared) | $49 / $79 / $165 (from a competitor's comparison) | Studio management |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Make-up credits and class waitlists | 0 for art studios; Sawyer shipped it in 2026; 1 music-teacher ledger | $6,660 |
| 2. The owner's evening admin: enrolment, policies, parent messages | 1 generic kids-class manager | $6,000 |
| 3. Supply cost and prep list per class | 0 | $2,400 |

**Niche buyers for all three gaps: not sourced.** No count of U.S. kids art studios could be read: IBISWorld's art
classes and fine arts schools pages returned empty responses, and the Census Bureau's API needs a key this pass didn't
have. The tables use **1,000 as a placeholder, not a source**; re-run them once a count is read. Art-class counts would
also include adult classes and paint-and-sip studios.

### Gap 1: make-up credits and class waitlists

**Problem:** a child misses a weekly class; the studio owes a make-up under its own rules (one or two a month, used
within a month, not for no-shows), while full classes keep a waitlist.

**Evidence:**

- A kids art program's policy caps "a maximum of TWO scheduled make-up classes per month", used "within one month", and
  "Once a make-up is scheduled, it cannot be rescheduled."
  ([Artworks](https://artworks.squarespace.com/absence-and-make-up-policy), © 2025).
- Another studio: "Students are allowed one make-up per month, to be scheduled within the same month." and "No-shows
  are not eligible for make-up."
  ([Confetti Canvases](https://sites.google.com/view/confetti-canvases-art-studio/about-us/policies-procedures),
  © 2025).
- Sawyer built it: "You can now issue makeup tokens manually so families can book their own replacement classes"
  ([Sawyer changelog](https://www.hisawyer.com/for-business/changelog), May 2026), and fixed token and waitlist bugs
  through September 2026. Vendor.

These show the rules exist and a vendor built for them. Nobody read calls tracking make-ups a pain. Critic cap:
evidence 3 (a practice nobody calls a pain).

**What they use today:** Sawyer make-up tokens and waitlists, Jackrabbit, waitlist forms, an honor system (Artworks
calls same-day make-ups "an honor system").

**Willingness to pay:** studios that pay already get this in Sawyer or Jackrabbit; the rest use forms. Critic band:
2–3.

**New entrants**

- **Count: 0 for kids art studios since 2024-12.** Not filling with indie tools, but Sawyer added the feature in 2026.
  - Adjacent, not counted: [studio-makeup-ledger](https://github.com/Mourad-Soltani/studio-makeup-ledger) (2026-10-07,
    music teachers; individual).
  - Funded, not counted: Sawyer make-up tokens (May 2026), make-ups for appointments (August 2026).
- **Who built them:** a funded company; one individual for a neighbouring niche.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "makeup credits" (4, 1 relevant: the music ledger), "makeup class credits"
    (0), "class waitlist" (131, nearly all student SMS exercises), "kids art class" (15, studio sites and forms), "art
    studio kids" (19, sites and drawing apps).
  - Product Hunt and Indie Hackers by web search: nothing.
  - Alternatives: Sawyer, Jackrabbit, Class Manager, Studio Pro.
  - App Store by web search for make-up credits: only make-up (cosmetics) games. Google Play: not searched.
  - Forums for "spreadsheet" or AI builder names: no art studio owner's build found.

**Revenue potential**

- **Niche buyers:** 1,000, a placeholder (see above).
- **Share with this problem:** 75%, a guess: weekly-class studios with a make-up policy. App buyers: 750.
- **Price:** $15 a month, a guess well below Sawyer's $71.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 3 | $45 | $540 |
| Medium | 2% | 15 | $225 | $2,700 |
| High | 5% | 37 | $555 | $6,660 |

### Gap 2: the owner's evening admin (enrolment, policies, parent messages)

**Problem:** small studio owners teach by day and do registration, payments and parent messages at night.

**Evidence:**

- A kids art studio founder (opened March 2025): "So I did all the backend work at nighttime", up "to like 11 PM every
  single night."
  ([podcast episode](https://www.buzzsprout.com/2489417/episodes/18216225-how-brittney-wysong-built-a-kids-art-studio-while-working-full-time),
  2025-11-19). This was while she also held a full-time job.
- An art studio owner on Sawyer's blog: "I like the ability to easily email parents in a particular class."
  ([Sawyer spotlight](https://www.hisawyer.com/for-business/blog/provider-spotlight-open-window-studio), 2025-11-19).
  Vendor's blog, and praise rather than a pain.
- Confetti Canvases runs late fees and pauses lessons for unpaid accounts on a policy page (above): a practice.

One owner voice, plus a vendor's customer. Critic evidence: 2–3.

**What they use today:** Sawyer, Jackrabbit, Jotform, email.

**Willingness to pay:** Sawyer and Jackrabbit customers pay $49–399; a cheaper all-in-one would copy them. Critic
band: 3.

**New entrants**

- **Count: 1 since 2024-12.** Not filling.
  - [kids-class-manager](https://github.com/drewk/kids-class-manager) (2025-06-16, individual): registration and
    check-in for kids' classes (GitHub description only).
- **Who built them:** an individual developer; the funded tools above.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "kids class registration" (6, 1 relevant), "art studio booking" (54:
    tattoo and studio booking sites, a student project).
  - Product Hunt and Indie Hackers by web search: nothing.
  - Alternatives: Class Manager's price comparison (Jackrabbit, Studio Pro, ClassForKids, Membermeister, DanceBiz).
  - App Store and Google Play: not searched for this job.
  - Forums: Deep Space Sparkle's studio-owner episodes (AME 040, 115, 139) loaded but gave no pain quotes.

**Revenue potential**

- **Niche buyers:** 1,000, a placeholder.
- **Share with this problem:** 50%, a guess: owner-run studios without staff. App buyers: 500.
- **Price:** $20 a month, a guess below Jackrabbit's $49.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 2 | $40 | $480 |
| Medium | 2% | 10 | $200 | $2,400 |
| High | 5% | 25 | $500 | $6,000 |

### Gap 3: supply cost and prep list per class

**Problem:** each project uses different materials; the owner preps per enrolled child and prices a supply fee.

**Evidence:**

- Confetti Canvases charges a "$20 registration/supply fee", per student per semester (policy page above): a practice.
- No owner read describes supply costing or prep as a pain.

Critic evidence: 1–2. This is the scout's reasoning, kept as the third candidate because nothing better was found.

**What they use today:** not found.

**Willingness to pay:** no basis. Critic band: 1–2.

**New entrants**

- **Count: 0 since 2024-12.**
- **Who built them:** nobody found.
- **Searched:**
  - GitHub: "kids art class" and "art studio kids" (above); nothing on supplies.
  - Product Hunt, Indie Hackers, App Store, Google Play: not searched for this job.
  - Forums: none reachable.

**Revenue potential**

- **Niche buyers:** 1,000, a placeholder.
- **Share with this problem:** 50%, a guess. App buyers: 500.
- **Price:** $8 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 2 | $16 | $192 |
| Medium | 2% | 10 | $80 | $960 |
| High | 5% | 25 | $200 | $2,400 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://deepspacesparkle.com/inside-scoop-running-full-time-art-studio-ame-115 | other (podcast page) | no | no |
| https://www.deepspacesparkle.com/sparkler-spotlight-small-studio-advice-ame-040/ | other (podcast page) | no | no |
| https://www.deepspacesparkle.com/ame-139/ | other (podcast page) | no | no |
| https://www.buzzsprout.com/2489417/episodes/18216225-how-brittney-wysong-built-a-kids-art-studio-while-working-full-time | other (podcast transcript, part read) | yes | no |
| https://www.hisawyer.com/for-business/blog/provider-spotlight-open-window-studio | vendor blog | yes | no |
| https://artworks.squarespace.com/absence-and-make-up-policy | operator policy page | yes | no |
| https://sites.google.com/view/confetti-canvases-art-studio/about-us/policies-procedures | operator policy page | yes | no |
| https://www.jackrabbitclass.com/pricing/ | vendor page | yes | no |
| https://www.hisawyer.com/for-business/pricing | vendor page | yes | no |
| https://classmanager.com/blog/how-much-does-class-management-software-really-cost-uk-usa-and-aus-pricing-compared | vendor blog | yes | no |
| https://help.hisawyer.com/en/articles/11105733-waitlist-options-for-instructors | vendor docs | yes | no |
| https://hisawyer.com/for-business/blog/common-challenges-for-kids-camp-owners-rosters-waitlists-and-more | vendor blog | no | no |
| https://www.hisawyer.com/for-business/changelog | vendor page | yes | no |
| https://www.ibisworld.com/united-states/number-of-businesses/art-classes/6225 | other (market data) | no | yes (empty response) |
| https://www.ibisworld.com/united-states/number-of-businesses/fine-arts-schools/1541 | other (market data) | no | yes (empty response) |
| https://www.ibisworld.com/united-states/industry/art-classes/6225 | other (market data) | no | yes (empty response) |
| https://www.ibisworld.com/united-states/market-research-reports/art-classes-industry/ | other (market data) | no | yes (empty response) |
| https://api.census.gov/data/2022/cbp | other (government data) | no | yes (needs an API key) |

**Totals:** 18 URLs; 9 gave evidence, 4 loaded without evidence, 5 refused or empty. By type: 7 vendor pages, blogs or
docs, 4 podcast pages, 4 market-data pages (all IBISWorld), 2 operator policy pages, 1 government API. GitHub repos
are named from GitHub's API search and weren't opened.

**Bias note:** the only operator voices are one podcast guest and two policy pages; the rest is Sawyer's own material.
Studio owners talk in Facebook groups and Deep Space Sparkle's paid community, neither reachable. Reddit wasn't read.

## 5. Reach notes

- **Studio websites:** studios publish class schedules, policies and contact pages on Squarespace and Google Sites, and
  enrolment forms on Jotform, which makes them findable by city.
- **Sawyer's marketplace:** lists studios by city; it is a competitor's marketplace, so use it only to find studios.
- **Deep Space Sparkle:** an art-education company with a podcast (Art Made Easy) and a members' club that includes
  studio owners.
- **Ten in a week?** Yes. Zach contacts studios himself through their own sites. Parents are never contacted.

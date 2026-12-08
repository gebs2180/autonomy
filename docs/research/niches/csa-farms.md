# Market farms selling CSA shares: sourced niche score

Baseline pass, 2026-12-07. Web search, web fetch and the built-in browser; no Reddit (Claude's browsers block it, and
it wasn't worked around). Every quote below was read on the linked page. Quotes are under 15 words, with roles in place
of names. Factors and anchors follow `docs/niches.md`; caps follow `agents/critic.md`.

**Money between users.** In every gap below, members pay the farm and the farm delivers; no money moves between
members. Member-to-member share swaps or resales would move money between users and are out.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | A free WordPress plugin for CSA shares with member swaps and skips (repo 2026-11-15), a free n8n template for skip and pause requests (October 2026), and a new Shopify app (© 2026). Eight farm-site themes for a "CSA" farm appeared on GitHub in November 2026. | [Facilo Farm Share Manager](https://github.com/Facilo-es/facilo-farm-share-manager), [n8n template](https://n8n.io/workflows/20443-manage-farm-box-shares-and-weekly-harvest-emails-with-gpt-6-luna-google-sheets-and-gmail/), [Copia](https://copia.farm/) |
| Funded software | 1 | At least eight paid CSA platforms; Copia's own comparison lists Local Line, CSAware, Farmhand, Farmigo, Barn2Door, GrownBy and Local Food Marketplace. Holds, skips and swaps are standard. Harvie's shutdown at the end of 2024 didn't leave a gap: rivals courted its farms. | [Copia compare](https://copia.farm/compare), [CSAware](https://csaware.com/), [Local Line on Harvie](https://www.localline.co/blog/harvie-alternative) |
| Buyers pay | 4 | Farms pay $100 a month and up: CSAware 2% of delivery revenue with a $100 monthly minimum; Local Line $109–399 a month. That is above the $10–50 band, and paid by fewer farms. | [CSAware](https://csaware.com/), [Local Line pricing](https://www.localline.co/suppliers/pricing) |
| Reach | 4 | LocalHarvest lists "over 4,000" CSA farms in a public directory; farms run public sites; regional coalitions such as FairShare exist. | [LocalHarvest CSA](https://www.localharvest.org/csa/), [NPR, 2026-06-15](https://www.npr.org/transcripts/nx-s1-5813794) |
| Risk | 4 | Member names, addresses and payment plans. Work-share labor raises wage-law questions (gap 3). | [National Ag Law Center](https://nationalaglawcenter.org/community-supported-agriculture-labor/) |
| **Total** | **15** | The quick score was 18, so the change is **−3**: builder density (−2) and funded software (−2) came in lower, and buyers pay higher (+1). | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [Facilo Farm Share Manager](https://github.com/Facilo-es/facilo-farm-share-manager) (repo created 2026-11-15):
  a free WordPress plugin that sells shares on the farm's WooCommerce shop; members "swap an item, skip a week or
  change pickup before your cut-off". "No monthly fee, no share of your sales".
- [n8n template](https://n8n.io/workflows/20443-manage-farm-box-shares-and-weekly-harvest-emails-with-gpt-6-luna-google-sheets-and-gmail/)
  (last updated October 2026): a form, Google Sheets and Gmail flow that classifies skip, pause, box-size and pickup
  changes and emails the member.
- Shopify subscription apps listed on Copia's comparison: Shopify Subscriptions (free), Seal (free up to 50), Appstle
  (free up to $500 a month in revenue) ([Copia compare](https://copia.farm/compare); prices not read on their pages).

**Funded industry software** (prices read from pricing pages; others as listed on Copia's comparison, checked by Copia
on 2026-10-22, marked "via Copia"):

| Product | Price | Fit |
|---|---|---|
| [CSAware](https://csaware.com/) (owned by LocalHarvest) | 2% of delivery revenue, $100 a month minimum, only in delivery months | Holds, reschedules, harvest numbers, routes, sign-in sheets |
| [Local Line](https://www.localline.co/suppliers/pricing) | $109, $199 or $399 a month (30% off annually); subscriptions on the $199 plan | Online store, subscriptions, skips and swaps |
| [Copia](https://copia.farm/) | $107 a month in its own calculator example | Shopify app: skips, pauses, pickup changes, pack lists, routes |
| Barn2Door | $119–379 a month plus setup and sales fees (via Copia) | Farm store and CSA |
| Farmigo | 2% of delivery revenue, $150 minimum (via Copia) | CSA |
| GrownBy | $50 a month plus a 2% co-op fee (via Copia) | Farm store and CSA |
| Local Food Marketplace | $129–249 a month plus $99–149 for CSA shares (via Copia) | Store, CSA holds into pick lists |
| Farmhand | $80 or $200 a month plus 3% of sales (via Copia) | Farm store and CSA |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Share swaps and vacation holds | 3, filling (one free) | $21,600 |
| 2. Season renewal and lapsed-member follow-up | 0 | $12,000 |
| 3. Work-share hours ledger | not counted: hard filter (needs a lawyer) | none |

**Niche buyers for all gaps:** LocalHarvest says "there is no official count" of CSAs and lists "over 4,000" CSA farms
([LocalHarvest CSA](https://www.localharvest.org/csa/), date not shown). LocalHarvest owns CSAware, so this is a
vendor's count. The 2022 Census of Agriculture groups CSA with other direct sales; no CSA-only count was found. Use
4,000.

### Gap 1: share swaps and vacation holds

**Problem:** members want to skip a week, swap an item or move a pickup, and each change lands on the farmer as an
email to catch before packing day.

**Evidence:**

- A university farm-viability specialist, as reported by NPR: customizing boxes could mean more admin work for
  farmers ([NPR, 2026-06-15](https://www.npr.org/transcripts/nx-s1-5813794)).
- A Missouri CSA farmer in the same piece, on flexible subscriptions: "And I'm not Amazon".
- The n8n template's author: "someone has to catch every skip, pause and pickup swap"
  ([n8n](https://n8n.io/workflows/20443-manage-farm-box-shares-and-weekly-harvest-emails-with-gpt-6-luna-google-sheets-and-gmail/)).
- Penn State Extension advises letting members "pause or cancel their subscriptions temporarily without penalties"
  ([Penn State, updated 2024-02-12](https://extension.psu.edu/effective-retention-strategies-for-keeping-csa-members-engaged)).

Three outlets, one of them a builder of a fix. Critic band: 4.

**What they use today:** the platforms above, the free plugin, or email and a spreadsheet.

**Willingness to pay:** farms pay $100 a month and up for platforms that include this, and a free plugin does it.
Critic band: 1–2.

**New entrants**

- **Count: 3 since 2024-12, so the gap is filling.**
  - [Facilo Farm Share Manager](https://github.com/Facilo-es/facilo-farm-share-manager) (2026-11-15): free, from
    Facilo (facilo.es), a small developer.
  - [n8n template](https://n8n.io/workflows/20443-manage-farm-box-shares-and-weekly-harvest-emails-with-gpt-6-luna-google-sheets-and-gmail/)
    (last updated October 2026; first-seen date not shown): an individual automation builder.
  - [Copia](https://copia.farm/) (© 2026; launch date not shown): a small company; its site has a page on
    "Coming from Harvie".
- **Who built them:** outside developers. No farmer's own build was found.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "CSA farm" (43; farm-site themes and one plugin), "CSA share" (42; 1
    relevant), "community supported agriculture" (184; first page read, student projects and a generated marketing
    site), "farm share" (383; first page off topic), "CSA vacation hold" (0).
  - Product Hunt and Indie Hackers: not found by web search.
  - Alternatives pages: Local Line's "Harvie alternative" post (read) and Copia's comparison (read), which names seven
    rivals.
  - App Store and Google Play: not searched; the platforms run on the web.
  - Trade forums: the market-farming mailing list's archive ends in 2023 (read); no current farmer forum was found.

**Revenue potential**

- **Niche buyers:** 4,000.
- **Share with this problem:** 60%, a guess: farms whose members can change deliveries. App buyers: 2,400.
- **Price:** $15 a month, a guess: above the free Shopify apps, far below the platforms.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 12 | $180 | $2,160 |
| Medium | 2% | 48 | $720 | $8,640 |
| High | 5% | 120 | $1,800 | $21,600 |

The high case is unlikely: a free plugin and eight paid platforms already do this.

### Gap 2: season renewal and lapsed-member follow-up

**Problem:** CSA income depends on members coming back next season. Farms need to know who renewed, who lapsed and
why, and to ask early.

**Evidence:**

- Penn State Extension: "Historically, CSA customer retention has always been a challenge."
  ([Penn State](https://extension.psu.edu/effective-retention-strategies-for-keeping-csa-members-engaged), updated
  2024-02-12).
- NPR: farms are shortening terms and adding pay-as-you-go plans to keep members, while some refuse
  ([NPR, 2026-06-15](https://www.npr.org/transcripts/nx-s1-5813794)).
- Practical Farmers of Iowa published a CSA retention report and survey (found in search; the file returned 404).

Two readable outlets; no farmer asks for a tool. Critic cap: 3.

**What they use today:** email tools (Copia connects to Mailchimp and Klaviyo), platform waitlists, and memory.

**Willingness to pay:** unknown for a standalone tool. Critic band: 3.

**New entrants**

- **Count: 0 since 2024-12.**
- **Who built them:** none found.
- **Searched:**
  - GitHub, repos created since 2024-12-01: the CSA searches above; no renewal or retention tool.
  - Product Hunt and Indie Hackers: nothing found.
  - Alternatives pages: none for this job.
  - App Store and Google Play: not searched.
  - Trade forums: none current found.

**Revenue potential**

- **Niche buyers:** 4,000.
- **Share with this problem:** 50%, a guess: farms selling season-long shares rather than open subscriptions. App
  buyers: 2,000.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 10 | $100 | $1,200 |
| Medium | 2% | 40 | $400 | $4,800 |
| High | 5% | 100 | $1,000 | $12,000 |

### Gap 3: work-share hours ledger (hard filter: stopped)

**Problem:** some CSAs let members pay partly in hours worked on the farm, and must track who has worked their hours.

**Why it stops here:** the National Agricultural Law Center says a CSA with work-share members must follow the same
labor laws as any farm, and covers federal minimum-wage rules and their small-farm exemption
([NALC](https://nationalaglawcenter.org/community-supported-agriculture-labor/), date shown "19 DEC", year not shown).
Whether a work-share member is an unpaid employee is a legal question that a non-lawyer can't settle, and an app that
tracks hours traded for produce would be built on it. Under the lab's hard filter this needs a lawyer, so no new
entrants or revenue were worked out.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://csaware.com/ | vendor page | yes | no |
| https://www.localline.co/suppliers/pricing | vendor page | yes | no |
| https://www.localline.co/blog/harvie-alternative | vendor blog | yes | no |
| https://copia.farm/compare | vendor page (competitor's comparison) | yes | no |
| https://copia.farm/ | vendor page | yes | no |
| https://github.com/Facilo-es/facilo-farm-share-manager | code repo | yes | no |
| https://n8n.io/workflows/20443-manage-farm-box-shares-and-weekly-harvest-emails-with-gpt-6-luna-google-sheets-and-gmail/ | template listing | yes | no |
| https://www.localharvest.org/csa/ | directory (CSAware's owner) | yes | no |
| https://www.npr.org/transcripts/nx-s1-5813794 | news | yes | no |
| https://extension.psu.edu/effective-retention-strategies-for-keeping-csa-members-engaged | extension | yes | no |
| https://nationalaglawcenter.org/community-supported-agriculture-labor/ | legal explainer | yes | no |
| https://farms.extension.wisc.edu/?p=2242 | extension | no | yes (404) |
| https://practicalfarmers.org/wp-content/uploads/2018/10/CSA-Retention-Report.pdf | association | no | yes (404) |
| https://lists.ibiblio.org/sympa/arc/market-farming | mailing list | no (archive ends 2023) | no |

**Totals:** 14 URLs; 11 gave evidence, 1 loaded without evidence, 2 returned 404. By type: 5 vendor pages, 1 repo,
1 template listing, 1 directory, 1 news, 2 extension, 1 legal explainer, 1 association, 1 mailing list.

**Bias note:** most pages are vendors'. Only one farmer is quoted; the other voices are an extension writer, a
template builder and a farm-viability specialist as paraphrased by NPR. CSA farmers talk in Facebook groups and
regional coalition lists, which weren't reachable. The CSA Innovation Network's 2020 farmer survey of 23 platforms
appeared in search but wasn't read.

## 5. Reach notes

- **LocalHarvest:** a public directory of over 4,000 CSA farms, searchable by map
  ([LocalHarvest](https://www.localharvest.org/csa/)).
- **Regional coalitions:** FairShare CSA Coalition (Midwest) is quoted by NPR; state extension services run CSA
  programs.
- **Farm websites:** nearly every CSA has a public sign-up page with an email address.
- **Ten in a week?** Yes. Zach contacts farms himself, outside the farm's busy season (roughly November to February
  in the North).

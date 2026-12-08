# Interior designers: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`.

**Hard filters.** None applies. Designers buy product for clients and invoice them; an app that records those costs
moves no money between users. Nothing here needs a lawyer.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | Small builders are active: GitHub has an all-in-one studio platform with procurement, a supplier-catalog comparison tool for design teams, a moodboard-and-sourcing demo and an internal sourcing chatbot built for one design firm, all started in 2026. | [DesignDesk](https://github.com/ms170888/DesignDesk), [supplier-catalog-intelligence](https://github.com/alifarzadjamali/supplier-catalog-intelligence), [product-sourcing-app](https://github.com/elliealewis/product-sourcing-app) |
| Funded software | 1 | At least seven funded tools for this buyer, priced $55–115 a month, and Houzz Pro lists a free plan. Programa, Design Manager and Materio have web clippers; Materio has cost-plus markup; Studio Designer and Materio track orders. | [Houzz Pro](https://www.houzz.com/houzz-pro/interior-design-software-pricing), [Programa](https://www.programa.design/pricing), [Materio](https://www.materio.co/pricing), [Studio Designer](https://www.studiodesigner.com/pricing) |
| Buyers pay | 4 | The market supports $55–115 per user a month across seven vendors. No designer was read naming what they pay. | [DesignFiles](https://designfiles.co/plans), [Design Manager](https://www.designmanager.com/pricing) |
| Reach | 3 | ASID lists 13,500 design members in 43 chapters; Business of Home runs a designer podcast. ASID's directory wasn't read. | [ASID](https://asid.org/about), [Business of Home](https://businessofhome.com/articles/how-many-interior-designers-are-there.html) |
| Risk | 5 | Client names, addresses and budgets; ordinary business data. No legal blocker. | |
| **Total** | **15** | The quick score was 17, so the change is **−2**: builder density (−1) and funded software (−1) came in lower. The quick score's gap, a sourcing board with markup, is a core feature of every funded tool. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer):

- Houzz Pro's free plan ([pricing](https://www.houzz.com/houzz-pro/interior-design-software-pricing)); a funded
  vendor's free tier, not a hobby build.
- GitHub builds started in 2026 (see Gaps 1 and 2): a studio platform, a multi-tenant estimating platform, a supplier
  catalog comparison tool, a moodboard-and-sourcing demo, an internal sourcing chatbot.
- Designers' own spreadsheets: no designer's sheet or template was read in this pass.

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [Houzz Pro](https://www.houzz.com/houzz-pro/interior-design-software-pricing) | Free plan; Design $99 a month (1 user); Teams $399 (5 users); extra users $50 | Full studio suite with selections and proposals |
| [DesignFiles](https://designfiles.co/plans) | e-Design $55, Full Service $75 a month; extra member $30 | Boards, proposals, client payments (2.9% + $0.30 cards) |
| [Mydoma](https://blog.designfiles.co/mydoma-alternatives/) | $64 per user a month (a rival's blog, 2025-09-08; Mydoma's own page returned 404) | Studio management; now owned by Studio Designer per the same blog |
| [Programa](https://www.programa.design/pricing) | Pro $71 a month, +$31 a seat | "Web Clipper", product library, procurement |
| [Studio Designer](https://www.studiodesigner.com/pricing) | $79 per user a month annually, $89 monthly; AI add-on $20–50 | "Purchase orders, vendors, and order tracking"; accounting |
| [Design Manager](https://www.designmanager.com/pricing) | $79 per user a month | "Product Clipper", purchasing, accounting |
| [Materio](https://www.materio.co/pricing) | Pro $115 (2 seats), Team $249, Team Plus $495 a month | Clipper, auto-drafted POs, shipment tracking, cost-plus markup |

None of the pricing pages read lists receiving, storage or freight costs as a feature.

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Product sourcing board with markup (the quick score's gap) | 4 builds, plus seven funded tools: filling | $72,900 |
| 2. Tracking orders after the PO: ship dates, delays, follow-ups | 2 (Meti, DesignDesk): filling | $64,800 |
| 3. Receiving, storage and freight costs per project | 0 found | $36,360 |

Gap 1's high case is the largest only because its share guess is largest; it is the most crowded. Gap 3 is the only
one no tool was seen to cover, but its evidence comes from one publisher.

**Niche buyers for all three gaps:** ASID lists "13,500" design members, "6,500" industry partner representatives and
"43" chapters; the same page also says "19,500+" in total ([ASID](https://asid.org/about), undated). Business of Home
put U.S. designers at 94,900 jobs (BLS, 2022) and up to 123,000 with the self-employed (ASID's 2023 report)
([Business of Home, 2024-07-31](https://businessofhome.com/articles/how-many-interior-designers-are-there.html)).
Use ASID's 13,500 design members as the buyers the lab could find.

### Gap 1: a product sourcing board with markup

**Problem:** designers clip products from many vendor sites into one board, add their markup and send a proposal.

**Evidence:** none from designers. The only pages describing this job are vendors' feature lists and a rival's
comparison blog. By the critic's rules (sellers of a fix don't count; a practice nobody calls a pain), evidence caps
at 1–2.

**What they use today:** Programa, Design Manager and Materio clippers; Houzz Pro; DesignFiles boards; Pinterest and
spreadsheets.

**Willingness to pay:** designers pay $55–115 for suites that include this, and Houzz Pro has a free plan. Critic
band: 1–2.

**New entrants**

- **Count: 4 since 2024-12. Filling.**
  - [product-sourcing-app](https://github.com/elliealewis/product-sourcing-app) (2026-04-24): "internal product
    sourcing chatbot for an interior design company". Built for one firm, by staff or a contractor; not stated.
  - [supplier-catalog-intelligence](https://github.com/alifarzadjamali/supplier-catalog-intelligence) (2026-11-08):
    turns supplier catalogs, spreadsheets and PDFs into "source-linked product comparisons" for design teams.
  - [Webstratix moodboard and item sourcing demo](https://github.com/infowebstratix-gif/Webstratix_Demo-Interior-Design-Moodboard-Item-Sourcing)
    (2026-06-13): an agency's demo.
  - [DesignDesk](https://github.com/ms170888/DesignDesk) (2026-02-27): "All-in-one PM, procurement, invoicing,
    scheduling, mood boards, and client portal".
- **Who built them:** one in-house build for a design firm, an agency and individual developers.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "interior design sourcing" (65; 4 relevant, also AI render tools),
    "interior designer client" (72; mostly designers' portfolio sites; 1 estimating platform), "interior design
    procurement" (10; DesignDesk and the catalog tool), "interior design markup" (2; one blueprint analyzer).
  - Product Hunt and Indie Hackers by web search: nothing for this job beyond AI render tools.
  - "Houzz Pro alternatives" and "Mydoma alternatives": DesignFiles' own lists name Houzz Pro, Mydoma, Studio
    Designer, Ivy, Programa, Design Manager, Materio. All funded.
  - App Store and Google Play: not searched for this gap; the funded tools above cover it.
  - Forums: Business of Home and podcast pages; no "I built" post from a designer.

**Revenue potential**

- **Niche buyers:** 13,500 (ASID design members).
- **Share with this problem:** 60%, a guess: residential designers who specify product. App buyers: 8,100.
- **Price:** $15 a month, a guess well under the suites.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 40 | $600 | $7,200 |
| Medium | 2% | 162 | $2,430 | $29,160 |
| High | 5% | 405 | $6,075 | $72,900 |

The high case is clearly wrong for this app: a free Houzz Pro plan and six paid suites already do it.

### Gap 2: tracking orders after the PO

**Problem:** after the purchase order, designers chase ship dates, backorders and tracking numbers across dozens of
vendors and update clients by hand.

**Evidence:**

- A podcast host summarizing a designer's question: "Keeping track of procurement on a project is a challenge
  that's demanding but doable" ([Business of Home, 2025-06-25](https://businessofhome.com/articles/how-do-i-organize-my-procurement-process)).
- A design-business coach's show notes: "If you've ever scribbled an order on a sticky note"
  ([Interior Design Business Podcast, 2025-06-28](https://www.buzzsprout.com/2026987/episodes/17368880-purchase-orders-who-what-why-when);
  notes only, and the host sells coaching).
- A vendor founder's claim in an AI-written recap: "Designers using Meti have cut order-tracking time in half."
  ([recap, December 2024](https://jellyfish-violet-e5sr.squarespace.com/podcast/metis-ai-will-save-you-hours-of-time-tracking-orders));
  vendor, so not independent.

Two independent outlets show the problem; nobody is read asking for software. Critic band: 3–4.

**What they use today:** Studio Designer and Materio order tracking, spreadsheets, email threads, Meti.

**Willingness to pay:** designers pay for suites that include tracking; Meti sells a stand-alone AI coordinator
(price not read: its site returned 404). Critic band: 3, with two new entrants.

**New entrants**

- **Count: 2 since 2024-12. Filling.**
  - Meti AI (recap dated December 2024; getmeti.com returned 404): "an AI-powered virtual project coordinator built
    specifically for interior designers", reading email for POs and shipping notices. Funded or not isn't shown.
  - [DesignDesk](https://github.com/ms170888/DesignDesk) (2026-02-27): procurement in an all-in-one platform.
- **Who built them:** a startup and an individual developer.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "interior design order tracking" (1, furniture e-commerce),
    "interior designer purchase order" (1, an API profile), "interior design procurement" (10, DesignDesk).
  - Product Hunt and Indie Hackers by web search: Meti only through the podcast recap.
  - "Studio Designer alternatives": the same funded list as Gap 1.
  - App Store and Google Play by web search: nothing for designers' order tracking.
  - Forums and podcasts: a Kate Show episode titled as the best tool for tracking orders redirected to a 404, so
    it isn't cited.

**Revenue potential**

- **Niche buyers:** 13,500.
- **Share with this problem:** 40%, a guess: full-service designers who buy for clients. App buyers: 5,400.
- **Price:** $20 a month, a guess below the suites' per-user price.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 27 | $540 | $6,480 |
| Medium | 2% | 108 | $2,160 | $25,920 |
| High | 5% | 270 | $5,400 | $64,800 |

### Gap 3: receiving, storage and freight costs per project

**Problem:** product goes to a receiving warehouse that charges for receipt, storage and delivery. Costs build up
across projects, damaged boxes have to be documented, and the client sees "surprise bills" at the end.

**Evidence:**

- A designer on a podcast: storage costs, vetting receivers and "compounding costs", and a client who called her
  receiver about billing, leading to "thorny discussions over costs and markups"
  ([Business of Home, 2025-06-25](https://businessofhome.com/articles/how-do-i-organize-my-procurement-process)).
- A designer with three-state projects on receiving: "make sure that they're numbering every single box that
  they're opening." The episode also covers delays and "surprise bills"
  ([Business of Home, 2026-06-24](https://businessofhome.com/articles/freight-issues-are-mounting-what-can-i-do-to-relieve-the-pressure)).

Two designers, but one publisher, and both pages are podcast summaries, not transcripts. A third podcast on freight
and receiving costs was seen only in a search result, so it isn't cited. Critic band: 3.

**What they use today:** the receiver's own portal and invoices, spreadsheets, and the PO in a studio suite. No
pricing page read lists receiving or storage costs per project.

**Willingness to pay:** unknown. It would be an add-on to the order trail designers already keep. Critic band: 3.

**New entrants**

- **Count: 0 since 2024-12.** Not filling.
- **Who built them:** none found.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "design receiver warehouse" (1, a Shopify fulfilment function),
    "interior design procurement" (10, none for receiving).
  - Product Hunt and Indie Hackers by web search: nothing.
  - Funded tools' pricing pages (seven above): no receiving or freight feature listed.
  - App Store and Google Play by web search: nothing for designers.
  - Forums and podcasts: the two Business of Home episodes above; no "I built".

**Revenue potential**

- **Niche buyers:** 13,500.
- **Share with this problem:** 30%, a guess: full-service designers who use a receiver. App buyers: 4,050.
- **Price:** $15 a month, a guess for an add-on.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 20 | $300 | $3,600 |
| Medium | 2% | 81 | $1,215 | $14,580 |
| High | 5% | 202 | $3,030 | $36,360 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.houzz.com/houzz-pro/interior-design-software-pricing | vendor page | yes | no |
| https://pro.houzz.com/pro | vendor page | no | no |
| https://designfiles.co/plans | vendor page | yes | no |
| https://designfiles.co/ | vendor page | no | no |
| https://blog.designfiles.co/mydoma-alternatives/ | vendor page (rival's blog) | yes | no |
| https://www.programa.design/pricing | vendor page | yes | no |
| https://www.studiodesigner.com/pricing | vendor page | yes | no |
| https://www.designmanager.com/pricing | vendor page | yes | no |
| https://www.materio.co/pricing | vendor page | yes | no |
| https://ivy.com | vendor page | no (empty) | no |
| https://businessofhome.com/articles/how-do-i-organize-my-procurement-process | trade press (podcast summary) | yes | no |
| https://businessofhome.com/articles/freight-issues-are-mounting-what-can-i-do-to-relieve-the-pressure | trade press (podcast summary) | yes | no |
| https://businessofhome.com/articles/how-many-interior-designers-are-there.html | trade press | yes | no |
| https://www.buzzsprout.com/2026987/episodes/17368880-purchase-orders-who-what-why-when | podcast notes (coach) | yes | no |
| https://jellyfish-violet-e5sr.squarespace.com/podcast/metis-ai-will-save-you-hours-of-time-tracking-orders | podcast recap (vendor guest) | yes | no |
| https://asid.org/about | association | yes | no |
| https://www.mydoma.com/pricing | vendor page | no | yes (404) |
| https://designfiles.co/pricing | vendor page | no | yes (404) |
| https://www.houzz.com/pro/pricing | vendor page | no | yes (404) |
| https://materio.co/blog/key-takeaways-from-session-3-purchase-orders-and-tracking | vendor page | no | yes (404) |
| https://www.getmeti.com/ | vendor page | no | yes (404) |
| https://chartable.com/podcasts/the-kate-show/episodes/127642630-the-best-interior-designer-tool-for-tracking-product-material-orders | podcast | no | yes (redirect to 404) |
| https://www.ibisworld.com/united-states/number-of-businesses/interior-designers/1410/ | other (market data) | no | yes (empty 202) |

**Totals:** 23 URLs; 13 gave evidence, 3 loaded without evidence, 7 refused or failed. By type: 15 vendor pages, 3
trade press, 3 podcast pages, 1 association, 1 market-data page. GitHub repos linked under each gap were read through
GitHub's API (repos created since 2024-12-01).

**Bias note:** the designers' voices come from one publisher (Business of Home) and one coach's show notes. Most
other pages are vendors, and the comparison blogs are written by a rival (DesignFiles). Designers' Facebook groups
and ASID's member forums weren't reachable.

## 5. Reach notes

- **ASID:** 13,500 design members, 43 chapters ([ASID](https://asid.org/about)). The member directory wasn't read.
- **Business of Home:** a trade publication with a designer advice podcast (source of most voices above).
- **Coaches and podcasts:** the Interior Design Business Podcast and others run paid academies; their audiences are
  designers who buy business tools.
- **Ten in a week?** Yes. Designers run public portfolio sites with contact forms, and local search finds them. Zach
  contacts them himself.

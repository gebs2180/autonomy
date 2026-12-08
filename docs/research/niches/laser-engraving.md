# Laser engraving shops: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter applies: personalized engraving needs no lawyer, and nothing here moves
money between users. A personalization tool must not render customers' logos or trademarks for them; it takes the
customer's text and file as given.

The buyer is a small engraving shop: a walk-in shop, or a home business selling personalized items on Etsy or its own
store with a diode, CO2 or fiber laser.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | Many new builds for this buyer since 2025: a free Etsy-to-LightBurn order cleaner (2026-11), an engraving business's own Wix personalizer app, a shop owner's AI-built work-order platform, an engraving shop's order form on GitHub, and Shopify and WooCommerce engraving-preview add-ons. | [Preburn](https://forum.lightburnsoftware.com/t/preburn-free-etsy-order-items-csv-cleaner-for-lightburn-variable-text/193812), [DesignForge](https://www.wix.com/app-market/buitenwerfengraves-designforge), [FlowTrax post](https://app.therundown.ai/community/posts/c19f35ca-85b6-40bf-ae32-fd1aa8a271af) |
| Funded software | 3 | Maker inventory tools (Inventora from $23, Stocksmith from $24 a month) handle orders and production but not proofs. Etsy itself added up to five custom-option fields per listing in 2026. No tool found does proof approval. | [Inventora pricing](https://inventora.com/laser-engraving-inventory-software/), [Stocksmith](https://stocksmith.io/pricing/), [Etsy announcement](https://community.etsy.com/forum/announcements-290/topic/updated-730-improvements-for-custom-orders-182702/) |
| Buyers pay | 3 | Tools for them are priced at $16–120 a month (DesignForge, Inventora), but no engraver was read saying they pay for one. | [DesignForge](https://www.wix.com/app-market/buitenwerfengraves-designforge), [Inventora](https://inventora.com/laser-engraving-inventory-software/) |
| Reach | 3 | IBISWorld counts 560 engraving-services businesses in 2026, which leaves out home and Etsy sellers. The LightBurn forum is public and busy. No association. Etsy shop pages refused (403). | [IBISWorld](https://www.ibisworld.com/united-states/number-of-businesses/engraving-services/5469/), [LightBurn forum](https://forum.lightburnsoftware.com/t/laser-engraving-for-business/179069) |
| Risk | 5 | Names and dates for gifts, shipping addresses. No legal blocker if the tool doesn't generate trademarked art. | |
| **Total** | **16** | The quick score was 18, so the change is **−2**: builder density (−1) and funded software (−1). The quick score's gap is the most crowded part of this niche. | |

## 2. Who already builds here

**Free, indie or owner-built tools** (built for this buyer):

- [Preburn](https://forum.lightburnsoftware.com/t/preburn-free-etsy-order-items-csv-cleaner-for-lightburn-variable-text/193812)
  (2026-11-08): free, local browser tool. Turns an Etsy Order Items export into a LightBurn Variable Text CSV, flags
  blank personalization, instructions mixed into the text, emoji and missing glyphs, and drafts a message to the
  buyer. A paid jig-file tool "may come later".
- [DesignForge](https://www.wix.com/app-market/buitenwerfengraves-designforge) (Wix app): by B-Engraved LLC, an
  engraving business. $16 a month, 14-day trial. Shoppers design text, art and photos on the product page; the shop
  gets engrave and LightBurn SVG files per order and an order dashboard. Date not shown; no reviews yet.
- FlowTrax ([post](https://app.therundown.ai/community/posts/c19f35ca-85b6-40bf-ae32-fd1aa8a271af), "Sep 4", © 2026):
  a walk-in laser and UV/DTF shop owner built a work-order platform with Claude Cowork, ChatGPT and Base44. Intake at
  the counter, printed work order, Kanban stages to pickup, SMS through Twilio, Square and Shopify connectors.
- GitHub (created since 2024-12-01): [primus-order](https://github.com/primusengraving/primus-order) (2026-04-03, an
  engraving business's order page: text to engrave, logo yes/no, event date, sent by SMS or Messenger),
  [shopify-engraving-preview](https://github.com/madihafqasim/shopify-engraving-preview) (2026-10-26, a free Liquid
  snippet saving engraving text and font to the order),
  [storelly-ai-engraving](https://github.com/WPPlugins/storelly-ai-engraving) (2026-12-04, a WooCommerce plugin with SVG
  preview and per-order SVGs), [engravecalc](https://github.com/zfranke/engravecalc) (2025-08-09, "Pricing Tool for
  laser engraving machines"; description via the GitHub API, page not read).
- [MakerQue](https://www.producthunt.com/p/makerque-production-queue-organized) (Product Hunt, "6mo ago", "Built by a
  maker"): production stages for laser, embroidery and DTF shops. Price not shown.
- Free form templates: [Jotform's engraving order app](https://www.jotform.com/app-templates/custom-engraving-order-app)
  (text, font, quantity, due date).

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [Inventora](https://inventora.com/laser-engraving-inventory-software/) | Starter $23, Business $48, Growth $120 a month; save 18% yearly | Blanks and materials, COGS, production with due dates, syncs Etsy, Shopify and others. No personalization intake or proofs. |
| [Stocksmith (was Craftybase)](https://stocksmith.io/pricing/) | Pro $24 ($20 yearly), Studio $49, Indie $99, Business $199, Growth $349 a month | Maker inventory and costing; not engraving-specific. |
| Etsy custom options ([announcement](https://community.etsy.com/forum/announcements-290/topic/updated-730-improvements-for-custom-orders-182702/)) | Included with Etsy | Up to five text, option or file fields per listing; an extra charge for personalized text. Dated "Updated 7/30" with a beta from August 2025 to April 2026. |

LightBurn (the design and laser-control software most of these shops run) sells licenses; its price page wasn't read.

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Personalization intake with proof and approval (the quick score's gap) | 5, plus Etsy's own fields (filling) | $3,648 |
| 2. Production queue from order to pickup | 2–3, one owner-built with AI tools (filling) | $4,200 |
| 3. Job pricing from laser minutes, setup and blanks | 1 | $1,056 |

All three are small because the only readable count (560) leaves out home and Etsy sellers, who are likely most of
the buyers; and all three are being built already.

**Niche buyers for all three gaps:** IBISWorld counts 560 engraving-services businesses in the US in 2026, covering
laser and other engraving ([IBISWorld](https://www.ibisworld.com/united-states/number-of-businesses/engraving-services/5469/)).
Use 560. It undercounts badly: home sellers on Etsy aren't in it, and no count of them could be read (Etsy shop pages
refused with 403).

### Gap 1: personalization intake with proof and approval

**Problem:** buyers send names and dates in free-text boxes, with typos, instructions mixed into the text, or text cut
off. A mis-engraved blank is lost material and a remake.

**Evidence:**

- A laser vendor's application lab: "the biggest profit leak is preventable mis-engraves", recommending "No approval,
  no run" ([Tyvok, updated 2026-09-24](https://tyvok.com/blogs/news/tyvok-p2-personalization-proofing-approval-guardrails)).
  A machine seller, not a seller of the fix.
- A developer built Preburn because Etsy exports need cleaning: it flags blank personalization and "possible
  instructions" in the text ([LightBurn forum, 2026-11-08](https://forum.lightburnsoftware.com/t/preburn-free-etsy-order-items-csv-cleaner-for-lightburn-variable-text/193812)).
- A new shop owner: "custom make every letter every time I get an order"
  ([LightBurn forum, 2025-09](https://forum.lightburnsoftware.com/t/laser-engraving-for-business/179069)).
- An Etsy seller's thread title: "Personalization cut off after ONE WORD"
  ([Etsy community](https://community.etsy.com/t5/Technical-Issues/4-orders-in-10-Days-Personalization-cut-off-after-ONE-WORD/m-p/141980651));
  the body needs a login and wasn't read.

The problem is clear, but two of the four sources are builders of a fix and the Etsy thread couldn't be read. Etsy
shop policies telling buyers to double-check spelling were seen only in search results. Critic cap: evidence 4.

**What they use today:** Etsy's personalization box and new custom-option fields, LightBurn Variable Text with CSV,
emailed proofs, shop policies that put spelling on the buyer.

**Willingness to pay:** DesignForge at $16 a month is the nearest paid tool; Preburn is free and Etsy's own fields are
free. Critic band: 2–3.

**New entrants**

- **Count: 5 since 2024-12, plus Etsy's own fields. Filling.**
  - Preburn (2026-11-08), a developer; free.
  - [shopify-engraving-preview](https://github.com/madihafqasim/shopify-engraving-preview) (2026-10-26), a web designer;
    free.
  - [storelly-ai-engraving](https://github.com/WPPlugins/storelly-ai-engraving) (2026-12-04), a plugin developer.
  - [primus-order](https://github.com/primusengraving/primus-order) (2026-04-03), an engraving business's own order
    page.
  - [DesignForge](https://www.wix.com/app-market/buitenwerfengraves-designforge), an engraving business (B-Engraved LLC);
    date not shown, counted because it has no reviews yet and sells to Wix stores today.
  - Etsy custom options (2026), the platform itself.
- **Who built them:** two engraving businesses building their own, and three outside developers.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "laser engraving" (318, mostly laser-control software), "engraving order"
    (14: an engraving shop's order page, Shopify and WooCommerce preview tools, Notion templates), "laser
    personalization" (43, shop websites), "etsy personalization" (12, none for engravers), "lightburn etsy" (0).
  - Product Hunt and Indie Hackers: MakerQue (production, not intake).
  - "Inventora alternatives" and roundup pages (zipdo, gitnux: Cin7, Odoo, Katana; not read).
  - App stores: DesignForge (Wix), Makeline (Shopify, "not currently available"), BigCommerce CustomThing (found, not
    read). Shopify personalizer apps generally weren't read.
  - Forums: LightBurn forum's community-built software board (only Preburn is about orders); the FlowTrax post names
    Claude, ChatGPT and Base44. Glowforge's community forum had nothing on business order tracking in search.

**Revenue potential**

- **Niche buyers:** 560 (IBISWorld, 2026).
- **Share with this problem:** 70%, a guess: most engraving shops take personalized text. App buyers: 392.
- **Price:** $16 a month, DesignForge's price.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 1 | $16 | $192 |
| Medium | 2% | 7 | $112 | $1,344 |
| High | 5% | 19 | $304 | $3,648 |

### Gap 2: production queue from order to pickup

**Problem:** orders arrive from Etsy, the shop's site and the counter; jobs wait on blanks, artwork and approvals, and
walk-in customers need to know when to come back.

**Evidence:**

- A walk-in shop owner who built FlowTrax: "we no longer lose previous customer information"
  ([post](https://app.therundown.ai/community/posts/c19f35ca-85b6-40bf-ae32-fd1aa8a271af)).
- A maker's product page: "Instead of sticky notes, spreadsheets, or mental gymnastics"
  ([MakerQue](https://www.producthunt.com/p/makerque-production-queue-organized)). A seller of the fix.
- Inventora's production list with due dates ([Inventora](https://inventora.com/laser-engraving-inventory-software/)).
  A seller of the fix.

One operator voice; the rest are sellers. Critic cap: evidence 3.

**What they use today:** Kanban boards, Inventora or Stocksmith, sticky notes and spreadsheets (per the vendors).

**Willingness to pay:** Inventora at $23–48 a month; MakerQue says it's "Priced for small shops" (no price). Critic
band: 3–4.

**New entrants**

- **Count: 2 dated loosely, plus 1 undated. Filling.**
  - FlowTrax ("Sep 4", © 2026): owner-built with Claude Cowork, ChatGPT and Base44.
  - MakerQue (Product Hunt "6mo ago", so about mid-2026): built by a maker.
  - [Makeline](https://apps.shopify.com/makeline) ("Made-to-Order Queue", date not shown, "not currently available").
- **Who built them:** a shop owner with AI builders, a maker, an individual developer.
- **Searched:** as in gap 1, plus GitHub "laser engraving" and Product Hunt "production queue".

**Revenue potential**

- **Niche buyers:** 560.
- **Share with this problem:** 50%, a guess: shops with several sales channels or a counter. App buyers: 280.
- **Price:** $25 a month, near Inventora's $23 Starter.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 1 | $25 | $300 |
| Medium | 2% | 5 | $125 | $1,500 |
| High | 5% | 14 | $350 | $4,200 |

### Gap 3: job pricing from laser minutes, setup and blanks

**Problem:** engravers don't know what to charge; per-minute rules ignore setup, design time and quantity.

**Evidence:**

- A LightBurn forum thread on what to charge: "A common range is anywhere from $0.50 to $5.00 per minute"; a small-shop
  maker: "Don't use a Cost Plus model."
  ([LightBurn forum, 2025-01](https://forum.lightburnsoftware.com/t/what-does-one-charge-laser-time-to-do-an-engraving/162602)).
- Laser makers publish pricing guides and a free calculator (xTool, OMTech, Thunder Laser; found in search, Thunder
  Laser refused with 403, the others not read).

One thread, and the replies disagree on method rather than asking for a tool. Critic cap: evidence 3.

**What they use today:** rules of thumb ($1 a minute), spreadsheets, free calculators from laser makers.

**Willingness to pay:** weak; machine makers give calculators away. Critic band: 1–2.

**New entrants**

- **Count: 1 since 2024-12.** [engravecalc](https://github.com/zfranke/engravecalc) (2025-08-09), "Pricing Tool for
  laser engraving machines"; description via the GitHub API, page not read.
- **Searched:** GitHub "engraving pricing" (17: engravecalc, store configurators) and "laser engraving price
  calculator" (1, unrelated); laser makers' blogs by web search.

**Revenue potential**

- **Niche buyers:** 560.
- **Share with this problem:** 40%, a guess resting on one forum thread. App buyers: 224.
- **Price:** $8 a month, a guess; free calculators cap it.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 1 | $8 | $96 |
| Medium | 2% | 4 | $32 | $384 |
| High | 5% | 11 | $88 | $1,056 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://forum.lightburnsoftware.com/t/preburn-free-etsy-order-items-csv-cleaner-for-lightburn-variable-text/193812 | forum | yes | no |
| https://forum.lightburnsoftware.com/t/laser-engraving-for-business/179069 | forum | yes | no |
| https://forum.lightburnsoftware.com/t/what-does-one-charge-laser-time-to-do-an-engraving/162602 | forum | yes | no |
| https://forum.lightburnsoftware.com/c/community-laser-talk/community-built-software/96 | forum | yes | no |
| https://forum.lightburnsoftware.com/t/printing-a-proof/1956 | forum | no | yes (404) |
| https://app.therundown.ai/community/posts/c19f35ca-85b6-40bf-ae32-fd1aa8a271af | other (community post by a shop owner) | yes | no |
| https://apps.shopify.com/makeline | app listing | yes | no |
| https://www.producthunt.com/p/makerque-production-queue-organized | app listing | yes | no |
| https://inventora.com/laser-engraving-inventory-software/ | vendor page | yes | no |
| https://inventora.com/pricing-plans/ | vendor page | yes | no |
| https://stocksmith.io/pricing/ | vendor page | yes | no |
| https://tyvok.com/blogs/news/tyvok-p2-personalization-proofing-approval-guardrails | blog (machine vendor) | yes | no |
| https://community.etsy.com/t5/Technical-Issues/4-orders-in-10-Days-Personalization-cut-off-after-ONE-WORD/m-p/141980651 | forum | yes (title only; body needs login) | no |
| https://community.etsy.com/forum/announcements-290/topic/updated-730-improvements-for-custom-orders-182702/ | other (platform announcement) | yes | no |
| https://www.wix.com/app-market/buitenwerfengraves-designforge | app listing | yes | no |
| https://www.jotform.com/app-templates/custom-engraving-order-app | vendor page | yes | no |
| https://www.ibisworld.com/united-states/number-of-businesses/engraving-services/5469/ | other (market data) | yes | no |
| https://github.com/primusengraving/primus-order | repo | yes | no |
| https://github.com/madihafqasim/shopify-engraving-preview | repo | yes | no |
| https://github.com/WPPlugins/storelly-ai-engraving | repo | yes | no |
| https://sawmillcreek.org/archive/index.php/t-96745.html | forum | no | yes (403) |
| https://www.etsy.com/shop/DDWorks | other (Etsy shop policies) | no | yes (403) |
| https://www.thunderlaserusa.com/blog/how-much-to-charge-for-laser-engraving | blog (machine vendor) | no | yes (403) |
| https://craftybase.com/pricing | vendor page | no (redirected to Stocksmith, read there) | no |

**Totals:** 24 URLs; 19 gave evidence, 1 loaded without evidence (the Craftybase redirect), 3 refused and 1 failed
(404). By type: 7 forum pages (2 refused or missing), 6 vendor pages, 3 app listings, 3 repos, 2 machine-vendor blogs
(1 refused), 3 others (a shop owner's post, Etsy's announcement, market data). GitHub was searched through its API,
repos created since 2024-12-01.

**Bias note:** the operator voices are thin: one new shop owner, one walk-in shop owner describing their own build,
and pricing debaters on the LightBurn forum. Etsy shop pages and the Etsy forum body refused or needed a login, and
Reddit (where laser hobbyists gather) wasn't read. The quick score's gap rests mostly on builders and vendors.

## 5. Reach notes

- **Forums:** the LightBurn forum is public and active, including a community-built software board where tools like
  Preburn launch. The Glowforge community forum exists but showed no business threads in search.
- **Etsy:** engraving shops are easy to find by search on Etsy. Etsy's messaging rules weren't read, so contact goes
  through a shop's own website.
- **Walk-in shops:** trophy, awards and gift shops on local maps. IBISWorld's 560 is roughly this group.
- **Ten in a week?** Yes, by Etsy and map search to shops' own websites. Zach contacts them himself.

# Deck and fence builders: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only; no Reddit, no browser and no accounts. Every quote below was
read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies: nothing here needs a lawyer, moves money
between users or serves financial services. Property-line questions come up in fence work; an app that assembles an
HOA packet from the customer's own survey doesn't decide where a line is, and must not claim to.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 1 | Owners are building their own estimators: at least five fence and four deck companies have 2025–2026 repos for their own quoting tool ("for our fencing company"), one from a Google AI Studio template. Plus App Store quote apps and 2026 HOA-review and permit tools. | [PRM fence estimator](https://github.com/lohanmrocha/PRM_FenceEstimator_Codex), [Mid TN Fence Co](https://github.com/mathieupoag-lab/mid-tn-fence-estimator), [Fence Quote Pro](https://apps.apple.com/us/app/id6757386479) |
| Funded software | 3 | DeckPro Studio ($249–1,999 a month) makes permit sets; Projul starts at $2,388 a year; Trex and AZEK give free designers. None found assembles an HOA packet. | [DeckPro Studio](https://deckpro.studio/pricing), [Projul](https://projul.com/blog/best-deck-builder-software/), [Trex](https://trex.com/deck-designer) |
| Buyers pay | 3 | Quote apps charge $5.99 a month; DeckPro says contractors pay drafters "several hundred dollars per deck" (vendor claim). Owners building their own tools suggests they'd rather build than buy. | [DeckPro Studio](https://deckpro.studio/pricing) |
| Reach | 3 | AFA has "over 2,500 members" (undated). No readable deck builder count. Fence companies publish HOA guides by city, so local firms are findable. ContractorTalk refused. | [AFA on Credly](https://www.credly.com/org/american-fence-association) |
| Risk | 4 | HOA packets carry the customer's survey or plot plan, address and photos. No legal blocker if the app only assembles documents. | [Sunrise Fence release](https://www.24-7pressrelease.com/press-release/540167/sunrise-fence-helps-union-county-homeowners-navigate-hoa-fence-approvals) |
| **Total** | **14** | The quick score was 17, so the change is **−3**: builder density (−3) and buyers pay (−1) came in lower; funded software came in higher (+1). | |

## 2. Who already builds here

**Free or hobbyist tools:**

- Manufacturer designers: the [Trex Deck Designer](https://trex.com/deck-designer) ("free 3D deck design software",
  can "generate a blueprint to take to your local building office") and the
  [AZEK Deck Designer](https://apps.apple.com/us/app/id895289263) (free iPad app, 1.0 on 2014-07-19, last updated
  2018-10-17, 41 ratings averaging 1.6).
- [Fence Quote Pro](https://apps.apple.com/us/app/id6757386479) and
  [Deck Pro](https://apps.apple.com/us/app/id6758130136), both by one individual developer (© 2025, versions dated
  without a year, no ratings shown). Fence Quote Pro: free, Pro $5.99 a month or $49.99 a year. Deck Pro: "Generate
  branded PDF quotes instantly"; its description and in-app list show different prices ($9.99 vs $5.99 a month).
- Owner-built estimators on GitHub (see New entrants under gap 3).

**Funded industry software** (prices read from vendor pages):

| Product | Price | Fit |
|---|---|---|
| [DeckPro Studio](https://deckpro.studio/pricing) | Solo $249/mo (1 user, 3 projects); Pro $599/mo; Company $1,999/mo | Design, takeoff, "a five-sheet 11 × 17 permit set"; fences in early access; no HOA packet named |
| [Projul](https://projul.com/blog/best-deck-builder-software/) | "From $2,388/year flat rate"; Core $4,788 a year for up to 10 users | General construction CRM with deck pages |
| Visual Fence Pro, FenceTracer, Fence Forger | Not read (Capterra refused) | Fence drawing on satellite maps and quoting |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. HOA approval packet per job (the quick score's gap) | 0 for contractors; 2 for HOA reviewers and 1 permit checklist | $11,160 |
| 2. Deck permit drawing set | 3 or more: filling | $8,880 |
| 3. Linear-foot and deck quotes on site | 15 or more, many owner-built: filling | $7,200 |

**Niche buyers for all three gaps:** AFA says "With over 2,500 members"
([Credly profile](https://www.credly.com/org/american-fence-association), undated). AFA members are fence and gate
firms, including suppliers. No deck builder count was readable: NADRA's member total isn't on a page that loaded, and
no Census code covers deck builders alone. Use 2,500, which undercounts the whole niche and overcounts installers
within AFA.

### Gap 1: an HOA approval packet per job

**Problem:** in HOA neighborhoods, the fence or deck can't start until the architectural committee approves it, and
the city permit may wait on that approval. The contractor often assembles the packet: the survey with the line drawn,
the style, height, color and product sheets, and the HOA's own form. Committees meet monthly and reject first tries.

**Evidence:**

- A fence franchise's city guide: "We Handle the HOA Paperwork for You", and committees "typically meet once a
  month" ([Top Rail Fence Fort Worth, 2026-03-26](https://toprailfences.com/fort-worth/blog/insights/hoa-fence-approvals-in-fort-worth/)).
- A fence installer's press release: "a typical submission starts with a copy of the home's survey or plot plan"
  ([Sunrise Fence, 2026-11-04](https://www.24-7pressrelease.com/press-release/540167/sunrise-fence-helps-union-county-homeowners-navigate-hoa-fence-approvals)).
- An owner-operator's guide: "Scaled site plan with dimensions, easements, setbacks, and drainage features labeled."
  and "HOA review: 1–4 weeks depending on meeting cadence."
  ([Get Fenced!, 2026-04-28](https://getfenced-website.pages.dev/blog/west-lafayette-hoa-fence-approval/)).
- A deck contractor writing for Decks.com: "Don't be too concerned if your first plan is rejected."
  ([Decks.com, 2022-07-21](https://www.decks.com/resource-index/decking/tips-for-building-deck-hoa/)).
- A software vendor: "That process can take anywhere from two weeks to two months"
  ([Projul, 2024-05-28](https://projul.com/blog/best-deck-builder-software/)).

Four outlets, all contractors' or vendors' marketing. They show the practice (contractors offer to do the paperwork)
and the delay, but none calls the paperwork itself a pain or asks for software. By the critic's rule, a practice
nobody calls a pain caps evidence at 3.

**What they use today:** the HOA's own form, the customer's survey marked by hand ("colored marker", Sunrise Fence),
product photos, and the estimate itself; one fence company says its estimate is detailed enough to submit (found by
search, not read).

**Willingness to pay:** unclear. Companies treat HOA help as a sales feature they do by hand. A packet builder at
$10–20 a month is a guess; nothing shows a contractor paying for this job. Critic band: 3.

**New entrants**

- **Count: 0 for contractors since 2024-12, so not filling.** The HOA side is getting tools, which could change what
  committees accept.
  - HOA reviewers: [betterapps-hq/hoa](https://github.com/betterapps-hq/hoa) (repo created 2026-10-08, 304 commits):
    "AI-assisted design review for HOA architectural applications"; [archie](https://github.com/msobell/archie)
    (2026-05-01): "Reviews resident design requests against community bylaws and guidelines".
  - Permits: PermitPathCopilot (2026-11-28, deck, fence and shed permit checklists for one Maryland county; listing
    only, not read).
- **Who built them:** software developers, for HOA boards. No contractor-built HOA packet tool was found.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "HOA architectural" (23: two reviewer tools, one HOA's online form
    mockup, the rest unrelated), "deck permit" (10), "fence contractor" (47, marketing sites and directories).
  - Product Hunt and Indie Hackers by web search: nothing for this job.
  - "Alternatives" pages: not searched; vendor pages (DeckPro, Projul) don't name an HOA feature.
  - App Store and Google Play: not searched for HOA packets.
  - Forums: ContractorTalk HOA threads found by search; the site redirects bots to a paid-access host, not followed.

**Revenue potential**

- **Niche buyers:** 2,500 AFA members (see above).
- **Share with this problem:** 50%, a guess: residential fence firms in HOA-heavy suburbs, which the four guides above
  are written for. App buyers: 1,250.
- **Price:** $15 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 6 | $90 | $1,080 |
| Medium | 2% | 25 | $375 | $4,500 |
| High | 5% | 62 | $930 | $11,160 |

### Gap 2: a deck permit drawing set

**Problem:** cities want scale framing plans, sometimes elevations and a site plan with setbacks, and a 3D rendering
won't do. Builders draw them by hand, in CAD, or pay a drafter.

**Evidence:**

- Decks.com: "you'll usually need to supply (2) copies of scale drawings"
  ([2022-09-09](https://www.decks.com/resource-index/decking/deck-permit-site-plans/)).
- Deck builders testing CAD for JLC: "you won't get a permit with a 3d rendering"
  ([JLC, 2010-11-02](https://www.jlconline.com/business/deck-design-software_o/)).
- DeckPro Studio's pricing page: contractors "commonly pay a drafting service several hundred dollars per deck"
  ([vendor claim](https://deckpro.studio/pricing)).

Critic band: 3–4; two of three are a trade site and a vendor.

**What they use today:** DeckPro Studio, CAD (SoftPlan, Chief Architect, SketchUp), drafting services, the free Trex
blueprint.

**Willingness to pay:** shown for drafting at the job level; DeckPro starts at $249 a month. Critic band: 4–5.

**New entrants**

- **Count: 3 or more since 2024-12, so filling.**
  - [DeckPro Studio](https://deckpro.studio/pricing) (company, launch date not shown, © 2026).
  - Listing only, not read: deckplan (2026-11-15, "deck permit drawing and material list prototype" for a Winnipeg
    carpenter), permitude-plugin (2026-08-25, "Design a permit-ready deck" via Claude Code), PermitPathCopilot
    (2026-11-28).
- **Who built them:** a funded company, a developer building for one carpenter, and individual developers.
- **Searched:** GitHub "deck permit" (10), "deck design" (1,598, almost all slide decks); Product Hunt by web search
  (nothing); App Store (Deck Pro, AZEK); Capterra and Software Advice listings for DeckPro (403).

**Revenue potential**

- **Niche buyers:** 2,500 (AFA; deck builders not counted separately).
- **Share with this problem:** 30%, a guess: firms that build decks needing permits. App buyers: 750.
- **Price:** $20 a month, a guess well below DeckPro's $249.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 3 | $60 | $720 |
| Medium | 2% | 15 | $300 | $3,600 |
| High | 5% | 37 | $740 | $8,880 |

### Gap 3: linear-foot fence and deck quotes on site

**Problem:** measure the run, count gates, posts and panels, apply a price per linear foot, and send a quote before
leaving the driveway.

**Evidence:** the evidence is the building itself. Fence companies are writing their own tools: "Mobile-Friendly
fencing estimation tool for our fencing company."
([PRM repo](https://github.com/lohanmrocha/PRM_FenceEstimator_Codex)), and "Mid TN Fence Co - Fence Estimating
Dashboard" ([repo](https://github.com/mathieupoag-lab/mid-tn-fence-estimator)). Critic band: 4 for the problem;
willingness to pay a stranger is low.

**What they use today:** spreadsheets, Joist and similar free apps, satellite-map fence tools, their own builds.

**Willingness to pay:** low. Owners build it themselves, and Fence Quote Pro charges $5.99. Critic band: 1–2.

**New entrants**

- **Count: 15 or more since 2024-12, so filling fast.**
  - Owner-built (fence): [PRM](https://github.com/lohanmrocha/PRM_FenceEstimator_Codex) (2026-11-05, "for our
    fencing company"),
    [Mid TN Fence Co](https://github.com/mathieupoag-lab/mid-tn-fence-estimator) (2026-04-11),
    [LoneStarFenceWorks](https://github.com/LoneStarFenceWorks/Fence-Estimator-Tool) (2026-04-14, from a Google AI
    Studio template), and by listing only: Resendiz Fence quote tool (2026-05-16), three Fence Depot estimators
    (2026-07-15 to 2026-08-17), DustBuilt fence tool (2026-03-20).
  - Owner-built (deck), listing only: sagedecks and soteriadecks deck estimators (2026-04-21, 2026-02-18), Judge
    Decks estimator (2025-10-30), an Edmonton deck estimator (2025-08-15).
  - Apps: [Fence Quote Pro](https://apps.apple.com/us/app/id6757386479) and
    [Deck Pro](https://apps.apple.com/us/app/id6758130136) (one developer, © 2025).
- **Who built them:** mostly the buyers themselves or someone at their company, several with AI tools (an AI Studio
  template; a repo named "Codex"). This is the strongest owner-building signal of the four niches in this batch.
- **Searched:** GitHub, repos created since 2024-12-01: "fence estimator" (36), "fence calculator" (89), "fence
  quote" (62), "deck estimator" (29), "deck quote" (52); App Store (the two apps above); Capterra fence listings
  (403); ContractorTalk fence threads (bot redirect, not followed).

**Revenue potential**

- **Niche buyers:** 2,500 AFA members.
- **Share with this problem:** 60%, a guess: residential fence and deck firms that quote on site. App buyers: 1,500.
- **Price:** $8 a month, a guess near Fence Quote Pro's $5.99.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 7 | $56 | $672 |
| Medium | 2% | 30 | $240 | $2,880 |
| High | 5% | 75 | $600 | $7,200 |

The high case is unlikely while owners build their own in an afternoon.

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.decks.com/resource-index/decking/tips-for-building-deck-hoa/ | trade site (Trex-owned) | yes | no |
| https://www.decks.com/resource-index/decking/deck-permit-site-plans/ | trade site (Trex-owned) | yes | no |
| https://trex.com/deck-designer | vendor page | yes | no |
| https://apps.apple.com/us/app/id895289263 | app listing | yes | no |
| https://apps.apple.com/us/app/id6758130136 | app listing | yes | no |
| https://apps.apple.com/us/app/id6757386479 | app listing | yes | no |
| https://deckpro.studio/pricing | vendor page | yes | no |
| https://projul.com/blog/best-deck-builder-software/ | vendor blog | yes | no |
| https://www.jlconline.com/business/deck-design-software_o/ | trade magazine (2010) | yes | no |
| https://www.credly.com/org/american-fence-association | association profile | yes | no |
| https://businessviewmagazine.com/brochures/aug-2021/nadra/5 | magazine | no (no member count on this page) | no |
| https://toprailfences.com/fort-worth/blog/insights/hoa-fence-approvals-in-fort-worth/ | contractor blog | yes | no |
| https://www.24-7pressrelease.com/press-release/540167/sunrise-fence-helps-union-county-homeowners-navigate-hoa-fence-approvals | press release (contractor) | yes | no |
| https://getfenced-website.pages.dev/blog/west-lafayette-hoa-fence-approval/ | contractor blog | yes | no |
| https://www.superiorfenceandrail.com/stlouis/fence-permits-and-hoa-approval-in-chesterfield-what-a-chesterfield-fence-company-handles-for-you/ | contractor blog | no (article body not in fetched text) | no |
| https://www.buildium.com/blog/hoa-architectural-guidelines/ | vendor blog (HOA software) | no (no timing or contractor role) | no |
| https://github.com/LoneStarFenceWorks/Fence-Estimator-Tool | repo | yes | no |
| https://github.com/mathieupoag-lab/mid-tn-fence-estimator | repo | yes | no |
| https://github.com/lohanmrocha/PRM_FenceEstimator_Codex | repo | yes | no |
| https://github.com/betterapps-hq/hoa | repo | yes | no |
| https://github.com/msobell/archie | repo | yes | no |
| https://www.capterra.com/p/10051360/deckpro-studio/ | review site | no | yes (403) |
| https://www.softwareadvice.com/construction/deckpro-studio-profile/ | review site | no | yes (403) |
| https://www.capterra.com/p/10038635/Visual-Fence-Pro/ | review site | no | yes (403) |
| https://www.capterra.com/p/10045959/FenceTracer/ | review site | no | yes (403) |
| https://www.capterra.com/p/10040512/Fence-Forger/ | review site | no | yes (403) |
| https://answers.justia.com/question/2023/03/27/who-s-responsible-to-survey-property-bef-954186 | Q&A site | no | yes (403) |
| https://fencecentral.squarespace.com/news/hoa-friendly-fences | contractor blog | no | yes (404) |

**Totals:** 28 URLs; 18 gave evidence, 3 loaded without evidence, 7 refused or failed. By type: 5 repos, 3 app
listings, 5 contractor pages (1 failed), 6 review or Q&A sites (all refused), 2 vendor pages, 2 vendor blogs (one for
HOA software), 2 Decks.com pages, 2 magazines, 1 association profile. GitHub repos named only by their search listing
aren't counted.

**Bias note:** every HOA voice is a contractor selling HOA help or a vendor selling software, so the pain is inferred
from what they advertise. No deck builder's own words were read, and ContractorTalk redirected to a paid bot-access
host. The owner-built estimators are the most direct signal, and they argue against gap 3.

## 5. Reach notes

- **AFA:** over 2,500 members and chapters; FENCETECH is its annual show.
- **NADRA:** deck and railing association with a member directory, not read.
- **Local:** fence companies publish city-by-city HOA guides, which makes HOA-heavy markets easy to find.
- **Ten in a week?** Yes for fence firms in HOA suburbs, through their own sites. Zach contacts them himself.

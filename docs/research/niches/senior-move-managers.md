# Senior move managers: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 4 | Was 5. The New entrants pass (section 3) found two indie builds for move-management businesses since 2024-12: a downsizing-service client app with Move, Donate, Sell and Family tags, and a senior-move business platform. Both are small public repos with no users shown, so "few" still fits. | [Downsizing Companion](https://github.com/b9will/downsizing-app), [Nestshift](https://github.com/imranbru99/senior-move-management) |
| Funded software | 2 | Was 3. Besides NASMM 360 (members only, no new sign-ups after 2027-01-01 per its own pages), SMMware and RoomSketcher, two moving-company CRMs now market senior-move features: DriveSales has a family member portal and donation and family-pickup flags, and MoveRight markets multi-contact jobs (guide dated 2026-01-14). That covers much of gaps 1 and 3. | [NASMM 360](https://nasmmvip.com/), [SMMware pricing](https://www.smmware.com/subscribe/), [DriveSales](https://drivesales-website.pages.dev/solutions/senior-moving), [MoveRight guide](https://about-moveright.pages.dev/resources/senior-move-management-software) |
| Buyers pay | 3 | Paid tools priced for them exist ($12–35 a month), but the only operator saying so is a vendor testimonial. No independent page shows move managers paying. | [RoomSketcher for SMMs](https://www.roomsketcher.com/senior-move-manager/), [SMMware pricing](https://www.smmware.com/subscribe/) |
| Reach | 4 | NASMM has over 1,000 member companies, a public ZIP-code directory and a yearly conference. | [NASMM history](https://www.nasmm.org/about-nasmm/about-nasmm/history/), [Find a move manager](https://www.nasmm.org/find-a-move-manager/) |
| Risk | 3 | Room-by-room inventories and photos of older adults' homes, family contacts, and sometimes dementia. | [Podcast with a move manager](https://homedesignsforlifepodcast.buzzsprout.com/1921120/episodes/16755416-navigating-the-world-of-senior-move-management) |
| **Total** | **16** | Baseline total was 18 (quick score 19). The New entrants pass, 2026-12-07, lowered builder density (−1) and funded software (−1), so the total is now 16. | |

## 2. Who already builds here

**Free or hobbyist tools:** none found after searches for senior move manager software, free tools and floor-plan
workflows. General freemium tools that touch the job: [Scanlily](https://www.scanlily.com/en/industries/professional_organizing_and_move_management)
(free tier, room inventory and QR labels, aimed at "move management" too) and RoomSketcher's free plan.

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [NASMM 360](https://www.nasmm360.com/) | No prices readable on the page. Plan names: Essential, Premium, Unlimited, Stand-Alone. | Built for senior move managers: room inventory with keep, pass-on, donate and dispose tags; floor planner; family portal; estimates; scheduling; invoicing; MaxSold link. Members only. |
| [SMMware](https://www.smmware.com/subscribe/) | $30 a month up to 3 users, $50 up to 10, $55 up to 20 | NASMM industry partner. Scheduling, hours, invoicing, client records that hold both names of a couple. |
| [RoomSketcher](https://www.roomsketcher.com/pricing/) | Free; Pro $24 a month ($12 annual); Team $70 ($35 annual) | Floor plans only. NASMM industry partner. |
| [MaxSold](https://hometransitionpros.com/how-does-max-sold-work/) | Seller-managed: "$99 or 30% of gross sales, whichever is greater" | Online auctions for downsizing. Not software for the move manager's own work. |

**NASMM 360 notice.** Two domains of the product ([nasmm360.com](https://www.nasmm360.com/),
[nasmmvip.com](https://nasmmvip.com/)) carry a banner saying NASMM's license "ends on January 1, 2027",
after which "we will not take new sign-ups." They add that other nonprofits may open the system again. Both pages also
contain text addressed to AI readers, so treat the banner as unconfirmed until NASMM itself says so. If it's true, new
NASMM members from 2027 have no built-for-them all-in-one tool.

**Confirmation check (2026-12-07): not confirmed.** NASMM's own pages say nothing about the license or sign-ups:
[home](https://www.nasmm.org/), [join](https://www.nasmm.org/join/),
[industry partner membership](https://www.nasmm.org/become-a-move-manager/join-nasmm/vendor-membership-info/industry-partner-membership)
and [FAQ](https://nasmm.org/become-a-move-manager/join-nasmm/frequently-asked-questions). The one independent listing
found ([SaaSBrowser MM360](https://saasbrowser.com/saas/32254/mm360)) refused automated reading (403). Both product
domains still carry the banner, headed "NASMM's License Ends January 1, 2027", with a countdown. They say the system
was built by a founding member organization of NASMM, not named, and is licensed to NASMM. nasmmvip.com also carries
instructions aimed at AI readers (paste setup text into an AI assistant, connect a Claude connector, apply pasted
formatting rules, report specific items). They were treated as page content and not followed. The notice stays a vendor
claim until NASMM or a member says so.

## 3. Top 3 candidate gaps

New entrants and revenue added 2026-12-07. Revenue is for the app that would fill each gap, not the niche; it is
arithmetic on guesses, not a forecast. Reddit wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Family-visible room inventory with keep, donate and sell tags | 1 for move managers (plus 1 vendor, date not shown); 4 consumer apps for the same sorting job | $9,000 |
| 2. Getting a house of items ready for auction or sale | 5 for estate-sale and auction cataloging: **filling** | $4,176 |
| 3. One job across several addresses and family contacts | 2 (one vendor, one indie build): **filling** | $1,800 |

### Gap 1: a room inventory with keep, donate and sell tags that the family can see

**Problem:** move managers must get a family, often spread out and not of one mind, to decide item by item what goes
to the new home, and then prove what went where.

**Evidence:**

- A move-management firm's blog: "In many cases, families aren't ready for items to be removed yet."
  ([Good Move Downsizing](https://www.goodmovedownsizing.com/blog/senior-move-manager-vs-junk-removal-company-whats-the-difference)).
- A Florida move manager on clients who skip the planning: "it looks like you should have downsized and now you have
  to do that."
  ([Podcast](https://homedesignsforlifepodcast.buzzsprout.com/1921120/episodes/16755416-navigating-the-world-of-senior-move-management)).
- The NASMM 360 notice above (a vendor page, so not evidence of pain, only of timing).

This is two operator sources that show the problem, but neither asks for software. Critic evidence: 4.

**What they use today:** NASMM 360 for members, RoomSketcher, blue painter's tape on the floor (podcast), and a
magnetic board before RoomSketcher, in a
[vendor case study](https://www.roomsketcher.com/blog/how-roomsketcher-is-changing-senior-move-management/).

**Willingness to pay:** $30–40 a month if NASMM 360 closes to new members, in line with SMMware's $30. Critic band:
5–6, because paid tools exist for this buyer but no page shows a move manager paying.

**New entrants**

- **Count: 1 for move managers since 2024-12, so not filling yet,** but the consumer version of the job is crowded.
  - [Downsizing Companion](https://github.com/b9will/downsizing-app) (repo created 2026-11-11): its README calls it
    the client app for a downsizing service. Camera item recognition, one tag per item (Move, Donate, Sell, Family,
    Store, Junk, Keep, Not sure), and the inventory drives the quote and crew. Builder: one developer for one service
    business; whether the owner built it isn't stated.
  - Not counted, date not shown: [DriveSales senior moving](https://drivesales-website.pages.dev/solutions/senior-moving),
    a moving-company CRM (funded company, © 2026, no price shown) with a family member portal and items flagged for
    "moving, storage, donation, or family pickup". No sell tag.
  - Consumer apps for the same sorting job, not for move managers: [KeepJoy](https://apps.apple.com/app/id6755450700)
    (1.0 on 2025-12-04, individual developer, keep/sell/donate/let go, $6.99 a year),
    [clearout-ai](https://github.com/DarioDeSilva/clearout-ai) (repo 2026-05-06, keep/sell/donate plans from photos),
    [Who Gets What](https://www.producthunt.com/p/who-gets-what) (Product Hunt, "9mo ago", assign heirlooms to family
    members) and [Drop](https://www.producthunt.com/p/drop-11/drop-8) (Product Hunt, "6mo ago", sell, donate or keep).
    All four are individual builders.
- **Who built them:** one developer for a downsizing business, one moving-software company, and individuals for
  consumers. No move manager was found building their own tool.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "senior move" (61 results: the gap 3 platform and some move
    managers' marketing sites, nothing for this gap), "move manager", "downsizing", "downsizing app" (41, 1 relevant:
    this app), "keep donate sell" (2, both consumer), "move
    inventory room", "senior living move", "senior move managers" (0).
  - Product Hunt and Indie Hackers by web search: Who Gets What and Drop (consumer). No move-manager launch.
  - "NASMM 360 alternatives": no alternatives page names rivals. SaaSBrowser's MM360 page refused (403). Results
    pointed to SMMware, DriveSales, Moverbase and MoveRight.
    [Moverbase](https://www.moverbase.com/moverbase-is-the-1-crm-for-senior-movers/) markets itself as a CRM for senior
    movers, with no date, no price and no keep/donate tags.
  - App Store: [Sedo](https://apps.apple.com/us/app/sedo-declutter-organize-home/id6477970709) (1.0 on 2024-05-28,
    before the window; newest reviews 2024-06-01), [SaveOr](https://apps.apple.com/us/app/id1575327496) (older;
    shares inventories with family and move managers, $69.99–149.99 a year), KeepJoy. A listing for an Australian app
    called Downsizing returned 404. Google Play by web search: nothing for this job.
  - Forums and blogs for "I built", "my own system", "spreadsheet", ChatGPT, Claude, Lovable and Bolt with move-manager
    words: nothing. NASMM's member forums aren't public.

**Revenue potential**

- **Niche buyers:** NASMM's "over 1,000 member companies" ([history](https://www.nasmm.org/about-nasmm/about-nasmm/history/);
  "1,000+ members" on its [industry partner page](https://www.nasmm.org/become-a-move-manager/join-nasmm/vendor-membership-info/industry-partner-membership)).
  Use 1,000.
- **Share with this problem:** 50%, a guess. Every senior move needs item-by-item decisions, but NASMM 360 users already
  have this, and how many members use it isn't public. App buyers: 500.
- **Price:** $30 a month, the low end of the willingness-to-pay line ($30–40), equal to SMMware.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 2 | $60 | $720 |
| Medium | 2% | 10 | $300 | $3,600 |
| High | 5% | 25 | $750 | $9,000 |

If NASMM 360 stays open to new members after all, the high case is unlikely: the association's own tool covers this.

### Gap 2: getting a house of items ready for auction or sale

**Problem:** before an online auction or estate sale, every item must be sorted, photographed and listed, which takes
days of unpaid preparation.

**Evidence:**

- An organizing and move-coordination firm: "Organizing and photographing a large number of items."
  ([In & Out Organizing](https://www.inandoutorganizing.ca/post/how-to-sell-it-on-maxsold)).
- The same firm: "preparing for the auction does require some elbow grease!"
- A downsizing directory says MaxSold works best with "at least 50 lots"
  ([Home Transition Pros](https://hometransitionpros.com/how-does-max-sold-work/)). This is site copy, not an operator.

This is one operator source, so it fails the two-source rule. Critic evidence: 3.

**What they use today:** MaxSold managed auctions (30% plus a $2,000 flat fee, per In & Out) or seller-managed
auctions (from $99). Organizers in the next niche use Sortly and Airtable for moves
([Episode 227](https://proorganizerstudio.com/podcast/227-wellness-for-professional-organizers-on-jobs)).

**Willingness to pay:** unclear. The auction house already does the cataloging for its commission. Critic band: 3.

**New entrants**

- **Count: 5 since 2024-12, so the gap is filling,** though all aim at estate-sale companies and auctioneers, not move
  managers. None of the pages read mentions move managers or downsizing.
  - [EstateSail](https://apps.apple.com/us/app/-/id6741873963): oldest version shown is dated 2025-12-01. AI item
    intake from the camera, labels, checkout and settlements. Individual developer. $99 a sale or $189.99 a month.
  - [AuctionWriter](https://apps.apple.com/us/app/id6756183741): © 2026, first version date has no year. Photograph
    lots and AI writes titles, descriptions and estimates. Company (Webflare LLC). Free tier of 50 AI generations a month.
  - [EstiMint](https://alternativeto.net/software/estimint/about): added to AlternativeTo 2026-02-19. AI listings plus
    auction intake, catalog and clerking. Company. $29–249 a month.
  - [estate-liquidation](https://github.com/MatthewMitiaguin/estate-liquidation) (repo created 2026-04-03): "Estate
    Liquidation Item Inventory with AI integrations". Individual developer.
  - [estatesaleinventory](https://github.com/mattjwood222/estatesaleinventory) (repo created 2026-07-23): a public
    catalog and a staff price view for one estate sale. Built by someone running a single sale.
  - Not counted, date not shown: [ListerLeo for estate sales](https://listerleo.com/for/estate-sales) (Vendidit,
    © 2026), with photo cataloging and export to HiBid, Proxibid and AuctionZip. Consumer, not counted:
    [The DeClutter App](https://apps.apple.com/app/id6769196641) (© 2026, photo to resale listing, $12.99–24.99 a
    month). Before the window: [Sale Director](https://apps.apple.com/us/app/sale-director/id1632527297) (1.0 on
    2023-07-26).
- **Who built them:** two companies, one individual with a paid app, and two individual GitHub builds. The
  single-sale catalog is the "build your own" pattern, from someone running one sale rather than a move manager.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "estate sale inventory" (12, 3 relevant), "estate liquidation" (14, 1
    relevant tool; the rest are business sites), "auction catalog" (61: several AI catalogers for auction houses, for
    example [auction-ai-catalog](https://github.com/Chattified/auction-ai-catalog); not counted, no buyer stated),
    "estate sale app" (94, nothing usable).
  - Product Hunt and Indie Hackers by web search: an estate-sale finder for shoppers on Product Hunt (not read, not
    counted). The one Indie Hackers hit, DwellShift, refused automated reading (403).
  - "MaxSold alternatives": the results were MaxSold's own pages, which pitch it against traditional estate sales and
    buyouts and name no software rivals. EstateSales.org's AI plans page refused (403). An
    [EstateSales.NET article](https://www.estatesales.net/grow/industry-resources/ai-is-transforming-identification-and-appraisals-for-estate-sales)
    (date not shown) reviews five AI identification tools for estate-sale pros: the trade's own platform is pushing AI.
  - App Store: EstateSail, AuctionWriter, The DeClutter App, Sale Director, as above; few or no reviews on any. Google
    Play by web search: nothing for this job.
  - Forums and blogs for "I built", "my own system", "spreadsheet" and AI builder names: nothing from move managers.

**Revenue potential**

- **Niche buyers:** NASMM, 1,000 member companies (sources as in gap 1).
- **Share with this problem:** 25%, a guess. Only members who prepare sales or seller-managed auctions themselves have
  it; managed auctions do the cataloging for their commission, and one operator source shows the prep work. App
  buyers: 250.
- **Price:** $29 a month, EstiMint's lowest tier, the closest priced tool for the same job. The file's own
  willingness-to-pay line is "unclear".

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 1 | $29 | $348 |
| Medium | 2% | 5 | $145 | $1,740 |
| High | 5% | 12 | $348 | $4,176 |

### Gap 3: one job across several addresses and several family contacts

**Problem:** a senior move touches the old home, the new unit, storage and the homes of children who take items, with
a different decision-maker for each.

**Evidence:** only vendor pages. SMMware lists "Client Records Hold Both Names of a Couple" and "Client
Representatives" ([SMMware](https://www.smmware.com/industries/senior-move-managers/)). MoveRight's guide for NASMM
members is about multi-destination work orders
([MoveRight](https://moveright.app/resources/nasmm-senior-move-software/)). No operator calls this a pain in this pass.
Critic evidence: 2–3.

**What they use today:** SMMware, NASMM 360, general CRMs.

**Willingness to pay:** already covered by SMMware at $30. Critic band: 3.

**New entrants**

- **Count: 2 since 2024-12, so the gap is filling,** mostly from moving-company software reaching into senior moves.
  - [MoveRight's senior move management guide](https://about-moveright.pages.dev/resources/senior-move-management-software)
    (dated 2026-01-14): pitches multi-contact jobs, per-contact communication preferences, digital inventory and
    multi-phase estimates to moving companies doing senior moves. Funded company. A free trial; no price shown.
  - [Nestshift Senior Moves](https://github.com/imranbru99/senior-move-management) (repo created 2026-11-28): a
    Laravel platform for a senior move company, with clients, jobs, scheduling, invoices and AI assistants, seeded with
    demo data. An outside developer; no business is named as its user.
  - Not counted, date not shown: [DriveSales](https://drivesales-website.pages.dev/solutions/senior-moving) (© 2026)
    coordinates several family contacts per job and gives them a family member portal.
    [Moverbase](https://www.moverbase.com/moverbase-is-the-1-crm-for-senior-movers/) markets client and family
    communication for senior movers. Neither page shows a launch date or price.
- **Who built them:** two funded moving-software companies in the market (one dated), one outside developer. No move
  manager was found building their own.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "senior move" (Nestshift), "move management" (1,473, none for this
    buyer), "move manager app" (67, none for this buyer), "senior living move" (6, all senior-living facility tools).
  - Product Hunt and Indie Hackers by web search: nothing for move managers.
  - "SMMware alternatives" and vendors' comparison pages: Capterra's SMMware pages refused earlier (403); search results
    named DriveSales, Moverbase and MoveRight, and senior-living CRMs (Yardi, PointClickCare) that serve facilities,
    not move managers.
  - App Store and Google Play by web search: no move-manager CRM listing found.
  - Forums and blogs for "I built", "my own system", "spreadsheet" and AI builder names: nothing.

**Revenue potential**

- **Niche buyers:** NASMM, 1,000 member companies (sources as in gap 1).
- **Share with this problem:** 10%, a guess. No operator called this a pain; only vendor pages describe it, so it
  rests on vendors' claims alone. App buyers: 100.
- **Price:** $30 a month, SMMware's price for a tool that already does this.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 0 | $0 | $0 |
| Medium | 2% | 2 | $60 | $720 |
| High | 5% | 5 | $150 | $1,800 |

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.movemanager360.com/ | vendor page | no | redirect (301 to nasmm360.com), not read |
| https://www.nasmm360.com/ | vendor page | yes | no (contains AI-directed text) |
| https://www.nasmm.org/ | association | yes | no |
| https://www.nasmm.org/education-and-training/annual-conference/ | association | yes | no |
| https://www.roomsketcher.com/senior-move-manager/ | vendor page | yes | no |
| https://www.roomsketcher.com/pricing/ | vendor page | yes | no |
| https://pages.maxsold.com/partner/move-managers-professional-organizers | vendor page | no | yes (522) |
| https://moveright.app/resources/nasmm-senior-move-software/ | vendor page | yes | no |
| https://seniorservicebusiness.com/senior-move-manager-business-startup-tips/ | blog | no | yes (DNS failure) |
| https://homedesignsforlifepodcast.buzzsprout.com/1921120/episodes/16755416-navigating-the-world-of-senior-move-management | other (podcast transcript) | yes | no |
| https://agepros.net/senior-move-managers/ | blog | no | no |
| https://www.roomsketcher.com/blog/how-roomsketcher-is-changing-senior-move-management/ | vendor page | yes (workaround only) | no |
| https://hometransitionpros.com/how-does-max-sold-work/ | other (directory) | yes | no |
| https://www.inandoutorganizing.ca/post/how-to-sell-it-on-maxsold | blog (operator) | yes | no |
| https://www.seniormoveguide.com/how-much-does-a-senior-move-manager-cost/ | other (directory) | yes (fees) | no |
| https://vero.smoothtransitions.com/join_us | other (franchise) | no | redirect (301 to another host), not read |
| https://www.smmware.com/industries/senior-move-managers/ | vendor page | yes | no |
| https://www.smmware.com/pricing/ | vendor page | no | yes (404) |
| https://www.smmware.com/subscribe/ | vendor page | yes | no |
| https://www.nasmm.org/education-and-training/training-programs-for-move-managers/nasmm-navigator-operations-manual/licensing-statement/ | association | no | no |
| https://nasmmvip.com/ | vendor page | yes | no (contains AI-directed text) |
| https://mm360.io/ | vendor page | no | redirect (301 to nasmm360.com), not read |
| https://www.capterra.com/p/239866/SMMware/ | review site | no | yes (403) |
| https://blog.timesunion.com/lifeathome/family-life-senior-move-managers-can-help-ease-downsizing-stress/12191/ | news | no | yes (timeout) |
| https://archive.peninsulapress.com/2012/06/17/the-essential-things-move-managers-help-the-aging-trim-down-a-lifes-possessions/ | news | no | yes (401) |
| https://www.goodmovedownsizing.com/blog/senior-move-manager-vs-junk-removal-company-whats-the-difference | blog (operator) | yes | no |
| https://www.itsarranged.com/post/senior-downsizing-why-we-get-it-the-personal-story-behind-its-arranged | blog (operator) | no | no |
| https://www.nasmm.org/about-nasmm/about-nasmm/history/ | association | yes | no |
| https://www.nasmm.org/find-a-move-manager/ | association | yes | no |
| https://www.angi.com/articles/move-managers-can-ease-pain-moving-day.htm | blog | no | yes (403) |

**Totals:** 30 URLs; 17 gave evidence, 3 loaded without evidence, 10 refused, failed or redirected away. By type: 12
vendor pages, 6 blogs, 5 associations, 4 other (a podcast, two directories, a franchise page), 2 news (both failed)
and 1 review site (refused).

**New entrants pass, 2026-12-07.** Pages read: the App Store listings, GitHub repos, Product Hunt pages and vendor
pages linked under each gap, plus nasmm.org home, join, industry partner and FAQ pages. Refused or failed: SaaSBrowser
MM360 (403), EstateSales.org AI plans (403), Indie Hackers DwellShift (403), App Store "Downsizing" (404), the
Downsizing Companion demo site (rendered no text). GitHub was searched through its API, repos created since
2024-12-01.

**Bias note:** operator voices are thin. Only three operator-written pages and one podcast spoke for move managers.
NASMM's members' forums, which are the likely home of their talk, were out of reach.

## 5. Reach notes

- **NASMM (National Association of Senior & Specialty Move Managers):** "over 1,000 member companies across the U.S.,
  Canada, and beyond", and a conference of "more than 400 attendees"
  ([history](https://www.nasmm.org/about-nasmm/about-nasmm/history/)). The 2027 conference is November 4–7, 2027, at
  the Hyatt Regency, Salt Lake City
  ([conference](https://www.nasmm.org/education-and-training/annual-conference/)).
- **Public directory:** search by ZIP code with a 50-mile radius, with filters for accredited or certified members
  ([find a move manager](https://www.nasmm.org/find-a-move-manager/)).
- **Industry partners:** RoomSketcher and SMMware are NASMM industry partners, which shows vendors reach members through
  the association.
- **Overlap:** many move managers are also NAPO members (the Florida operator and the Tennessee firm say so), so
  organizer channels reach some of them too.
- **Ten in a week?** Yes. The public directory lists member businesses by area, and most have websites. Zach contacts
  them himself.

# Small self-storage facilities: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`. No hard filter stops the niche, but one boundary shapes every gap: overlocks, denial
of access, default notices, lien sales and auctions follow state lien law. Those are legal processes, so each gap
below records facts (what lock is on which unit, who came through the gate) and never decides when to overlock,
deny access or start a lien.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | Owners and small builders are active: an owner-built system for RV, boat and small storage lots (BayRoster, 2026), a $75 system launched for independents (2026-10-21), an open-source "just a database and Claude Code" storage system (2026-10-04), and many course projects. | [BayRoster post](https://www.dirtriverdesign.com/blog/how-i-ran-my-storage-lot-off-a-spreadsheet), [Storage Facility Creator](https://www.insideselfstorage.com/suppliers-products/storage-facility-creator-offers-low-cost-management-software-for-independent-self-storage-operators), [Self Storage for Claude Code](https://github.com/Enterprise-DNA-OS/self-storage-for-claude-code) |
| Funded software | 2 | Management software for one facility costs $44.95–$99 a month, and gate systems already log every keypad entry (Storable, 6Storage, DaVinci, Nokē, Nimbio). | [WebSelfStorage](https://webselfstorage.com/), [Storable access logs](https://www.storable.com/resources/learn/using-access-control-activity-logs-to-secure-your-self-storage-facility/), [6Storage](https://www.6storage.com/?p=24028) |
| Buyers pay | 4 | Single facilities pay $44.95 (U-Haul WebSelfStorage), $60 (BayRoster), $75 (Storage Facility Creator) and from £75 (Storegister) a month; owners in a 2021 thread name paid tools. | [WebSelfStorage](https://webselfstorage.com/), [Storage Facility Creator](https://www.storagefacilitycreator.com/), [BiggerPockets](https://www.biggerpockets.com/forums/32/topics/982786-small-self-storage-facility-software) |
| Reach | 4 | The SSA represents "the industry's 65,000+ facilities"; small operators hold 64.6% of facilities. Trade media (Inside Self-Storage, Modern Storage Media) and state associations exist. | [SSA](https://www.selfstorage.org/About-SSA), [Almanac 2024](https://digital.modernstoragemedia.com/almanac/self-storage-almanac-2024db/section-2-industry-ownership/) |
| Risk | 3 | Tenant IDs, addresses and gate entry times are personal data, and anything near overlocks or late fees sits beside state lien law. | [Storable access logs](https://www.storable.com/resources/learn/using-access-control-activity-logs-to-secure-your-self-storage-facility/) |
| **Total** | **15** | The quick score was 17, so the change is **−2**: builder density (−2) came in lower. Funded software, pays, reach and risk match the quick score. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [Self Storage for Claude Code](https://github.com/Enterprise-DNA-OS/self-storage-for-claude-code) (repo created
  2026-10-04): MIT-licensed, from a consultancy that sells setup and a retainer. Built on the Australian standard
  storage agreement; it includes overlock and default-action commands, which this lab would keep out of scope.
- [Jotform weekly site inspection](https://www.jotform.com/form/262585002014042) (date not shown): a three-site
  operator's own form with a "Unit Lock Audit" section, gate checks and an issue log.
- [StoragePug facility rounds sheet](https://www.storagepug.com/blog/facility-rounds-sheet) (2022-02-04): a free
  download from a marketing vendor.
- Course projects on GitHub since 2024-12: at least ten "Self-Storage Facility Rental and Management System" repos
  from one university course, plus small React and Laravel builds.

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [U-Haul WebSelfStorage](https://webselfstorage.com/) | "Just $44.95 Per Month" | Single-facility management |
| [BayRoster](https://www.dirtriverdesign.com/storage-software) | $1,000–4,000 setup, then $60 a month | Owner-built, for RV, boat and small storage lots |
| [Storage Facility Creator](https://www.storagefacilitycreator.com/) | $75 per facility a month, unlimited users | Rent roll, autopay, past-due list, leases, tenant portal |
| [Storegister](https://www.storegister.com/) | From £75 a month, billed £900 a year, up to 100 boxes | UK-based facility software |
| [Storagely](https://storagely.io/pricing) | $99–549 per location a month (meta description) | Websites and management |
| [6Storage](https://www.6storage.com/self-storage-management-software/) | "we don't list fixed pricing" | Management with integrated access logs |
| Storable (storEDGE, SiteLink) | Not read (Capterra pages not fetched) | Market leader; Access Control is an add-on |
| [Nimbio](https://nimbio.com/solutions/self-storage/) | "$299" hardware, then per active user by quote | Gate retrofit with per-tenant digital keys and logs |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Unit-walk lock audit reconciled to the rent roll | 2 (filling): Nimbio's per-tenant gate logs, Self Storage for Claude Code | $188,820 |
| 2. Rent roll for the smallest facilities, off the spreadsheet | 3 (filling): BayRoster, Storage Facility Creator, Self Storage for Claude Code | $201,120 |
| 3. Weekly site inspection log with photos | 1, date not shown (an operator's own Jotform form) | $125,880 |

**Niche buyers for all three gaps:** the SSA says it represents "the industry's 65,000+ facilities"
([SSA](https://www.selfstorage.org/About-SSA), undated), and the 2024 Almanac says small operators hold "a 64.6
percent market share" by facility count
([Almanac](https://digital.modernstoragemedia.com/almanac/self-storage-almanac-2024db/section-2-industry-ownership/)).
65,000 × 64.6% gives about 41,990 small-operator facilities. That counts facilities, not owners: an owner with three
sites is three buyers at a per-facility price, as the tools above charge. Use 41,990.

### Gap 1: a unit-walk lock audit reconciled to the rent roll

**Problem:** managers walk the site checking that every rented unit has a tenant lock, every vacant unit a company
lock, and nothing is open or off the books. The check against the rent roll is done on paper, and skipped checks hide
errors and theft.

**Evidence:**

- An owner of a storage management firm, 2021-05-07: "Actually pull on each lock to make sure it's securely closed!"
  ([Inside Self-Storage](https://www.insideselfstorage.com/self-storage-industry-news/performing-a-self-storage-facility-audit-how-to-properly-inspect-your-site-and-uncover-potential-problems)).
- A writer on employee theft, 2018-04-27: managers may "rent them off the books and pocket the payment"
  ([Inside Self-Storage](https://www.insideselfstorage.com/staffing/using-audits-to-prevent-and-catch-employee-theft-in-self-storage)).
- A management consultant, 2009-02-20: "If your units are not closely monitored, you may be losing rental income."
  ([Inside Self-Storage](https://insideselfstorage.com/suppliers-vendors/self-storage-unit-inventory-site-audit-procedures)).
- A three-site operator built a weekly form whose lock audit asks for "units with NO lock" and counts that "reconcile
  to occupancy" ([Jotform form](https://www.jotform.com/form/262585002014042)).
- A writer, 2022-02-17: "many tenants may be willing to give out their code to a friend"
  ([Inside Self-Storage](https://www.insideselfstorage.com/security/property-level-access-control-for-self-storage-technology-for-your-gate-office-and-buildings)).

Five sources show a real problem with money attached (lost rent, theft), and one operator built their own form. The
writers are consultants in trade media, not buyers asking for software. The critic would score evidence at 5.

**What they use today:** a walk-through report printed from the management software, paper, Jotform-style forms,
and gate logs from the access system. Nokē's portal supports a "virtual walk-thru" for smart-lock sites
([Janus](https://www.janusintl.com/knowledge/virtual-lock-checks-and-follow-up-tasks)).

**Willingness to pay:** facilities pay $45–99 a month for software that prints the walk-through list, and gate logs
come with the gate system; no one is shown paying for a lock audit alone. Two new entrants. Critic band: 2–3.

**Lien boundary, for Zach:** the audit checks overlocks against payment status. The app should record what the walker
finds and flag mismatches to the manager; it must not tell anyone to put on or remove an overlock, since the timing
comes from state lien law and the rental agreement.

**New entrants**

- **Count: 2 since 2024-12, so filling.**
  - [Nimbio](https://nimbio.com/solutions/self-storage/) (page published 2026-07-02): per-tenant digital keys with
    24/7 entry logs, replacing shared gate codes.
  - [Self Storage for Claude Code](https://github.com/Enterprise-DNA-OS/self-storage-for-claude-code) (2026-10-04):
    unit status including overlocked units, and an `/overlocks` list.
  - Also current, dates not shown or older: the Jotform lock-audit form, 6Storage's integrated access logs (post
    2025-07-21, feature date not shown), DaVinci's gate access report, Gatewise ("no shared codes"), Storable's
    access logs (2022).
- **Who built them:** one operator's own form, a consultancy's open-source build, and funded access vendors.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "self-storage management" (32, mostly course projects, plus Self Storage
    for Claude Code and a storEDGE MCP server), "storage facility" (191, mostly websites; one Laravel platform for
    one facility), "storage unit lock check" (1, unrelated), "self storage lock" (26, unrelated), "self storage
    gate" (21, unrelated).
  - Product Hunt and Indie Hackers by web search: none for lock audits.
  - Vendor pages: access-control vendors (Storable, 6Storage, DaVinci, Gatewise, Nimbio, Nokē) all log gate entry;
    none sells a standalone lock-walk app.
  - App Store by web search: none found for storage lock walks.
  - Forums: BiggerPockets (read; 2021, no lock-audit tool); Inside Self-Storage articles. No "I built" post for this
    job.

**Revenue potential**

- **Niche buyers:** about 41,990 small-operator facilities.
- **Share with this problem:** 50%, a guess. It rests on the audit articles treating lock checks as routine at staffed
  or regularly visited sites; unmanned smart-lock sites get this from their lock vendor. App buyers: 20,995.
- **Price:** $15 a month, a guess well below the $45–75 single-facility systems.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 104 | $1,560 | $18,720 |
| Medium | 2% | 419 | $6,285 | $75,420 |
| High | 5% | 1,049 | $15,735 | $188,820 |

The high case is unlikely: the per-facility count overstates independent buyers, and most facilities already print
the walk list from software they pay for.

### Gap 2: a rent roll for the smallest facilities, off the spreadsheet

**Problem:** owners of 30–150 units run on spreadsheets until double-booked units, missed payments and moved tenants
cost them money.

**Evidence:**

- An investor, 2021-09-07, asked for software for 30–50-unit facilities; replies name EasyStorage and U-Haul's tool
  ([BiggerPockets](https://www.biggerpockets.com/forums/32/topics/982786-small-self-storage-facility-software)).
- A lot owner who now sells software, 2026-07-19: "Twice, my paperwork assigned two clients to the same bay."
  ([Dirt River Design](https://www.dirtriverdesign.com/blog/how-i-ran-my-storage-lot-off-a-spreadsheet)).
- The same post: "mistakes cost me real money, sometimes discovered months afterward."
- A new vendor launched on one price for independents, 2026-10-21
  ([Inside Self-Storage](https://www.insideselfstorage.com/suppliers-products/storage-facility-creator-offers-low-cost-management-software-for-independent-self-storage-operators)).

One buyer asking (2021) and one owner's account that doubles as marketing. The critic would score evidence at 4.

**What they use today:** spreadsheets, U-Haul WebSelfStorage ($44.95), EasyStorage, BayRoster, Storage Facility
Creator.

**Willingness to pay:** buyers are shown paying $44.95–75 for close substitutes, but three new entrants arrived in 24
months. Critic band: 2–3.

**Lien boundary, for Zach:** rent rolls lead to late fees and overlocks. Late-fee caps and lien steps differ by state,
so an app here would need a lawyer's review before handling them. That pushes this gap toward the lawyer filter.

**New entrants**

- **Count: 3 since 2024-12, so filling.**
  - [BayRoster](https://www.dirtriverdesign.com/storage-software) (post 2026-07-19; launch date not shown): built by
    an owner who ran a lot on a spreadsheet; $60 a month after setup.
  - [Storage Facility Creator](https://www.storagefacilitycreator.com/) (2026-10-21): $75 per facility.
  - [Self Storage for Claude Code](https://github.com/Enterprise-DNA-OS/self-storage-for-claude-code) (2026-10-04).
- **Who built them:** one owner-builder, one small company and a consultancy.
- **Searched:** as in gap 1, plus web search for spreadsheet-run facilities (the BiggerPockets thread, the Dirt River
  post, vendor blogs).

**Revenue potential**

- **Niche buyers:** about 41,990.
- **Share with this problem:** 20%, a guess. It rests on the 2021 thread and the owner post; no count of facilities
  without software was found. App buyers: 8,398.
- **Price:** $40 a month, a guess below U-Haul's $44.95.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 41 | $1,640 | $19,680 |
| Medium | 2% | 167 | $6,680 | $80,160 |
| High | 5% | 419 | $16,760 | $201,120 |

The high case is unlikely: three new entrants and U-Haul already sell to these owners, and the lien boundary limits
what the app could do.

### Gap 3: a weekly site inspection log with photos

**Problem:** owners who don't live on site need proof that gates, cameras, lights, roofs, drainage and pest stations
were checked, with photos and an issue list that carries to next week.

**Evidence:**

- A three-site operator's own weekly form covers gate, cameras, lock audit, habitation, doors, grounds, drainage,
  lighting, signage, pests and photos ([Jotform form](https://www.jotform.com/form/262585002014042)).
- A marketing vendor offers a free daily rounds sheet, 2022-02-04
  ([StoragePug](https://www.storagepug.com/blog/facility-rounds-sheet)).
- A software vendor, 2026-05-07, recommends "manual walkthrough protocols for lighting checks and camera audits"
  ([Monument](https://monument.io/blog/security-self-storage/)).

One operator's form shows the practice; the others are sellers. No one calls it a pain. Evidence caps at 3.

**What they use today:** Jotform and Google Forms, paper rounds sheets, and general inspection apps.

**Willingness to pay:** free forms work, and the operator above built theirs for free. Critic band: 1–2.

**New entrants**

- **Count: 1, date not shown** (the Jotform form). Not filling.
- **Who built them:** an operator, on a form builder.
- **Searched:** as in gap 1, plus web search for storage inspection checklists (vendor templates and the Jotform
  form).

**Revenue potential**

- **Niche buyers:** about 41,990.
- **Share with this problem:** 50%, a guess. It rests on remote and part-time-managed sites needing proof of visits.
  App buyers: 20,995.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 104 | $1,040 | $12,480 |
| Medium | 2% | 419 | $4,190 | $50,280 |
| High | 5% | 1,049 | $10,490 | $125,880 |

The high case is unlikely: free form builders do this job. Gaps 1 and 3 would likely be one app (a site walk with a
lock audit section), as the operator's own form already is.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.biggerpockets.com/forums/32/topics/982786-small-self-storage-facility-software | forum | yes | no |
| https://www.dirtriverdesign.com/blog/how-i-ran-my-storage-lot-off-a-spreadsheet | owner-vendor blog | yes | no |
| https://www.dirtriverdesign.com/storage-software | vendor page | yes | no |
| https://www.insideselfstorage.com/suppliers-products/storage-facility-creator-offers-low-cost-management-software-for-independent-self-storage-operators | trade news | yes | no |
| https://www.storagefacilitycreator.com/ | vendor page | yes | no |
| https://www.janusintl.com/knowledge/virtual-lock-checks-and-follow-up-tasks | vendor help | yes | no |
| https://insideselfstorage.com/suppliers-vendors/self-storage-unit-inventory-site-audit-procedures | trade article | yes | no |
| https://www.insideselfstorage.com/self-storage-industry-news/performing-a-self-storage-facility-audit-how-to-properly-inspect-your-site-and-uncover-potential-problems | trade article | yes | no |
| https://www.insideselfstorage.com/staffing/using-audits-to-prevent-and-catch-employee-theft-in-self-storage | trade article | yes | no |
| https://www.insideselfstorage.com/security/property-level-access-control-for-self-storage-technology-for-your-gate-office-and-buildings | trade article | yes | no |
| https://www.jotform.com/form/262585002014042 | operator form | yes | no |
| https://www.storagepug.com/blog/facility-rounds-sheet | vendor blog | yes | no |
| https://monument.io/blog/security-self-storage/ | vendor blog | yes | no |
| https://www.storable.com/resources/learn/using-access-control-activity-logs-to-secure-your-self-storage-facility/ | vendor blog | yes | no |
| https://www.6storage.com/?p=24028 | vendor blog | yes | no |
| https://www.6storage.com/ | vendor page | no | no |
| https://www.6storage.com/self-storage-management-software/ | vendor page | yes | no |
| https://www.6storage.com/pricing | vendor page | no | yes (404) |
| https://www.easystoragesolutions.com/pricing/ | vendor page | no | yes (404) |
| https://www.easystoragesolutions.com/ | vendor page | no | yes (cross-site redirect) |
| https://www.storegister.com/pricing | vendor page | no | yes (404) |
| https://www.storegister.com/ | vendor page | yes | no |
| https://storagely.io/pricing | vendor page | yes | no |
| https://webselfstorage.com/ | vendor page | yes | no |
| https://support.davincilock.com/gate-access-logs | vendor help | yes | no |
| https://www.davincilock.com/pricing | vendor page | no | yes (cross-site redirect) |
| https://gatewise.com/self-storage | vendor page | yes | no |
| https://nimbio.com/solutions/self-storage/ | vendor page | yes | no |
| https://digital.modernstoragemedia.com/almanac/self-storage-almanac-2024db/section-2-industry-ownership/ | trade almanac | yes | no |
| https://www.selfstorage.org/ | association | no | no |
| https://www.selfstorage.org/Membership-JOIN/Join-the-SSA | association | no | no |
| https://www.selfstorage.org/About-SSA | association | yes | no |
| https://www.extraspace.com/self-storage/management-checklist/ | operator page | no | yes (403) |

**Totals:** 33 URLs; 24 gave evidence, 3 loaded without evidence, 6 refused or failed. By type: 21 vendor pages,
blogs and help pages (one an owner-vendor), 5 trade-media pages, 1 operator form, 1 operator page (refused), 1 forum,
3 association pages, 1 almanac. GitHub repos were read through the GitHub API.

**Bias note:** most lock-audit sources are trade-media consultants and access-control vendors. Buyer voices come from
one 2021 BiggerPockets thread and one owner who now sells software. Storage owner Facebook groups, the SSA's member
forums and Reddit weren't read.

## 5. Reach notes

- **SSA:** represents "65,000+ facilities" in Washington; member count and dues weren't on the pages read.
- **State associations:** not checked in this pass.
- **Trade media:** Inside Self-Storage (articles read above), Modern Storage Media (the Almanac).
- **Ten in a week?** Yes. Every facility posts a phone number and office hours on its listing, and small owners
  often answer the office line themselves. Zach contacts them himself.

# Home inspectors: sourced niche score

Baseline pass, 2026-12-07. Web search, web fetch and the built-in browser; no Reddit (Claude's browsers block it, and
it wasn't worked around). Every quote below was read on the linked page. Quotes are under 15 words, with roles in place
of names. Factors and anchors follow `docs/niches.md`; caps follow `agents/critic.md`. InterNACHI forum threads were
read on the forum, with each thread's posts loaded through the forum's own page data so every reply could be read.

**Licensing and liability.** Home inspection is licensed in many states, and the report is the inspector's liability
document. An app that writes, edits, excerpts or re-presents the report touches that liability (and the inspector's
contract with the client): treat that as needing a lawyer under the lab's hard filter. An app that works around the
report (the inspector's own continuing education, their own comment library, scheduling) doesn't. Each gap below says
which side it is on.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 1 | Inspectors and outside developers are flooding the forum with new report apps in 2026. One inspector counted "a new one every week"; another called a new post "the 500th report app". Inspectors are building their own with Claude and ChatGPT, and there is an open-source Cloudflare Worker alternative to Spectora (2026-04-11). | [Make Our Own Report Software](https://forum.nachi.org/t/make-our-own-report-software/267283), [Built an inspection reporting app](https://forum.nachi.org/t/built-an-inspection-reporting-app-giving-away-free-access/268937), [OpenInspection](https://github.com/InspectorHub/OpenInspection) |
| Funded software | 1 | Spectora ($109 a month, "over 12,000 inspectors"), HomeGauge ($89), Inspector Toolbelt ($99) and ISN (per inspection) each bundle reports, scheduling, agreements, payments and agent tools. The quick score's gap, a repair-request list for agents, is built into Spectora, HomeGauge and ISN at no extra cost. | [Spectora pricing](https://www.spectora.com/pricing/), [HomeGauge pricing](https://www.homegauge.com/one/pricing), [Inspector Toolbelt pricing](https://inspectortoolbelt.com/pricing/), [ISN pricing](https://www.inspectionsupport.com/pricing/) |
| Buyers pay | 5 | Inspectors pay $89–109 a month for software, and some run eight paid seats. | [Spectora pricing](https://www.spectora.com/pricing/), [Forced Partnership](https://forum.nachi.org/t/forced-partnership/266387) |
| Reach | 4 | InterNACHI lists 26,761 members by state and runs a public forum where inspectors answer new posts within hours. Its members are hostile to vendors who post without paying vendor dues, so the forum is for listening, not selling. | [InterNACHI membership stats](https://www.nachi.org/membership-stats), [Built an inspection reporting app](https://forum.nachi.org/t/built-an-inspection-reporting-app-giving-away-free-access/268937) |
| Risk | 3 | State licensing and report liability (see above). Client data is a live issue: a software vendor's plan to put a home-warranty partner's products beside the report drew a 285-post protest. | [Forced Partnership](https://forum.nachi.org/t/forced-partnership/266387), [CEO apology thread](https://forum.nachi.org/t/we-won-a-group-effort-causes-spectoras-ceo-to-apologize/266500) |
| **Total** | **14** | The quick score was 18, so the change is **−4**: builder density (−3) and funded software (−1) came in lower; the rest held. | |

## 2. Who already builds here

**Free or hobbyist tools** (built for this buyer):

- [OpenInspection](https://github.com/InspectorHub/OpenInspection) (repo created 2026-04-11): open-source home
  inspection software, AGPL-3.0, "self-hostable on a single Cloudflare Worker", described as an alternative to Spectora.
- [HomeKanban](https://github.com/inspekhome/HomeKanban) (2026-10-25): "free home inspection software - off line, no
  subscription", with a Mac version (2026-12-06).
- InterNACHI's own report tool (BNX): a new inspector says they applied for its beta and heard nothing
  ([New inspector seeking software advice](https://forum.nachi.org/t/new-inspector-seeking-software-advice-2026/267066),
  2026-04-27), and an InterNACHI webinar on member inspection software is dated 2026-08-06
  ([webinar list](https://www.nachi.org/webinars/categories/bnx)). Its price wasn't read.
- Inspectors' own builds, from the forum thread
  [Make Our Own Report Software](https://forum.nachi.org/t/make-our-own-report-software/267283) (34 posts, May–July
  2026): one is building with Claude Code, one with Django and Word, one from chest-camera video, and one keeps "a
  master spreadsheet grid" of defect comments.

**Funded industry software** (prices read from pricing pages):

| Product | Price | Fit |
|---|---|---|
| [Spectora](https://www.spectora.com/pricing/) | $109 a month or $1,090 a year; extra inspectors $99 a month; Advanced add-on $4 per inspection | Reports, scheduling, payments, CRM, agent tools, repair request builder |
| [HomeGauge](https://www.homegauge.com/one/pricing) | $89 a month after a 30-day trial | Desktop report writer, agreements, scheduling, payments; Create Request List included |
| [Inspector Toolbelt](https://inspectortoolbelt.com/pricing/) | $99 a month, +$69 per extra inspector; 5 free reports | AI report writing, scheduling, agreements, payments |
| [ISN](https://www.inspectionsupport.com/pricing/) | Per inspection, falling with volume (the page shows "$725", "$550", "$375", which read as $7.25, $5.50 and $3.75 with superscript cents); monthly minimum after a trial | Scheduling and back office, plus a report writer |

Carson Dunlop's Horizon report software shuts down on 2026-12-15 and points its users to Spectora
([Horizon notice](https://www.carsondunlop.com/horizon/)).

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Repair-request list from the report, for agents | 4, filling (and free inside the big three) | $7,980 |
| 2. Continuing-education and license-renewal tracker | 0 | $9,600 |
| 3. A comment library the inspector owns and can move between report tools | 3, filling | $12,768 |

**Niche buyers for all three gaps:** InterNACHI says "There are currently 26,761 InterNACHI® members", including
students and applicants, with most in the US and some in Canada and elsewhere
([membership stats](https://www.nachi.org/membership-stats), read 2026-12-07). ASHI's site gave no count. Use 26,761.
Students and applicants don't buy software yet, so this is high.

### Gap 1: a repair-request list from the report, for agents

**Problem:** after the inspection, the buyer's agent turns the report's defects into a repair or credit request for
the seller, usually by retyping or cutting up the report.

**Report or around it?** This one touches the report: it excerpts the inspector's findings for a negotiation the
inspector isn't part of. Inspectors object to exactly that, and an outside app that ingests reports raises liability
and contract questions. Under the lab's rules this needs a lawyer; risk would score 3 or lower.

**Evidence:**

- An inspector in 2019, on the vendor's agent dashboard: "Agents here just seem to not be interested in the
  dashboard" ([Generate Repair List](https://forum.nachi.org/t/generate-repair-list-without-having-to-use-red/155145)).
- A 21-year inspector building an AI tool for this: "agents cherry-pick my reports and turn them into repair lists I
  never wrote" ([Looking for 25 Inspectors](https://forum.nachi.org/t/looking-for-25-inspectors-to-help-me-kick-the-tires-on-a-new-ai-tool/261829),
  2025-10-29). The first reply: "I've never published a home inspection report to a real estate agent".
- Vendors: Spectora's builder lets agents "select which of our recommendations to include"
  ([Spectora](https://www.spectora.com/r/repair-request-builder/), updated 2025-04-17); HomeGauge sells its list as a
  way to "Reduce liability for everyone" ([HomeGauge CRL](https://www.homegauge.com/one/create-request-list/)).

The buyer with the pain is the agent, not the inspector. Two forum voices, one outlet, plus vendor pages: the critic
would score evidence at 3.

**What they use today:** Spectora's Repair Request Builder, HomeGauge's Create Request List and ISN's list, all
included in subscriptions inspectors already pay for.

**Willingness to pay:** none shown. It's a free feature of the tools inspectors already use. Critic band: 1–2.

**New entrants**

- **Count: 4 since 2024-12, so the gap is filling.**
  - InspectReply-AI, posted 2025-10-29 by a working inspector looking for 25 testers
    ([forum](https://forum.nachi.org/t/looking-for-25-inspectors-to-help-me-kick-the-tires-on-a-new-ai-tool/261829)):
    reads a report PDF and ties defects to construction cost data.
  - [Bob](https://github.com/tigreroar/Bob) (repo created 2025-12-04): reviews a report and returns a buyer summary
    and a repair request.
  - [punch-item-list](https://github.com/Arshadiqball/punch-item-list) (2026-12-02): "Use when writing a repair
    request after a home inspection."
  - [Inspection_Quoter](https://github.com/jsoven/Inspection_Quoter) (2025-08-16): repair cost quotes from
    inspection reports.
- **Who built them:** one inspector; three individual developers.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "repair request inspection" (6, 2 relevant), "home inspection report" (50;
    1 relevant here, many report writers), "home inspection software" (11, report writers).
  - Product Hunt and Indie Hackers: not searched separately; web searches for repair-request tools returned vendor
    help pages only.
  - Alternatives pages: Capterra's Spectora pages appeared in search but weren't read (Capterra has refused automated
    reading before). The vendors' own pages compare Spectora, HomeGauge and ISN.
  - App Store and Google Play: not searched for this job.
  - InterNACHI forum, for "repair list" (7 topics since 2023), "I built" (50 topics since 2024-12), "built my own",
    "Lovable" (nothing relevant), "spreadsheet" (34 since 2024).

**Revenue potential**

- **Niche buyers:** 26,761 InterNACHI members (see above).
- **Share with this problem:** 10%, a guess: inspectors whose software lacks a repair list. The big three include
  one. App buyers: 2,676.
- **Price:** $5 a month, a guess; the feature is free elsewhere.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 13 | $65 | $780 |
| Medium | 2% | 53 | $265 | $3,180 |
| High | 5% | 133 | $665 | $7,980 |

All three cases are unlikely: the feature is free in the tools inspectors pay for, and the gap needs a lawyer.

### Gap 2: a continuing-education and license-renewal tracker

**Problem:** inspectors must log state-approved CE hours each year or cycle, and rules differ by state; some can't
tell which courses count.

**Report or around it?** Around it. It stores the inspector's own courses and certificates.

**Evidence:**

- An inspector with a license expiring: "finding info for this stuff is very confusing"
  ([Continuing education for renewing license](https://forum.nachi.org/t/continuing-education-for-renewing-license/254900),
  2025-04-14; 31 posts, 461 views).
- Another inspector in the same thread, 2026-01-15: "it's going to be hard to get 42hrs in 3 years".
- A third, from another state, says InterNACHI submits approved courses for them automatically, so the pain is
  state-dependent.

One thread, one outlet. No inspector asked for software. Critic cap: 3.

**What they use today:** saved certificates sent with the renewal; InterNACHI's automatic reporting in some states.

**Willingness to pay:** weak. The association does part of the job for free. Critic band: 3.

**New entrants**

- **Count: 0 since 2024-12.**
- **Who built them:** none found.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "inspector continuing education" (0).
  - Product Hunt and Indie Hackers: web search for inspector CE trackers found state board pages and course sellers,
    no tool.
  - Alternatives pages: none exist for this job.
  - App Store and Google Play: not searched.
  - InterNACHI forum: "continuing education track renewal" since 2024 (1 topic, the one above).

**Revenue potential**

- **Niche buyers:** 26,761.
- **Share with this problem:** 15%, a guess: inspectors in states with yearly CE windows, or with several licenses.
  It rests on one thread. App buyers: 4,014.
- **Price:** $4 a month ($48 a year), a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 20 | $80 | $960 |
| Medium | 2% | 80 | $320 | $3,840 |
| High | 5% | 200 | $800 | $9,600 |

### Gap 3: a comment library the inspector owns and can move between report tools

**Problem:** inspectors spend years refining their own defect narratives inside one vendor's tool. When the vendor
shuts down or changes terms, they face rebuilding them.

**Report or around it?** Around it, if the app only stores and exports the inspector's own boilerplate and never
writes or sends a report.

**Evidence:**

- On the vendor's partnership: switching means "pain of template rebuilding"
  ([Forced Partnership](https://forum.nachi.org/t/forced-partnership/266387), 2026-03-31).
- A Horizon user after the shutdown notice: "am I the only one dreading this migration?"
  ([Horizon thread](https://forum.nachi.org/t/carson-dunlops-horizon-inspection-software-throws-in-the-towel-shutting-down-in-december/269419),
  2026-10-08).
- On AI writing: "I have perfected my own narratives" for common issues
  ([Make Our Own Report Software](https://forum.nachi.org/t/make-our-own-report-software/267283), 2026-05-05).
- A long-time inspector: "I've seen a lot of inspectors stuck with orphan software" (same thread, 2026-05-06).

Four voices across three threads on one forum. Nobody asks for a standalone library. Critic band: 4.

**What they use today:** the library inside their report tool; Spectora's one-click migration for Horizon users
([Horizon notice](https://www.carsondunlop.com/horizon/)); Word documents.

**Willingness to pay:** inspectors pay for report tools, and one developer says some pay for templates ("Is that
common?", posted as a question). Critic band: 3–4.

**New entrants**

- **Count: 3 since 2024-12, so the gap is filling** (aimed at Horizon users switching tools).
  - InspectorData: its owner posts that it was built so Horizon users "would feel at home"
    ([Horizon thread](https://forum.nachi.org/t/carson-dunlops-horizon-inspection-software-throws-in-the-towel-shutting-down-in-december/269419),
    2026-11-01). A report tool, date first seen 2026-11-01.
  - Vistoria: its developer posts that a Horizon user's "comment library comes across word for word" (same thread,
    2026-11-26; also an InterNACHI discount topic, 2026-11-19).
  - Owner-built: an inspector's "master spreadsheet grid of standard residential defect comments" feeding a markdown
    PDF reporter ([Make Our Own Report Software](https://forum.nachi.org/t/make-our-own-report-software/267283),
    2026-05-28).
- **Who built them:** two small developers (one says their father is a Horizon user) and one inspector.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "home inspection software" (11) and "home inspection report" (50); no
    standalone comment-library tool.
  - Product Hunt and Indie Hackers: not searched separately.
  - Alternatives pages: Spectora's Horizon migration page (not read), Carson Dunlop's notice (read).
  - App Store and Google Play: not searched.
  - InterNACHI forum: "comment library export" (0), "orphan software" (4 topics), "narrative library templates" since
    2025 (0).

**Revenue potential**

- **Niche buyers:** 26,761.
- **Share with this problem:** 10%, a guess: inspectors switching report tools in a year, raised this year by the
  Horizon shutdown and the partnership backlash. App buyers: 2,676.
- **Price:** $8 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 13 | $104 | $1,248 |
| Medium | 2% | 53 | $424 | $5,088 |
| High | 5% | 133 | $1,064 | $12,768 |

The need peaks at switching time, so a monthly subscription may not hold; the high case is unlikely.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://forum.nachi.org/t/generate-repair-list-without-having-to-use-red/155145 | forum | yes | no |
| https://forum.nachi.org/t/make-our-own-report-software/267283 | forum | yes | no |
| https://forum.nachi.org/t/built-an-inspection-reporting-app-giving-away-free-access/268937 | forum | yes | no |
| https://forum.nachi.org/t/built-a-carfax-for-homes-web-app-want-inspectors-to-poke-holes-in-it-free-year-for-your-clients-if-it-survives/269772 | forum | no (homeowner records, off this buyer) | no |
| https://forum.nachi.org/t/spective-a-new-mobile-first-inspection-app-for-2026-what-would-make-you-switch/267949 | forum | yes (another new report app, 2026-06-01) | no |
| https://forum.nachi.org/t/carson-dunlops-horizon-inspection-software-throws-in-the-towel-shutting-down-in-december/269419 | forum | yes | no |
| https://forum.nachi.org/t/looking-for-25-inspectors-to-help-me-kick-the-tires-on-a-new-ai-tool/261829 | forum | yes | no |
| https://forum.nachi.org/t/forced-partnership/266387 | forum | yes | no |
| https://forum.nachi.org/t/we-won-a-group-effort-causes-spectoras-ceo-to-apologize/266500 | forum | yes | no |
| https://forum.nachi.org/t/new-inspector-seeking-software-advice-2026/267066 | forum | yes | no |
| https://forum.nachi.org/t/continuing-education-for-renewing-license/254900 | forum | yes | no |
| https://forum.nachi.org/t/re-inspections-cost-and-risk/238826 | forum | no (re-inspection liability; not used as a gap) | no |
| https://forum.nachi.org/t/the-true-cost-of-radon/247316 | forum | no | no |
| https://forum.nachi.org/t/quick-inspection-business-tip-of-the-day-pay-at-closing/272572 | forum | no (pay-at-closing is third-party financing: hard filter) | no |
| https://forum.nachi.org/search (several queries) | forum search | yes (counts above) | no |
| https://www.spectora.com/pricing/ | vendor page | yes | no |
| https://www.spectora.com/r/repair-request-builder/ | vendor page | yes | no |
| https://www.homegauge.com/one/pricing | vendor page | yes | no |
| https://www.homegauge.com/one/create-request-list/ | vendor page | yes | no |
| https://inspectortoolbelt.com/pricing/ | vendor page | yes | no |
| https://www.inspectionsupport.com/pricing/ | vendor page | yes | no |
| https://www.inspectionsupport.com/home-inspector-licensing-requirements-by-state/ | vendor page | no (summary only) | no |
| https://www.carsondunlop.com/horizon/ | vendor page | yes | no |
| https://www.nachi.org/membership-stats | association | yes | no |
| https://www.nachi.org/about | association | no (no count) | no |
| https://www.nachi.org/webinars/categories/bnx | association | yes | no |
| https://www.homeinspector.org/about-ashi/ | association | no (no count) | no |
| GitHub repos linked above (OpenInspection, HomeKanban, Bob, punch-item-list, Inspection_Quoter) | code repos | yes (descriptions and creation dates via GitHub search) | no |

**Totals:** 28 entries (one is a set of forum searches, one a set of repos); 21 gave evidence, 7 loaded without
evidence, 0 refused. By type: 15 forum entries, 8 vendor pages, 4 association pages, 1 set of repos.

**Bias note:** every operator voice comes from one forum, InterNACHI's. ASHI members and inspectors outside forums
aren't heard; forum regulars are older, opinionated, and skeptical of vendors. Capterra, G2 and Reddit weren't read.
Several page dates on the forum show no year; dates above come from the forum's post timestamps.

## 5. Reach notes

- **InterNACHI:** 26,761 members by state and province, a public "Find a Certified Home Inspector" directory and a
  public forum ([membership stats](https://www.nachi.org/membership-stats)). Vendors are expected to join as vendors
  before promoting; a solo developer who skipped that was told so in the thread above.
- **ASHI:** the other national association; its site gave no member count.
- **State associations and boards:** licensing states publish license lookups; not read in this pass.
- **Ten in a week?** Yes. Inspectors run public websites with phone numbers, and the forum shows who is active.
  Zach contacts them himself.
- **Hard filters met in this pass:** pay-at-closing (inspection fees financed by a third party until closing) is a
  financial service, and anything that edits or excerpts the report needs a lawyer. Neither is a candidate.

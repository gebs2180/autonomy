# Boarding kennels and dog daycares: sourced niche score

Baseline pass, 2026-12-07. Web search, web fetch and the GitHub API only, no Reddit and no browser. Every quote below
was read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies: no lawyer is needed to launch, no money moves
between users, nothing gambling-like, not financial services.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 4 | No free or hobbyist tool for a facility's daycare floor. GitHub repos created since 2024-12 are mostly course projects and facility websites; one landing page for a kennel booking tool (Ireland). One shelter volunteer built a Google Sheets playgroup tracker, for shelters, not businesses. | GitHub API (see Gap 1), [CCASPG](https://github.com/backofthenapkin/CCASPG) |
| Funded software | 1 | Crowded and cheap. Gingr, MoeGo, Time To Pet, Revelation Pets, KennelBooker, PawPartner, PocketSuite and DaySmart all sell daycare and boarding plans from about $50 to $209 a month. MoeGo shipped a Playgroup feature on 2026-07-10, which is the quick score's gap. | [Gingr](https://www.gingrapp.com/pricing), [MoeGo changelog](https://www.moego.pet/changelog/dog-daycare-playgroup), [KennelBooker](https://kennelbooker.com/gingr-alternative) |
| Buyers pay | 5 | Facilities pay $49.99–209 a month for software built for them; vendors' plans are priced for daycares and boarding. | [Gingr](https://www.gingrapp.com/pricing), [Time To Pet](https://www.timetopet.com/pricing), [Revelation Pets](https://www.revelationpets.com/pricing), [PawPartner](https://pawpartner.com/daycare) |
| Reach | 4 | IBPSA has a public member directory and, per a 2019 news article, "More than 8,000" members; facilities are local businesses with public sites. | [San Antonio Report](https://sanantonioreport.org/not-just-a-pet-project-dog-day-care-part-of-a-growing-pet-care-industry/), [IBPSA](https://ibpsa.com/about/) |
| Risk | 4 | Pet-owner contact details and behavior and bite records. Incident records could matter in a dispute, so wording must stay factual, but no legal blocker. | [Time To Pet safety post](https://www.timetopet.com/blog/dog-daycare-boarding-facility-safety) |
| **Total** | **18** | The quick score was 19, so the change is **−1**: funded software came in at 1, not 2, because a funded tool shipped the playgroup feature in July 2026 and several others flag temperament already. | |

## 2. Who already builds here

**Free or hobbyist tools.** None found for a facility's daycare floor after GitHub searches ("dog daycare" 190 repos,
"kennel management" 40, "dog boarding kennel" 5, "playgroup dogs" 1, "dog daycare incident" 0, all created since
2024-12-01) and web searches. What exists:

- [CCASPG](https://github.com/backofthenapkin/CCASPG) (repo created 2025-04-24): Google Sheets and Apps Script for a
  shelter's playgroup team; its README lists tracking which dogs play well together as a key feature. For shelters,
  not businesses.
- [kennelkeeper-landing](https://github.com/Jackdunne9/kennelkeeper-landing) (2026-10-19): a landing page for booking,
  vaccination tracking and daily updates for independent boarding kennels in Ireland. No README, no playgroup feature
  stated.
- Course projects ("Doggy-Daycare", several created 2026-09-14) and console apps; not products.

**Funded industry software** (prices read from pricing pages unless marked):

| Product | Price | Fit |
|---|---|---|
| [Gingr](https://www.gingrapp.com/pricing) | Spa $109, Play $169, Stay $179 with its payments ($209 without) a month; annual $100 / $142 / $154 | Daycare and boarding; "Custom icons flag what your team needs at a glance", including "a favorite playgroup" ([Gingr daycare](https://www.gingrapp.com/dog-daycare-software)) |
| [MoeGo](https://www.moego.pet/changelog/dog-daycare-playgroup) | Daycare prices not shown ("Book a demo"); grooming plans $49–159 a month | Playgroup feature launched 2026-07-10 on Growth and Ultimate: groups from evaluations, capacity, saved groups for returning dogs |
| [Time To Pet](https://www.timetopet.com/pricing) | Facility $79 a month | Boarding, daycare, play yards |
| [Revelation Pets](https://www.revelationpets.com/pricing) | Silver $60, Gold $77 a month | Daycare and boarding; no playgroup feature listed |
| [KennelBooker](https://kennelbooker.com/gingr-alternative) | From $49.99 a month | Gingr alternative; its page says it was "last checked in September 2026" |
| [PawPartner](https://pawpartner.com/daycare) | $99.99 a month | Tags dogs into playgroups; "Offer required temperament tests" |
| [PocketSuite](https://pocketsuite.io/post/auto-grouping-daycare-pets-into-playgroups-by-size-and/) | Icons on Premium and higher (price not read) | Temperament and size icons; grouping stays manual |
| [DaySmart Pet](https://www.daysmart.com/pet/pricing/) | $29–199 a month; daycare and boarding calendars $25 a month each | Grooming-first |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Playgroup compatibility tracking | 1 (MoeGo's Playgroup feature, funded, 2026-07-10); 1 shelter spreadsheet, not counted | $28,800 |
| 2. Incident and bite log with re-evaluation follow-up | 0 | $14,400 |
| 3. Staff-to-dog ratio log per play yard | 0 | $9,600 |

**Niche buyers for all three gaps:** IBPSA, "More than 8,000" members, per a
[2019 San Antonio Report article](https://sanantonioreport.org/not-just-a-pet-project-dog-day-care-part-of-a-growing-pet-care-industry/)
(published 2019-01-23, updated 2020-01-31). The same article cites IBPSA's estimate of "32,000 pet boarding facilities
in the United States". IBPSA's own About page gives no count. Use 8,000, the reachable association. Members include
groomers, sitters and walkers, so not all run group play. The figure is seven years old.

### Gap 1: playgroup compatibility tracking

**Problem:** staff must decide each morning which dogs play together. Which dogs clashed, which play well and which
need a smaller group live in staff heads, so a new hire or a new shift can mix the wrong dogs.

**Evidence:**

- An anonymous submission read on a trainer's podcast: "Most places stick your dog where they have room and call it a
  day." ([The Everyday Trainer, 2024-10-04](https://www.buzzsprout.com/1280702/episodes/15867243-uncovering-the-dark-side-of-doggy-daycares-horror-stories-and-industry-insights)).
  A customer's or ex-staff complaint, not an operator's.
- A software vendor's guide: "A daycare's playgroup sort will always need a human eye on the final call"
  ([PocketSuite](https://pocketsuite.io/post/auto-grouping-daycare-pets-into-playgroups-by-size-and/), date not shown).
- A software vendor's safety post: "Reassessing behavior periodically helps facilities adjust groupings before issues
  arise." ([Time To Pet, 2026-03-05](https://www.timetopet.com/blog/dog-daycare-boarding-facility-safety)).

No operator was found calling this a pain in their own words. Two of three sources are vendors, which the critic
doesn't count, so evidence caps at 3.

**What they use today:** icons and notes in their booking software (Gingr, PocketSuite, PawPartner tags), MoeGo's
Playgroup feature since July 2026, and staff memory.

**Willingness to pay:** low for a separate tool. Facilities already pay $50–209 a month for software that flags
temperament and, in MoeGo's case, saves playgroups. A pairwise "these two clashed" history is the only piece not found
in vendor pages. A guess of $15 a month as an add-on. Critic band: 2–3, because the job sits inside tools this buyer
already pays for.

**New entrants**

- **Count: 1 since 2024-12, from a funded company, so not filling by the two-entrant rule, but taken by an
  incumbent.**
  - [MoeGo Playgroup](https://www.moego.pet/changelog/dog-daycare-playgroup) (changelog dated 2026-07-10): groups dogs
    from their evaluations, shows group capacity, assigns before arrival and can "Auto-assign returning daycare dogs
    based on their saved playgroup." It doesn't track which pairs of dogs clashed.
  - Not counted: [CCASPG](https://github.com/backofthenapkin/CCASPG) (2025-04-24), a shelter volunteer's Google Sheets
    tracker of which dogs play together, for shelter playgroups.
- **Who built them:** one funded company; one shelter volunteer for a shelter. No facility owner was found building
  their own.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "dog daycare" (190: course projects and facility sites), "playgroup dogs"
    (1, CCASPG), "dog temperament" (22: breed datasets and adoption apps), "kennel management" (40: student and
    console apps), "pet boarding software" (9: none for this job).
  - Product Hunt by web search: pet-service marketplaces, nothing for daycare playgroups (search results only, not
    read).
  - "Gingr alternative": [KennelBooker's comparison page](https://kennelbooker.com/gingr-alternative) names Gingr's
    tiers; no playgroup tool. Capterra, G2 and GetApp pages were not read.
  - App Store by web search: facility-branded booking apps (Dogtopia, Camp Bow Wow and single-facility apps) for
    owners; none for playgroup sorting. Not read.
  - Forums and blogs for "spreadsheet", "whiteboard" and AI builder names: nothing from an operator. An operator's SOP
    article on fights ([Partners Dogs](https://knowledge.partnersdogs.com/managing-fights-and-bites)) is behind a
    sign-in and wasn't read.

**Revenue potential**

- **Niche buyers:** IBPSA, about 8,000 members (2019).
- **Share with this problem:** 40%, a guess. It rests on group play being a daycare practice; groomers, sitters and
  walkers in IBPSA don't run playgroups. App buyers: 3,200.
- **Price:** $15 a month, a guess for an add-on beside a $50–209 booking system.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 16 | $240 | $2,880 |
| Medium | 2% | 64 | $960 | $11,520 |
| High | 5% | 160 | $2,400 | $28,800 |

The high case is unlikely: the buyer would pay twice for a job their booking system now partly does.

### Gap 2: an incident and bite log with re-evaluation follow-up

**Problem:** after a scuffle or bite, the facility must record what happened, tell owners, decide whether the dog
returns to group play and re-test it. These records are scattered across employee comments and paper forms.

**Evidence:**

- A software vendor: "Incident reports aren't just paperwork; they're tools for improvement, accountability, and
  trust." ([Time To Pet, 2026-03-05](https://www.timetopet.com/blog/dog-daycare-boarding-facility-safety)).
- A software vendor's guide: "Maintain records of each evaluation and have this information ready"
  ([Gingr](https://www.gingrapp.com/blog/keeping-dog-daycare-fight-free), date not shown).
- An anonymous submission on the trainer's podcast, about report cards: "They would sit down at a desk and then make
  everything up." ([The Everyday Trainer](https://www.buzzsprout.com/1280702/episodes/15867243-uncovering-the-dark-side-of-doggy-daycares-horror-stories-and-industry-insights)).

Two vendor pages and one anonymous complaint. No operator described incident records as a pain. Evidence caps at 3.

**What they use today:** Gingr's "Employee Comments" and icons, booking-system notes, paper forms.

**Willingness to pay:** low to medium. Every facility software keeps notes; none read showed a structured incident
record with a re-test date. A guess of $10 a month. Critic band: 3.

**New entrants**

- **Count: 0 since 2024-12.**
- **Who built them:** none found.
- **Searched:** GitHub "dog daycare incident" (0) and "dog daycare" (190, none for this job); App Store and Product Hunt
  by web search (nothing); vendor pages above; the operator SOP page (sign-in, not read).

**Revenue potential**

- **Niche buyers:** IBPSA, about 8,000 members.
- **Share with this problem:** 30%, a guess: facilities with group play and enough staff that records pass between
  shifts. App buyers: 2,400.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 12 | $120 | $1,440 |
| Medium | 2% | 48 | $480 | $5,760 |
| High | 5% | 120 | $1,200 | $14,400 |

### Gap 3: a staff-to-dog ratio log per play yard

**Problem:** facilities aim to keep a set number of dogs per staff member in each yard through the day, and some
local rules ask for it. Booking software counts check-ins, not who is in which yard each hour.

**Evidence:**

- Gingr's Play plan: "Monitor daily attendance to maintain safe staff-to-pet ratios"
  ([Gingr pricing](https://www.gingrapp.com/pricing)).
- MoeGo's Playgroup feature shows group capacity ([changelog](https://www.moego.pet/changelog/dog-daycare-playgroup)).
- A vendor's post says daycare standards recommend separating dogs by size, play style or energy
  ([Time To Pet](https://www.timetopet.com/blog/dog-daycare-boarding-facility-safety)).

All vendor pages; a practice, not a pain. Evidence caps at 3, likely 2.

**What they use today:** attendance counts in booking software; whiteboards are likely but no source showed them.

**Willingness to pay:** weak. Critic band: 2–3.

**New entrants**

- **Count: 0 since 2024-12.** MoeGo's group capacity view (2026-07-10) is the nearest.
- **Who built them:** none found.
- **Searched:** the same GitHub, App Store and Product Hunt searches as Gap 1; no ratio tool found.

**Revenue potential**

- **Niche buyers:** IBPSA, about 8,000 members.
- **Share with this problem:** 20%, a guess: larger daycares with several yards. App buyers: 1,600.
- **Price:** $10 a month, a guess.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 8 | $80 | $960 |
| Medium | 2% | 32 | $320 | $3,840 |
| High | 5% | 80 | $800 | $9,600 |

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.gingrapp.com/pricing | vendor page | yes | no |
| https://www.gingrapp.com/dog-daycare-software | vendor page | yes | no |
| https://www.gingrapp.com/blog/keeping-dog-daycare-fight-free | vendor page | yes | no |
| https://www.moego.pet/changelog/dog-daycare-playgroup | vendor page | yes | no |
| https://www.moego.pet/pricing (and pricing-about?companyType=4) | vendor page | yes (no daycare prices shown) | no |
| https://www.timetopet.com/pricing | vendor page | yes | no |
| https://www.timetopet.com/blog/dog-daycare-boarding-facility-safety | vendor page | yes | no |
| https://www.revelationpets.com/pricing | vendor page | yes | no |
| https://www.daysmart.com/pet/pricing/ | vendor page | yes | no |
| https://kennelbooker.com/gingr-alternative | vendor page | yes | no |
| https://pocketsuite.io/post/auto-grouping-daycare-pets-into-playgroups-by-size-and/ | vendor page | yes | no |
| https://pawpartner.com/daycare | vendor page | yes | no |
| https://ibpsa.com/about/ | association | yes (no count) | no |
| https://sanantonioreport.org/not-just-a-pet-project-dog-day-care-part-of-a-growing-pet-care-industry/ | news (2019) | yes | no |
| https://www.petcareservices.org/ | other (consumer review site, not an association) | no | no |
| https://www.dogster.com/statistics/pet-daycare-dog-boarding-industry-statistics | other (statistics) | no | yes (403) |
| https://knowledge.partnersdogs.com/managing-fights-and-bites | operator SOP | no (sign-in page) | yes (sign-in) |
| https://blubrry.com/3562671/145056765/ep-66-... | podcast (operator-hosted) | no | yes (redirect to another host, not followed) |
| https://www.buzzsprout.com/1280702/episodes/15867243-... | podcast (trainer, anonymous submissions) | yes | no |
| GitHub repos linked above | repo | yes | no |

**Totals:** 20 URLs plus GitHub; 15 gave evidence, 1 loaded without evidence, 4 refused or not read. By type: 13
vendor pages, 2 podcasts, 1 association, 1 news article, 1 operator SOP, 2 other.

**Bias note:** almost all evidence is vendor marketing. The one outside voice is an anonymous submission on a trainer's
podcast, which speaks for pet owners and ex-staff, not facility owners. Operator voices for this niche likely live in
Facebook groups, IBPSA's members-only resources and Reddit, none of which was read. The operator-hosted Pet Boarding
and Daycare Podcast (Barkleigh) exists but its episode pages redirected and weren't read.

## 5. Reach notes

- **IBPSA:** public member directory at business.ibpsa.com (seen in search results, not read) and members in "more than
  10 countries" ([IBPSA](https://ibpsa.com/about/)).
- **Pet Boarding and Daycare Podcast** (Barkleigh): an operator-hosted show with software episodes (show notes seen in
  search results only).
- **Local clusters:** facilities are storefront businesses with public websites and Google listings, so ten in a week
  is easy by hand.
- **Ten in a week?** Yes. The harder question is whether any would switch or add a tool, since most already pay
  $50–209 a month.

## Deep check (2026-12-09)

A second pass on one gap: gap 2, an incident and bite log with a re-evaluation follow-up. It was picked over gap 1
because MoeGo shipped playgroups in July 2026, and the one piece of gap 1 no vendor sells (which pairs of dogs
clashed) would come out of incident records anyway. Web search, the in-app browser, web fetch and the GitHub API;
Reddit wasn't read, and no account, download or contact was made. Every page below was read on 2026-12-09 unless the
source log says it was refused; quotes are under 15 words, with roles in place of names.

### Verdict: drop

**What decided it:** evidence 3 and willingness to pay 2. Every source is still a vendor or a template seller; no
operator was read calling incident records a pain. And the main tools now do most of the job: MoeGo records each
incident with type, pets, injuries, a vet visit and up to ten attachments, and flags the pet with a red paw icon;
ProPetWare has had incident types with severity since 2019. The missing pieces (a re-test date, a hold on group play,
a note to the owner) are features a vendor can add in a sprint.

**What would change it:** operators, in IBPSA's resources, the Pet Boarding and Daycare Podcast or their own groups,
describing a dog returned to group play without a re-test, or a state inspector citing missing incident records
(North Carolina's kennel inspection pages and Colorado's PACFA reporting page refused or returned no text).

### What changed

| Question | Baseline (2026-12-07) | Deep check |
|---|---|---|
| Operators describing the problem | None; vendors and one anonymous complaint | Still none |
| Incident records in facility software | Gingr comments and icons; no structured record with a re-test date | MoeGo: structured incident record with attachments (help article updated the day before this pass); ProPetWare: severity levels since 2019 |
| New entrants since 2024-12 | 0 | 1, funded (MoeGo's incident logging, blog 2025-01-30) |
| Evidence score | Cap 3 | 3 |
| High-case yearly revenue | $14,400 | $14,400 (count re-read, unchanged) |

### 1. Demand evidence

**(a) The problem exists.**

- Time To Pet's facility safety post: "Incident reports aren't just paperwork; they're tools for improvement,
  accountability, and trust."
  ([Time To Pet, 2026-03-05](https://www.timetopet.com/blog/dog-daycare-boarding-facility-safety)). A vendor; the post
  doesn't say Time To Pet sells an incident feature.
- The baseline's anonymous submission on a trainer's podcast (staff making report cards up) wasn't re-read.

**(b) People look for or build a fix.**

- MoeGo's blog: "Record fights, injuries, illnesses, or bites directly from the Home View or Pet Profile."
  ([MoeGo, 2025-01-30](https://www.moego.pet/blog/track-pets-manage-lodging-log-incidents)).
- MoeGo's help article lists the fields: incident type, pets, location, date and time, staff injury, pet injury, vet
  visit, a description and attachments. Alerts go to staff: "It goes to staff of the incident's location"
  ([MoeGo help](http://help.moego.pet/en/articles/12833403-how-to-record-and-manage-pet-incidents), "Updated
  yesterday"). No owner notice, re-test date or group-play hold is mentioned.
- ProPetWare: incident types with "varying levels of severity: Low, Medium and High", a "resolve" step with notes, and
  "These incidents are for facility eyes only"
  ([ProPetWare, 2019-09-17, updated 2023-08-25](https://www.propetware.com/knowledge-base/how-do-i-add-an-incident-report/)).
- All three are sellers of a fix and don't count as independent evidence. Template sellers (Paperform, an Etsy
  spreadsheet, a grooming association's bite form) appeared in search results and weren't read.

**(c) Someone pays.** Facilities pay $50–209 a month for software that now includes incident records. Nobody is shown
paying for an incident log alone.

**Not readable:** an operator's incident-report policy (Partners Dogs, sign-in page); North Carolina kennel inspection
documents (two 404s, one PDF with no readable text); Colorado PACFA's death and escape reporting page (403).

Evidence 3: three vendor pages and no operator voice; the critic doesn't count sellers of a fix.

### 2. Competition and New entrants

**New entrants (since 2024-12)**

- **Count: 1, funded, so not filling by the two-entrant rule, but taken by an incumbent.** MoeGo's incident logging
  (blog dated 2025-01-30; help article updated 2026-12-08).
- **Not counted:** DoggieDashboard (free up to 10 pet profiles, $40 a month after; no launch date shown, and its feature
  list doesn't name incidents) ([DoggieDashboard](https://doggiedashboard.com/)). PocketSuite's 2026 comparison of
  Gingr, MoeGo, Goose, DaySmart Pet, Paw Partner and PocketSuite doesn't mention incident reports
  ([PocketSuite](https://pocketsuite.io/post/pet-daycare-software-comparison-2026/)).
- **Who built them:** funded vendors. No operator-built tool found.
- **Searched:** GitHub repos created since 2024-12-01 for "dog daycare incident" (0), "kennel incident" (1, unrelated)
  and "dog daycare" (193: course projects and facility sites); web searches for daycare incident report software,
  Gingr and MoeGo incident features in 2026, and operator forum threads on bite logs.

### 3. Buyer count and price

- **Niche buyers:** 8,000. "More than 8,000 are members of IBPSA"
  ([San Antonio Report, 2019-01-23](https://sanantonioreport.org/not-just-a-pet-project-dog-day-care-part-of-a-growing-pet-care-industry/),
  re-read today). Seven years old, and members include groomers, sitters and walkers. No newer count was found on
  IBPSA's pages.
- **Share with the problem:** 30%, the baseline's guess: facilities with group play and enough staff that records pass
  between shifts. App buyers: 8,000 × 30% = 2,400.
- **Price:** $10 a month, the baseline's guess for an add-on.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 12 | $120 | $1,440 |
| Medium | 2% | 48 | $480 | $5,760 |
| High | 5% | 120 | $1,200 | $14,400 |

The high case is unlikely: MoeGo customers already have the record.

### 4. Scores (critic-style)

| Factor | Score | Deciding fact |
|---|---|---|
| Evidence | 3 | Only vendor pages; no operator calls incident records a pain |
| Willingness to pay | 2 | The job sits inside $50–209 tools this buyer already pays for; MoeGo and ProPetWare record incidents. New entrants: 1, funded |
| Ease | 8 | Pets, incidents, a re-test date, a group-play hold and an email to the owner |
| Risk | 7 | Owners' contacts and bite records about their dogs; records like these can matter in a dispute, so retention and access need care |

Hard filter F doesn't apply, and no other hard filter does.

### 5. Reach

Unchanged from the baseline: storefront facilities with public sites, and IBPSA's directory.

### Source log for this pass

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.timetopet.com/blog/dog-daycare-boarding-facility-safety | vendor blog | yes (vendor) | no |
| https://www.moego.pet/blog/track-pets-manage-lodging-log-incidents | vendor blog | yes (competition) | no |
| http://help.moego.pet/en/articles/12833403-how-to-record-and-manage-pet-incidents | vendor help | yes (competition) | no |
| https://www.propetware.com/knowledge-base/how-do-i-add-an-incident-report/ | vendor help | yes (competition) | no |
| https://doggiedashboard.com/ | vendor | yes (price) | no |
| https://pocketsuite.io/post/pet-daycare-software-comparison-2026/ | vendor comparison | no (no incidents) | no |
| https://sanantonioreport.org/not-just-a-pet-project-dog-day-care-part-of-a-growing-pet-care-industry/ | news (2019) | yes (count) | no |
| https://knowledge.partnersdogs.com/incident-reports | operator SOP | no | yes (sign-in) |
| https://ag.colorado.gov/pacfa-death-and-escape-reporting | state regulator | no | yes (403) |
| https://www.ncagr.gov/veterinary/pet-paradise-mooresville/open | state regulator | no (PDF text not extractable) | no |
| https://www.capterra.com/p/248595/DoggieDashboard/reviews/7169266/ | review site | no | yes (403) |

Two more North Carolina inspection links returned 404. GitHub was searched through its API. **Bias note:** as in the
baseline, the evidence is vendor marketing; operators' voices would be in IBPSA's members-only pages and groups.

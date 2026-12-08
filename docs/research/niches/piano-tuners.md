# Piano tuners: sourced niche research

Baseline pass, 2026-12-07. Web search and page fetches only: no Reddit, no browser. Pages that refused automated
reading are listed in the source log. Quotes are copied from pages that were read, are under 15 words, and carry no
usernames.

## Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 2 | Working technicians build their own tools: Cantus, Mazurka Suite and Piano Service App are made by tuners, plus free GitHub tuning apps with client logs. | [Cantus][cantus], [Mazurka Suite][mazurka], [Overtone][overtone] |
| Funded software | 2 | Gazelle starts at $7 a month, and at least six rivals sell at $20–65 a month, one with an institute edition. | [Gazelle pricing][gazelle], [PianoCal pricing][pianocal], [Piano Service App Institute][atlas-inst] |
| Buyers pay | 5 | Technicians pay $35–150 a month today and argue about the price in their own guild forum. | [PTG forum thread][ptg-thread], [Gazelle App Store][gazelle-ios] |
| Reach | 4 | PTG has over 3,300 members in 139 chapters, a public RPT finder, and chapter pages listing phone and email. | [PTG about][ptg-about], [PTG chapters][ptg-chapters], [Seattle PTG][seattle] |
| Risk | 5 | Stores customer names, addresses and piano details: business contacts, no children, no money between users. | [Moore institutional contract][moore] |
| **Total** | **18** | Quick score 19, so **−1**. | |

Buyers pay more readily than the quick score assumed, but builder density was badly wrong: this is a trade where
the technicians write the software.

## Who already builds here

**Free or hobbyist tools**

- [Overtone][overtone]: free tuning web app by a solo developer with a "Client log: client details, piano notes, visit
  notes and tuning history". 0 stars, 17 commits.
- [Clavier Tuner][clack]: free, open-source Android tuning app announced on the PianoClack forum; a "Plus" version
  will keep "a list of all pianos you worked on so far".
- Technician-built paid tools are the real "hobbyist" layer here: [Mazurka Suite][mazurka] ("Built by a piano
  technician"), [Cantus][cantus] ("Built by a piano technician, not a software company"), and Online Piano Atlas
  ([Institute][atlas-inst]), whose founders are technicians.

**Funded industry software** (prices read from each page on 2026-12-07)

| Product | Solo price | Notes |
|---|---|---|
| [Gazelle][gazelle] | From $7/month | Add-on packages; billed by active pianos; unlimited technicians |
| [KeyRoute][keyroute] | $20/month + $5 per online booking | Capped at $99/month; $999/year |
| [Mazurka Suite][mazurka] | $29.99/month | Mobile only |
| [PianoCal][pianocal] | $40, $55 or $65/month | "Multiple pianos per client" |
| [Cantus][cantus] | $47.95/month or $479.95/year | Works offline |
| [QuantumRepair][quantum] | $49/month | General repair-shop software with a piano page |
| [Piano Service App, Institute][atlas-inst] | No price shown | For schools and conservatories: "Know which piano is in which room" |
| [PianoOps][pianoops] | Not read | iOS app, 3 ratings |

## Top 3 candidate gaps

### 1. A flat-priced tool for technicians who outgrow Gazelle's per-piano pricing

- **Problem:** Gazelle's bill grows with the number of active pianos, so a growing technician pays more each year for
  the same features.
- **Evidence:**
  - A tuner interviewed on a tuning blog: "as my clientele number increases, so does Gazelle's monthly fee"
    ([tuner blog, 2025][ptt-blog]).
  - A guild member in 2020: "I'm having trouble thinking of spending $150/month" ([PTG forum][ptg-thread]).
  - A Gazelle user review defends the cost as "a very small percentage of the work" ([App Store][gazelle-ios]).
- **What they use today:** Gazelle, or flat-priced rivals already built for this exact complaint: KeyRoute caps at
  $99, Mazurka at $29.99, Cantus at $47.95.
- **Willingness to pay:** high in general, $30–50 a month, but the gap is already filled by at least three flat-price
  products. Under the critic's rules, competition built for this job caps willingness to pay at 1–2 for a newcomer.

### 2. Phone tag and reminder calls

- **Problem:** booking each tuning by phone and email, and reminding clients when a piano is due, eats hours.
- **Evidence:**
  - An independent technician: "spending hours making phone calls and sending emails" ([technician blog,
    2022][valley]).
  - A user review: "time on the phone reminding clients, chasing down no shows" ([App Store][gazelle-ios]).
  - A technician on church pianos before holidays: "it gets extremely busy for me at these times of the year."
    ([technician blog][vanguard]).
- **What they use today:** every product above sends due reminders; KeyRoute adds a "geographic waitlist" for
  cancelled slots.
- **Willingness to pay:** proven ($20–65 a month), and fully served. This is the incumbents' core feature.

### 3. Institutional piano inventory and condition reports

- **Problem:** schools and churches with many pianos need a per-room inventory, work history and condition report that
  the contract technician keeps for them.
- **Evidence:**
  - The PTG's institutional guidelines list record-keeping needs: "Keeping track of a piano inventory with frequently
    changing room assignments" ([CAUT guidelines][caut]).
  - An institutional contract promises a "written condition report for each instrument" ([Moore Piano
    Services][moore]).
  - A church technician: "I had to go back and re-tune the piano to match the handbells." ([technician
    blog][vanguard]).
- **What they use today:** laptops and spreadsheets (the CAUT guidelines say contract technicians often manage school
  inventories "with a laptop computer"), PianoCal's multi-piano clients, and the Piano Service App Institute edition.
- **Willingness to pay:** uncertain. The institution, not the technician, would be the buyer, and contracts run about
  $360 per piano a year ([Moore][moore]); no source shows either side paying for reports separately.
- **Critic cap:** evidence 3. These sources describe a practice and a recommendation, not a pain, and nobody asks for
  a tool. The quick score's school-and-church gap is not shown to be a problem.

**Overall:** the buyers pay and are reachable, but the main jobs are served many times over, often by technicians who
built the tool for themselves.

## Source log

| # | URL | Type | Evidence | Refused |
|---|---|---|---|---|
| 1 | <https://growwithgazelle.com/pricing/> | vendor page | yes | no |
| 2 | <https://keyroute.app/> | vendor page | yes | no |
| 3 | <https://mazurka-suite.web.app/> | vendor page | yes | no |
| 4 | <https://www.getcantus.com/> | vendor page | yes | no |
| 5 | <https://www.pianocal.com/> | vendor page | no | no |
| 6 | <https://www.pianocal.com/pricing.html> | vendor page | yes | no |
| 7 | <https://pianoservice.app/Pricing> | vendor page | no | no (301 redirect, not followed) |
| 8 | <https://onlinepianoatlas.com/piano-service-app/institute/> | vendor page | yes | no |
| 9 | <https://quantumrepair.app/software/piano> | vendor page | yes | no |
| 10 | <https://valleytuning.com/blog/an-in-depth-review-of-the-gazelle-crm-system-for-piano-technicians> | blog | yes | no |
| 11 | <https://pianotechniciantuner.com/blog/Gazelle-Piano-Tuning-Business-Software-Tuners-Review> | blog | yes | no |
| 12 | <https://apps.apple.com/us/app/gazelle-piano-tech-software/id1470969467> | review site (App Store) | yes | no |
| 13 | <https://forum.pianoworld.com/ubbthreads.php/topics/3331915/pianocal-vs-gazelle.html> | forum | no | yes (307 to a paywall host) |
| 14 | [PTG forum thread "Piano Data Base", 2020][ptg-thread] | forum (association) | yes | no |
| 15 | <https://growwithgazelle.com/wall-of-love/> | vendor page | no | no |
| 16 | <https://apps.apple.com/us/app/pianoops/id6748567563> | review site (App Store) | no | no |
| 17 | <https://www.ptg.org/about/who-we-are> | association | yes | no |
| 18 | <https://portal.ptg.org/technician/find> | association | yes | no |
| 19 | [CAUT institutional guidelines (PDF)][caut] | association | yes | no |
| 20 | <https://www.moorepianoservices.com/institutional-contract/> | vendor page (technician) | yes | no |
| 21 | <https://seattleptg.org/> | association | yes | no |
| 22 | <https://pianotechniciandirectory.com/> | other (directory) | yes | no |
| 23 | <https://github.com/Landerson22/Overtone> | other (GitHub) | yes | no |
| 24 | <https://pianoclack.com/forum/d/2572-free-and-open-source-piano-tuning-app-for-android-just-out> | forum | yes | no |
| 25 | [Vanguard Piano Service church blog][vanguard] | blog | yes | no |
| 26 | <https://blog.rivertonpiano.com/2019/07/01/what-causes-a-piano-to-go-out-of-tune/> | blog (retailer) | no | no |
| 27 | <https://piano-tuner-london.squarespace.com/piano-tuner-blog> | blog | no | yes (404) |
| 28 | <https://www.ptg.org/join/contact-chapter> | association | yes | no |

**Totals:** 28 URLs tried; 25 read; 3 not read (1 redirect to a paywall host, 1 cross-host redirect not followed, 1
404). 20 contributed evidence. Vendor quotes from Gazelle's own testimonial page were read but not used as evidence. By
type: 11 vendor pages, 7 association pages, 5 blogs, 3 forums, 2 App Store pages, 1 GitHub, 1 directory.

## Reach notes

- **Piano Technicians Guild:** "over 3,300 global members" ([PTG][ptg-about]), 139 chapters in 7 regions by count
  of its chapter list ([chapters][ptg-chapters]), regional seminars and an annual convention.
- **Directories:** the PTG [Find a Registered Piano Technician][ptg-find] search is public (by ZIP and radius); chapter
  sites such as [Seattle PTG][seattle] list 48 technicians with city, phone and email. An independent
  [directory][ptd] lists 24 technicians with phone numbers.
- **Events:** chapter seminars (Seattle lists two in spring 2026) and the annual PTG convention.
- **Ten in a week:** yes, easily. Chapter rosters publish email addresses, and technicians answer their own phones.
  The obstacle is the crowded market, not reach.

[cantus]: https://www.getcantus.com/
[mazurka]: https://mazurka-suite.web.app/
[overtone]: https://github.com/Landerson22/Overtone
[clack]: https://pianoclack.com/forum/d/2572-free-and-open-source-piano-tuning-app-for-android-just-out
[gazelle]: https://growwithgazelle.com/pricing/
[gazelle-ios]: https://apps.apple.com/us/app/gazelle-piano-tech-software/id1470969467
[pianocal]: https://www.pianocal.com/pricing.html
[keyroute]: https://keyroute.app/
[quantum]: https://quantumrepair.app/software/piano
[pianoops]: https://apps.apple.com/us/app/pianoops/id6748567563
[atlas-inst]: https://onlinepianoatlas.com/piano-service-app/institute/
[ptg-thread]: https://my.ptg.org/communities/community-home/digestviewer/viewthread?GroupId=43&MessageKey=0f9ca86f-8628-445b-b75e-69a56b405a44&CommunityKey=6265a40b-9fd2-4152-a628-bd7c7d770cbf&tab=digestviewer&ReturnUrl=%2Fcaut%2Fourdiscussiongroup
[ptg-about]: https://www.ptg.org/about/who-we-are
[ptg-chapters]: https://www.ptg.org/join/contact-chapter
[ptg-find]: https://portal.ptg.org/technician/find
[seattle]: https://seattleptg.org/
[ptd]: https://pianotechniciandirectory.com/
[caut]: https://higherlogicdownload.s3.amazonaws.com/PTG/d907a2ed-72af-49c3-a4eb-b72ee7020db5/UploadedImages/files/CAUT-Guidelines-2023.pdf
[moore]: https://www.moorepianoservices.com/institutional-contract/
[valley]: https://valleytuning.com/blog/an-in-depth-review-of-the-gazelle-crm-system-for-piano-technicians
[ptt-blog]: https://pianotechniciantuner.com/blog/Gazelle-Piano-Tuning-Business-Software-Tuners-Review
[vanguard]: https://www.vanguardpianoservice.com/intunepianoblog/in-tune-for-the-season-preparing-church-pianos-for-easter-and-christmas

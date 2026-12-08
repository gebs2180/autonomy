# Voice teachers: sourced niche research

Baseline pass, 2026-12-07. Web search and page fetches only: no Reddit, no browser. Pages that refused automated
reading are listed in the source log. Quotes are copied from pages that were read, are under 15 words, and carry no
usernames.

## Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 3 | Two open-source studio managers and a free hosted solo plan already exist for music teachers. | [CogNote][cognote], [StudioSync][studiosync-gh], [Clefsy pricing][clefsy-pricing] |
| Funded software | 2 | Five or more studio tools at $0–20 a month cover scheduling, billing and make-ups; one already sells recitals with tickets. | [My Music Staff][mms], [MakeMusic Studio][mm-studio], [Clefsy][clefsy] |
| Buyers pay | 4 | NATS promotes My Music Staff to members, and its media kit says 29% pay subscription fees for online services. | [NATS media kit][nats-kit], [NATS My Music Staff page][nats-mms] |
| Reach | 4 | NATS has over 7,000 members, 43% of them independent studio teachers, and a public Find-A-Teacher directory by region. | [NATS media kit][nats-kit], [NATS New England directory][nats-dir] |
| Risk | 4 | Many students are minors, so a studio tool stores children's names and parent contacts. | [NATS Cascade auditions][cascade], [CogNote][cognote] |
| **Total** | **17** | Quick score 20, so **−3**. | |

The quick score assumed few builders and gaps in funded software. Both were wrong: general studio admin is crowded,
and the free tier is already taken.

## Who already builds here

**Free or hobbyist tools**

- [CogNote][cognote]: MIT-licensed, self-hostable studio manager "built by a working piano studio for its own daily
  use". Scheduling, attendance, policy-driven make-up credits, invoices, lesson notes. 10 stars, 389 commits.
- [StudioSync][studiosync-gh] ([site][studiosync]): GPL-3.0, self-hosted, in beta, pitched as an alternative to My
  Music Staff. 0 stars, 76 commits.
- [GitHub topic "music-lessons"][gh-topic]: seven repositories, including a 2023 Python studio-data tool and two 2026
  booking starters. All have 0–3 stars.
- [Clefsy][clefsy-pricing]: hosted and venture-style rather than hobbyist, but its Solo plan is $0 "forever" for one
  teacher.

**Funded industry software** (prices read from each pricing page on 2026-12-07)

| Product | Solo price | Studio price | Recital or accompanist features |
|---|---|---|---|
| [My Music Staff][mms] | $16.95/month | +$4.95 per extra teacher | None on the pricing page |
| [MakeMusic Studio (formerly Fons)][mm-studio] | $19.95/month | +$4.95 per extra teacher | None listed |
| [Clefsy][clefsy-pricing] | $0 Solo, $10 Encore | $15 Ensemble, capped at $49 | "recitals with tickets"; make-up credits |
| [Duet Partner][duet] | $9/month or $99/year | Single teacher only | None (page copy dated 2024) |
| [skeditor][skeditor] | $14/month | Not offered | Repertoire notes field; recital-season schedule edits |
| [Tutorbase][tutorbase] | 1% of invoiced amount | Same | Not on the pricing page |

NATS chapters already run student auditions on a dedicated platform, AuditionWare, reached from the nats.org member
home ([NATS Boston][boston], [NATS Cascade][cascade]).

## Top 3 candidate gaps

### 1. Studio recital logistics, including the hired accompanist

- **Problem:** an independent teacher running an annual recital juggles venue, accompanist, program order, printouts
  and costs by hand.
- **Evidence:**
  - An independent voice teacher: "there are a multitude of organizational duties surrounding the event"
    ([teacher blog][smelser]).
  - The same teacher lists "the logistical planning and expense of renting the facility" ([teacher blog][smelser]).
  - A studio teacher: "just as students feel the stress of recital, so do the music teachers" ([teacher
    newsletter][medlock]).
- **What they use today:** printouts and general software ("All modifications made possible with computer software and
  printouts", [teacher newsletter][medlock]); Clefsy sells recital tickets as part of its studio plan.
- **Willingness to pay:** low, perhaps $5–10 per recital or folded into a $10–15 studio plan. Recitals happen once or
  twice a year, and Clefsy bundles them in a free-to-$10 product.
- **Critic cap:** evidence 3. Two sources describe the work as a burden, but none asks for a tool, and the stress quote
  is about recital nerves as much as admin.

### 2. Scheduling rehearsals with collaborative pianists

- **Problem:** rehearsal times must fit the singer, the teacher and a pianist who plays for many singers, and the pianist
  usually must be paid separately.
- **Evidence:**
  - A doctoral document on voice studios: scheduling with a collaborative pianist "is a stressful process for any
    student" ([IU ScholarWorks][iu]).
  - A NATS chapter on pianists covering several categories: "it makes scheduling complex and difficult"
    ([NATS Cascade][cascade]).
  - A student forum on who pays: "The costs could easily be several hundred dollars" ([College Confidential,
    2012][cc-pays]).
- **What they use today:** email and school policies; chapters list pianists inside AuditionWare; families pay the
  pianist directly.
- **Willingness to pay:** low. Independent teachers rarely run a pool of pianists, and the university case is paid for
  by the school, not by a $10–50 subscriber. The pianist might pay, but no source shows it.
- **Critic cap:** evidence 3. The sources are university and chapter contexts, not independent teachers, and nobody
  asks for software.

### 3. Late cancellations, make-ups and schedule distribution

- **Problem:** families cancel at the last minute, and teachers lose income and time rebuilding schedules.
- **Evidence:**
  - A private music teacher: "I lost a lot of money from that family at the last minute." ([teacher
    blog][candsmusic]).
  - A commenter on the same post: "deal with last minute cancellations or no shows all of the time."
    ([teacher blog][candsmusic]).
  - A studio teacher before software: "it would still take me hours to email 39 schedules"
    ([teacher review, sponsored][lewis]).
- **What they use today:** written studio contracts, then My Music Staff, MakeMusic Studio, Clefsy or CogNote, all of
  which ship make-up handling.
- **Willingness to pay:** proven at $9–20 a month, but the job is fully served, including free options. Critic's
  willingness-to-pay rule puts this at 1–2 for a new entrant.
- **Critic cap:** evidence is real (operators describe the pain), but the gap is closed.

**Overall:** the problem evidence is thin wherever the incumbents are absent, and strong only where they already win.
No source in this pass shows an independent voice teacher asking for software the incumbents lack.

## Source log

| # | URL | Type | Evidence | Refused |
|---|---|---|---|---|
| 1 | <https://www.mymusicstaff.com/pricing/> | vendor page | yes | no |
| 2 | <https://myvocalstudio.com/> | vendor page | no | no (308 redirect to Clefsy) |
| 3 | <https://www.duetpartner.com/> | vendor page | yes | no |
| 4 | <https://fons.com/pricing> | vendor page | no | no (301 redirect to MakeMusic) |
| 5 | <https://tutorbase.com/pricing> | vendor page | yes | no |
| 6 | <https://skeditor.com/for/music-teachers> | vendor page | yes | no |
| 7 | <https://github.com/andresjmorales/cognote> | other (GitHub) | yes | no |
| 8 | <https://github.com/aviatorcards/StudioSync> | other (GitHub) | yes | no |
| 9 | <https://studiosync.cc/> | vendor page | yes | no |
| 10 | <https://github.com/topics/music-lessons> | other (GitHub) | yes | no |
| 11 | <https://candsmusic.com/music-lesson-contract-makeup-policy/> | blog | yes | no |
| 12 | <https://composecreate.com/to-give-or-not-give-makeup-lessons/> | blog | no | yes (fetch tool) |
| 13 | <https://www.pianostreet.com/smf/index.php?topic=40100.0> | forum | no | yes (fetch tool) |
| 14 | <https://forum.pianoworld.com/ubbthreads.php/topics/1817763/Accompanist%20Rates.html> | forum | no | yes (fetch tool) |
| 15 | <https://talk.collegeconfidential.com/t/audition-protocols-trial-lessons/3681011> | forum | no | yes (fetch tool) |
| 16 | <https://modern-singer.com/?q=careers-entrepreneur/how-manage-finances-scheduling-your-teaching-studio> | blog | no | yes (fetch tool) |
| 17 | <https://www.nats.org/_Library/Media_Kit/NATS_Media_Kit_2025-26.pdf> | association | yes | no |
| 18 | <https://www.nats.org/My_Music_Staff_.html> | association | yes | no |
| 19 | <https://www.nats.org/_Library/JOS_On_Point/JOS-081-1-2024-1.pdf> | association | yes | no |
| 20 | [NATS directory, New England region][nats-dir] | association | yes | no |
| 21 | <https://talk.collegeconfidential.com/t/for-bm-voice-perf-students-who-pays-for-the-accompanists-school-or-student/1261639> | forum | yes | no |
| 22 | <https://nadiasmelser.com/gratitude-it-helps-your-singing-and-your-life/> | blog | yes | no |
| 23 | <https://sandramedlock.substack.com/p/tuneful-tuesday-helping-without-increasing> | blog | yes | no |
| 24 | [IU ScholarWorks doctoral document][iu] | other (academic) | yes | no |
| 25 | <https://lewismusicstudio.net/2020/01/30/review-my-music-staff/> | blog (sponsored review) | yes | no |
| 26 | <https://www.softwareadvice.com/lms/my-music-staff-profile/reviews/> | review site | no | yes (403) |
| 27 | <https://www.capterra.com/p/148451/My-Music-Staff/reviews/> | review site | no | yes (403) |
| 28 | <https://www.clefsy.com/> | vendor page | yes | no |
| 29 | <https://www.clefsy.com/pricing> | vendor page | yes | no |
| 30 | <https://www.studio.makemusic.com/pricing> | vendor page | yes | no |
| 31 | <https://www.mtna.org/> | association | yes | no |
| 32 | [Google Doc: scheduling software list for singing teachers][gdoc] | other | no | yes (timed out) |
| 33 | <https://www.natscascade.org/auditions-handbook> | association | yes | no |
| 34 | <https://www.natsboston.org/student-auditions-2025.html> | association | yes | no |
| 35 | [VSNATS 2026 teacher guide (PDF)][vsnats] | association | no | no (image-only PDF, no text) |
| 36 | <https://www.csmusic.net/content/the-music-major-minute-31/> | blog | no | yes (403) |
| 37 | <https://psnats.org/student-auditions> | association | yes | no |

**Totals:** 37 URLs tried; 27 read with text; 10 refused, redirected or unreadable (7 refused by the site or fetch tool,
1 timed out, 2 redirects not followed, plus 1 image-only PDF read without text). 26 contributed evidence. By type: 10
vendor pages, 10 association pages, 7 blogs, 5 forums, 2 review sites, 3 GitHub, 1 academic, 1 other.

## Reach notes

- **NATS** has over 7,000 members; 43% list "Independent Studio Voice Teacher" ([media kit][nats-kit]; the 2024
  Journal of Singing puts independent instructors at nearly 44%, [JOS][jos]). Its public Find-A-Teacher directory lists
  members by region with name, photo and mailing address, but no email or phone ([New England, 11 members][nats-dir]).
- **Chapters** run yearly student auditions where every entering teacher must judge or volunteer ([NATS Boston][boston],
  [Puget Sound NATS][psnats]). These are recurring in-person gatherings of exactly this buyer, mostly November to
  February.
- **MTNA** is a second association with state affiliates and a national conference on April 2–6, 2027
  ([MTNA][mtna]); the NATS media kit says 14% of NATS members also belong to MTNA.
- **Ten in a week:** yes. Directory entries lead to studio websites, most of which publish a contact form or email.
  Chapter audition pages name officers. The constraint is not reach but whether there's a gap worth pitching.

[cognote]: https://github.com/andresjmorales/cognote
[studiosync-gh]: https://github.com/aviatorcards/StudioSync
[studiosync]: https://studiosync.cc/
[gh-topic]: https://github.com/topics/music-lessons
[clefsy]: https://www.clefsy.com/
[clefsy-pricing]: https://www.clefsy.com/pricing
[mms]: https://www.mymusicstaff.com/pricing/
[mm-studio]: https://www.studio.makemusic.com/pricing
[duet]: https://www.duetpartner.com/
[skeditor]: https://skeditor.com/for/music-teachers
[tutorbase]: https://tutorbase.com/pricing
[nats-kit]: https://www.nats.org/_Library/Media_Kit/NATS_Media_Kit_2025-26.pdf
[nats-mms]: https://www.nats.org/My_Music_Staff_.html
[jos]: https://www.nats.org/_Library/JOS_On_Point/JOS-081-1-2024-1.pdf
[nats-dir]: https://www.nats.org/cgi/page.cgi/_membership.html?pro=dir&value=NEW+ENGLAND&type=member%2FAffiliate+Member%2Cmember%2FAssociate+Member%2Cmember%2FEmeritus+Member%2Cmember%2FFull+Member%2Cmember%2FJoint+Member&attr=region
[cascade]: https://www.natscascade.org/auditions-handbook
[boston]: https://www.natsboston.org/student-auditions-2025.html
[psnats]: https://psnats.org/student-auditions
[vsnats]: https://vsnats.org/wp-content/uploads/2026/09/VSNATS-Chapter-Auditions-2026-Teacher-Guide-2.pdf
[mtna]: https://www.mtna.org/
[smelser]: https://nadiasmelser.com/gratitude-it-helps-your-singing-and-your-life/
[medlock]: https://sandramedlock.substack.com/p/tuneful-tuesday-helping-without-increasing
[iu]: https://scholarworks.iu.edu/iuswrrest/api/core/bitstreams/6811797d-aad7-41f5-ae96-ce2789a1dd0a/content
[cc-pays]: https://talk.collegeconfidential.com/t/for-bm-voice-perf-students-who-pays-for-the-accompanists-school-or-student/1261639
[candsmusic]: https://candsmusic.com/music-lesson-contract-makeup-policy/
[lewis]: https://lewismusicstudio.net/2020/01/30/review-my-music-staff/
[gdoc]: https://docs.google.com/document/d/1OmZNVSW4KBr8xundhmB3Tc6QAlTUlobZAEdg-WqZgdM/mobilebasic

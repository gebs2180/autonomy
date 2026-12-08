# Dog trainers: sourced niche score

Baseline pass, 2026-12-07. Web search, web fetch and the GitHub API only, no Reddit and no browser. Every quote below
was read on the linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow
`docs/niches.md`; caps follow `agents/critic.md`. No hard filter applies: no lawyer is needed, no money moves between
users, nothing gambling-like, not financial services.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 1 | The quick score's gap is the most-built job here. Since 2024-12: Dog Homeskool, HeelFlow, PawTrainer ("Built for a real dog trainer's practice"), a trainer business's own homework repo, and several trainer client-portal builds. | [Dog Homeskool](https://apps.apple.com/app/id6630376061), [HeelFlow](https://github.com/dannymckinney88/heelflow), [PawTrainer](https://github.com/DorKaminsky/pawtrainer) |
| Funded software | 1 | Crowded and cheap: HeelYeah from $9.99, BusyPaws $35, PupManager $43, Gingr, PocketSuite and Clicks ($97–129) all sell to trainers, and most list homework, packages and waitlists. | [HeelYeah](https://heelyeah.com/), [BusyPaws](https://busypaws.app/pricing), [PupManager](https://www.pupmanager.com/pricing), [Clicks](https://digiwoof.com/clicks/pricing) |
| Buyers pay | 5 | Trainers pay $10–129 a month for tools built for them; a trainer testimonial on HeelYeah's page describes clients seeing their remaining sessions. | [HeelYeah](https://heelyeah.com/), [BusyPaws](https://busypaws.app/pricing) |
| Reach | 4 | APDT had "over 5,000 members spanning 48 countries" (2021); CCPDT says "Thousands" hold its certifications; trainers run public local businesses. | [PRWeb, 2021-02-26](https://www.prweb.com/releases/k_street_group_announces_membership_with_the_association_of_professional_dog_trainers/prweb17732128.htm), [CCPDT](https://www.ccpdt.org/) |
| Risk | 4 | Client contacts, dog behavior notes and home videos. No legal blocker. | [PupManager](https://www.pupmanager.com/pricing) |
| **Total** | **15** | The quick score was 18, so the change is **−3**: builder density fell from 4 to 1 and funded software from 3 to 1; pays rose from 4 to 5 and reach from 3 to 4. | |

## 2. Who already builds here

**Free or hobbyist tools.** Many new individual builds (GitHub, repos created since 2024-12-01):

- [HeelFlow](https://github.com/dannymckinney88/heelflow) (2026-04-07): "a mobile-first dog training follow-up app
  for private trainers", with homework clients open without logging in.
- [PawTrainer](https://github.com/DorKaminsky/pawtrainer) (2026-08-11): trainer dashboard and owner portal with
  homework, notes and progress, built from one trainer's WhatsApp history.
- [sk9-homework](https://github.com/scentsiblek9-wq/sk9-homework) (2026-05-11): "Dog training homework generator with
  client portal and CRM sync", on an account named for a training business. The repo is empty.
- [ruffhouse-demo](https://github.com/jazablas/ruffhouse-demo) (2026-10-28), a training business's client app demo,
  and [dog-training-app](https://github.com/ABL6710/dog-training-app) (2026-03-30), a client manager in Hebrew.
- HeelYeah's free tier: 1 trainer, 1 client.

**Funded industry software** (prices read from pricing pages unless marked):

| Product | Price | Fit |
|---|---|---|
| [HeelYeah](https://heelyeah.com/) | Free; Sit $9.99 (10 clients); Fetch $49; Heel $99 a month | Homework, follow-up, rebooking, session counts |
| [BusyPaws](https://busypaws.app/pricing) | $35 / $99 / $299 a month | Waitlists and packages on every tier |
| [PupManager](https://www.pupmanager.com/pricing) | $10 a week, billed $43 a month | "Phone-shot videos dropped into homework"; progress charts |
| [Clicks (Digiwoof)](https://digiwoof.com/clicks/pricing) | $97 or $129 a month | All-in-one; automations send homework |
| [Dog Homeskool](https://apps.apple.com/app/id6630376061) | Free; Trainer Premium $19.99 a month or $239.99 a year | Homework and repetition logging |
| [Gingr](https://www.gingrapp.com/dog-training-software) | Not on the page read | Classes, packages, "deposits and waitlists" |
| [PocketSuite](https://pocketsuite.io/dog-training-software/) | Not on the page read | Bookings, packages, payments |
| [Time To Pet](https://www.timetopet.com/pricing) | $25–79 a month | Pet care generally; no training features listed |

## 3. Top 3 candidate gaps

Revenue is for the app that would fill each gap, not the niche; it is arithmetic on guesses, not a forecast. Reddit
wasn't read (see `docs/scout-brief.md`).

| Gap | New entrants (since 2024-12) | High case (5%), yearly |
|---|---|---|
| 1. Homework logs between sessions | 5, filling | $15,000 |
| 2. One plan the whole household follows | 2 (shareable homework links), filling | $4,800 |
| 3. Class waitlists and package balances | 0 new, but every funded tool has it | $42,000 |

**Niche buyers for all three gaps:** APDT, "over 5,000 members spanning 48 countries", per a member company's press
release ([PRWeb, 2021-02-26](https://www.prweb.com/releases/k_street_group_announces_membership_with_the_association_of_professional_dog_trainers/prweb17732128.htm)).
APDT's own about page gives no count. Use **5,000**; not all are in the US or run their own business.

### Gap 1: homework logs between sessions

**Problem:** clients don't practice between sessions, the dog regresses, and the trainer can't see whether homework
was done.

**Evidence:**

- A trainer: "a customer just wasn't doing the homework."
  ([Sam the Dog Trainer, 2012-02-02](https://samthedogtrainer.com/articles/what-if-i-cant-do-the-homework/)), and
  in a later post, "the owner opts to not do the homework"
  ([2023-09-10](https://samthedogtrainer.com/uncategorized/the-dog-ate-your-homework-and-other-confusing-stories/)).
- Business coaches for trainers, voicing a trainer's question: "my clients aren't doing the work, what am I doing
  wrong?" ([Mind Your Own Dog Business, 2024-03-12](https://www.buzzsprout.com/324242/14596077)).
- A gun-dog trainer: "You'll see an erosion in those recently acquired skills"
  ([Gun Dog, 2020-07-03](https://www.gundogmag.com/editorial/professional-dog-training-followthrough-at-home/378582)).
- An AKC article by a certified trainer: "Most trainers assign skills to work on before the next class."
  ([AKC, updated 2026-08-14](https://www.akc.org/expert-advice/training/need-homework-dog-training/)).
- A dog-trainer coach's podcast: "Why wasn't that client able to follow through"
  ([2023-06-09](https://www.buzzsprout.com/2028399/13009362-the-real-reason-your-clients-don-t-follow-through-with-your-training-plan)).

Five independent outlets with trainers describing the problem. The coaches' advice is to change how trainers teach,
not to buy software. The critic would score evidence at 6–7.

**What they use today:** texts, WhatsApp, emailed summaries, and the tools above.

**Willingness to pay:** shown for the bundle (HeelYeah $9.99–99, Dog Homeskool $19.99), but the job is crowded.
Critic band: 1–2, because free and cheap tools built for this buyer and this job exist and five more arrived in the
window.

**New entrants**

- **Count: 5 since 2024-12, so filling.**
  - [Dog Homeskool](https://apps.apple.com/app/id6630376061): oldest shown version 1.1.23 on 2025-11-24, Dog Virtuoso
    Inc.; "No more wondering if a client is practicing between sessions".
  - [HeelFlow](https://github.com/dannymckinney88/heelflow): repo created 2026-04-07, individual.
  - [PawTrainer](https://github.com/DorKaminsky/pawtrainer): repo created 2026-08-11, individual, built for one
    trainer.
  - [sk9-homework](https://github.com/scentsiblek9-wq/sk9-homework): repo created 2026-05-11 on a training business's
    account; empty, so it shows intent, not a product.
  - [ruffhouse-demo](https://github.com/jazablas/ruffhouse-demo): repo created 2026-10-28, a training business's
    client app.
  - Dates not shown, not counted: HeelYeah, PupManager ("Updated June 2026"), Pawgress, Clicks.
- **Who built them:** one company, individual developers, and at least two training businesses building their own.
- **Searched:**
  - GitHub, repos created since 2024-12-01: "dog trainer" (1,057, mostly unrelated), "dog training homework" (1),
    "dog trainer homework" (1: HeelFlow), "dog training client" (11, 5 relevant), "dog trainer app" (86, a few
    individual builds without READMEs).
  - Product Hunt "dog training": DogBase ("for professional K9 teams") and owner apps; no launch dates shown.
  - Alternatives and comparison pages: [K9 of Mine's list](https://www.k9ofmine.com/?p=4066689) (2025-02-03,
    affiliate) names Easy Busy Pets, PocketSuite, Gingr, Precise Petcare, 123Pet, PetExec, ProPet and vcita.
  - App Store: Dog Homeskool. Google Play: not searched separately.
  - Forums for "I built" and AI builder names: none readable; PawTrainer's README is the clearest "built for a real
    trainer" case.

**Revenue potential**

- **Niche buyers:** 5,000 (APDT, 2021).
- **Share with this problem:** 50%, a guess: AKC says most trainers assign homework; private trainers feel it most.
  App buyers: 2,500.
- **Price:** $10 a month, HeelYeah's Sit tier.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 12 | $120 | $1,440 |
| Medium | 2% | 50 | $500 | $6,000 |
| High | 5% | 125 | $1,250 | $15,000 |

The high case is unlikely: the lab would be the sixth new entrant in two years against cheap funded tools.

### Gap 2: one plan the whole household follows

**Problem:** one family member follows the training plan and another undoes it; homework goes to one owner's phone.

**Evidence:**

- Business advisors answering a trainer: "one person is trying to follow the plan, and another is quietly undoing it"
  ([Barks, 2026-05-11](https://www.petprofessionalguild.com/barks/barks-magazine-blog/help-get-the-whole-household-on-board-with-your-training-plan/)).
- The same column: "rarely solved by explaining the training plan again".
- A trainer-built app's README says it replaces "WhatsApp chaos" between trainer and clients
  ([PawTrainer](https://github.com/DorKaminsky/pawtrainer)).

Two outlets, one of them a developer. The critic would cap evidence at 3–4.

**What they use today:** group texts and shared videos.

**Willingness to pay:** low as its own product; it is a feature of homework tools. Critic band: 2.

**New entrants**

- **Count: 2 since 2024-12, so filling.** HeelFlow's homework links open "without needing to log in", so anyone in
  the home can follow them ([HeelFlow](https://github.com/dannymckinney88/heelflow), 2026-04-07); PawTrainer gives
  each client a portal ([PawTrainer](https://github.com/DorKaminsky/pawtrainer), 2026-08-11). Neither names
  households.
- **Who built them:** individual developers.
- **Searched:** the same GitHub, Product Hunt and App Store searches as Gap 1; no tool names households.

**Revenue potential**

- **Niche buyers:** 5,000.
- **Share with this problem:** 20%, a guess resting on one column. App buyers: 1,000.
- **Price:** $8 a month, a guess below the homework tools.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 5 | $40 | $480 |
| Medium | 2% | 20 | $160 | $1,920 |
| High | 5% | 50 | $400 | $4,800 |

### Gap 3: class waitlists and package balances

**Problem:** trainers who run group classes and sell session packages track who is waiting and how many sessions
each client has left.

**Evidence:**

- A trainer, in a testimonial on a vendor page: "They know how many sessions they have left."
  ([HeelYeah](https://heelyeah.com/)).
- Gingr's training page: "Set enrollment requirements, deposits and waitlists so full classes stay full"
  ([Gingr](https://www.gingrapp.com/dog-training-software)).
- A writer on trainer software: "how difficult it can be to keep track of your clients"
  ([K9 of Mine, 2025-02-03](https://www.k9ofmine.com/?p=4066689)), an affiliate list.

All three are vendor or affiliate pages. The critic would cap evidence at 3.

**What they use today:** Gingr, BusyPaws, PocketSuite, HeelYeah, scheduling tools.

**Willingness to pay:** buyers pay $35–129 for tools that already do this. Critic band: 1–2 for a new entrant.

**New entrants**

- **Count: 0 new since 2024-12 with a date shown.** The job is served by funded tools: BusyPaws lists waitlists and
  packages on all tiers ([pricing](https://busypaws.app/pricing)), as do Gingr and HeelYeah.
- **Who built them:** funded companies.
- **Searched:** GitHub "dog training packages" (2, unrelated), "dog training class" (334, image classifiers); web
  search for class waitlist and package software (Gingr, BusyPaws, SchedulingKit, Picktime, PocketSuite, PetExec);
  App Store: none new.

**Revenue potential**

- **Niche buyers:** 5,000.
- **Share with this problem:** 40%, a guess: trainers who run classes or sell packages. App buyers: 2,000.
- **Price:** $35 a month, BusyPaws' entry tier.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 10 | $350 | $4,200 |
| Medium | 2% | 40 | $1,400 | $16,800 |
| High | 5% | 100 | $3,500 | $42,000 |

The high case is clearly wrong for this app: it would be a copy of features every funded tool already ships at the
same price.

## 4. Source log

"Evidence" means the page supplied a score input, price, quote or reach fact used above.

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://apps.apple.com/app/id6630376061 | app listing | yes | no |
| https://heelyeah.com/ | vendor page | yes | no |
| https://www.heelyeah.com/pricing | vendor page | no | yes (404) |
| https://www.pupmanager.com/pricing | vendor page | yes | no |
| https://pawgress.app/ | vendor page | no (no prices) | no |
| https://digiwoof.com/clicks/pricing | vendor page | yes | no |
| https://busypaws.app/pricing | vendor page | yes | no |
| https://busypaws.app/landing-pages/dog-training-business-software | vendor page | no | no |
| https://www.busypaws.app/post/guide-for-client-compliance-in-dog-training | vendor blog | no | no |
| https://www.gingrapp.com/dog-training-software | vendor page | yes | no |
| https://pocketsuite.io/dog-training-software/ | vendor page | yes | no |
| https://www.timetopet.com/pricing | vendor page | yes | no |
| https://www.k9ofmine.com/?p=4066689 | blog (affiliate) | yes | no |
| https://samthedogtrainer.com/articles/what-if-i-cant-do-the-homework/ | blog (operator) | yes | no |
| https://samthedogtrainer.com/uncategorized/the-dog-ate-your-homework-and-other-confusing-stories/ | blog (operator) | yes | no |
| https://www.petprofessionalguild.com/barks/barks-magazine-blog/help-get-the-whole-household-on-board-with-your-training-plan/ | trade magazine | yes | no |
| https://www.buzzsprout.com/324242/14596077 | podcast (coach-run) | yes | no |
| https://www.buzzsprout.com/2028399/13009362-the-real-reason-your-clients-don-t-follow-through-with-your-training-plan | podcast (coach-run) | yes | no |
| https://www.gundogmag.com/editorial/professional-dog-training-followthrough-at-home/378582 | magazine | yes | no |
| https://www.akc.org/expert-advice/training/need-homework-dog-training/ | association | yes | no |
| https://apdt.com/about/ | association | no (no count) | no |
| https://www.ccpdt.org/ | association | yes | no |
| https://www.prweb.com/releases/k_street_group_announces_membership_with_the_association_of_professional_dog_trainers/prweb17732128.htm | press release | yes | no |
| https://github.com/scentsiblek9-wq/sk9-homework | repo | yes | no |
| https://github.com/dannymckinney88/heelflow | repo | yes | no |
| https://github.com/DorKaminsky/pawtrainer | repo | yes | no |
| https://pawtrainer.vercel.app | demo | no | yes (redirect, no target) |
| https://heelflow-xi.vercel.app/ | demo | no (sign-in page) | no |
| https://www.producthunt.com/search?q=dog%20training | launch site | yes | no |

**Totals:** 29 URLs; 22 gave evidence, 5 loaded without evidence, 2 refused. By type: 11 vendor pages and vendor
blogs, 3 repos, 3 association pages, 2 demos, 2 operator blog posts, 2 podcasts, 2 magazines, 1 affiliate list, 1
press release, 1 app listing, 1 launch site.

**Bias note:** the trainer voices are one trainer's blog, two coach-run podcasts and one magazine column. Reddit
wasn't read. The member count is from 2021 and secondhand.

## 5. Reach notes

- **APDT:** "over 5,000 members" (2021); conferences and a trainer search.
- **CCPDT:** certified trainers are listed publicly; "Thousands" hold its certifications.
- **Pet Professional Guild and Barks:** a trade magazine read by force-free trainers.
- **Coach-run podcasts:** Mind Your Own Dog Business (Dog Biz School) and others reach trainers who think about the
  business side.
- **Ten in a week?** Yes: trainers run local websites with contact forms. Most will already be on a tool above.
  Zach contacts them himself.

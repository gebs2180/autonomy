# Claims in the video

Every statement the voice makes or the screen shows, where it comes from, and whether it is true now or planned. Read
against the repo at `830fc49` on 2026-12-22. Paths are in this repo unless another is named. When one of the sources
changes, check the line here before showing the video to anyone new.

**This film shows the lab as it is planned to run once every gate has passed.** It speaks in the present tense, and
nothing on screen says which parts are planned. That was the brief's choice; the film never says "today", "now" or
"already". Twelve claims are planned in whole or in part: 8, 11, 13, 19, 20, 27, 28 and 32 to 36, and so are the
pictures in 40 and 41. Someone who sees only the film will take them as running.

What unlocks the planned ones, in short:

| Planned | Unlocked by |
|---|---|
| The scout runs on a schedule | Zach says so, after Gate 1 (`docs/factory.md:73`) |
| The critic starts without anyone | No gate in the repo names this yet. It is part of the end state the brief for this film describes |
| Agents send the outreach notes | Stage O1's gate: two tests in a row with 10% or fewer of drafts edited, and no wrong recipient or fact (`docs/outreach-autonomy.md`, "Stages") |
| Agents write apps after Zach says build, and put them live; a bad release rolls back by itself | Gate 1 starts the build phase; Gate 2, five clean auto-deploys in a row, lets agents press go (`docs/plan.md:21`, `:65`; `docs/factory.md:75`) |
| The ops agent picks up a failed check, opens its own fix, and answers support mail | Hosting autonomy step 3 (`docs/plan.md:66-68`; `docs/factory.md:76-77`) |

## Ruth's story

Ruth, her customers, her tags and her app are invented. So are the shops, the ideas, the page and the note. A label
on screen says so each time: at the opening, and with the scout's notes, the critic's ideas, the test, the app and the
night round. No tailor was contacted. The lab has scored tailors as a possible trade
(`docs/research/niches/tailors.md`, 12 of 25) but it is not an active one (`docs/niches.md`), and there is no brief,
test or app for it.

| # | Claim | Source | Status |
|---|---|---|---|
| 1 | "This is Ruth. She alters clothes." "Every job hangs on a paper tag: whose it is, and when it's due." | Invented | Invented example, labelled |
| 2 | "So when a tag falls off, nobody knows whose coat that is." | Invented. It says nothing about the real trade, where several tools for tags exist (`docs/research/niches/tailors.md`) | Invented example, labelled |

## What Autoshed is

| # | Claim | Source | Status |
|---|---|---|---|
| 3 | "Autoshed looks for problems like hers, and tests whether a small web app would help" | `docs/niches.md`; `workers/autoshed-site/src/page.ts:26-30`; `docs/factory.md` stages 1 to 8 | **True now** |
| 4 | "It's one developer, Zach, in Columbus, Ohio, with a crew of software agents" | `workers/autoshed-site/src/page.ts:32-34` | **True now** |
| 5 | "The shed is where the tools are kept. Agents go in, and come out with what the job needs." | The film's picture for the agents' instructions, the app template and the checks (`agents/`, `gebs2180/app-template`, `docs/guards.md`) | **True now**, as a picture. There is no shed |
| 6 | "One tool stays with Zach: the punch. Three big decisions, three holes." Test, Build, Open | `docs/factory.md` stages 4, 9 and 10: "Zach picks which to test", "Zach approves which ideas get built", "Zach: launch approval" | **True now**, and it stays so: `docs/plan.md`, "Always mine". The approvals are the lab's rules, not a lock in code for each |

## The scout and the critic

| # | Claim | Source | Status |
|---|---|---|---|
| 7 | "Zach picks which trades to look at." | `docs/factory.md` stage 1; `docs/niches.md` | **True now** |
| 8 | "Then, on a schedule, the scout fetches a lens." On screen "The scout goes on schedule" | `docs/factory.md:73`. Until then each scout run is "started only by Zach" (`docs/factory.md:26-28`, `:64-67`) | **Planned.** Unlocked when Zach says so, after Gate 1 |
| 9 | "It reads forums, reviews and trade articles" | `agents/scout.md` ("web pages, search results, PDFs, reviews, forum posts"); trade articles are cited in `briefs/` | **True now** |
| 10 | "And brings back problems, with links and dates" | `agents/scout.md`; `scripts/check-briefs.mjs` refuses an evidence row without a URL and a date, or the words "date not shown" | **True now** |
| 11 | "The critic fetches the scales. It spot-checks the sources, and scores each idea." Nobody starts it | Spot checks and scores: `agents/critic.md:34`, `:40`. Who starts it: `docs/factory.md:26`, by hand | The work is **true now**. Starting by itself is **planned**, and no gate names it yet |
| 12 | "Thin evidence? It says drop it. But it only advises." | `docs/factory.md` stage 3 (evidence of 3 or lower is a drop, enforced by `check-briefs --role critic`); `agents/critic.md:22-24`: "you only advise" | **True now** |

## The test

| # | Claim | Source | Status |
|---|---|---|---|
| 13 | "Zach decides what gets tested." The agents then set the test up without him | The decision: `docs/factory.md` stage 4. The set-up: stages 5 and 6, where Zach still approves the plan and creates accounts and secrets by hand | The decision is **true now**. The set-up without him is **planned**, with the build phase after Gate 1 |
| 14 | "A test is small: a web page, and a short note to shops like Ruth's." | `workers/autoshed-site/src/page.ts:28-30`. Some tests also get a small first version (`docs/decisions.md`, 2026-12-18, "First versions test by test"), which the film leaves out | **True now** |
| 15 | "Before any note goes, Zach sets the pass mark" | `docs/factory.md` stage 5; `docs/plan.md:20`: "a pass mark set before its first send" | **True now** |
| 16 | "And the limits: who, how many, and what it says." | `docs/outreach-autonomy.md`, "The send envelope": list rules, caps, and templates "word for word". Zach approves one for each test | **True now** |
| 17 | "Too few replies? It can stop right there." | `docs/factory.md` stage 8: "Zach: build, hold or drop" | **True now** as the rule. No test has been read yet (`docs/metrics.md`), so the film says "can" and gives no result |
| 18 | Replies counted against a mark on a pole; one idea falls short and one passes | Invented. A simple picture: real pass marks can also count sign-ups or use | Invented example, labelled |
| 19 | "Inside those limits, agents send the notes." | `docs/outreach-autonomy.md`, stage O2; `docs/factory.md:74`. Until then Zach sends every note by hand | **Planned.** Unlocked by stage O1's gate |

## The build

| # | Claim | Source | Status |
|---|---|---|---|
| 20 | "Enough? Then Zach can say build." "Agents fetch the template … and write the rest." | Zach's decision: `docs/factory.md` stage 9. The code: `docs/factory.md:20`, build sessions, which are coding agents working from a brief | Agents writing the code is **true now**. An idea reaching them through a passed test is **planned**: the build phase opens after Gate 1 |
| 21 | The template has "sign-in, a database and payments built in" | `gebs2180/app-template`, `README.md:9-11`: Better Auth, D1, Stripe Checkout in test mode | **True now.** Payments are in test mode, and the film shows nobody paying |
| 22 | "Every change faces five checks: types, style, tests, build, and a real browser." | `docs/guards.md:87`: `typecheck`, `lint`, `test`, `build`, `e2e`; `app-template/.github/workflows/ci.yml` | **True now** |
| 23 | A real browser goes through the app | `app-template/AGENTS.md:44`: "The critical journeys in a real browser" | **True now** |
| 24 | "If one fails, it doesn't go in." The barrier stays down with four green lamps and one red | `docs/guards.md:87`: a ruleset on the default branch requires all five | **True now** |
| 25 | A builder mends the failed part, and all five checks run again | `app-template/.github/workflows/ci.yml` runs on every push | **True now** |
| 26 | The app is online before it is open to everyone | `docs/decisions.md`, 2026-12-18, "Early access is not a launch" | **True now** as the rule |
| 27 | "When all five pass, agents put it live." | `docs/plan.md:65`; `docs/factory.md:75`. At present the pipeline puts `main` on a preview address by itself, and Zach runs the live deploy | **Planned.** Unlocked by Gate 2: five clean auto-deploys in a row |
| 28 | "And if a release goes bad, it rolls itself back." On screen "v1 is back" | `docs/plan.md:65`, "auto-rollback" | **Planned.** Same gate |

## Opening it, and looking after it

| # | Claim | Source | Status |
|---|---|---|---|
| 29 | "Opening it to everyone is the third hole, and Zach's again." | `docs/factory.md` stage 10; `docs/plan.md`, "Always mine": "Launch approval" | **True now** as the rule, and it stays so. Nothing has launched yet (`docs/metrics.md`) |
| 30 | "Then someone has to look after it. A check comes round" | `docs/guards.md`, "Live health check"; `.github/workflows/live-health.yml` | **True now.** The film gives no interval, and doesn't say anyone watches all the time |
| 31 | "Does it answer? Are the private pages locked?" | `docs/guards.md`, "Live health check": `/healthz` answers, and `/dashboard` sends strangers to sign-in | **True now** |
| 32 | "One night, Ruth's app doesn't answer." "Nobody has to ask. The ops agent goes to the shed for its tools." | The outage is invented, and labelled. The agent: `docs/plan.md:66`. At present the check only reports (`docs/factory.md:66-67`) | **Planned.** Hosting autonomy step 3 |
| 33 | "It finds the cause, one missing setting, and opens its own fix." "The fix faces the same five checks, and goes live." | `docs/plan.md:66`, "Ops agent opens fixes as PRs"; `docs/factory.md:76`. The cause is invented | **Planned.** Hosting autonomy step 3 for the fix, and Gate 2 for going live without Zach. That the checks apply to every change is true now |
| 34 | "The check comes round again. All well. Zach gets a short report." | The check is the one in 30. The report: `docs/plan.md:22`, phase 3, "Ongoing ops + reports" | The check is **true now**. The agent's report is **planned**, with the ops agent |
| 35 | "The agent answers support mail, too. But a letter about money goes to Zach." | `docs/plan.md:66-68`: it answers support mail on its own and "hands Zach anything about money, accounts, data deletion or legal, and any bug it can't reproduce"; `docs/factory.md:77` | **Planned.** Hosting autonomy step 3 |

## The end

| # | Claim | Source | Status |
|---|---|---|---|
| 36 | "Agents do the work. Zach makes the big decisions." Also the thumbnail: "Agents do the work. Zach decides." | Claims 6 and 7 for the decisions. "The work" is all of the above, so it holds in full only when the planned parts do | The decisions are **true now**. "The work" is partly planned |
| 37 | "Small web apps for small businesses", `autoshed.app` | `workers/autoshed-site/src/page.ts:13` | **True now** |

## In the picture only

| # | What is shown | Source | Status |
|---|---|---|---|
| 38 | The trades Zach picks from: signs with a loaf, a pair of scissors and a bicycle | Invented for the example. None of them is an active trade (`docs/niches.md`) | Invented example |
| 39 | The first idea's tag gets no hole and its cart leaves the picture | `docs/factory.md` stage 4 | **True now** as the rule. No count of dropped ideas is claimed |
| 40 | Zach isn't there while the app is mended, and comes in for the report afterwards | Same as 33 | **Planned** |
| 41 | A second release goes bad and the first comes back | Same as 28 | **Planned** |

## In the YouTube text and the README

| # | Claim | Source | Status |
|---|---|---|---|
| 42 | "This film shows how it is designed to work … Not all of it runs by itself yet." | This file | **True now** |
| 43 | "Each step is handed to the agents only after it has been shown to work under supervision" | `docs/plan.md`, "Phases and gates"; `docs/outreach-autonomy.md`, principle 3; `docs/factory.md:69` | **True now** as the rule |
| 44 | The voice is computer-generated; the pictures and music are made in code | `voice.mjs`, `stage/`, `sound.py` | **True now** |

## Left out on purpose

- Customers, revenue, sign-ups, test results, uptime and success rates: none are claimed.
- Numbers that move: how many ideas, trades, apps or agents.
- How often the check comes round.
- App names. Each app is its own brand (`docs/decisions.md`, 2026-12-21, "Standalone app brands").
- How the checks and accounts are set up.
- The research session between the critic and Zach (`docs/factory.md` stage 4), left out for length.
- Accounts, deleting data, legal questions and bugs the agent can't reproduce also go to Zach. The film shows one
  hand-over, about money.
- From stage O2 Zach still approves each answer to a reply (`docs/outreach-autonomy.md`, "Stages"). The film shows
  replies being counted, not answered.

## Where the sources disagree

- `docs/decisions.md` (2026-12-21, "Standalone app brands") calls Autoshed "a small software studio in Ohio"; the live
  site says one developer, no company and no team. The video follows the site.
- The live site says the check with businesses comes "before building anything". Since 2026-12-18 a test may get a
  small first version before any note is sent. The film shows only the page and the note.
- The live site says "I approve every note before it goes out". The film shows the end state, in which Zach approves
  the limits and the wording for each test and agents send inside them. The site's line has to change before that
  stage starts.

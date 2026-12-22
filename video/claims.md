# Claims in the video

Every statement the voice makes or the screen shows, where it comes from, and whether it is true now or planned. Read
against the repo at `830fc49` on 2026-12-22. Paths are in this repo unless another is named.

**The film shows the lab's final state**: how it is planned to run once every gate has passed (Zach, 2026-12-22: "This
video should reflect the final state, so mention agents opening their own fixes"). So each claim has one of these marks:

- **True now**: it works this way on 2026-12-22, or it is already the lab's rule.
- **Planned**: it doesn't work this way yet. The last column says what unlocks it.
- **Invented**: part of the example story, with a label on screen.

The film never says "today", "now" or "already" about a planned step, and it reports no results.

## Planned claims, in one place

Before the film is published, each of these has to come true or be worded differently.

| Claims | What is planned | How it works on 2026-12-22 | What unlocks it |
|---|---|---|---|
| 8 | The scout runs on a schedule | Zach starts each run (`docs/factory.md:65-66`) | Zach says so, after Gate 1 (`docs/factory.md`, "Planned") |
| 17 | Agents send a test's notes, inside limits Zach approved | Zach sends by hand (`docs/outreach-autonomy.md`, stages O0 and O1) | Stage O2, after O1's gate: two tests in a row with 10% or fewer of the drafts edited, and no wrong recipient or fact |
| 24, 34 | Agents put a change live when the checks pass | Merges go to preview by themselves; Zach presses go for live (`docs/plan.md`, "Hosting autonomy", step 1) | Gate 2, 5 clean auto-deploys in a row (`docs/plan.md:21`); then step 2 |
| 30 to 33, 36 | An ops agent picks a problem up unasked, finds the cause, opens its own fix and reports to Zach | The check only reports, and Zach or a session he starts does the rest (`docs/factory.md:66-67`) | Hosting autonomy step 3, in phase 3, after Gate 2 (`docs/plan.md:22` and `:66`) |
| 37, 38 | The ops agent answers support mail and hands Zach what isn't its to decide | Zach answers it (`docs/decisions.md:608`) | Hosting autonomy step 3 (`docs/plan.md:66-68`) |

## Nell's story

Nell, her chimneys, her customers, the software box beside her, her app and what goes wrong with it are invented. A
label on screen says so whenever they are shown. No sweep was contacted. The lab has scored chimney sweeps as a
possible trade (`docs/research/niches/chimney-sweeps.md`), and one of the gaps noted there is yearly reminders, but it
is not an active trade (`docs/niches.md`) and there is no brief, test or app for it.

| # | Claim | Source | Status |
|---|---|---|---|
| 1 | "Nell sweeps chimneys. Her jobs live on slips of paper, and slips go missing." | Invented | Invented |
| 2 | "The software she's found is built for bigger firms. She needs one small tool." | Nell is invented, and so is what she has found. This says nothing about the real trade: at least one real tool has a solo plan (`docs/research/niches/chimney-sweeps.md:40`). It is the kind of gap the lab looks for: `docs/niches.md:40`, industry software "is too expensive or complex for the smallest operators" | Invented |

## What Autoshed is

| # | Claim | Source | Status |
|---|---|---|---|
| 3 | "Small tools start here. This is Autoshed." | `workers/autoshed-site/src/page.ts:26-30`: it "builds simple web apps" | True now |
| 4 | "It's one developer, Zach, in Columbus, Ohio, with software agents to help." | `workers/autoshed-site/src/page.ts:32-33`, `src/config.ts:7-8`. First name only, as Zach asked | True now |
| 5 | "For every job, an agent goes into the shed, and comes out with the tool it needs." | The shed is the video's picture for what the repo keeps for each kind of job: the scout's and critic's instructions (`agents/scout.md`, `agents/critic.md`), the app template (`gebs2180/app-template`) and the session brief every build starts from (`docs/templates/session-brief.md`) | True now, as a picture. The ops agent's instructions aren't written yet |
| 6 | "But three doors stay locked, and only Zach has the key." (test, build, open to everyone) | `docs/factory.md` stage table, "Approves": stage 4 "Zach picks which to test", stage 9 "Zach approves which ideas get built", stage 10 "Zach: launch approval"; `docs/factory.md:81-82` | True now, and still true in the final state. The doors are a picture; the approvals are the lab's rules, not a lock in code for each |

## The scout and the critic

| # | Claim | Source | Status |
|---|---|---|---|
| 7 | "Zach picks the trades." | `docs/factory.md` stage 1, done and approved by Zach; the trades in `docs/niches.md` | True now |
| 8 | "The scout goes looking by itself, on a schedule." | `docs/factory.md`, "Planned": "Scheduled scout runs" | **Planned.** Unlocked when Zach says so, after Gate 1 |
| 9 | "It fetches the magnifying glass, and reads what that trade says in forums and reviews." | `agents/scout.md` ("web pages, search results, PDFs, reviews, forum posts") | True now |
| 10 | "When a problem keeps coming up, it writes it down, with links and dates." | `agents/scout.md`; enforced by `scripts/check-briefs.mjs`, which refuses an evidence row without a URL and a date, or the words "date not shown" | True now |
| 11 | "The critic fetches the measuring stick. Is the problem real? Would anyone pay? Can we build it? What could go wrong?" | `agents/critic.md:40`: evidence, willingness to pay, ease of building, risk | True now. The film doesn't say who starts the critic; Zach starts each run (`docs/factory.md:64-66`) |
| 12 | "If the evidence is thin, it says drop it." | `docs/factory.md` stage 3: evidence of 3 or lower is a drop, enforced by `check-briefs --role critic` | True now |
| 13 | "But the critic only advises. Zach decides what gets tested, and opens the first door." | `agents/critic.md:22-24`: "you only advise"; `docs/factory.md` stage 4. Zach has overruled a "drop" (`docs/decisions.md`, 2026-12-19, "State review follow-ups") | True now |

## The test

| # | Claim | Source | Status |
|---|---|---|---|
| 14 | "The test is small: a web page, and a short note to businesses like hers." | `workers/autoshed-site/src/page.ts:28-30`; `docs/factory.md` stages 5 to 7. Some tests also get an early version (`docs/decisions.md`, 2026-12-18, "First versions test by test"), left out for length | True now |
| 15 | "Zach sets the pass mark before any note goes out." | `docs/factory.md` stage 5; `docs/plan.md:20`: "a pass mark set before its first send" | True now |
| 16 | "He approves who gets one, how many, and what they say." In the picture he stamps one card, "Outreach limits" | `docs/outreach-autonomy.md`, "Zach approves the envelope, not each email", and "The send envelope" (templates word for word, list rules, caps) | True now. He approves the rules for the list; the main session approves the list itself |
| 17 | "Agents send them, inside those limits." | `docs/outreach-autonomy.md`, stage O2, and the tool that refuses anything outside the envelope | **Planned.** Unlocked by O1's gate |
| 18 | "Too few replies, and it can stop right here." | `docs/factory.md` stage 8: "Zach: build, hold or drop" | True now, as the rule. No test has been read yet (`docs/metrics.md`), so the video says "can" and claims no result |

## The build

| # | Claim | Source | Status |
|---|---|---|---|
| 19 | "Enough replies? If Zach says build, that's the second door." | `docs/factory.md` stages 8 and 9, "Build (Phase 2)", approved by Zach | True now, as the rule. No idea has come through it yet: phase 2 starts after Gate 1 |
| 20 | "An agent fetches a template, with sign-in, a database and payments built in." | `gebs2180/app-template`, `README.md:9-12`: Better Auth, D1, Stripe Checkout in test mode | True now. Payments are in test mode, and the video shows nobody paying |
| 21 | "Agents write the rest." | `docs/factory.md:20` and stage 9: build sessions, which are coding agents working from a brief | True now |
| 22 | "Every change goes through five checks." Five arches: types, style, tests, build, browser | `docs/guards.md:87`: `typecheck`, `lint`, `test`, `build` and `e2e`; `app-template/.github/workflows/ci.yml` | True now for apps built from the template. Counterlot, which is parked, has no browser check (`docs/guards.md:104`) |
| 23 | "One red light, and it goes back." | `docs/guards.md:87`: a ruleset on the default branch requires all five | True now |

## The third door

| # | Claim | Source | Status |
|---|---|---|---|
| 24 | "All five green, and the agents put it live." A sign on the app reads "LIVE" | `docs/plan.md:65`, Hosting autonomy step 2, "Agents press go"; `docs/factory.md`, "Planned": "Agents deploy and press go" | **Planned.** Unlocked by Gate 2 |
| 25 | "The third door opens it to everyone. That takes Zach's key." | `docs/factory.md` stage 10; live but not open is a real difference in the lab (`docs/decisions.md`, 2026-12-18, "Early access is not a launch") | True now |

## Looking after a live app

The app and its problem are invented. It is not a real incident.

| # | Claim | Source | Status |
|---|---|---|---|
| 26 | "Then a check keeps coming round." | `docs/guards.md:310-319`, `.github/workflows/live-health.yml` | True now. GitHub runs it less often than its schedule asks, so the video gives no interval |
| 27 | "Does it answer? Are private pages locked?" On the board "Answers" and "Private pages" | `docs/guards.md:323-333`: `/healthz` answers, `/dashboard` sends anonymous visitors to sign-in | True now |
| 28 | "Is it the newest version?" On the board "Newest version" | `docs/guards.md`, "Deploy drift": the live commit is compared with the app repo's `main` | True now. For most apps this one only warns (`scripts/live-hosts.json`), and a merged change has 72 hours to go live |
| 29 | "Does email work?" On the board "Email works" | `docs/guards.md`, "The email key": whether the email service accepts the key, found out without sending an email | True now for the shared key; it doesn't prove that a message arrives |
| 30 | "One day, the app doesn't answer. An agent picks it up. Nobody has to ask." | `docs/factory.md:76` and `docs/plan.md:66`: the ops agent. That the check itself wakes the agent is how the brief for this film describes it; no document says yet what starts it | **Planned.** Unlocked by Hosting autonomy step 3 |
| 31 | "It fetches the lantern from the shed, and looks for the cause." | As 30 | **Planned**, as 30 |
| 32 | "Here: a job with no date has jammed the list." | The fault is invented; finding it is the ops agent's work, as 30 | Invented fault, **planned** agent |
| 33 | "Back for the wrench. The agent opens its own fix" | `docs/plan.md:66`: "Ops agent opens fixes as PRs" | **Planned**, as 30 |
| 34 | "and that takes the same five checks. They pass, the fix goes live" | The checks: 22 and 23, the ruleset covers every change whoever wrote it. Going live: as 24. After Gate 2 "what changes at the gate is who approves the merge" (`docs/guards.md:435-436`) | The checks are true now. Going live without Zach is **planned**, unlocked by Gate 2 |
| 35 | "and the next check is all green." | The check reads every host in `scripts/live-hosts.json` on every run | True now as the rule, inside the invented example |

## What Zach gets

| # | Claim | Source | Status |
|---|---|---|---|
| 36 | "Zach gets a short report." | `docs/plan.md:22`, phase 3: "Ongoing ops + reports" | **Planned.** Unlocked by Gate 2 and Hosting autonomy step 3 |
| 37 | "The agent answers support mail too." | `docs/plan.md:66-67`; `docs/factory.md:77`; `docs/decisions.md:605-612` | **Planned.** Unlocked by Hosting autonomy step 3 |
| 38 | "But anything about money, accounts or the law, it hands to Zach." | `docs/plan.md:67-68`: "anything about money, accounts, data deletion or legal, and any bug it can't reproduce". The last two are left out for length | **Planned**, as 37. That these are Zach's to decide is true now (`docs/factory.md:81-83`) |

## The end

| # | Claim | Source | Status |
|---|---|---|---|
| 39 | "Agents fetch, build and fix. One person holds the key." | Claims 5, 6, 21 and 33 | Fetching, building and the key are true now. Fixing unasked is **planned**, as 33 |
| 40 | "Small web apps for small businesses", "from a one-person lab in Columbus, Ohio", `autoshed.app` | `workers/autoshed-site/src/page.ts:13`; claim 4 | True now |

## In the picture only

| # | What is shown | Source | Status |
|---|---|---|---|
| 41 | Three trade signs: clock menders, chimney sweeps, piano tuners | Invented examples of small trades. None is one of the lab's active ones (`docs/niches.md`) | Invented |
| 42 | The clock "Scout: 9:00" | A picture of a schedule. The time is invented; no schedule has been chosen | Invented time, **planned** schedule (8) |
| 43 | The notices the scout reads ("How do you keep track of who's due?") and the other idea cards | Part of Nell's story | Invented |
| 44 | The tools: hammer, magnifying glass, measuring stick, template, lantern, wrench | Pictures of the job in hand. Only the template is a real thing by that name | Simplified |
| 45 | "40 notes" on the limits card | An invented number for the example. The January tests plan 100 to 120 each (`docs/tests/*-envelope.md`) | Invented |
| 46 | Replies stacking up beside a mark | A simple picture of a pass mark. Real ones also count use or sign-ups (`docs/tests/2026-12-organizer-ledger-test-plan.md`) | Simplified |
| 47 | An agent mends the change that went red, and all the checks run again | `docs/guards.md:87` and `app-template/.github/workflows/ci.yml`: a change goes in only when every required check passes on it | True now |
| 48 | A string of lights and a bell carry the news to the agent | A picture of the check waking the agent | **Planned**, as 30 |
| 49 | The report card and the two letters, "How do I add a job?" and "Can I have my money back?" | Part of Nell's story. The second is the hand-over: it is about money | Invented |

## In the YouTube text and the README

| # | Claim | Source | Status |
|---|---|---|---|
| 50 | "One person, Zach, picks the trades and decides what gets tested, what gets built and what opens to everyone." | Claims 6 and 7 | True now, as the lab's rule rather than a lock in code for each |
| 51 | The agents "work inside limits he sets": looking on a schedule, sending a test's notes, putting changes live after five checks, and fixing a live app that breaks | Claims 8, 17, 24, 30 to 34 and 36 to 38 | **Planned**, as those claims. The text says it describes how the lab is designed to work |
| 52 | The voice is computer-generated; the pictures and music are made in code; the source is public, with its link | `voice.mjs`, `stage/`, `sound.py`; this repo is public | True once this folder is on `main` |

## Left out on purpose

- Customers, revenue, sign-ups and test results: there are none to report (`docs/metrics.md`).
- Where the lab stands on its way to the final state. The first version said it on screen; Zach wants the final state
  (2026-12-22), and the table at the top of this file keeps the difference.
- Numbers that move: how many ideas, trades, apps or agents.
- How often the check runs, uptime figures and error tracking.
- Rolling back a bad release by itself, which is planned (Hosting autonomy step 2): one step too many for the length.
- App names. Each app is its own brand (`docs/decisions.md`, 2026-12-21, "Standalone app brands"), and this video is
  not linked from them.
- How the checks and accounts are set up.
- The research session between the critic and Zach (`docs/factory.md` stage 4): one more check, left out for length.

## Where the sources disagree

- `docs/decisions.md` (2026-12-21, "Standalone app brands") calls Autoshed "a small software studio in Ohio"; the live
  site says one developer, no company and no team. The video follows the site.
- The live site says the check with businesses comes "before building anything". Since 2026-12-18 a test may get a
  small first version before any note is sent. The video shows the page and the note, and doesn't say that nothing is
  built before a test.
- The live site says "I approve every note before it goes out, and I read every reply". The video shows stage O2,
  where Zach approves the limits and an agent sends. **The two can't both be public**: the site's sentence has to
  change when stage O2 starts, or the video has to wait for it.
- The live site says "a short note to a few businesses"; the January tests plan 100 to 120 each. The video says
  "businesses like hers", and its "40 notes" is part of the invented example.

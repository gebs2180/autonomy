# Claims in the video

Every statement the voice makes or the screen shows, where it comes from, and whether it is **true now** or **planned**.
Read against the repo at `830fc49` on 2026-12-22. Paths are in this repo unless another is named.

The film shows the lab in its final state, with every gate passed (Zach, 2026-12-22: "This video should reflect the final
state, so mention agents opening their own fixes"). So some of what it shows is planned, and each such line says what
unlocks it. The film never says "today", "now" or "already" about those parts, and claims no results. Until the last of
them is unlocked, anybody shown the video should also be told that it describes how the lab is designed to work.

## Planned, in one list

| What the film shows | Claims | What unlocks it |
|---|---|---|
| The scout goes out on a schedule, and the critic scores what it brings, with nobody starting them | 7, 10 | Zach says so, after Gate 1: three market tests read (`docs/factory.md:73`, `docs/plan.md:20`) |
| An agent sends a test's notes, inside limits Zach approved | 16 | The gate from O1 to O2 (`docs/factory.md:74`, `docs/outreach-autonomy.md:41-42`) |
| Agents put a change live when all five checks pass | 24, 33 | Gate 2: five clean auto-deploys in a row (`docs/factory.md:75`, `docs/plan.md:21` and `:65`) |
| An ops agent picks up a problem unasked, opens its own fix and reports to Zach | 31, 32, 34 | "Hosting autonomy" step 3 (`docs/factory.md:76`, `docs/plan.md:66-68`) |
| The ops agent answers support mail, and hands Zach the refund | 40 | "Hosting autonomy" step 3 (`docs/factory.md:77`) |

## Rosa's story

Rosa, her clock shop, her customers, the software crate and her app are invented. A label on screen, "Rosa's story is
invented", stands wherever her story is shown. No clock shop was contacted. Clock repair is not one of the lab's active
trades (`docs/niches.md`), and there is no brief, test or app for it.

| # | Claim | Source | Status |
|---|---|---|---|
| 1 | "This is Rosa. She mends clocks." The phone that asks "is mine ready yet?", and the paper tags | Invented | Invented example, labelled |
| 2 | "The software she's found is made, and priced, for bigger shops" | Rosa is invented, and so is what she has found; this says nothing about the real trade. It is the kind of gap the lab looks for: `docs/niches.md:40`, industry software "is too expensive or complex for the smallest operators" | Invented example, labelled |
| 3 | The notices the scout reads ("Rang 3 times to find out.") | Invented, part of Rosa's story | Invented example, labelled |

## What Autoshed is

| # | Claim | Source | Status |
|---|---|---|---|
| 4 | "Autoshed looks for small problems like that, and tests whether a small web app would help" | `docs/niches.md`; `workers/autoshed-site/src/page.ts:26-30`; `docs/factory.md` stages 1 to 8 | True now |
| 5 | "It's one developer, Zach, in Columbus, Ohio, with software agents to help" | `workers/autoshed-site/src/page.ts:32-33`, `src/config.ts:7-8` | True now |
| 6 | "The shed is where the tools live. Every job starts with somebody coming in to fetch the right one" | The video's picture of the name. Each job in `docs/factory.md` does have its own instructions or script: `agents/scout.md`, `agents/critic.md`, `app-template`, `scripts/health-check.mjs` | A picture, not a claim about software |

## The scout and the critic

| # | Claim | Source | Status |
|---|---|---|---|
| 7 | "Zach picks the trades. Then the scout goes out on a schedule, unasked" | `docs/plan.md:91-99` and `docs/factory.md` stage 1 for the trades; `docs/factory.md:73` for the schedule | Picking the trades: true now. The schedule: **planned**; unlocked when Zach says so, after Gate 1. Now each run is "started only by Zach" (`docs/factory.md:64-67`) |
| 8 | "It reads forums, reviews and trade articles, and writes up the problems it finds, with links and dates" | `agents/scout.md`; `scripts/check-briefs.mjs` refuses an evidence row without a URL and a date, or the words "date not shown" | True now |
| 9 | "Some trips, it comes home with nothing. That's fine." | `agents/scout.md:42-43`: "Zero briefs is a valid result" | True now |
| 10 | "It checks the sources, and weighs each idea" | `agents/critic.md:34` and `:40` | True now. That nobody has to start it is **planned**, with 7; the film shows it going by itself |
| 11 | "Is the problem real? Would anyone pay? Can it be built? What could go wrong?" | `agents/critic.md:40`: evidence, willingness to pay, ease of building, risk | True now |
| 12 | "Too light, and the critic says drop it" | `docs/factory.md` stage 3: weak evidence is a drop, enforced by `check-briefs --role critic` | True now. The scales are a picture; the critic gives scores |
| 13 | "But it only advises. Zach decides." Zach drops the card himself | `agents/critic.md:22-24`: "you only advise"; `docs/factory.md` stage 4. He has gone ahead with an idea the critic scored "drop" (`docs/decisions.md`, 2026-12-19, "State review follow-ups") | True now |

## The test

| # | Claim | Source | Status |
|---|---|---|---|
| 14 | "A small test: a web page, sometimes an early version, and a short note to shops like Rosa's" | `workers/autoshed-site/src/page.ts:28-30`; `docs/decisions.md` (2026-12-18, "First versions test by test") | True now |
| 15 | "The pass mark goes up first, before a single note goes out" | `docs/factory.md` stage 5; `docs/plan.md:20`: "a pass mark set before its first send" | True now |
| 16 | "Zach sets the limits: who, how many, and what the notes say. Inside them, an agent sends." On the sheet: "Who: clock shops only", "How many: 40 at most", "What it says: only this note" | `docs/outreach-autonomy.md:42`, stage O2: Zach "approves each test's envelope", an agent sends through `send_outreach`; "The send envelope" lists templates, who may be written to, and caps | **Planned**; unlocked by O1's gate. Now Zach sends every note himself. The three limits on the sheet are invented |
| 17 | "If the replies fall short, he can stop there. If they reach the mark, he can say: build it." | `docs/factory.md` stage 8: "Zach: build, hold or drop" | True as the rule. No test has been read yet (`docs/metrics.md`), so the video says "can" |
| 18 | The replies that stop under the ribbon ("6: not enough"), then reach it ("10! Build it!"), and the sign "Pass mark: 10 replies" | Invented, inside the labelled example. Real pass marks also count use or sign-ups, not only replies | Invented and simplified |

## The build

| # | Claim | Source | Status |
|---|---|---|---|
| 19 | "Builders start from the template. Sign-in, a database and payments are already fitted" | `gebs2180/app-template`, `README.md:9-12`: Better Auth, D1, Stripe Checkout in test mode | True now. On screen the payments part says "test mode", and nobody is shown paying |
| 20 | "Agents write the rest" | `docs/factory.md:20` and stage 9: build sessions, which are coding agents working from a brief | True now |
| 21 | "Every change has to pass five checks: types, style, tests, build, and a real browser clicking through the app" | `docs/guards.md:87`; `app-template/.github/workflows/ci.yml`; `app-template/AGENTS.md:44` | True now. Counterlot, which is parked, has no browser check (`docs/guards.md:104`) |
| 22 | "One red light, and it doesn't go in" | `docs/guards.md:87`: a ruleset on the default branch requires all five | True now |

## The launch

| # | Claim | Source | Status |
|---|---|---|---|
| 23 | "But the gate stays shut until Zach opens it to everyone" | `docs/factory.md` stage 10; `docs/decisions.md` (2026-12-18, "Early access is not a launch"); `docs/plan.md:91-99` | True now, and stays so |
| 24 | "All five green, and the agents put it live." In the picture, the app comes on behind a shut gate, with "Live!" | `docs/plan.md:65`: "Agents press go"; `docs/factory.md:75` | **Planned**; unlocked by Gate 2. Now Zach presses go |
| 25 | "Money, accounts and anything legal stay his, too" and the board, "Always Zach's" | `docs/plan.md:91-99`, "Always mine"; `docs/factory.md:81` | True now, and stays so |

## After an app is online

The app that breaks is Rosa's, and the label is up. The fault, the fix and the refund are invented.

| # | Claim | Source | Status |
|---|---|---|---|
| 26 | "Once it's open, a check keeps coming round" | `docs/guards.md`, "Live health check"; `.github/workflows/live-health.yml` | True now. It is scheduled, but starts hours apart, so the video gives no interval and doesn't say round the clock |
| 27 | "Does it answer?" | The same section: `/healthz` answers | True now |
| 28 | "Are the private pages locked?" | The same section: `/dashboard` sends strangers to sign-in | True now |
| 29 | "Latest version live?", on the checker's list | The same section, "Deploy drift": the live commit against the repo's `main` | True now, simplified: a merged change may wait 72 hours before the check fails. For apps that aren't in use yet it only warns (`scripts/live-hosts.json`) |
| 30 | "Can it send email?", on the checker's list | The same section, "The email key" | True now, simplified: the key belongs to the mail Worker the apps share |
| 31 | "One night, Rosa's app stops answering. An ops agent picks it up, unasked." | `docs/factory.md:76`; `docs/plan.md:66` | **Planned**; unlocked by "Hosting autonomy" step 3. Now the check only reports (`docs/factory.md:66-67`), and Zach starts the work. The bell stands for a failed check |
| 32 | "It takes the magnifying glass from the shed, and finds one bad line in the last change. It opens its own fix." On screen: "Fix by: ops agent" | `docs/factory.md:76`: "Ops agent opens fixes as PRs"; `docs/plan.md:66` | **Planned**; unlocked by "Hosting autonomy" step 3. The fault shown ("Breaks on an empty list") is invented, and is a kind that all five checks can miss; a bug it can't reproduce goes to Zach (`docs/plan.md:66-68`) |
| 33 | "The fix has to pass the same five checks, and then it goes live" | `docs/guards.md:87` for the checks; `docs/plan.md:65` for going live | The five checks: true now. Going live without Zach: **planned**, with 24 |
| 34 | "The check comes round again: all well. Zach gets a short report." | The check reads every live app on each run; `docs/plan.md:22`, phase 3: "Ongoing ops + reports" | The second check: true now. The report: **planned**, with 32 |
| 40 | "When somebody writes in about a refund, the agent hands that to Zach." On screen: "Refunds, or anything legal? That goes to Zach." | `docs/plan.md:66-68`: the ops agent "hands Zach anything about money, accounts, data deletion or legal" | That such things are Zach's: true now. An agent reading the mail: **planned**; unlocked by "Hosting autonomy" step 3 |

## The end

| # | Claim | Source | Status |
|---|---|---|---|
| 35 | "Every tool goes back on its hook, ready for the next small problem" | The video's picture | A picture |
| 36 | "Small web apps for small businesses", `autoshed.app` | `workers/autoshed-site/src/page.ts:13` | True now |

## In the YouTube text and the README

| # | Claim | Source | Status |
|---|---|---|---|
| 37 | "Zach decides what gets tested, what gets built and what opens to everyone" | Claims 13, 17 and 23; `docs/factory.md:81-82` | True now, as the lab's rule |
| 38 | The voice is computer-generated; the pictures and music are made in code; the source is public, with its link | `voice.mjs`, `film.mjs`, `sound.py`; this repo is public | True once this folder is on `main` |
| 39 | In the YouTube text: "It describes how the lab is designed to work… Some of those steps are still planned" | The list at the top of this file | True on 2026-12-22, and worded for that date |

## Left out on purpose

- Zach's last name (Zach, 2026-12-22).
- Customers, income, sign-ups and test results: there are none to report (`docs/metrics.md`).
- Numbers that move: how many ideas, trades, apps or agents.
- App names. Each app is its own brand (`docs/decisions.md`, 2026-12-21, "Standalone app brands").
- How often the health check runs, uptime, and error tracking.
- How far along the lab is: that no test has finished, and that one app can be tried by invitation. It was in the first
  cut, and came out because the film shows the final state (Zach, 2026-12-22).
- That a bad release is rolled back by itself (planned, `docs/plan.md:65`): one more idea than the build scene has room
  for.

## Where the sources disagree

- `docs/decisions.md` (2026-12-21, "Standalone app brands") calls Autoshed "a small software studio in Ohio"; the live
  site says one developer. The video follows the site.
- The live site says the check with businesses comes "before building anything". Since 2026-12-18 a test may get a small
  first version before any note is sent. The video says "sometimes an early version".

# Claims in the video

Every statement the voice makes or the screen shows, where it comes from, and whether it is true now or planned. Read
against the repo at `af897f0` on 2026-12-22. Paths are in this repo unless another is named. When one of the sources
changes, check the line here before showing the video to anyone new.

"The picture" lines cover what a viewer could take from the drawing alone.

## Nell's story

Nell, her chimneys, her customers, the software box beside her and her app are invented. A label on screen says so
through the opening, from the picking of the trade to the third door, on the night round and from the pull-back to the
end card. No sweep was contacted. The lab has scored chimney sweeps as a possible trade
(`docs/research/niches/chimney-sweeps.md`), and one of the gaps noted there is yearly reminders, but it is not an
active trade (`docs/niches.md`) and there is no brief, test or app for it.

| # | Claim | Source | Status |
|---|---|---|---|
| 1 | "This is Nell, and she sweeps chimneys." A shoebox; "The software she's found is built, and priced, for bigger firms" | Nell is invented, and so is what she has found. This says nothing about the real trade: at least one real tool has a solo plan (`docs/research/niches/chimney-sweeps.md:40`). It is the kind of gap the lab looks for: `docs/niches.md:40`, industry software "is too expensive or complex for the smallest operators" | Invented example, labelled |
| 2 | The papers the scout reads and their quotes ("Half my autumn is phoning last year's list") | Invented, part of Nell's story | Invented example |

## What Autoshed is

| # | Claim | Source | Status |
|---|---|---|---|
| 3 | "Autoshed looks for small trades with problems like hers, and tests whether a small web app would help" | `docs/niches.md` (how a trade is picked, and the active ones); `workers/autoshed-site/src/page.ts:26-30`; `docs/factory.md` stages 1 to 8 | True now |
| 4 | "It's one developer, Zach Gebhardt, in Columbus, Ohio, with software agents to help" | `workers/autoshed-site/src/page.ts:32-33`, `src/config.ts:7-8` | True now |
| 5 | "Agents do a lot of the work" | `docs/factory.md` stage table, "Done by": scout, critic, research sessions, build sessions, drafting the result | True now |
| 6 | "But big decisions are locked doors, and there's one key" (three doors: test, build, launch) | `docs/factory.md` stage table, "Approves": stage 4 "Zach picks which to test", stage 9 "Zach approves which ideas get built", stage 10 "Zach: launch approval"; `docs/factory.md:81-82` | True now. The doors are the video's picture; the approvals are the lab's rules, not a lock in code for each |
| 7 | End card: "Small web apps for small businesses, from a one-person lab in Columbus, Ohio", `autoshed.app` | `workers/autoshed-site/src/page.ts:13` | True now |

## The scout and the critic

| # | Claim | Source | Status |
|---|---|---|---|
| 8 | "First he picks a small trade" | `docs/factory.md` stage 1, done and approved by Zach; the trades in `docs/niches.md` | True now |
| 9 | "Then he winds up an agent: the scout" | `docs/factory.md:26-28` and `:64-66`: scout and critic runs are "each started only by Zach" | True now |
| 10 | "It reads forums, reviews and trade articles" | `agents/scout.md` ("web pages, search results, PDFs, reviews, forum posts"); trade articles are cited in the briefs in `briefs/` | True now |
| 11 | "Writes up problems, with links and dates" | `agents/scout.md`; enforced by `scripts/check-briefs.mjs`, which refuses an evidence row without a URL and a date, or the words "date not shown" | True now |
| 12 | "Coming back with nothing is fine. A weak idea isn't." The empty wagon with "0 ideas" | `agents/scout.md:42-43`: "Zero briefs is a valid result", and a weak brief "is the worst outcome" | True now |
| 13 | "The critic spot-checks the sources and scores each idea" | `agents/critic.md:34` and `:40` | True now |
| 14 | Four questions: is it real, would anyone pay, can we build it, what could go wrong | `agents/critic.md:40`: evidence, willingness to pay, ease of building, risk | True now |
| 15 | "If the evidence is thin, it says drop it" | `docs/factory.md` stage 3: evidence of 3 or lower is a drop, enforced by `check-briefs --role critic` | True now |
| 16 | "Zach has the last word." In the picture the floor opens only when Zach pulls the lever | `agents/critic.md:22-24`: "you only advise"; `docs/factory.md` stage 4. He has gone ahead with an idea the critic scored "drop" (`docs/decisions.md`, 2026-12-19, "State review follow-ups") | True now. The lever is the picture's; the rule is the lab's |
| 17 | "But the critic only advises. Zach decides what gets tested." The critic bumps against the shut door | `agents/critic.md:22-24`: "you only advise"; `docs/factory.md` stage 4. Zach has overruled a "drop" (`docs/decisions.md`, 2026-12-19, "State review follow-ups") | True now |

## The test

| # | Claim | Source | Status |
|---|---|---|---|
| 18 | "A test is small: a web page, sometimes an early version, and a short note to businesses like hers" | `workers/autoshed-site/src/page.ts:28-30`; `docs/decisions.md` (2026-12-18, "First versions test by test"): a small first version when the idea passes the four-part rule, otherwise a preview. No number is given: the January tests plan 100 to 120 businesses each (`docs/tests/*-envelope.md`) | True now |
| 19 | "Before any note goes out, he signs off the pass mark". On screen "The pass mark is set before any note goes" | `docs/factory.md` stage 5: Zach approves the prediction and the pass mark in test prep; `docs/plan.md:20`: "a pass mark set before its first send" | True now |
| 20 | "Zach approves the wording, and sends every note himself." Each note is stamped "sent" by his hand | `docs/outreach-autonomy.md`, stages O0 and O1 (Zach sends by hand) and "The send envelope" (he approves the templates word for word; the main session approves the list and opening lines) | True now. An agent sending within limits is stage O2, planned, and not mentioned |
| 21 | "If the test falls short, he can drop it now, not after months of work" | `docs/factory.md` stage 8: "Zach: build, hold or drop" | True now as the rule. No test has been read yet (`docs/metrics.md`), so the video says "can" and claims no result |
| 22 | The picture: one jar stays under its mark and the card falls; Nell's fills past it | Invented, inside the labelled example | Invented example |

## The build

| # | Claim | Source | Status |
|---|---|---|---|
| 23 | "If Zach says build, that's the second door" | `docs/factory.md` stage 9, "Build (Phase 2)", approved by Zach | True as the rule. **No idea has come through it yet**: no test has been read (`docs/metrics.md`), and the two apps that exist were built for or before their tests. The launch scene says so: "no test has finished yet" |
| 24 | "Agents write the code" | `docs/factory.md:20` and stage 9: build sessions, which are coding agents working from a brief | True now |
| 25 | "From a template with sign-in, a database and payments already fitted" | `gebs2180/app-template`, `README.md:9-12`: Better Auth, D1, Stripe Checkout in test mode | True now. Payments are in test mode, and the video shows nobody paying |
| 26 | "Every change runs the same checks." Five arches: types, style, tests, build, browser | `docs/guards.md:87`: `typecheck`, `lint`, `test`, `build` and `e2e`; `app-template/.github/workflows/ci.yml` | True now |
| 27 | "Up to a real browser clicking through the app" | `app-template/AGENTS.md:44`: `npm run e2e`, "The critical journeys in a real browser" | True now |
| 28 | "One red light, and it doesn't go in" | `docs/guards.md:87`: a ruleset on the default branch requires all five | True now. Counterlot, which is parked, has no browser check (`docs/guards.md:104`) |

## Launch and after

| # | Claim | Source | Status |
|---|---|---|---|
| 29 | "Opening an app to everyone is the third door. Same key." | `docs/factory.md` stage 10; `docs/decisions.md` (2026-12-18, "Early access is not a launch") | True now |
| 30 | "In real life, no test has finished yet, and nothing has launched"; on screen "December 2026: no test finished, no launch yet" | `docs/metrics.md`: no test read; "Live" there means the smoke test passed, not a launch. Bowerkeep is in invited early access, which is not a launch (`docs/decisions.md`, 2026-12-18, "Early access is not a launch"); Counterlot is parked and ran as a preview (`docs/reviews/2026-12-14-live-app-ops.md:119`); Sitslot is a waitlist page, "not a working app" (`docs/tests/2026-12-petsitter-waitlist-test-plan.md:12`) | True on 2026-12-22. **Goes stale at the first test read or launch**; the screen carries the date |
| 31 | "One real app is ready to try, by invitation only" | `docs/metrics.md:24`: Bowerkeep, "invite-only early access" on preview since 2026-12-19. No note about it has gone out yet, so the video says "ready to try" and not that anyone has | True on 2026-12-22. **Goes stale at the first launch** |
| 32 | "Once an app is online, a check keeps coming back" | `docs/guards.md:310-319`, `.github/workflows/live-health.yml` | True now. It runs about every 5 hours, so the video gives no interval |
| 33 | "Does it answer? Are its private pages locked?" On the two signs "It answers" and "Stays private" | `docs/guards.md:323-333`: `/healthz` answers, `/dashboard` sends strangers to sign-in | True now. There are more checks than these two. The one for being out of date is left out, because for most apps it only warns (`scripts/live-hosts.json`) |
| 34 | "If something's wrong, it tells Zach. It doesn't touch the app." On screen "It tells Zach. He sends a builder", and it comes when Zach lifts the key | `docs/guards.md` "Live health check"; `docs/factory.md:66-67`: "the health check and the deploys only report". Code is written in build sessions, from a brief (`docs/factory.md:20`). An agent that opens fixes by itself is planned (`docs/factory.md:76`), and the video doesn't claim it | True now for the two failures shown, an app that doesn't answer and an unlocked page |

## The end

| # | Claim | Source | Status |
|---|---|---|---|
| 35 | "The plan is for agents to earn more trust, one step at a time" | `docs/plan.md` "Phases and gates"; `docs/factory.md` "Planned, each only after its gate" | **Planned.** Said as a plan, with "Planned" on screen |
| 36 | "An idea can stop at any door" | `docs/factory.md` stages 4, 8, 9 and 10: Zach approves each | True as the rule. No count of dropped ideas is claimed |
| 37 | "What's left should be worth Nell's time" | The aim of the steps above | An aim. Said as "should" |

## In the picture only

| # | What is shown | Source | Status |
|---|---|---|---|
| 38 | Three trade signs: florists, chimney sweeps, pet sitters | `docs/niches.md`: florists and pet sitters are active trades; sweeps belong to Nell's story | Two real, one invented for the example |
| 39 | Agents mend the change that went red, and all the checks run again | `docs/guards.md:87` and `app-template/.github/workflows/ci.yml`: a change goes in only when every required check passes on it | True now |
| 40 | Replies dropping into a jar with a mark on it | A simple picture of a pass mark. Real ones also count use or sign-ups (`docs/tests/2026-12-organizer-ledger-test-plan.md`) | Simplified |
| 41 | The ideas in the drawer under the shed, and the page at `name.autoshed.app` | Invented ideas; the address pattern is on the live site, `workers/autoshed-site/src/page.ts:29` | Invented example |
| 42 | A small hatch marked "by invitation" opens and a different, blue app stands there: "the real app" | A stand-in for Bowerkeep, unnamed. It has no real screen and nobody is shown using it | Simplified |
| 43 | Thumbnail: "How an idea gets built. Or dropped." | Claims 15 to 23 | True now |

## In the YouTube text and the README

| # | Claim | Source | Status |
|---|---|---|---|
| 44 | "One person, Zach Gebhardt, decides what gets tested, what gets built and what opens to everyone. The agents aren't allowed past those three points without him, and an idea can stop at any of them" | Claims 6 and 36; `docs/factory.md:43` (what gets tested) and `:81-82` (what gets built, launch) | True now, as the lab's rule rather than a lock in code for each |
| 45 | The voice is computer-generated; the pictures and music are made in code; the source is public, with its link | `voice.mjs`, `stage/`, `sound.py`; this repo is public | True once this folder is on `main` |
| 46 | "At that point no app had opened to everyone; one was ready to try, by invitation only" | Claims 30 and 31 | True on 2026-12-22, and worded for that date |

## Left out on purpose

- Customers, revenue, sign-ups and test results: there are none to report (`docs/metrics.md`).
- Numbers that move: how many ideas, trades, apps or agents.
- App names. Each app is its own brand (`docs/decisions.md`, 2026-12-21, "Standalone app brands"), and this video is
  not linked from them.
- How the checks and accounts are set up.
- The research session between the critic and Zach (`docs/factory.md` stage 4): one more check, left out for length.

## Where the sources disagree

- `docs/decisions.md` (2026-12-21, "Standalone app brands") calls Autoshed "a small software studio in Ohio"; the live
  site says one developer, no company and no team. The video follows the site.
- The live site says the check with businesses comes "before building anything". Since 2026-12-18 a test may get a
  small first version before any note is sent, and Bowerkeep did. The video says "sometimes an early version".
- The live site says "I approve every note before it goes out". Since 2026-12-21 Zach approves each test's wording and
  limits, the main session approves the list and opening lines, and he sends every note by hand
  (`docs/outreach-autonomy.md`). The video says the second.
- The live site says "a short note to a few businesses"; the January tests plan 100 to 120 each. The video gives no
  number.

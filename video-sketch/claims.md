# Claims in the video

Every statement the voice makes or the page shows, where it comes from, and whether it is true now or planned. Read
against the repo at `830fc49` on 2026-12-22. Paths are in this repo unless another is named. When one of the sources
changes, check the line here before showing the video to anyone new.

## Rosa's story

Rosa, her shoe repair shop, her customers, the software she found, her app ("Rosa's tags") and the fault in it are
invented. The label "Rosa's story is invented" stands on screen through the opening, during the test, from the
moment her app gets its sign until the camera pulls back, and beside her street in the finished drawing. Shoe repair
is not an active trade (`docs/niches.md`), and it isn't in the lab's trade research. No shoe repairer was contacted.

| # | Claim | Source | Status |
|---|---|---|---|
| 1 | "This is Rosa, and she mends shoes." Paper tags fall off | Invented | Invented example, labelled |
| 2 | "The software she's found is made, and priced, for much bigger shops." | What Rosa found is invented; it says nothing about the real trade. It is the kind of gap the lab looks for: `docs/niches.md:40`, industry software "is too expensive or complex for the smallest operators" | Invented example, labelled |

## What Autoshed is

| # | Claim | Source | Status |
|---|---|---|---|
| 3 | "This shed is for problems like hers. Autoshed finds them, and tests whether a small web app would help." | `workers/autoshed-site/src/page.ts:26-30`; `docs/factory.md` stages 1 to 8 | True now. The shed is the film's picture of the lab |
| 4 | "It belongs to one developer, Zach, in Columbus, Ohio, and he has software agents to help." | `workers/autoshed-site/src/page.ts:32-34` | True now |
| 5 | "The tools and parts are kept inside. Agents come in, fetch what the job needs, and do a lot of the work." | `docs/factory.md` stage table, "Done by": scout, critic, research and build sessions. The tools stand for each agent's instructions and the app template | True now, as a picture |
| 6 | "But the big decisions are made in red, and only Zach has the paint." | `docs/factory.md`, "Always Zach's" and the stage table's "Approves" column: which ideas get tested (4), which get built (9), launch (10) | True now. It is the lab's rule, not a lock in code for each |

## The scout and the critic

| # | Claim | Source | Status |
|---|---|---|---|
| 7 | "First, Zach picks a trade, and starts the scout." | `docs/factory.md` stage 1; `:26-28` and "Automations": scout and critic runs are "each started only by Zach" | True now |
| 8 | "It goes reading: forums, reviews, trade articles." | `agents/scout.md` ("web pages, search results, PDFs, reviews, forum posts"); trade articles are cited in `briefs/` | True now |
| 9 | "It brings back problems, with links and dates." | `agents/scout.md`; `scripts/check-briefs.mjs` refuses an evidence row without a URL and a date, or the words "date not shown" | True now |
| 10 | "If there's nothing good, it brings back nothing, and that's fine." | `agents/scout.md:42-43`: "Zero briefs is a valid result" | True now |
| 11 | "Is the problem real? Would anyone pay? Can it be built? What could go wrong?" | `agents/critic.md:40`: evidence, willingness to pay, ease of building, risk | True now |
| 12 | "When the evidence is thin, it says drop it. But it only advises." | `docs/factory.md` stage 3 (evidence of 3 or lower is a drop); `agents/critic.md:22-24`: "you only advise" | True now. Zach also starts the critic (claim 7); the film doesn't say so |
| 13 | "Zach decides what gets tested." | `docs/factory.md` stage 4: "Zach picks which to test" | True now |

## The test

| # | Claim | Source | Status |
|---|---|---|---|
| 14 | "A test is small: a web page, sometimes an early version, and a short note to shops like Rosa's." | `workers/autoshed-site/src/page.ts:28-30`; `docs/decisions.md:585` (when a test gets a working first version). No number is given | True now |
| 15 | "The pass mark goes on first, before any note goes out." | `docs/factory.md` stage 5; `docs/plan.md:20`: "a pass mark set before its first send" | True now |
| 16 | "Zach approves the wording, and sends every note himself." | `docs/outreach-autonomy.md`, stages O0 and O1 and "The send envelope" | True now. Agents sending within limits is planned, and not mentioned |
| 17 | "If too few say yes, he can drop the idea right there." | `docs/factory.md` stage 8: "Zach: build, hold or drop" | True as the rule. No test has been read yet, so it says "can" |
| 18 | Replies fall into a jar towards a red line | A simple picture of a pass mark, inside the labelled example. Real ones also count use or sign-ups | Simplified |

## The build

| # | Claim | Source | Status |
|---|---|---|---|
| 19 | "If he says build, the agents go back to the shed for the template." | `docs/factory.md` stage 9, approved by Zach | True as the rule. **No idea has come through it yet**; the launch scene says no test has finished |
| 20 | "Sign-in, payments and a database are already fitted. Agents write the rest." | `gebs2180/app-template`, `README.md:9-12`: Better Auth, D1, Stripe Checkout in test mode; `docs/factory.md:20` | True now. Payments are in test mode; the film shows nobody paying |
| 21 | "Every change goes through five checks: types, style, tests, build, and a real browser clicking through it." | `docs/guards.md:87`: `typecheck`, `lint`, `test`, `build` and `e2e`; `app-template/AGENTS.md:44` | True now |
| 22 | "If one fails, it doesn't go in." | `docs/guards.md:87`: a ruleset on the default branch requires all five | True now |

## Launch

| # | Claim | Source | Status |
|---|---|---|---|
| 23 | "Opening an app to everyone is Zach's decision too." | `docs/factory.md` stage 10: "Zach: launch approval" | True now |
| 24 | "In real life, that hasn't happened yet. No test has finished, and nothing has launched." On the page: "In real life, December 2026" | `docs/metrics.md`: no test read; early access is not a launch (`docs/decisions.md:520`) | True on 2026-12-22. **Goes stale at the first test read or launch**; the page carries the date |
| 25 | "One app is ready to try, by invitation only." | `docs/metrics.md:24`: "invite-only early access" since 2026-12-19. It isn't named, drawn or shown in use | True on 2026-12-22. **Goes stale at the first launch** |

## After an app is online

All of it happens to Rosa's invented app, with the label on screen. No real fault is told.

| # | Claim | Source | Status |
|---|---|---|---|
| 26 | "Say he opens hers. Now it needs looking after." | Follows on from claim 24: "say" marks it as supposed | Invented example, labelled |
| 27 | "The watchdog is a scheduled check." | `docs/guards.md`, "Live health check"; `.github/workflows/live-health.yml` | True now. It runs about every 5 hours, so the film gives no interval |
| 28 | "Does it answer?" | `docs/guards.md:323-326`: `/healthz` answers | True now |
| 29 | "Are private pages still locked?" | `docs/guards.md:323-326`: `/dashboard` sends anonymous visitors to sign-in | True now |
| 30 | "Is the newest code live?" | `docs/guards.md:327-335`, "Deploy drift" | True now. A merged change has 72 hours before the check fails |
| 31 | "Is the email key still good?" | `docs/guards.md:339-343`: whether the email service accepts the key, found out without sending an email | True now for the shared mail Worker's key |
| 32 | "The check only looks. It changes nothing. It goes and tells Zach." The dog barks and touches nothing | `docs/guards.md:345-348`: "A run starts no work and fixes nothing"; `docs/factory.md`, "the health check and the deploys only report" | True now |
| 33 | "Zach sends an agent to find the cause." He paints the slip red before the agent moves | `docs/factory.md:20`: code is written in build sessions, from a brief. An ops agent that opens fixes on its own is **planned** (`docs/factory.md`, "Planned, each only after its gate"), and the film doesn't show one | True now, as how it works. The case is invented |
| 34 | "It writes a fix, and the fix goes through the same five checks." | `docs/guards.md:87`; claim 21 | True now |
| 35 | "The fix goes live. The check comes round again, and this time, the app answers." | `docs/factory.md`, "Automations" (CI deploys `main` after the checks pass); `docs/guards.md`, "Live health check" | True now, as how it works. The case is invented |

## The end

| # | Claim | Source | Status |
|---|---|---|---|
| 36 | "An idea can stop at any step." | `docs/factory.md` stages 4, 8, 9 and 10 | True as the rule. No count is claimed |
| 37 | "What's left should be worth Rosa's time." | The aim of the steps above | An aim. Said as "should" |
| 38 | "Small web apps for small businesses", `autoshed.app` | `workers/autoshed-site/src/page.ts:13` | True now |
| 39 | Thumbnail: "Agents fetch the tools. Zach decides." | Claims 5 and 6 | True now |

## Left out on purpose

- Customers, revenue, sign-ups and test results: there are none to report (`docs/metrics.md`).
- Numbers that move: how many ideas, trades, apps or agents, how often the check runs.
- App names. The film shows no real app.
- Anything about being watched all day and night, uptime, or error tracking.
- The research session between the critic and Zach (`docs/factory.md` stage 4), for length.

## Where the sources disagree

- The live site says the check with businesses comes "before building anything". Since 2026-12-18 a test may get a
  small first version before any note goes out. The film says "sometimes an early version".
- The live site says a short note to "a few businesses"; the planned tests are larger. The film gives no number.

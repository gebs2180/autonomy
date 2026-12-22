# Claims in the video

Every statement the voice makes or the page shows, where it comes from, and whether it is **true now** or **planned**,
with what unlocks it. The film shows the lab as it is meant to work once every gate has passed (Zach, 2026-12-22), so
some of it isn't running yet. The film never says "now", "today" or "already" about a planned thing, and claims no
results. Read against the repo at `830fc49` on 2026-12-22. Paths are in this repo unless another is named. When one of
the sources changes, check the line here before showing the video to anyone new.

## What is still planned

| What the film shows | Unlocked by | Source | Claims |
|---|---|---|---|
| The scout goes out on a schedule, and nobody starts it | Zach says so, after Gate 1 | `docs/factory.md`, "Planned, each only after its gate" | 8 |
| An agent sends the test's notes, inside limits Zach approved | O1's gate: two tests in a row with 10% or fewer of the drafts edited, and no wrong recipient or wrong fact | `docs/outreach-autonomy.md`, "Stages" and "The send envelope" | 17 |
| Agents build the app after Zach's yes, as a routine | Gate 1 | `docs/plan.md`, "Phases and gates" | 20 |
| Agents put a change live themselves; a bad release rolls itself back | Gate 2: five clean automatic deploys in a row | `docs/factory.md`, "Planned"; `docs/plan.md`, "Hosting autonomy" step 2 | 24, 25 |
| An ops agent takes up a problem unasked and opens its own fix | Hosting autonomy step 3, after Gate 2 | `docs/factory.md`, "Planned"; `docs/plan.md`, "Hosting autonomy" step 3 | 31 to 33 |
| Zach gets a report | Phase 3, after Gate 2 | `docs/plan.md`, "Phases and gates": "Ongoing ops + reports" | 35 |
| The ops agent answers support mail, and hands Zach anything about money | Hosting autonomy step 3, after Gate 2 | `docs/plan.md`, "Hosting autonomy" step 3 | 36, 37 |

## Rosa's story

Rosa, her shoe repair shop, her customers, the software she found, her app ("Rosa's tags"), the fault in it and the
refund letter are invented. The label "Rosa's story is invented" stands on screen through the opening, during the
test, from the moment her app gets its sign until the camera pulls back, and beside her street in the finished
drawing. Shoe repair is not an active trade (`docs/niches.md`), and it isn't in the lab's trade research. No shoe
repairer was contacted.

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
| 6 | "But the big decisions are made in red, and only Zach has the paint." | `docs/factory.md`, "Always Zach's" and the stage table's "Approves" column: which ideas get tested (4), which get built (9), launch (10) | True now, and stays so. It is the lab's rule, not a lock in code for each |

## The scout and the critic

| # | Claim | Source | Status |
|---|---|---|---|
| 7 | "Zach picks which trades to look at." | `docs/factory.md` stage 1 | True now, and stays so |
| 8 | "The scout goes out on a schedule. Nobody has to start it." The clock on the shed wall rings | `docs/factory.md`, "Planned" | **Planned**: Zach says so, after Gate 1. Until then each run is started only by Zach. The film gives no interval |
| 9 | "It takes the spyglass, and goes reading: forums, reviews, trade articles." | `agents/scout.md` ("web pages, search results, PDFs, reviews, forum posts"); trade articles are cited in `briefs/` | True now |
| 10 | "It brings back problems, with links and dates." | `agents/scout.md`; `scripts/check-briefs.mjs` refuses an evidence row without a URL and a date, or the words "date not shown" | True now |
| 11 | "If there's nothing good, it brings back nothing, and that's fine." | `agents/scout.md:42-43`: "Zero briefs is a valid result" | True now |
| 12 | "Is the problem real? Would anyone pay? Can it be built? What could go wrong?" | `agents/critic.md:40`: evidence, willingness to pay, ease of building, risk | True now. The film doesn't say who starts the critic; today it is Zach |
| 13 | "When the evidence is thin, it says drop it. But it only advises." | `docs/factory.md` stage 3 (evidence of 3 or lower is a drop); `agents/critic.md:22-24`: "you only advise" | True now |
| 14 | "Zach decides what gets tested." | `docs/factory.md` stage 4: "Zach picks which to test" | True now, and stays so |

## The test

| # | Claim | Source | Status |
|---|---|---|---|
| 15 | "A test is small: a web page, sometimes an early version, and a short note to shops like Rosa's." | `workers/autoshed-site/src/page.ts:28-30`; `docs/decisions.md:585` (when a test gets a working first version). No number is given | True now |
| 16 | "The pass mark goes on first, before any note goes out." | `docs/factory.md` stage 5; `docs/plan.md:20`: "a pass mark set before its first send" | True now |
| 17 | "Zach sets the limits: who gets a note, how many, and what it says. Inside those limits, an agent does the sending." He ticks three boxes in red | `docs/outreach-autonomy.md`, "The send envelope": list rules, caps and templates, approved by Zach for each test; "the agent can't edit it" | The limits are true from stage O1. The sending is **planned**: stage O2, after O1's gate. Until then Zach sends every note himself |
| 18 | "If too few say yes, he can drop the idea right there." | `docs/factory.md` stage 8: "Zach: build, hold or drop" | True as the rule, so it says "can" |
| 19 | Replies fall into a jar towards a red line | A simple picture of a pass mark, inside the labelled example. Real ones also count use or sign-ups | Simplified |

## The build

| # | Claim | Source | Status |
|---|---|---|---|
| 20 | "If he says build, the agents go back to the shed for the template." | `docs/factory.md` stage 9, approved by Zach; `docs/plan.md`, phase 2 | The rule is true now. Agents building as a routine is **planned**: phase 2, after Gate 1 |
| 21 | "Sign-in, payments and a database come with it. Agents write the rest." | `gebs2180/app-template`, `README.md:9-12`: Better Auth, D1, Stripe Checkout in test mode; `docs/factory.md:20` | True now. Payments are in test mode; the film shows nobody paying |
| 22 | "Every change goes through five checks: types, style, tests, build, and a real browser clicking through it." | `docs/guards.md:87`: `typecheck`, `lint`, `test`, `build` and `e2e`; `app-template/AGENTS.md:44` | True now |
| 23 | "If one fails, it doesn't go in." | `docs/guards.md:87`: a ruleset on the default branch requires all five | True now |
| 24 | "When all five pass, the agents put it live." | `docs/factory.md`, "Planned": "Agents deploy and press go" | **Planned**: Gate 2 |
| 25 | "A bad release rolls itself back." Two small windows are drawn, "new" crossed out and an arrow back to "last" | `docs/plan.md`, "Hosting autonomy" step 2: "auto-rollback" | **Planned**: Gate 2 |

## Launch

| # | Claim | Source | Status |
|---|---|---|---|
| 26 | "But opening a new app to everyone is Zach's decision." On screen: "Live, but still closed. Zach decides when it opens." | `docs/factory.md` stage 10: "Zach: launch approval"; "Always Zach's" | True now, and stays so |

## After an app is online

All of it happens to Rosa's invented app, with the label on screen. No real fault is told.

| # | Claim | Source | Status |
|---|---|---|---|
| 27 | "Say he opens hers." | Follows on from claim 26: "say" marks it as supposed | Invented example, labelled |
| 28 | "From then on, the agents look after it." | `docs/plan.md`, phase 3 and "Hosting autonomy" step 3 | **Planned**: after Gate 2 |
| 29 | "The watchdog is a scheduled check. Does it answer? Are private pages locked? Is the newest code live?" | `docs/guards.md:323-335`, "Live health check" and "Deploy drift"; `.github/workflows/live-health.yml` | True now. The film gives no interval, and says nothing about being watched all day and night |
| 30 | The watchdog finds the light out, touches nothing and barks at the shed | `docs/guards.md:345-348`: "A run starts no work and fixes nothing" | The check only reporting is true now. That its report reaches an agent is **planned** (claim 31) |
| 31 | "Nobody has to ask. An agent fetches the lantern from the shed." | `docs/factory.md`, "Planned": "Ops agent opens fixes as PRs" | **Planned**: Hosting autonomy step 3 |
| 32 | "It finds the cause: a tag with no date." | The same | **Planned**, and the fault is invented |
| 33 | "It opens its own fix." | The same | **Planned**: Hosting autonomy step 3 |
| 34 | "The fix goes through the same five checks, and goes live. Next time round, the app answers." | Claims 22 and 24; `docs/guards.md`, "Live health check" | The checks are true now; going live by itself is **planned**: Gate 2. The case is invented |
| 35 | "And Zach gets a short report." | `docs/plan.md`, phase 3: "Ongoing ops + reports" | **Planned**: after Gate 2 |
| 36 | "The agent answers the mail, too." | `docs/plan.md`, "Hosting autonomy" step 3: "answers support mail on its own inside the support promise" | **Planned**: Hosting autonomy step 3. The film gives no answering time |
| 37 | "But a refund is money, so that goes to Zach." | The same: "It hands Zach anything about money, accounts, data deletion or legal, and any bug it can't reproduce" | **Planned** as a hand-over. That money is Zach's is true now, and stays so |

## The end

| # | Claim | Source | Status |
|---|---|---|---|
| 38 | "An idea can stop at any step." | `docs/factory.md` stages 4, 8, 9 and 10 | True as the rule. No count is claimed |
| 39 | "What's left should be worth Rosa's time." | The aim of the steps above | An aim. Said as "should" |
| 40 | "Small web apps for small businesses", `autoshed.app` | `workers/autoshed-site/src/page.ts:13` | True now |
| 41 | Thumbnail: "Agents fetch the tools. Zach decides." | Claims 5 and 6 | True now |

## Left out on purpose

- Where the lab stands: how far the tests are, what has launched and what is ready to try. The film is about how the
  lab works, and that would go stale.
- Customers, revenue, sign-ups and test results: there are none to report (`docs/metrics.md`).
- Numbers that move: how many ideas, trades, apps or agents, how often the scout or the check runs.
- App names. The film shows no real app.
- Anything about being watched all day and night, uptime, or error tracking.
- The rest of what an agent hands over (accounts, data deletion, legal, a bug it can't reproduce). The refund stands
  for all of them.
- The research session between the critic and Zach (`docs/factory.md` stage 4), for length.

## Where the sources disagree

- The live site says the check with businesses comes "before building anything". Since 2026-12-18 a test may get a
  small first version before any note goes out. The film says "sometimes an early version".
- The live site says a short note to "a few businesses"; the planned tests are larger. The film gives no number.

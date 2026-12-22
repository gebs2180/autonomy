# Claims in the video

Every statement the voice makes or the screen shows, where it comes from, and whether it is true now or planned. Read
against the repo at `830fc49` on 2026-12-22. Paths are in this repo unless another is named. When one of the sources
changes, check the line here before showing the video to anyone new.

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
| 7 | "Zach picks a trade, and sends out the scout" | `docs/factory.md` stage 1; `:26-28` and `:64-67`: scout and critic runs are "each started only by Zach" | True now |
| 8 | "It reads forums, reviews and trade articles, and writes up the problems it finds, with links and dates" | `agents/scout.md`; `scripts/check-briefs.mjs` refuses an evidence row without a URL and a date, or the words "date not shown" | True now |
| 9 | "Some trips, it comes home with nothing. That's fine." | `agents/scout.md:42-43`: "Zero briefs is a valid result" | True now |
| 10 | "It checks the sources, and weighs each idea" | `agents/critic.md:34` and `:40` | True now |
| 11 | "Is the problem real? Would anyone pay? Can it be built? What could go wrong?" | `agents/critic.md:40`: evidence, willingness to pay, ease of building, risk | True now |
| 12 | "Too light, and the critic says drop it" | `docs/factory.md` stage 3: weak evidence is a drop, enforced by `check-briefs --role critic` | True now. The scales are a picture; the critic gives scores |
| 13 | "But it only advises. Zach decides." Zach drops the card himself | `agents/critic.md:22-24`: "you only advise"; `docs/factory.md` stage 4. He has gone ahead with an idea the critic scored "drop" (`docs/decisions.md`, 2026-12-19, "State review follow-ups") | True now |

## The test

| # | Claim | Source | Status |
|---|---|---|---|
| 14 | "A small test: a web page, sometimes an early version, and a short note to shops like Rosa's" | `workers/autoshed-site/src/page.ts:28-30`; `docs/decisions.md` (2026-12-18, "First versions test by test") | True now |
| 15 | "The pass mark goes up first, before a single note goes out" | `docs/factory.md` stage 5; `docs/plan.md:20`: "a pass mark set before its first send" | True now |
| 16 | "Zach approves the wording, and sends every note himself" | `docs/outreach-autonomy.md`, stages O0 and O1, and "The send envelope" | True now. An agent sending within limits is stage O2, planned, and not mentioned |
| 17 | "If the replies fall short, he can stop there. If they reach the mark, he can say: build it." | `docs/factory.md` stage 8: "Zach: build, hold or drop" | True as the rule. No test has been read yet (`docs/metrics.md`), so the video says "can" |
| 18 | The replies that stop under the ribbon ("Not enough"), then reach it ("Build it!") | Invented, inside the labelled example. Real pass marks also count use or sign-ups, not only replies | Invented and simplified |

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
| 23 | "Opening it to everyone is Zach's decision too" | `docs/factory.md` stage 10; `docs/decisions.md` (2026-12-18, "Early access is not a launch") | True now |
| 24 | "In real life, that hasn't happened yet. No test has finished, and nothing has launched." On the board: "In real life, December 2026", "Market tests finished: 0", "Apps launched: 0" | `docs/metrics.md`: no test read; "Live" there means the smoke test passed, not a launch | True on 2026-12-22 |
| 25 | "One real app is ready to try, by invitation only" | `docs/metrics.md:24`: "invite-only early access" since 2026-12-19. The video doesn't name it, and doesn't say anyone has tried it | True on 2026-12-22. **Goes stale at the first launch**, with 24 |

## After an app is online

The app that breaks is Rosa's, and the label is up. The film moves from "that hasn't happened yet" to "Now, say Rosa's
app is online", so nobody takes it for a launch.

| # | Claim | Source | Status |
|---|---|---|---|
| 26 | "A check keeps coming round" | `docs/guards.md`, "Live health check"; `.github/workflows/live-health.yml` | True now. It is scheduled, but starts hours apart, so the video gives no interval and doesn't say round the clock |
| 27 | "Does it answer?" | The same section: `/healthz` answers | True now |
| 28 | "Are the private pages locked?" | The same section: `/dashboard` sends strangers to sign-in | True now |
| 29 | "Is it the newest version?" | The same section, "Deploy drift": the live commit against the repo's `main` | True now, simplified: a merged change may wait 72 hours before the check fails. For apps that aren't in use yet it only warns (`scripts/live-hosts.json`) |
| 30 | "Does its email key still work?" | The same section, "The email key" | True now, simplified: the key belongs to the mail Worker the apps share |
| 31 | "The check doesn't touch it. It rings for Zach." | The same section: "A run starts no work and fixes nothing"; `docs/factory.md:66-67`: the health check "only report[s]" | True now. The bell stands for a failed run |
| 32 | "Zach sends an agent to find out why. The agent writes a fix" | `docs/factory.md:20`: code is written in build sessions, from a brief. An agent that opens fixes by itself is planned (`docs/factory.md:76`), and the video doesn't claim it | True now as the way it works. The fault shown is invented |
| 33 | "The fix has to pass the same five checks. Then it goes live." | `docs/guards.md:87`; claim 21 | True now |
| 34 | "The check comes round again, and Rosa's app answers" | The check reads every live app on each run | True now as the way it works; invented example |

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
| 39 | "At that point no app had opened to everyone; one was ready to try, by invitation only" | Claims 24 and 25 | True on 2026-12-22, and worded for that date |

## Left out on purpose

- Zach's last name (Zach, 2026-12-22).
- Customers, income, sign-ups and test results: there are none to report (`docs/metrics.md`).
- Numbers that move: how many ideas, trades, apps or agents.
- App names. Each app is its own brand (`docs/decisions.md`, 2026-12-21, "Standalone app brands").
- How often the health check runs, uptime, and error tracking.
- Agents that send notes, deploy or open fixes unasked. All three are planned, each after its gate (`docs/factory.md`,
  "Planned, each only after its gate").

## Where the sources disagree

- `docs/decisions.md` (2026-12-21, "Standalone app brands") calls Autoshed "a small software studio in Ohio"; the live
  site says one developer. The video follows the site.
- The live site says the check with businesses comes "before building anything". Since 2026-12-18 a test may get a small
  first version before any note is sent. The video says "sometimes an early version".

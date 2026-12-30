# Launch plan

Copied from the "Autonomous App Lab — Launch Plan" whiteboard
(https://claude.ai/artifact/1UHFFhBMbXqTSvXQv7XTyy) and the dementiaHelper "Project setup and initial steps" session,
2026-12-04. This file is the only launch plan: the board is a Dec 4 snapshot, retired on 2026-12-18 (`decisions.md`).

A 12-week plan, starting Fri 2026-12-04. Phase 1 falls over the holidays, so plan for half speed then.

## Aim

Each app the lab runs must bring in at least double its own cost (Zach, 2026-12-20). Its cost is what it takes to
build and run it: hosting, email, payment fees, monitoring, and the agent tokens spent building and running it; my
hours are not counted (main session's reading, `decisions.md`). Expand to new niches quickly.

## Phases and gates

| Phase | Weeks | Work | Gate that ends it |
|---|---|---|---|
| 0 · Foundation | W1–W2 (Dec 4–17) | Niche + guardrails | **Gate 0, Dec 18**: foundation ready |
| 1 · Find gaps | From Dec 6 until Gate 1 ([earliest date](tests/schedule.md#windows-and-read-dates)) | Scouts + critic; I run 1 test every 1–2 weeks (a landing page or a small first version) | **Gate 1, when three tests have been read**: each against a pass mark set before its first send, at least one of them a critic *test* pick, and the critic's rank order agrees with the outcomes in at least two ([how that is compared](#gate-1-how-the-ranking-is-compared)). Dated by that event, not the calendar; Jan 15 is a progress check (Zach, 2026-12-19) |
| 2 · Agents build | After Gate 1; small changes to existing apps from Jan 2027, started by hand ([plan](proposals/2026-12-29-builder-ops-agents.md)) | MVPs from the template; I approve ~1 in 20 ideas | **Gate 2, after Gate 1**: 5 clean auto-deploys in a row |
| 3 · Run | After Gate 2 | Ongoing ops + reports | — |

### Gate 1: how the ranking is compared

Approved by Zach, 2026-12-21, before the first send. It doesn't change once results start to come in.

- **The scores that count** are the critic's own from its scheduled runs, as they stand in each brief on 2026-12-21.
  Calibration runs and later rescoring don't count. The order is by evidence plus willingness to pay:

  | Order | Test | Evidence + willingness to pay | Verdict |
  |---|---|---|---|
  | 1 | Pet sitters | 6 + 4 = 10 | test |
  | 2 | Cleaners' condition record | window 5 + 3 = 8, carpet 5 + 2 = 7 | hold |
  | 3 | Bowerkeep | 3 + 3 = 6 | drop |

- **Each test's outcome** is its own pass mark's answer: pass, in between or drop. The cleaners count as one test, by
  the whole-list mark.
- **Comparing two tests:** the higher-scored one should have the better outcome. If both land the same, the one with
  more sign-ups per person contacted did better, counted on the people its pass mark is judged on.
- **The rankings agree** when at least two of the three pairs come out in the critic's order.
- **If all three tests land the same,** the order isn't evidence either way: Zach decides the gate.
- **What this can't show:** a random order would also get two of three pairs right half the time. Passing means the
  critic wasn't clearly wrong, not that it is proven.

## Gate 0 (Dec 18: foundation ready)

**Gate 0 passed on 2026-12-06**, every box ticked and none waived, 12 days ahead of schedule. The checklist, the Day 1
steps and the answered setup questions are
[archived](archive/2026-12-plan-gate0-and-day1.md).
Two dates from it still matter: the Cloudflare deploy token and the R2 state token `terraform-state-anthropic` both
expire on **2027-12-06**, so rotate them before then.

## Niches

Pokémon collecting was the first niche (Zach, 2026-12-04). Professional organizers (Bowerkeep) and pet sitters are
being tested now. Carpet and upholstery cleaners, independent florists and residential window cleaners are active
too, and Pokémon collecting is parked (Zach, 2026-12-20). I want to expand to more niches quickly
([`niches.md`](niches.md)).

## Hosting autonomy (ramps alongside the phases)

0. Golden template, one host, budget caps.
1. Pipeline: repo → CI → preview → smoke test + design audit → live (I press go).
2. Agents press go: wildcard subdomains, auto-rollback, 30-day teardown of dead apps.
   Before then, Zach can start ops and builder runs by hand; they only open PRs ([plan](proposals/2026-12-29-builder-ops-agents.md)).
3. Ops agent opens fixes as PRs, and answers support mail on its own inside the support promise (an answer within 2
   business days; Zach, 2026-12-18). It hands Zach anything about money, accounts, data deletion or legal, and any
   bug it can't reproduce.

## The factory

The whole pipeline on one page, with each stage's gate, approver, check and metric: [`factory.md`](factory.md).

## Outreach autonomy

Staged from "agents draft, I send" to "agents send within limits I set", with a gate at each step:
[`outreach-autonomy.md`](outreach-autonomy.md). Approved 2026-12-10, without paid ads; O1 setup first.

## Later: packaging the lab (open question)

Whether to package the lab (scout, critic, demand tests and gates, template, ops) as a product others can run, like
AutopilotKit ([review](reviews/2026-12-15-autopilotkit.md)). Not now. Revisit only when both hold:

- the lab has passed Gate 1 at least once;
- scout, critic, build, test and ops have each run more than once without Zach rescuing them.

Until then, keep the option cheap without building toward it: per-app and per-niche settings in config, not code; the
template and agent prompts kept apart from Zach's own data and accounts; a record of every run, as a track record.
Whether to sell it is Zach's call. Recorded at Zach's request (Zach, 2026-12-15).

## Always mine (human gate)

- Money: Stripe, billing, spend caps.
- Accounts, identity checks, domains.
- Legal and terms of service.
- Which ideas get built.
- Launch approval and graduating winners.
- Who can sign in or act as whom (auth model, roles, owner scoping), and destructive changes to a database that holds
  real users' data (Zach, 2026-12-20).

## Track from day one

Cost per idea tested, days from idea to live, share of apps with any revenue, and manual fixes per deploy (the real
autonomy score). How each is counted, and the numbers: [`metrics.md`](metrics.md).

## Design layer (baked into the template)

- Components: shadcn/ui official skill.
- Look + DESIGN.md: Impeccable (builds on Anthropic's frontend-design).
- Gate before live: Impeccable detector rules + Vercel web-design-guidelines (pinned copy).
- Once per niche: UI/UX Pro Max to pick palette and fonts.
- Skipped: Taste Skill, Hallmark, Scroll World, Website Cloner.

## Agent infrastructure as code

Done in Phases 0 and 1. What Terraform manages, how it signs in, where that differs from the original plan and the
known gaps (spend limits, the Admin API key, no CI plan of org resources) are in
[`infra/anthropic/README.md`](../infra/anthropic/README.md). Agents open PRs; I run `plan` and `apply`. Developer
keys, invites and usage reports stay with the Admin API.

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
| 1 · Find gaps | From Dec 6 until Gate 1, about Apr 20 at the earliest | Scouts + critic; I run 1 test every 1–2 weeks (a landing page or a small first version) | **Gate 1, when three tests have been read**: each against a pass mark set before its first send, at least one of them a critic *test* pick, and the critic's rank order agrees with the outcomes in at least two. Dated by that event, not the calendar; Jan 15 is a progress check (Zach, 2026-12-19) |
| 2 · Agents build | After Gate 1 | MVPs from the template; I approve ~1 in 20 ideas | **Gate 2, after Gate 1**: 5 clean auto-deploys in a row |
| 3 · Run | After Gate 2 | Ongoing ops + reports | — |

### Gate 1: how the ranking is compared (draft)

**Draft for Zach's yes (queue D17), to settle before the first send on Jan 5.** He agreed on 2026-12-21 that it must be
written down first; this wording isn't approved yet.

- **The scores that count** are the critic's own from its scheduled runs, as they stand in each brief on 2026-12-21.
  Calibration runs and later rescoring don't count. The order is by evidence plus willingness to pay:

  | Order | Test | Evidence + willingness to pay | Verdict |
  |---|---|---|---|
  | 1 | Pet sitters | 6 + 4 = 10 | test |
  | 2 | Cleaners' condition record | window 5 + 3 = 8, carpet 5 + 2 = 7 | hold |
  | 3 | Tallybin | 3 + 3 = 6 | drop |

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

Pokémon collecting was the first niche (Zach, 2026-12-04). Professional organizers (Tallybin) and pet sitters are
being tested now. Carpet and upholstery cleaners, independent florists and residential window cleaners are active
too, and Pokémon collecting is parked (Zach, 2026-12-20). I want to expand to more niches quickly
([`niches.md`](niches.md)).

## Hosting autonomy (ramps alongside the phases)

0. Golden template, one host, budget caps.
1. Pipeline: repo → CI → preview → smoke test + design audit → live (I press go).
2. Agents press go: wildcard subdomains, auto-rollback, 30-day teardown of dead apps.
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

- Cost per idea tested.
- Days from idea to live.
- Share of apps with any revenue.
- Manual fixes per deploy: the real autonomy score.

## Design layer (baked into the template)

- Components: shadcn/ui official skill.
- Look + DESIGN.md: Impeccable (builds on Anthropic's frontend-design).
- Gate before live: Impeccable detector rules + Vercel web-design-guidelines (pinned copy).
- Once per niche: UI/UX Pro Max to pick palette and fonts.
- Skipped: Taste Skill, Hallmark, Scroll World, Website Cloner.

## Agent infrastructure as code

Anthropic Terraform provider, beta 0.1.0.

- Source must be `anthropics/anthropic`; pin the version.
- Phase 0: one workspace per agent role (scouts, critic, builders, ops) + a CI service account using workload
  identity, no long-lived keys.
- Phase 1: define the scout and critic agents in Terraform.
- Agents open PRs with a plan; I run `apply` for org-level changes.
- Still through the Admin API: developer keys, invites, usage reports.

Known gaps, found while writing `infra/anthropic/` (checked 2026-12-04; details in its README):

- **Workspace spend limits through the API are early access.** The provider has `anthropic_beta_spend_limit`, but
  Anthropic must enable workspace limits for the org. Interim: set them in the Console; Terraform takes them over
  once enabled.
- **An Admin API key can't manage service accounts or federation.** Apply with `ant auth login --scope org:admin`
  instead, a short-lived sign-in. Workload identity itself works: GitHub Actions OIDC, keyless.
- **No CI plan of org resources yet.** It would need an `org:admin` federation rule, which only the Console can
  create and which can change anything in the org. CI runs `fmt` and `validate` only.

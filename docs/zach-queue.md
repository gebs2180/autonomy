# Zach's queue

Everything that waits on Zach, on one page: each live ask, what it unblocks and where its detail lives. The main
session keeps it. When Zach answers, the answer goes in `decisions.md` (or the doc that holds the detail) and the row
moves to [Closed](#closed). Other docs point here instead of keeping their own "waiting on Zach" lists.

Seeded on 2026-12-14 from the deduplicated queue in the [cleanup review](reviews/2026-12-14-cleanup.md) (sections
A–G, same numbers), plus [H](#h-from-the-docs-cleanup) from the cleanup itself. Last updated 2026-12-14.

**One sitting unblocks most of it:** D1, D2, D3 and D5, with G1 and G7 folded into D1. A1 comes first among the
actions: every send by any test waits on it.

The private security report lives in `~/projects/autoshed-private`, outside the repo; rows that point there have no
link.

## A. Sends to buyers

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| A1 | Buy the virtual postal mailbox (O1 step 8, on its own). **First.** | Every send by any test | [O1 checklist](tests/outreach-o1-setup-checklist.md), step 8 |
| A2 | Tallybin: send the six Columbus drafts, then the rest of the list. Waits on A1 and D1 (the app-first review says hold and rewrite them). | Tallybin's result; Gate 1 | [Test plan](tests/2026-12-organizer-ledger-test-plan.md), [pre-send check](tests/2026-12-tallybin-validation.md) |
| A3 | Counterlot: the follow-ups due Dec 14, the six shops never contacted, and whether to phone. Form text is in the private folder. | Counterlot's result | `gebs2180/counterlot` `docs/demand-test-plan.md`; [outreach review](reviews/2026-12-14-outreach-effectiveness.md) |

## B. Accounts, servers and settings

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| B1 | Deploy Tallybin and Counterlot from current `main` (one merged CSV fix each isn't live). Batch with the security fixes. | Live apps match reviewed code | [Cleanup review](reviews/2026-12-14-cleanup.md), item 3 |
| B2 | Rulesets: three more required checks on `autonomy`; a pull-request rule on Tallybin | Auto-merge can't pass a failing job | Security report (M9, L2); cleanup review, item 11 |
| B3 | Dependabot: approve "minor and patch merge on green"; turn on alerts in the four repos | Nine open PRs and every later one | [Weak points](reviews/2026-12-14-weak-points.md) 5; cleanup review, item 4 |
| B4 | Fence session permissions, and the rest of the security report's top five | Safe agent runs | Security report (its own list, not repeated here) |
| B5 | Confirm `privacy@autoshed.app` reaches him. The routing rule is on; only the destination inbox is his to check. | Both live pages promise deletion through it | [Operations review](reviews/2026-12-14-live-app-ops.md); `decisions.md`, Counterlot entry |
| B6 | Create a private repo for `autoshed-private` | A home for lists and private reports (goes with D6) | Cleanup review, item 17 |
| B7 | Delete the empty `C:\Users\chief\.git` folder (1 minute) | Retiring the home-folder pitfall from every brief | [`guards.md`](guards.md), "Home-folder commit guard" |
| B13 | Read and close scout pilot PR #101 with the main session, and delete its branch | Closing the pilots | [`agents/README.md`](../agents/README.md), "Scout pilot" |
| B14 | Remove the unused `app-template` federation rule (Terraform apply). Low. | Smaller blast radius | [`infra/anthropic/README.md`](../infra/anthropic/README.md); [design review](reviews/2026-12-07-design-review.md) A2 |

## C. The live tests

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| C3 | Pet sitters: prediction and pass mark. Changes with D1 and D2 (test size, what counts as a sign-up). | The envelope's approval | [Test plan](tests/2026-12-petsitter-waitlist-test-plan.md), "Decisions for Zach" 2; [envelope](tests/2026-12-petsitter-waitlist-envelope.md) 2 |
| C4 | Pet sitters: a name, and the USPTO search (weak points proposes a working name now and the search only on a pass) | The page or app | Test plan 3; envelope 3 |
| C5 | Pet sitters: approve the list and add two cities to reach 40. Size depends on D2. | Sends from Jan 5 | Test plan 5; envelope 4 |
| C6 | Pet sitters: name rival tools on the page, or not (1 minute) | Page copy | Test plan 6 |
| C10 | Counterlot: a release in the test window; which entity signs shop terms; was the design gate checked. **Parked** until a shop says yes. | Reading Counterlot's result | [Design review](reviews/2026-12-07-design-review.md), open questions 2, 3 and 11 |

## D. How the lab works

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| D1 | First versions before outreach: the four-part rule; gate option A, B or C; build Tallybin now; pet sitters built or a page; whether early access is a launch; which template additions. One sitting. | Two build sessions; A2 | [App-first review](reviews/2026-12-14-app-first-plan.md), decisions 1–7 |
| D2 | Outreach: stop the Resend route and pick a mailbox; the rewritten notes and two follow-ups; test size; first warm channel; a "who runs this" page; social pages as a contact route. One sitting. | C3, C5, the O1 checklist, every send after A3 | [Outreach review](reviews/2026-12-14-outreach-effectiveness.md), decisions 1–8 |
| D3 | Restate Gate 1 as something countable, and its date. Open since Dec 7. | Whether Phase 2 can ever start | Design review S2; weak points 2 |
| D4 | One sentence: is the lab proving autonomous building, or after income? | The critic's revenue floor | Weak points 9 |
| D5 | The process cuts | About two hours of his setup time | Weak points 7; cleanup review, "Process: what to drop or defer" |
| D6 | Repos public or private; where outreach lists and research live. Open since Dec 7. | B6 | Design review R1; security report |
| D7 | Define "the legal gate" for names and imagery, or remove the phrase. Open since Dec 7. | A rule sessions are told to pass and can't | Design review K12 |
| D8 | Name the active niches (1 minute) | The next scout run; the niche lines in `CLAUDE.md`, `plan.md` and `niches.md` | [`niches.md`](niches.md) |
| D9 | Retire the whiteboard, or keep it in step with `plan.md` (1 minute) | Two lines in `plan.md` and `README.md` | Design review R5; weak points 10 |
| D10 | Report his hours, one line a week | Knowing whether 8 hours a week holds | Design review S5; weak points 5 and 8 |

## E. Phase 1 agents

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| E4 | Hand-score five more briefs (30 minutes) | A calibration set with more than one non-drop | Weak points 6 |
| E6 | Apply the agent Terraform after each merged prompt change. `cal2` ran as the "after" run for the sanitizer's prompt edits, which suggests they were applied; confirm. | Agents running the merged prompt | [`infra/anthropic/README.md`](../infra/anthropic/README.md), "Later prompt changes" |

## G. Live-app operations

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| G1 | Do the first three operations gaps before Tallybin's first invite, or move its sends to Jan 5. Goes with D1. | A2 | [Operations review](reviews/2026-12-14-live-app-ops.md), decision 1 |
| G2 | Sentry: shared account or a separate one; a project and DSN per app; an alert to his phone (20 minutes) | Knowing an app is down | Operations review |
| G3 | `support@autoshed.app` routing, and the support promise (10 minutes) | A way for a user to reach a person | Operations review |
| G4 | Check the Resend plan, usage and rates. Open since Dec 7. | The daily email limit all apps share; also feeds D2 | Operations review; design review, open question 4 |
| G5 | One restore drill on the template's database (30 minutes, after a session writes the commands) | Holding a stranger's records | Operations review |
| G6 | First database export; where exports live and for how long | The deletion promise | Operations review |
| G7 | Early access on `preview` or `production`. Asked three times since Dec 7; decide once, with D1. | Tallybin's first version | Operations review 4; app-first review 6; design review C8 |
| G8 | When to move to Workers Paid. Open since Dec 7. | Sign-in under load | Operations review 8; design review, open question 5 |
| G9 | Smaller operations calls: a cap of two apps in test; the teardown notice rule; a scheduled health check before Gate 1; a stored deploy token for CI later. One sitting with G1. | The operations kit's scope | Operations review 3, 7 and 9 |
| G10 | Which AutopilotKit pointers to adopt: tracked links and stop rules (with D2), one pause switch for agent runs, daily caps (with E2). The fix-run and merge-by-risk ideas are later phase. | The outreach funnel's attribution; a one-step stop | [AutopilotKit review](reviews/2026-12-15-autopilotkit.md) |

The operations review's 12 dashboard checks and its runbook are steps inside G2–G6, not separate asks.

## H. From the docs cleanup

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| H1 | Confirm the wording of the three `decisions.md` entries dated 2026-12-14 that say "wording to confirm" (his working-first-versions line, the pilot record, the cleanup's own choices) | A log that says what he decided | [`decisions.md`](decisions.md), top |
| H2 | Put the expiry dates in a calendar: the Cloudflare deploy token and the R2 state token both expire 2027-12-06; the O1 keys, if created, rotate 2027-03-10 (2 minutes) | No surprise expiry | Cleanup review, item 26; [`plan.md`](plan.md), "Gate 0" |
| H3 | Turn off unused GitHub features in the four repos (wikis, projects, squash and rebase merges). Low; do it with B2. | Less to check | Cleanup review, item 20 |

## Proposed to drop, needs Zach's OK

Not removed anywhere until he says yes.

| # | Ask | Why drop | Detail |
|---|---|---|---|
| C9 | Tallybin: USPTO search on the name | Defer to a pass, as weak points proposes | Organizer test plan, checklist step 2 |
| E2 | Set the two agent budgets from the pilots on Dec 17, and the workspace limits again | `cal1` cost $0.87 against a $5 cap; weak points proposes a flat cap and no ceremony | [`agents/README.md`](../agents/README.md), "Setting the budgets" |
| E5 | First real scout and critic cycle, Dec 18–20 | Weak points: no scout runs while tests wait to send | [Readiness memo](archive/phase1-readiness-2026-12.md), step 7 |
| F1 | Submit the Reddit Data API application | Weak points proposes dropping it | [Draft](research/reddit-api-application.md); `decisions.md`, 2026-12-07 |
| F2 | Skim Reddit by hand before each niche pick | Same | [`scout-brief.md`](scout-brief.md), "Sources scouts can't read" |
| F3 | Check GoodEvent's free plan for the tent-rental fallback | Same; revisit if a fourth test is wanted | [Shortlist](research/third-test-shortlist-2026-12.md) |

## Closed

Kept for a month so nobody asks again, then removed.

| # | Ask | Status |
|---|---|---|
| B8 | Set `GIT_CEILING_DIRECTORIES` | **Done.** Set at user level. |
| B9 | Turn on the pre-commit hook in each clone | **Done** in `autonomy`; not needed elsewhere once B7 is done. |
| B10 | Turn on "Allow GitHub Actions to create pull requests" | **Done** 2026-12-10. |
| B11 | Make `briefs` a required check | **Done.** `main`'s ruleset requires it. |
| B12 | The 11-step O1 setup | **Superseded** as written: four steps send through Resend. Only A1 is safe now; the rest follows D2. The checklist carries a banner. |
| C1 | Pet sitters: run it as the third test, or not | **Answered** 2026-12-10: the first O1 test, from Jan 5 (`decisions.md`). |
| C2 | Pet sitters: send window, Dec 10–18 or Jan 5 | **Superseded:** the December window has passed. |
| C7 | Pet sitters: footer wording, follow-up greeting | **Superseded** by the outreach review's rewritten notes (D2). |
| C8 | Tallybin: "in Columbus" line, the NEAT row, page copy fixes, form text | **Superseded** if the notes are rewritten (D1, D2); the NEAT row is one line either way. |
| D11 | Should agents ever send outreach | **Answered** 2026-12-10 by the outreach autonomy plan. |
| D12 | Counterlot's pass mark | **Answered** 2026-12-07. |
| E1 | Read `cal1` and have it recorded | **Done** 2026-12-14, in `agents/critic.md` and `decisions.md`. |
| E3 | Rerun `cal1` once the critic can open the briefs' URLs | **Done** 2026-12-14: `cal2` (#107) spot-checked sources; verdicts as in `cal1`. |

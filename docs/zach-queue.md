# Zach's queue

Everything that waits on Zach, on one page: each live ask, what it unblocks and where its detail lives. The main
session keeps it. When Zach answers, the answer goes in `decisions.md` (or the doc that holds the detail) and the row
moves to [Closed](#closed). Other docs point here instead of keeping their own "waiting on Zach" lists.

Seeded on 2026-12-14 from the deduplicated queue in the [cleanup review](reviews/2026-12-14-cleanup.md) (sections
A–G, same numbers), plus [H](#h-from-the-docs-cleanup) from the cleanup itself. Last updated 2026-12-23;
last full pass 2026-12-21, after the [state review](reviews/2026-12-21-state-review.md).

**Zach's time:** one 30-minute sitting a week (Sunday), with only what the rules keep his. Everything reversible that
involves no money, accounts, domains, legal, which ideas get built or launch is the main session's call ([Delegated](#delegated-to-the-main-session)).

The private security report lives in `~/projects/autoshed-private`, outside the repo; rows that point there have no
link.

## This sitting

What has a date, soonest first. Everything else below can wait.

| By | Ask | Time | Row |
|---|---|---|---|
| **Now** | Form 1583: **approved** by Mon Dec 28, not just sent in, for the Dec 29 sends | as A1 says | A1 |
| **Daily to Dec 28** | Two or three real email conversations from the new mailbox, to warm it up | 5 min a day | A5 |
| **Mon Dec 28** | Read Bowerkeep's terms draft | 20 min | D13 |
| **Mon Dec 28** | Connect the Workspace mailbox, then the seed test | 30 min | A5 |
| **Once A1 is approved** | Stripe live mode and Managed Payments | 45 min | D13 |
| **Tue Jan 5** | Pet sitters: approve the envelope | 20 min | C4 |
| No date | Three items in the private report of 2026-12-21 | 12 min | B16 |

## A. Sends to buyers

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| A1 | Finish USPS Form 1583 for the postal mailbox (bought 2026-12-18; iPostal1, Columbus, $9.99 a month; address in `autoshed-private/outreach-postal-address.md`). Needs a second ID with the home address: vehicle registration, car insurance policy, voter registration card, or lease. Then the online notary and the location's approval. Zach plans to finish it within days (2026-12-23). **If it isn't approved by Mon Dec 28, the Dec 29 sends wait** (N7, Zach, 2026-12-21; date moved 2026-12-23): no note goes without the address, and each test's seed test (checklist step 10, with its real first note) follows A1 before its first batch; the later dates are in [Bowerkeep's envelope](tests/2026-12-organizer-ledger-envelope.md#the-window-and-the-mailbox-cap). | The first send by any test: the footer address isn't valid until the form is approved | [USPS ID list](https://faq.usps.com/articles/FAQ/Acceptable-Form-of-Identification) |
| A2 | Bowerkeep (was Tallybin): send the six Columbus drafts, then the rest of the list. Waits on A1. The six drafts need redrafting from D2's notes and openers; the list grows to 100 to 120 (2026-12-15). | Bowerkeep's result; Gate 1 | [Test plan](tests/2026-12-organizer-ledger-test-plan.md), [pre-send check](tests/2026-12-tallybin-validation.md) |
| A5 | By Mon Dec 28, before the first send: connect the Workspace mailbox so drafted notes wait there for him to read and send (`decisions.md`, 2026-12-18, item 4). The main session sets out the steps then. | Less time per send | `decisions.md` |

## B. Accounts, servers and settings

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| B4 | Fence session permissions, and the rest of the security report's top five | Safe agent runs | Security report (its own list, not repeated here) |
| B15 | Create a YouTube brand channel named Autoshed (a brand account, not the personal channel), for one demo video per app. Not needed before the first sends; Bowerkeep's video goes up in January, and the Autoshed video is ready. | The per-app demo videos on YouTube | `decisions.md`, 2026-12-21, "Standalone app brands" |
| B14 | Remove the unused `app-template` federation rule (Terraform apply). Low. | Smaller blast radius | [`infra/anthropic/README.md`](../infra/anthropic/README.md); [design review](reviews/2026-12-07-design-review.md) A2 |
| B16 | Three security items for Zach, about 12 minutes; the main session prepares the PRs and settings lines | Safer merges and tokens | `autoshed-private`, state review private report, 2026-12-21 |

## C. The live tests

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| C4 | Pet sitters, for the Wed Jan 6 start: the name is **Sitslot** (Zach, 2026-12-21). The USPTO search is clear and the page is live at `sitslot.autoshed.app` (2026-12-21; smoke test passed). The newest version is live, and Zach made the admin account and joined the waitlist by hand (2026-12-22). **By Tue Jan 5:** approve the envelope. It starts Jan 6, after Bowerkeep's first 30 (Zach, 2026-12-23). It is the only scheduled test the critic marked "test", which Gate 1 needs. | The pet-sitter test; Gate 1 | [Test plan](tests/2026-12-petsitter-waitlist-test-plan.md#before-anything-is-sent) |
| C10 | Counterlot: a release in the test window; which entity signs shop terms; was the design gate checked. **Parked** until a shop says yes. Before Counterlot's sign-up or checkout is turned on, a session re-bases its shared files on the template: it lacks the template's owner-scoped queries, refund matching and account-deletion check (state review 2026-12-19, A1; main session's work, no ask). | Reading Counterlot's result | [Design review](reviews/2026-12-07-design-review.md), open questions 2, 3 and 11 |
| C13 | Tallybin: show a credit when an invoiced purchase is later marked returned (today it shows nothing owed and no credit). Do it once a real user hits it; a session's work, no ask. | Correct balances for returns after invoicing | `decisions.md`, 2026-12-20, "Tallybin ledger edge cases" |
| C19 | Cleaners' condition record: the USPTO trademark search on **Beforecard** (Classes 9 and 42), plus the App Store and Google Play by name; send back the result to record in the test plan | Launch of `beforecard.autoshed.app` (the legal gate) | [Test plan, Name ideas](tests/2026-12-cleaners-condition-record-test-plan.md#name-ideas) |

## D. How the lab works

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| D13 | First revenue: all eight answered 2026-12-19 (`decisions.md`; the accountant hour is skipped for now). Next for Zach: follow the [January runbook](revenue/january-runbook.md), starting with the terms draft by Mon Dec 28, then Stripe live mode and Managed Payments as soon as A1 is approved, and the Payment Link by Jan 17. | A first paying customer in late January or February | [Runbook](revenue/january-runbook.md); [first-revenue plan](research/2027-01-first-revenue-plan.md) |
| D14 | Founding members aren't recorded in Tallybin: a Payment Link sale never reaches the app (preview runs test keys; the webhook skips sessions it didn't create). Nothing to do in January, since nothing is paid for in the app; the main session keeps the record in `autoshed-private`. The paid year starts when the paywall ships (Zach, 2026-12-21), so before that day a build session adds an owner grant script (the main session's call), which Zach then runs once per founding member. | Founding members keep access once a paywall arrives; refunds revoke it | [Payment Link settings, "The gap"](revenue/payment-link-settings.md#the-gap) |
| D15 | **Parked** (Zach, 2026-12-20): sell `app-template` as an agent-ready starter for developers (rules files, deny rules, tests agents keep green, deploy checks). Raised after comparing Autoshed with Shipper, a hosted AI app builder. Revisit after Gate 1: a research pass on starter-kit prices, agent-ready competitors and what a stranger would need, then a demand test only if it earns one. | A second revenue line that reuses the template | Main session notes, 2026-12-20 |
| D16 | After Gate 1: give the critic a revenue floor from the 2x-cost aim (an app's likely revenue at least double its build and running cost) and calibrate it. The scout and critic stay as they are until Gate 1. A session's work; Zach approves the rubric change | Ideas that can't pay for themselves dropped before a test | `plan.md`, "Aim"; weak points 9 |
| D10 | Correct the weekly hours figure the main session drafts from session times (Zach, 2026-12-21) | Knowing whether 8 hours a week holds | Design review S5; weak points 5 and 8 |

## E. Phase 1 agents

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| E4 | Hand-score five more briefs (30 minutes) | A calibration set with more than one non-drop | Weak points 6 |
| E6 | Apply the agent Terraform after each merged prompt or model change. Nothing is waiting now. | Agents that match the repo | [`infra/anthropic/README.md`](../infra/anthropic/README.md), "Later prompt changes" |

## G. Live-app operations

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| G2 | Sentry: shared or separate account; a project and DSN per app (`wrangler secret put SENTRY_DSN --env preview`); an alert to his phone; name Sentry as a processor in each app's privacy note first (his legal call). The wiring is merged and off until a DSN is set. | Knowing an app is down | Each app's `docs/ops/monitoring.md` |
| G5 | Restore drill on the template's database (30 minutes), from app-template `docs/ops/runbook.md`, "Restore drill"; send back the date and minutes | Holding a stranger's records | App-template runbook |
| G6 | Run the first database export, once the main session has set where exports live and for how long (Zach, 2026-12-21) | The deletion promise | Operations review |
| G9 | Smaller operations calls: the teardown notice rule, which the landing pages will now state up front (`decisions.md`, 2026-12-21, "Standalone app brands"). The main session recommends at least 30 days' notice and a full data export before any app with users is retired; decide it with the terms draft by Dec 28. (The cap of two apps and the health check were decided by the main session, 2026-12-18; the CI deploy token is done, see G13 in Closed.) | The operations kit's scope | Operations review 3, 7 and 9 |

The operations review's 12 dashboard checks and its runbook are steps inside G2–G6, not separate asks.

## H. From the docs cleanup

| # | Ask | Unblocks | Detail |
|---|---|---|---|

## Delegated to the main session

Zach, 2026-12-18 (`decisions.md`): the main session decides these itself, records each call in `decisions.md`, and lists
them in the weekly summary; Zach can overturn any of them.

| # | Item | Main session's call |
|---|---|---|
| D1 (part) | Tallybin's cut list and the six old drafts; which template additions first; drafting Tallybin's prediction and pass mark for Zach's yes | Decided 2026-12-18 (`decisions.md`): photos out; drafts held; template additions 1, 2, 3 and 5 first; pass mark drafted in the test plan |
| C5, C11 (part) | The edge rows in both lists (out-of-area, likely-dead, `not taking clients`, rows 11 and 33, the paused one), applied by the lists' own rules. Since 2026-12-21 each list as a whole and its openers too (Zach). | When the pet-sitter test is unparked, and before Tallybin's sends |
| G6 (part) | Where database exports live and how long they're kept (Zach, 2026-12-21). Running them, and any promise to users, stays Zach's. | To decide before the first export |
| D10 (part) | Drafting the weekly hours from session times (Zach, 2026-12-21) | From the next weekly summary |
| D9 | Retire the whiteboard, or keep it in step with `plan.md` | Decided 2026-12-18 (`decisions.md`): retired; `plan.md` is the only plan, the board is left as a Dec 4 snapshot |
| G9 (part) | Cap of two apps in test; a scheduled health check before Gate 1. The teardown notice rule (a promise to users) stays Zach's. | Decided 2026-12-18 (`decisions.md`): at most two apps with an open test window, parked apps not counted; the health check is already done (`live-health`, scheduled since Dec 15) |
| G12 | Cron Trigger slots | Decided 2026-12-18: the template preview's daily trigger isn't deployed |
| H1 | The three 2026-12-14 entries marked "wording to confirm" | Done 2026-12-18 (`decisions.md`): two matched; the first-versions entry now quotes Zach's own words, same meaning |
| C13 | Tallybin's ledger edge cases from the property tests: partial returns, a return after invoicing, clients past 500 purchases | Decided 2026-12-20 (`decisions.md`): no partial returns (enter two purchases); no credit after an invoiced return while invite-only (C13 when a real user hits it); the 500-purchase mismatch accepted |

**Dropped** (Zach accepted the proposals, 2026-12-18): C9 (Tallybin's USPTO search waits for a pass; reopened
and closed 2026-12-21), E2 (a flat
agent budget, no ceremony), E5 (no scout and critic cycle while tests wait to send), F1 and F2 (Reddit), F3
(GoodEvent). **D5's process cuts** are accepted as listed in weak points 7 and the cleanup review's "Process: what to
drop or defer"; the main session applied the rest on 2026-12-19 (`decisions.md`).

## Closed

Kept for a month so nobody asks again, then removed.

| # | Ask | Status |
|---|---|---|
| C9 | Tallybin: the USPTO trademark search and sign-off on the name | **Done** 2026-12-21: clear (Zach), recorded in the [test plan](tests/2026-12-organizer-ledger-test-plan.md#name-ideas). |
| C14 | Cleaners' condition record: approve the plan, prediction and pass mark | **Answered** 2026-12-21: approved as written (Zach): 60 carpet and 60 window cleaners, the prediction, the pass and drop marks, and the price-click target of 4 at $12 a month ([test plan](tests/2026-12-cleaners-condition-record-test-plan.md)). |
| C15 | Cleaners' condition record: the legal flag on the customer sign-off | **Answered** 2026-12-21: version B on the test page, an emailed copy with no customer tap (Zach). Follow-up 1 asks cleaners whether they want a sign-off; version A stays open for a pass ([test plan](tests/2026-12-cleaners-condition-record-test-plan.md#customer-sign-off-the-legal-question)). |
| C17 | Cleaners' condition record: the name | **Answered** 2026-12-21: Beforecard (Zach). The USPTO search stays open as C19. |
| C18 | Cleaners' condition record: the send window | **Answered** 2026-12-21: first notes Jan 26 to Feb 11, 2027, read about Mar 10, under the changed two-app cap and the per-mailbox cap (`decisions.md`) ([test plan](tests/2026-12-cleaners-condition-record-test-plan.md#timing)). **Moved by C20** the same day, and again 2026-12-23: first notes Feb 24 to Mar 24, read about Apr 19. |
| B17 | Shared mail Worker: create its database, set its Resend key and deploy it | **Done** 2026-12-22 (Zach): deployed, and `autoshed.app/status/mail` answers `ok`. Next, the main session moves the apps to it one at a time. |
| C22 | Bowerkeep (was Tallybin): put the new address live | **Done** 2026-12-21 (Zach): `bowerkeep.autoshed.app` and its tracked link work, and a test sign-up got both emails. Resend had been refusing the app's key as invalid, so it sent no email until he set a new one. |
| C21 | Tallybin's new name and its USPTO search | **Done** 2026-12-21: Bowerkeep, no hits (Zach), recorded in the [test plan](tests/2026-12-organizer-ledger-test-plan.md#name-ideas). |
| A8 | Redeploy the reply Worker with the new bounce rule and the clearer opt-out wording | **Done** 2026-12-22 (Zach), version `3220e612`. |
| A7 | Deploy the reply Worker with the 5% bounce rule | **Done** 2026-12-21 (Zach). |
| E7 | Move the critic to Opus 5.6 and run `cal3` | **Done** 2026-12-21: it passed, so 5.6 stays (`agents/critic.md`). |
| C20 | Tallybin: approve its send envelope and window, and what "free for the first ten" means | **Answered** 2026-12-21 (Zach): [envelope](tests/2026-12-organizer-ledger-envelope.md) approved with Tallybin from Jan 5 beside the pet-sitter test (pet sitters' first notes Jan 5 to Feb 24, Tallybin's Jan 5 to Feb 25, the cleaners' Feb 25 to Mar 25); the eleventh and later organizers are told the ten free places are taken and go on the waitlist, invited as places open; all of N1 confirmed; no follow-up 2 after an account is created (`decisions.md`, "Tallybin's envelope and the three send windows"). **Windows moved up** 2026-12-23: Bowerkeep from Dec 29, its first 30 before any pet-sitter note. |
| C16 | Cleaners' condition record: demand B1, a disclosed price click on the page | **Answered** 2026-12-21: yes (Zach). The page counts "Choose plan" and says nothing is for sale and nothing was charged; the `app-template` mechanism is a separate build session ([test plan](tests/2026-12-cleaners-condition-record-test-plan.md#price-click-demand-b1)). |
| D17 | Pick the next niches | **Answered** 2026-12-20: the top three, carpet and upholstery cleaners, independent florists and residential window cleaners (`niches.md`). |
| D18 | Approve how Gate 1 compares the critic's ranking with the results | **Approved** 2026-12-21, as drafted ([`plan.md`](plan.md#gate-1-how-the-ranking-is-compared)). |
| G4 | Check the Resend plan and usage | **Done** 2026-12-20: free plan; 15 of 3,000 a month and 1 of 100 a day used; 2 of 3 domains. Enough for invite-only use (`decisions.md`). |
| G8 | When to move to Workers Paid | **Answered** 2026-12-20: stay on the free plan until the lab has income and is confident each app will earn (`decisions.md`). |
| D7 | Define "the legal gate" | **Answered** 2026-12-20: no other company's marks or art, a USPTO search on the name before launch, Zach's sign-off (`AGENTS.md`). |
| B3 | Dependabot alerts and minor/patch auto-merge | **Done** 2026-12-20: alerts on in all four repos; the auto-merge workflow is in autonomy#193, app-template#55, tallybin#30 and counterlot#30. |
| G11 | GitHub failure emails for Actions | **Done** 2026-12-20: on, email and GitHub, failed workflows only. |
| H2 | Token expiries in a calendar | **Done** 2026-12-20: Google Calendar events on 2027-03-10 (O1 keys) and 2027-12-06 (Cloudflare deploy token, R2 state token), each with reminders 14 days and 1 day ahead. |
| H3 | Turn off unused GitHub features | **Done** 2026-12-20: wikis, projects, squash and rebase merges off in all four repos. |
| D8 | Name the active niches | **Answered** 2026-12-20: organizers and pet sitters; Pokémon parked; expand quickly (`niches.md`). |
| D4 | Proving autonomous building, or after income | **Answered** 2026-12-20: each app must bring in at least double its own cost (`plan.md`, "Aim"). The critic's floor waits for Gate 1 (D16). |
| C6 | Name rival tools on the pet-sitter page | **Answered** 2026-12-20: name them, plain description, no logos. |
| C12 | Warm-channel drafts: mailbox, attachments, page name, group-post timing, podcast pitch | **Answered** 2026-12-20, as recommended (`decisions.md`). Zach sends by hand (the friend texts were dropped later that day): sitter podcast and group admin Dec 29 to 30, organizer host Jan 4. |
| C11 | Organizers: approve the list and openers | **Done** 2026-12-20: Zach approved the list (117 rows) and openers as drafted, including rows 11 and 33, the paused row and the four full-name businesses (kept in `autoshed-private` only). |
| C5 | Pet sitters: approve the list and openers | **Done** 2026-12-20: Zach approved, widest net. The 23 rows outside Ohio, the Ohio cities beyond the big four and the four "not taking clients" rows are in; the eight likely-dead rows go only if their address passes the pre-send check (main session's call, `decisions.md`). |
| D6 | Repos public or private; where outreach lists live | **Done** 2026-12-20: repos stay public; lists and private reports live in the private `autoshed-private` repo, and the three public lists are stubs. |
| B6 | Create a private repo for `autoshed-private` | **Done** 2026-12-20: Zach created it. |
| D3 | Restate Gate 1 as something countable | **Done** 2026-12-19: Zach approved the event wording; it is in `plan.md`. Jan 15 is a progress check. |
| G13 | Redeploy Tallybin to match `main` | **Done** 2026-12-19: with Zach's preview-deploy token set, CI deploys Tallybin to preview on every merge; tallybin#14–#16 deployed and passed the smoke test. Counterlot is parked and stays on its Dec 15 build (its drift check is `warn`, #170). |
| B13 | Read and close scout pilot PR #101 | **Closed** 2026-12-18. Its branch, `scout/2026-12-14-pilot2`, is still on the remote: deleting an unmerged branch needs Zach's OK, so it waits for the main session's next branch tidy-up. |
| B5 | Confirm `privacy@autoshed.app` reaches him | **Done** 2026-12-19: a test arrived in his inbox. |
| B7 | Delete the empty `C:\Users\chief\.git` folder | **Done** 2026-12-19; the home-folder pitfall is retired from `AGENTS.md` and the brief template. |
| D1 | First versions before outreach | **Answered** 2026-12-18: test by test with a preview fallback, gate option A, Tallybin builds now; the rest delegated; Tallybin's use-based pass mark set (`decisions.md`). |
| G7 | Early access on `preview` or `production` | **Answered** 2026-12-18: invite-only free accounts on `preview` with an early-access banner; not a launch (`decisions.md`). |
| A3 | Counterlot: the follow-ups due Dec 14, the six shops never contacted, and whether to phone | **Parked** 2026-12-18: no follow-ups to the first ten shops; Counterlot comes back later with a wider outreach list (`decisions.md`). |
| B2 | Rulesets: three more required checks on `autonomy`; a pull-request rule on Tallybin | **Done** 2026-12-18: `autonomy` requires `terraform`, `markdown`, `briefs`, `outreach-replies`, `agent-run-scripts` and `terraform-outreach-dns`; Tallybin has the pull-request rule and its checks pinned to GitHub Actions. `scripts/check-repo.mjs` checks the pull-request rule and the pinned checks too (#160). |
| — | Deny rules in the app repos | **Done** 2026-12-18: app-template#32, tallybin#10, counterlot#28 merged; a fresh session in each repo passed all six checks. |
| G3 | `support@autoshed.app` Email Routing rule, and the support promise | **Done** 2026-12-18: forwards to the same inbox as `privacy@`, and a test from another address arrived. Promise: an answer within 2 business days, from the ops agent once it exists (`decisions.md`). |
| B1 | Deploy Tallybin and Counterlot from current `main` | **Done** 2026-12-15, with the redirect fix; checked by signing in through a bad `redirectTo`. |
| D2 | Outreach: Resend route, notes, follow-ups, test size, warm channel, who-runs-this page, social routes | **Answered** 2026-12-15, as recommended (`decisions.md`). |
| G10 | Which AutopilotKit pointers to adopt | **Answered** 2026-12-15: tracked links, stop rules and the pause switch now; daily caps with E2; the rest later (`decisions.md`). |
| C3 | Pet sitters: prediction and pass mark | **Answered** 2026-12-15: accepted as proposed (counts at about 110), with the caps, window and default stop rules. |
| A4 | Outreach mail setup (Workspace, O1 steps 1–8) and the `autoshed.app` site | **Done** 2026-12-15: reply Worker and site deployed, Terraform applied, DKIM on, routing copy set; `inbound test 3` logged as a verified reply. Next: A1 (step 9), then the seed test (step 10). |
| A6 | Deploy the reply Worker's false-opt-out fix (#215) before the Jan 5 sends | **Done** 2026-12-21: Zach deployed it from `main`, version `b837af54`. |
| B8 | Set `GIT_CEILING_DIRECTORIES` | **Done.** Set at user level. |
| B9 | Turn on the pre-commit hook in each clone | **Done** in `autonomy`; not needed elsewhere once B7 is done. |
| B10 | Turn on "Allow GitHub Actions to create pull requests" | **Done** 2026-12-10. |
| B11 | Make `briefs` a required check | **Done.** `main`'s ruleset requires it. |
| B12 | The 11-step O1 setup | **Rewritten** 2026-12-15 for the Workspace mailbox (#116, #117); what's left is A4 and A1. |
| C1 | Pet sitters: run it as the third test, or not | **Answered** 2026-12-10: the first O1 test, from Jan 5 (`decisions.md`). |
| C2 | Pet sitters: send window, Dec 10–18 or Jan 5 | **Superseded:** the December window has passed. |
| C7 | Pet sitters: footer wording, follow-up greeting | **Superseded** by the outreach review's rewritten notes (D2). |
| C8 | Tallybin: "in Columbus" line, the NEAT row, page copy fixes, form text | **Superseded** if the notes are rewritten (D1, D2); the NEAT row is one line either way. |
| D11 | Should agents ever send outreach | **Answered** 2026-12-10 by the outreach autonomy plan. |
| D12 | Counterlot's pass mark | **Answered** 2026-12-07. |
| E1 | Read `cal1` and have it recorded | **Done** 2026-12-14, in `agents/critic.md` and `decisions.md`. |
| E3 | Rerun `cal1` once the critic can open the briefs' URLs | **Done** 2026-12-14: `cal2` (#107) spot-checked sources; verdicts as in `cal1`. |

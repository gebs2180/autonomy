# State review, 2026-12-21

Run by following `/state-review` on Claude Opus 5.6 (`claude-opus-5-6`, as the session reports it), no focus, at
Zach's request, to compare with the last run on Fable. The five reviewers and the verifier were subagents that each
reported the same model id. Read-only: the only files written are this report and a private one outside the repo.
Previous state review: [2026-12-19](2026-12-19-state-review.md), opened only after this run's findings, scores and
top 5 were saved.

**Read:** `autonomy` at `3808a76`, `app-template` at `9c7a3f6`, `tallybin` at `9d7506e`, `counterlot` at `0c5b80e`
(fresh clones of the apps); docs, workflows, rulesets, repo settings, open and merged PRs and Actions runs of all four;
`live-health` runs since Dec 16; the live hosts' health check (all PASS, 2026-12-21 20:16 UTC); the drift report; the
last private security report. **Not read:** Zach's mailbox and calendar; the Anthropic, Cloudflare, Stripe, Resend and
Sentry dashboards, billing, and anything behind a sign-in; which Worker versions are live beyond what the health
endpoint says; Terraform state, so whether the critic's move to Opus 5.6 is applied and whether the state bucket has a
backup; app history older than the last 50 commits. No test suite was run. One subagent's `gh api` read of a repo
setting was stopped by the `*merge*` deny rule; the same setting had already been read another time in the gather step.

## Summary

| Dimension | Score (1–5) | Last time | Why, in one line |
|---|---|---|---|
| Architecture | 3 | 3 | App code, isolation and deploys are sound, but a merged fix has no recorded deploy before Jan 5 and one pinned line blocks 17 updates in each app repo |
| Security | 4 | 3 | No secret found, sign-in and data isolation hold, last report's high and most medium items are fixed; includes 3 private findings |
| Operations | 3 | 2 | Both apps are live and match their rules, but an outage can go unseen for up to 10 hours and strangers' records may arrive before the first export |
| Progress | 2 | 2 | Still no contact since Dec 7, and the only test the critic would pick isn't ready or in this week's asks |
| Process overhead | 3 | 2 | The queue fell from 36 open rows to 22, but it leaves out the nearest asks, and docs outside the niche folder have nearly doubled in a week |
| Monetization readiness | 3 | 3 | A dated path to the first $99 exists; the name search, the free-user rule and the paywall date contradict it |
| Improvements | — | — | 2 suggestions |

**Top 5 actions, by value per Zach-minute**

| # | Action | Owner | Zach's minutes | Unlocks |
|---|---|---|---|---|
| 1 | Rewrite the queue's top as "This sitting": dated rows, including the asks missing from it (X1, P1, M1, M4, O1, O3) | main session | 0 (about 2 to read) | Every January date; today some asks exist only in test plans |
| 2 | Deploy the reply Worker's opt-out fix before the Jan 5 sends, if it isn't live yet (A1) | Zach | about 5 | Real answers aren't filed as opt-outs and lost |
| 3 | Search "Tallybin" in the USPTO database and sign off the name, ideally by Jan 5, at the latest before the Jan 17 link (M1) | Zach | about 5 | The legal gate on the $99 link |
| 4 | Private findings S1–S3 | Zach | about 12 | Two rules Zach set are enforced, and one date can't surprise |
| 5 | Approve four one-line rule changes before Jan 5, drafted by the main session (P3 2 min, M2 2, M3 5, P2 5) | Zach | about 14 | Tallybin read about six weeks sooner; a Gate 1 that can be judged |

One more ask of Zach sits outside the top 5: the pet-sitter test's set-up, about 75 minutes (P1). Form 1583 (queue A1,
by Mon Jan 4), Sentry (G2), the restore drill (G5) and the first export (G6) are existing rows; this review only adds
dates.

**Since the last state review:**

- Done from its top 5: the Tallybin ledger is built and live on preview; app merges now deploy from CI (preview deploys
  since then: 14 of 14 and 13 of 13 green); Counterlot's drift check warns instead of failing; Gate 1 is an event
  (`docs/plan.md:20`).
- Not done: Form 1583 (queue A1), its action 2. It is still first on the critical path: Form 1583, then Stripe live
  mode and the first sends (Jan 5), then invites (Jan 8), then the payment link (Jan 17).
- Better: 33 queue rows closed in four days; Dependabot alerts are on; app and owner-only paths have merge gates; the
  January runbook exists.
- Unchanged: 0 contacts since Dec 7, 0 replies, 0 tests read, against 125 PRs merged in the four repos since Dec 18
  (`autonomy` 84, `app-template` 21, `tallybin` 18, `counterlot` 2).
- Worse: docs grew again (X2), and Gate 1's restatement left old dates behind (P4).

## Findings

Ids are A (architecture), S (security), O (operations), P (progress), X (process), M (monetization) and I
(improvements). Paths are at the commits above; app paths are written `repo:path:line`.

### Architecture

**A1. The reply Worker's fix for false opt-outs is merged but has no recorded deploy, and nothing asks Zach for one.**

- **Evidence:** [autonomy#215](https://github.com/gebs2180/autonomy/pull/215) merged 2026-12-21 05:55 UTC. Its body says
  CI doesn't deploy this Worker, that Zach does, and that it "must be live before the cleaners' first send on Jan 26";
  but Tallybin's and the pet sitters' first notes go out Jan 5. The only deploy on record is queue A4, done
  2026-12-15 (`docs/zach-queue.md:139`). Before the fix, any reply containing the word "remove" counted as an opt-out.
  `docs/guards.md` (about line 286) says a false opt-out suppresses the address for every test and "silently loses a
  real answer". Not checked on Cloudflare.
- **Why it matters:** Tallybin's pass mark rests on 30 contacts; one lost yes can change the result.
- **Fix:** a dated queue row, "before Jan 5: from `workers/outreach-replies` run `npm.cmd run deploy:production`",
  after asking whether it is already done. Then have the Worker's daily digest report the commit it was built from, so
  a stale one shows.
- **Owner and cost:** Zach, about 5 Zach-minutes; the main session does the row and the digest line

**A2. One pinned line stops the grouped dependency updates in all three app repos, and will again at every Stripe API
version.**

- **Evidence:** [app-template#54](https://github.com/gebs2180/app-template/pull/54),
  [tallybin#32](https://github.com/gebs2180/tallybin/pull/32) and
  [counterlot#31](https://github.com/gebs2180/counterlot/pull/31) each carry 17 updates and fail only the typecheck:
  `'"2026-11-18.endive"' is not assignable to type '"2026-12-16.endive"'`. The pin is in `stripe.server.ts:12`; the only
  guidance is the comment above it, "Bump it with the SDK."
- **Why it matters:** Sixteen other updates, security ones included, wait behind one string.
- **Fix:** change the string in each PR. The file isn't an owner path. A person's push makes the `hand-over` job turn
  auto-merge off, so turn it back on. Add those two steps to the comment or the template's dependency notes.
- **Owner and cost:** main session, 0 Zach-minutes

**A3. A new app would be created without the `owner-paths` check, and the script meant to confirm the set-up would say
OK.**

- **Evidence:** `infra/apps/modules/lab-app/variables.tf:48-51` and `scripts/check-repo.mjs:13` both list five required
  checks. The live rulesets of `app-template` and `tallybin` require six, as does `app-template:docs/deploy.md:451`.
  `node scripts/check-repo.mjs tallybin` prints OK having compared five. `infra/apps/README.md:203-204` says the script
  confirms the ruleset.
- **Why it matters:** The pet-sitter page is the next repo (P1). It would start without the gate that keeps owner-only
  changes for Zach.
- **Fix:** add the check to the module default, the script, its tests, the README and `docs/guards.md`; keep Counterlot
  passing with `--checks`. Add the template's Actions-policy step (`app-template:docs/deploy.md:432-436`) to the same
  new-app list.
- **Owner and cost:** main session, 0 Zach-minutes now; Zach about 2 more per new app

**A4. Two notes say a required check isn't required, and 20 template files have no drift class.**

- **Evidence:** `.github/workflows/ci.yml:151` and `docs/guards.md:231` say `agent-run-scripts` isn't required;
  `autonomy`'s ruleset requires it, and `docs/guards.md:96` lists it as required. `node scripts/template-drift.mjs`
  lists 20 files in neither `shared` nor `expected`, among them `e2e/harness/*` and `playwright.config.ts`.
- **Why it matters:** A session that trusts the note may skip a failing check; unclassified files can drift unseen.
- **Fix:** correct both lines and classify the files, in A3's PR.
- **Owner and cost:** main session, 0 Zach-minutes

### Security

Three private findings, S1 to S3, are in the private report with the status of every item from the last one. Together
they are top-5 action 4. None is a leaked secret. They are why the score isn't 5.

Checked and fine: no secret in any tracked file or the history read; every action is pinned to a SHA; providers are
pinned; sign-in, owner scoping and account deletion in the template and Tallybin have tests; Dependabot alerts are on.

### Operations

**O1. The health check runs every 3 to 10 hours, not every 30 minutes, and nothing would alert Zach's phone.**

- **Evidence:** the cron is `7,37 * * * *`, but the 23 gaps between runs since Dec 16 are 3.2 h at least, 5.1 h in the
  middle and 10.0 h at most
  ([07:09](https://github.com/gebs2180/autonomy/actions/runs/50748755397) to
  [17:09 UTC](https://github.com/gebs2180/autonomy/actions/runs/50854540793) today). `docs/guards.md:341-344` says "3.2
  to 7.4 hours"; `docs/ops/runbook.md:22` in all three app repos still says every 30 minutes. The apps' own error emails
  can't report a Worker that is down, and Sentry (queue G2) isn't set up and has no date.
- **Why it matters:** From Jan 8 invited strangers use Tallybin. A buyer would find an outage first.
- **Fix:** date G2 by Mon Jan 4 and include an outside uptime monitor on `https://tallybin.autoshed.app/healthz` with a
  phone alert (free, about 15 minutes; `tallybin:docs/ops/monitoring.md:107`). Correct the four stale lines.
- **Owner and cost:** Zach, about 15 Zach-minutes inside the existing row; main session the lines

**O2. Tallybin's runbook answers a data request with an export that leaves out most of the customer's data.**

- **Evidence:** the export SQL in `tallybin:docs/ops/runbook.md` covers `user`, `session`, `note`, `purchase` and
  `waitlist`. It omits `client`, `card`, `client_purchase`, `feedback` and `user_activity`, all added with the ledger.
  The runbook also says "Until export and delete are buttons in the app", though `tallybin:app/routes/account.tsx:44-74`
  has both, and that sign-up is off. Deletion is complete: every one of those tables cascades.
- **Why it matters:** Someone who asks by email for their data would get an answer that is wrong by omission.
- **Fix:** point the runbook at the in-app export first, add the five tables to the fallback SQL, and fix both stale
  statements. Add "new table: update the export" to the template's checklist.
- **Owner and cost:** main session, 0 Zach-minutes

**O3. The restore drill and first export have no date, and the runbook allows them nine days after the first
strangers' records.**

- **Evidence:** queue G5 and G6 carry no date; step 6 of `docs/revenue/january-runbook.md` says "Any time before step
  9", which is Jan 17. Invite links go out from about Jan 8. `tallybin:docs/deploy.md` step 10a already has the weekly
  export's defaults.
- **Why it matters:** The first loss of an early user's client list would also be the first restore anyone has tried.
- **Fix:** date both by Mon Jan 4.
- **Owner and cost:** Zach, 30 and 5 Zach-minutes (existing rows)

**O4. An auto-merged Dependabot PR probably won't deploy, and nothing where a session would look says so.**

- **Evidence:** `dependabot-automerge.yml` in the app repos merges with `GITHUB_TOKEN`; GitHub doesn't start `push`
  workflows for that token's merges, and `deploy-preview` needs a push to `main`. The rule is written only in
  `docs/archive/phase1-readiness-2026-12.md:66`. Untested: no bot PR has merged this way yet, because of A2.
- **Why it matters:** Once A2 is fixed, live and `main` part again and `main` gets no CI run, until the next human merge
  or a drift warning.
- **Fix:** state it in the template's deploy doc, then watch the first bot merge. If it doesn't deploy, start the deploy
  from the merge job.
- **Owner and cost:** main session, 0 Zach-minutes

### Progress

Phase 1. Gate 1 needs three tests read, at least one of them a critic "test" pick, and the critic's order to agree in
two (`docs/plan.md:20`).

**P1. The only test the critic would pick isn't ready for its Jan 5 sends, and the queue doesn't ask for what it
needs.**

- **Evidence:** the pet-sitter envelope is "draft, awaiting Zach". Items 3 (name and trademark search), 4 (page; Zach
  creates the repo and deploys) and 8 (envelope approval) of its test plan are open
  (`docs/tests/2026-12-petsitter-waitlist-test-plan.md:161-175`). Its brief has the lab's only scheduled "test" verdict,
  which Gate 1 requires. The sole queue row is C4 (`docs/zach-queue.md:37`), the name, with no date. The first notes go
  Jan 5 and the page link in the Jan 8 follow-up.
- **Why it matters:** If it slips, so does Gate 1; no other scheduled test can stand in for it.
- **Fix:** one dated row: name by Sun Dec 27 (the legal gate allows a working name on a test page, so the search can
  follow); a build session makes the page; Zach creates the repo, deploys and approves the envelope by Mon Jan 4.
  If that is too much for January, move its sends now rather than on Jan 4.
- **Owner and cost:** Zach, about 75 Zach-minutes (15 name, 45 repo and deploy, 15 envelope)

**P2. Gate 1 can't be judged as written: it compares a ranking that doesn't exist, and has no spare test.**

- **Evidence:** the critic ranks only within one batch (`agents/critic.md:127-144`), and the tests come from different
  batches: pet sitters 6+4, "test", 1st of 1; Tallybin 3+3, "drop", 2nd of 2; the window cleaners' condition record 5+3,
  "hold", 3rd of 4; the carpet cleaners' 5+2, "hold", 4th of 4. The prompt's own calibration table
  (`agents/critic.md:250-258`) has Tallybin as a "hold", 2nd of 5. Nothing says what a "hold" predicts. The last reads
  fall about Apr 20, so that is the earliest gate date.
- **Why it matters:** Once results are in, any rule chosen will look picked to fit them.
- **Fix:** before Jan 5, record the scores that count and what agreement means, for example the order of evidence plus
  reach against the order of yes rates. The main session drafts.
- **Owner and cost:** Zach, about 5 Zach-minutes

**P3. Tallybin's pass mark could be read about Feb 10, but its plan waits until about Mar 23.**

- **Evidence:** the mark counts the first 30 people contacted (`docs/tests/2026-12-organizer-ledger-test-plan.md:84-96,
  122`), all contacted by about Jan 14. The same plan reads it once, after the whole list (`:332-346`). The first 30's
  second follow-ups end Jan 27; 14 days later is Feb 10. The revenue plan expects "likely mid-February"
  (`docs/research/2027-01-first-revenue-plan.md:48`).
- **Why it matters:** Six weeks of waiting for data the mark doesn't use, before the grow decision and production.
- **Fix:** amend the plan before the first send: read the mark on the first 30 at about Feb 10, and report the rest of
  the list separately.
- **Owner and cost:** Zach, about 2 Zach-minutes for a yes

**P4. Old gate dates still stand in four docs.**

- **Evidence:** Gate 2 is Feb 26 in `docs/plan.md:21-22`; other old dates are at `docs/factory.md:110,111,123`,
  `agents/README.md:52` and `docs/research/2027-01-first-revenue-plan.md:26,250`. `docs/decisions.md:259-262` made Gate
  1 an event and Gate 2 follow it; with P2 that puts Gate 2 after Apr 20.
- **Why it matters:** Sessions plan from `plan.md` and `factory.md`.
- **Fix:** replace the dates with "after Gate 1, earliest about Apr 20".
- **Owner and cost:** main session, 0 Zach-minutes

### Process overhead

**X1. The queue has 22 open rows but not the asks that come first.**

- **Evidence:** missing: approval of the pet-sitter and the cleaners' envelopes, the pet-sitter repo and deploy, A1's
  deploy, and the warm-channel notes, whose dates are only in the closed row C12. Present with nothing to do now: C13,
  D14; C10 and D15 are parked and D16 waits for Gate 1. A2 "Waits on A1 and D1", but D1 was answered Dec 18. G1 still
  asks about moving the sends to Jan 5, which C20 settled. The header says "Last updated 2026-12-19". Zach's weekly
  hours (D10) have never been logged.
- **Why it matters:** Zach works from this page once a week. There are two Sundays before Jan 4.
- **Fix:** open the page with "This sitting" for Dec 27 and Jan 3: only rows with a date, in order, with minutes; Form
  1583 first. Everything else goes under "Not this month".
- **Owner and cost:** main session, 0 Zach-minutes

**X2. Docs outside the niche folder have almost doubled in a week.**

- **Evidence:** 97,289 words on Dec 14 (`d53ae55`), 182,615 now; the niche folder is unchanged at 198,690. The four
  comparison docs of this week are 1,864 lines.
- **Why it matters:** The same date now sits in several files, which is how P3, P4, M4 and M5 arose.
- **Fix:** archive the four comparison docs, whose results are in `decisions.md`. Keep the send windows and read dates
  in one table that other docs link to.
- **Owner and cost:** main session, 0 Zach-minutes

**X3. The cost log misses several critic runs.**

- **Evidence:** `docs/metrics.md` has no row for critic run
  [50348321861](https://github.com/gebs2180/autonomy/actions/runs/50348321861) ($0.77), so the pet-sitter idea reads
  $5.66 instead of $6.43. The week's API total is $8.24 in Ohio time or $12.63 in UTC, against "at least" $6.19
  recorded; four calibration and pilot runs ($5.67) fall in either week depending on the time zone, which the page
  doesn't name.
- **Why it matters:** Cost per idea is a day-one measure, and each app must earn twice its cost.
- **Fix:** add the row, name the time zone, and correct the two totals.
- **Owner and cost:** main session, 0 Zach-minutes

### Monetization readiness

**M1. The $99 link counts as a launch, and the legal gate's trademark search for "Tallybin" hasn't been done or asked
for.**

- **Evidence:** the gate (`docs/decisions.md:138-141`, Dec 20) wants a USPTO search before launch, recorded in the test
  plan, and Zach's sign-off. The payment link is "approved as a launch from Jan 17" (`:315-316`). Queue C9, the search,
  was dropped Dec 18 as waiting for a pass (`docs/zach-queue.md:91`), before the gate existed. The test plan says the
  name wasn't checked in USPTO's own database (`docs/tests/2026-12-organizer-ledger-test-plan.md:350`). No file in
  `docs/revenue/` mentions trademarks.
- **Why it matters:** Renaming after invites and a payment costs far more than a search now.
- **Fix:** reopen C9 with a date and add it to the January runbook before step 9. Search classes 9 and 42.
- **Owner and cost:** Zach, about 5 Zach-minutes

**M2. The ten-free-accounts rule isn't defined where it matters, and the likely number of payers misses Zach's own
bar.**

- **Evidence:** ten free accounts, later people "invited as places open" (`docs/decisions.md:28-31`); nothing says when
  a place opens. Fixed cost is about $19 a month, partly estimated (`docs/research/2026-12-next-niches.md:60-68`). At
  $99 a year and about $6.64 in fees, five payers bring $495 against $522 for twice the cost; six bring $594 against
  $536. The plan expects 1.5 to 4 payers. The link itself allows 20 sales.
- **Why it matters:** Ten free places that never reopen cap the first sales below the bar.
- **Fix:** say that a place opens when someone buys or is inactive for a set time, and write "six payers meets the aim"
  beside the pass mark.
- **Owner and cost:** Zach, about 2 Zach-minutes

**M3. People can buy a year that starts Apr 1, but the paywall and production database have no date and may not exist
by then.**

- **Evidence:** early access is free until Mar 31 and the paid year starts Apr 1 (`docs/revenue/terms-draft.md:38,55,
  58`). Production comes "after a payment and Zach's grow decision", and that decision follows a read at about Mar 23
  (P3). In Tallybin `hasPaidPurchase` is used only by tests, and `tallybin:wrangler.jsonc:184` still says
  `REPLACE_WITH_PRODUCTION_DATABASE_ID`. Queue D14 has no date.
- **Why it matters:** On Apr 1 buyers and non-buyers would get the same app, on the preview database.
- **Fix:** choose one: free access continues until the paywall ships and paid years start then, or production work
  starts at the first payment. Date D14 Mar 1.
- **Owner and cost:** Zach, about 5 Zach-minutes to choose

**M4. The terms that end free access are read two days after the first invites.**

- **Evidence:** the live terms and first notes say early access is free, and the envelope says "free for the first ten
  Ohio organizers" (`docs/tests/2026-12-organizer-ledger-envelope.md:221-222`). `tallybin:app/routes/home.tsx:110`
  shows "$12 a month for your business". The Mar 31 end date is only in the draft Zach reads Jan 10; invites go from
  Jan 8.
- **Why it matters:** The first users would join on terms that change within days.
- **Fix:** move the read to the Jan 3 sitting, and use the same sentence in the terms, the notes and the home page.
- **Owner and cost:** main session, 0 extra Zach-minutes

**M5. The offer dates don't cover most of the list, and nothing says what happens if Stripe refuses Managed
Payments.**

- **Evidence:** offers go on day 14 of each account, planned "about Jan 22". The docs disagree on whether an invite can
  go in the first reply, which would make the earliest about Jan 19; the first 30's run past Feb 3 and the whole list's
  to about Mar 16. The runbook covers only a late Stripe review (`docs/revenue/january-runbook.md:34-35`), and
  `docs/revenue/stripe-live-checklist.md:105` notes Stripe's docs don't mention sole proprietors.
- **Why it matters:** Later users could miss the offer, and a refusal on Jan 10 would leave no agreed next step.
- **Fix:** set the window to Mar 16, choose one rule for invites, and add "If refused, make no link; the main session
  brings options".
- **Owner and cost:** main session, 0 Zach-minutes

### Improvements

**I1. Decide whether the warm-channel notes really need the postal address.** Queue A1 says no note goes without it,
a rule the envelopes wrote for cold email. The podcast and group-admin notes in the test plans (weeks of Dec 28 and Jan
4) go from Zach's own accounts or a site's form. If the rule doesn't cover them, the first contact since Dec 7 needn't
wait for Form 1583. Whether it does is Zach's legal call; the main session puts the question in X1's rewrite. 0 extra
minutes beyond that sitting.

**I2. Stop routine upkeep on Counterlot while it is parked.** Since it was parked on Dec 18 it has had three session
PRs (#28, #29, #30), weekly Dependabot PRs (#31 red, #23 open since Dec 14) and a standing drift warning. Queue C10
already requires a re-base on the template before it returns, which redoes that work. Pause its version updates, keep
security alerts, and make no shared-change PRs there. Owner: main session, 0.

## Other actions for the main session

Ten in all, counting top-5 action 1 and the drafts for action 5.

1. X1, P1, M1, O1, O3, I1: the "This sitting" rewrite (top 5, action 1).
2. P2, P3, M2, M3: draft the four rule changes for one yes each, before Jan 5 (top 5, action 5).
3. A2: the Stripe version line in the three Dependabot PRs.
4. A3, A4: the sixth required check in the module, script and docs; the stale notes; the drift classes.
5. O2: Tallybin's data-request steps.
6. M4: terms to the Jan 3 sitting, one wording everywhere.
7. O4, X3: document and watch the first bot merge; correct `metrics.md`.
8. P4, O1: the old gate dates and the "every 30 minutes" lines.
9. M5: the offer window and the refusal step.
10. X2, I2: archive the comparison docs; pause Counterlot's version updates.

## Considered and dropped

- "The two failed health runs of Dec 19 were outages": both were deploy drift, since fixed.
- "Queue C18 is stale": it says "Moved by C20", so it is right.
- "The queue breaks its cap of five asks": that cap was only proposed, never adopted.
- "Tallybin's Time Travel commands lack `--env preview`": probably harmless in the pinned Wrangler; a consistency point.
- "The first offers go out Jan 22, so Jan 17 has slack": replies to the Jan 5 notes could bring that to Jan 19 (M5).
- "No scheduled test is a critic pick": wrong; the pet-sitter brief is (P1).
- Counterlot's distance from the template (49 shared files changed, 43 missing): known, and queue C10 covers it.

## Compared with the 2026-12-19 run on Fable

A rough comparison: one run each, two days and about 90 merged PRs apart. Fable ran in a cloud session without the
private folder, the live hosts or `app-template`'s API; this run had all three. It wasn't fully blind: `decisions.md`,
the queue, `guards.md` and the reviews' README mention old results, and one reviewer's search printed three lines of
the old report on the health check (O1 was already drafted). It is also Opus 5.6 judging itself. "Old" ids are Fable's.

- **Both found:** no buyer contacted, with Form 1583 as the blocker (old P2, M3); the health check's real cadence (old
  O3, now O1); a queue that doesn't work as one sitting (old X1, I3, now X1); doc growth (old X4, now X2); gaps in the
  cost log (old O4, now X3); launch steps without queue dates (old M4, now O3); Gate 1 (old P1; its leftovers are P4).
- **Only this run, new since Dec 19:** A1, A2, A3, O2, O4, P2, M1, M2, M3, M4 and all three private findings. Their
  causes merged after the commit Fable read, so it couldn't have made them.
- **Only this run, already true on Dec 19:** P3 (the single read dates from Dec 7, the revenue plan's mid-February from
  Dec 18), the most valuable at about six weeks and in files Fable cited; P1's missing asks; A4's wrong note; X3's
  missing run; M5's missing refusal step; I1.
- **Only Fable, still true:** the Anthropic provider bump,
  [autonomy#151](https://github.com/gebs2180/autonomy/pull/151), is open with no recorded call (old A4);
  `workers/autoshed-site` has no Dependabot entry (old A5); Counterlot lacks the banned-terms check (old A2) and is
  further behind the template (old A1, which this run dropped as known). Two of its four private findings are also
  still true; this run saw both facts but didn't report them as findings.
- **Fable got wrong:** one private finding assumed a set-up step was still to do when it had been done that day. No
  public finding was found false; its "about seven hours" of possible outage was right on its data, and is now 10.
- **This run got wrong:** nothing found so far in the final findings, but only the lab can test the newest ones. In
  draft, five of the 15 claims sent to the verifier needed correcting (A2's fix, part of O3, X1's cap and C18, X3's
  week, M5's date), and the lead reviewer's first note on critic picks was wrong.
- **Failed drafts:** 31 dropped by the reviewers' own checks (architecture 8, security 7, operations 6, monetization 6,
  progress and process 4); none dropped outright by the verifier. Fable's report gives no count to compare.
- **Scores:** operations 2 to 3 is the lab (deploys run, the monitor is green again). Security 3 to 4 is mostly the lab
  (alerts, merge gates, fixes) and partly judgement, as two older private items weighed less here. Process 2 to 3 is
  the lab for the queue (14 fewer rows) and judgement for doc growth, which got worse. The other three are level.

**Recommendation: not enough evidence, so leave the skill on Fable for now.** Both runs found the main blocker and gave
usable, sourced findings. This one was stronger on dates and rules that contradict each other; Fable's caught small
upkeep gaps this one missed. Better access and two days of changes explain much of the difference. To settle it, run
both models at the review before Gate 1, on the same commit and the same computer.

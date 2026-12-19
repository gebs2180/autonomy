# State review, 2026-12-19

Run with `/state-review` on Claude Fable (`claude-fable-5-2`), no focus. Read-only: the only files written are this
report and a private one outside the repo. Previous state review: first state review; baseline: the 2026-12-14
reviews.

**Read:** `autonomy` at `9c0cd92`, `app-template` at `621f001`, `tallybin` at `f8ba4c2`, `counterlot` at `0a2a5ef`
(fresh clones, full history for the secret scan); the docs, workflows, rulesets, open PRs and Actions runs of
`autonomy`, `tallybin` and `counterlot`; the log of the scheduled `live-health` run of 2026-12-19 14:01 UTC; the
template drift report. **Not read:** this run was in a cloud session, so `autoshed-private` (the last private
security report and its items' status), the live hosts (blocked by the session's network; health comes from the
14:01 UTC run), Actions secret and variable names, and `app-template`'s API (PRs, ruleset, settings) were out of
reach. Also not read: Zach's mailbox and the Anthropic, Cloudflare, Stripe, Resend and Sentry dashboards.

## Summary

| Dimension | Score (1–5) | Last time | Why, in one line |
|---|---|---|---|
| Architecture | 3 | — | Agent wiring matches its docs and nothing runs ahead of a gate, but apps drift from the template faster than fixes are ported |
| Security | 3 | — | No secret in any repo or its history and CI is careful; includes 4 private findings, two of which will cost something by Gate 1 |
| Operations | 2 | — | Both live apps serve Dec 15 builds, and the only monitor has been red since 07:45 UTC today with no way back to green |
| Progress | 2 | — | No buyer contacted since Dec 7; Gate 1 can't be passed on Jan 15 by any planned test |
| Process overhead | 2 | — | 36 open asks against one 30-minute sitting; 58 merges to this repo in six days, none reaching a buyer |
| Monetization readiness | 3 | — | A dated, approved path to a first $99 exists and the guards are sound, but the thing to sell isn't built |
| Improvements | — | — | 4 suggestions |

**Top 5 actions, by value per Zach-minute**

| # | Action | Owner | Zach's minutes | Unlocks |
|---|---|---|---|---|
| 1 | Hold the Tallybin ledger build (session started today) to Jan 5, with deploy as an acceptance step (M2) | main session | 0 | The pass mark and the $99 offer both need a ledger by the Jan 5 sends |
| 2 | Finish Form 1583 (queue A1); put it first in Sunday's sitting (P2, M3) | Zach | about 30 | The first send by any test, so Gate 1 and the first dollar |
| 3 | Create the Tallybin preview-deploy token, stored as private finding S1 says; the main session prepares the PRs first (O1, S1) | Zach | about 20 | Live matches `main` on every merge; invite mode and the ops kit go live; G13 stops recurring |
| 4 | Set Counterlot's drift check to `warn` while it is parked (O2) | main session | 0 | A red `live-health` run means an outage again |
| 5 | Say yes to Gate 1 restated as an event, in wording the main session drafts (queue D3; P1) | Zach | 5 | Whether Phase 2 can start; Gate 2's date |

**Since the last state review:** none before this one. Against the 2026-12-14 reviews:

- Better: the queue fell from 48 open rows to 36 and 11 rows closed; the delegation rule (2026-12-18) is in use and
  recorded; rulesets, deny rules in the app repos, the support address, the ops kit and a first-revenue plan with
  Zach's answers are all done.
- Worse: still no send (the only contacts are the 10 emails of Dec 7); the live apps fell behind `main`; docs outside
  the niche folder grew by about 40%.
- Not done from those reviews: D3, D4, D6, B3, G2, G4, G5, G6, G8 and D10 are all still open.

## Findings

Ids are A (architecture), S (security), O (operations), P (progress), X (process), M (monetization) and I
(improvements). Paths are at the commits above; clone paths are written `repo:path:line`.

### Architecture

**A1. Counterlot lacks four template fixes in auth, data-isolation and payments code, and is further behind than on
Dec 14.**

- **Evidence:** `node scripts/template-drift.mjs` on the fresh clones: Counterlot has 45 shared files changed and 18
  missing, against 31 and 4 in `docs/reviews/2026-12-14-cleanup.md:219-220`. `counterlot:app/db/` has no
  `owned.server.ts`; its `payments.server.ts` and `auth-config.server.ts` lack the template's owner-scoped queries,
  refund matching and account-deletion check; its `ci.yml` has no preview-deploy job.
- **Why it matters:** Counterlot is parked, not retired (`docs/decisions.md:159-163`). Sign-up and checkout are off
  there, so nothing is exposed today, but the port grows each week it waits.
- **Fix:** one line on queue C10: before Counterlot's sign-up or checkout is turned on, re-base its shared files on
  the template. No porting now.
- **Owner and cost:** main session, 0 Zach-minutes

**A2. Tallybin lacks the template's deploy-time check that a deployed waitlist has its spam-check keys, and neither
app has the banned-terms check flagged on Dec 14.**

- **Evidence:** `diff app-template:app/lib/config.server.ts tallybin:app/lib/config.server.ts` (the template's
  `parseOwnerSettings` refuses a deploy the app accepts); the drift report lists `scripts/check-banned-terms.ts` and
  `banned-terms.json` as missing in both apps (cleanup review, item 10).
- **Why it matters:** Tallybin is the live demand test, and the names-and-imagery rule in `AGENTS.md` has no CI check
  in either app.
- **Fix:** fold both ports into the Tallybin ledger build (M2).
- **Owner and cost:** main session, 0 Zach-minutes

**A3. The drift report can't see the owner-scoping helper and counts files every app must edit as drift.**

- **Evidence:** the report's last section: "Template files in neither 'shared' nor 'expected' …
  `app/db/owned.server.ts`"; `grep -n owned scripts/template-drift.config.json` returns nothing. Three waitlist files
  that differ only by form fields are listed as `shared`.
- **Why it matters:** the one guard meant to say "an app lacks a security file" is blind to the newest one, and its
  real signals sit among 27 to 45 expected rows.
- **Fix:** one PR to `template-drift.config.json`: add the helper to `shared`, move the three files to `expected`.
- **Owner and cost:** main session, 0 Zach-minutes

**A4. Dependabot PR [#151](https://github.com/gebs2180/autonomy/pull/151) (Anthropic provider 0.1.0 to 0.2.0) is a
breaking bump that fails a required check.**

- **Evidence:** the PR head's check runs: `terraform` failure, seven others success. The release notes turn string
  settings into objects; `infra/anthropic/agents.tf:43,137,165` use the string forms.
- **Why it matters:** it sits red, and upgrading means a config edit plus an apply by Zach on the organization that
  runs the scout and critic. Nothing in Phase 1 needs 0.2.0.
- **Fix:** record a call to stay on 0.1.0 until after Gate 1 and tell Dependabot to ignore that version.
- **Owner and cost:** main session, 0 Zach-minutes

**A5. `workers/autoshed-site` gets no dependency updates.**

- **Evidence:** `.github/dependabot.yml:34` is the only npm entry and names `/workers/outreach-replies`;
  `workers/autoshed-site/package.json` is already behind its sibling on three packages.
- **Why it matters:** that Worker serves the outreach domain's root page and tracked links, and drifts unseen.
- **Fix:** add an npm entry for `/workers/autoshed-site`.
- **Owner and cost:** main session, 0 Zach-minutes

### Security

Four private findings, S1 to S4, are in the private report. Two matter before January's sends and the first deploy
token; S1 is in the top 5. None is a leaked secret: the scan of all four repos' full history found no key-shaped
string outside test placeholders, and no `.env`, state or plan file was ever tracked.

**S5. Dependabot alerts are off on the three repos read (queue B3, open since Dec 14).**

- **Evidence:** `gh api repos/gebs2180/<repo>/dependabot/alerts` returns 403 "Dependabot alerts are disabled for
  this repository" for `autonomy`, `tallybin` and `counterlot` (2026-12-19 17:23 UTC); `autonomy` shows
  `dependabot_security_updates: disabled`. Four Dependabot PRs on the apps are 3 to 5 days old.
- **Why it matters:** a known-vulnerable dependency in an app about to hold invitees' accounts would raise no alert.
- **Fix:** queue B3 as written; this adds a date and the fact that it still holds.
- **Owner and cost:** Zach, 4 Zach-minutes (existing row, not a new ask)

Checked and fine: every action in all four repos is pinned to a SHA; no `pull_request_target` or `workflow_run`; the
OIDC rules in `infra/anthropic/ci_identity.tf` accept only `main`; rulesets on the three repos read require a pull
request and pinned checks with no bypass actors; live Stripe keys are refused outside `production` in all three apps.

### Operations

**O1. Both apps serve builds from Dec 15; deploys are manual, and the CI deploy meant to replace them has no token.**

- **Evidence:** [run 50496303634](https://github.com/gebs2180/autonomy/actions/runs/50496303634): "tallybin … main
  is 17 commit(s) ahead of deployed f01d5f9 … (81 h)", "counterlot … 7 commit(s) ahead of deployed e556013".
  `tallybin:docs/deploy.md:367`: "Token expires: _not created yet_". Tallybin run 50450809278, job "deploy preview":
  token check passes, every later step skipped.
- **Why it matters:** the failure alerts and email-quota warning merged on Dec 16 are live on neither app, and
  Tallybin's invite mode, which the Jan 5 sends depend on, isn't live. The first deploy applies three migrations and
  switches sign-up mode at once.
- **Fix:** replace queue G13 and the token part of G9 with one row: create the token (stored as S1 says) and re-run
  CI, or run the three manual commands. Carry the precondition at `tallybin:docs/deploy.md:95-98` (invite mode needs
  a real email key on preview).
- **Owner and cost:** Zach, about 20 Zach-minutes; the main session rewrites the row and prepares S1's PRs

**O2. `live-health` can't go green again while Counterlot is parked, so a real outage now looks the same as drift.**

- **Evidence:** `scripts/live-hosts.json:14-18` sets Counterlot's `drift` to `fail`; `docs/decisions.md:159-163` says
  its redeploy waits until it returns; the scheduled runs of 07:45 and 14:01 UTC today both failed on drift alone,
  the first two scheduled failures.
- **Why it matters:** the monitor's one signal, a failed-run email, is now constant.
- **Fix:** set Counterlot's `drift` to `warn` while parked; Tallybin goes green through O1.
- **Owner and cost:** main session, 0 Zach-minutes

**O3. The health check runs about every 5.4 hours, not every 30 minutes, and whether its alerts reach Zach is
unconfirmed (queue G11).**

- **Evidence:** 14 scheduled runs between 2026-12-16 15:38 and 12-19 14:01 UTC, gaps of 3.2 to 7.4 hours
  (`gh api repos/gebs2180/autonomy/actions/workflows/live-health.yml/runs`). `docs/guards.md:16,215` and queue G11
  still say "every 30 minutes"; `docs/decisions.md:55-58` already notes four to six hours.
- **Why it matters:** an app can be down for about seven hours before the first failed run, and with Sentry off (G2)
  a buyer could be the first to know.
- **Fix:** correct the three lines. Today's two failed runs are a free test of G11: did the email arrive?
- **Owner and cost:** main session, 0 Zach-minutes; G11 stays Zach's 5

**O4. Costs are partly recorded: per-idea cost reads 0 while agent runs spent money, and there is no weekly row.**

- **Evidence:** `docs/metrics.md:23-25` (cost 0, hours blank) against `:68,80` ($5.13 and $1.06 on the same briefs);
  `grep -n -i weekly docs/metrics.md` returns nothing though the row was adopted on Dec 18
  (`docs/decisions.md:124-126`). The Max plan's price, the domain and Resend usage (G4) are not recorded.
- **Why it matters:** cost per idea is a day-one metric, and the $200-a-month switch rule needs a cash baseline.
- **Fix:** fill the two cells and start the weekly row (with P4).
- **Owner and cost:** main session, 0 Zach-minutes

### Progress

Phase 1. Gate 1 is "Jan 15: critic's picks match each test's agreed success measure" (`docs/plan.md:14`), 27 days
away and dated by calendar. Gate 2 is Feb 26, 69 days away.

**P1. Gate 1 can't be passed on Jan 15, and nobody has re-dated it (queue D3, open since Dec 7).**

- **Evidence:** sends start Jan 5 at the earliest (`docs/research/2027-01-first-revenue-plan.md:245`); Tallybin's
  pass mark needs a purchase entered "within 14 days of their account" and its result is read 14 days after the last
  follow-up (`docs/tests/2026-12-organizer-ledger-test-plan.md:85,290-291`), so no earlier than late January. The
  same plan still lists "Fri Jan 15 | Gate 1, unchanged" (`:248`).
- **Why it matters:** on Jan 15 the gate either passes by default or slips silently, and Gate 2 slips with it.
- **Fix:** restate it as an event in one `plan.md` line (weak points 2 has wording); Jan 15 becomes a progress check.
- **Owner and cost:** Zach, 5 Zach-minutes for a yes; the main session drafts

**P2. No buyer has been contacted in 12 days; the lab's total is 10 emails, no replies, no test read.**

- **Evidence:** `docs/metrics.md:23-25,52,101`; queue A1, "Parked by Zach, 2026-12-18", unblocks "the first send by
  any test".
- **Why it matters:** A1 is the one item on the critical path for both Gate 1 and first revenue; each week it slips
  moves both a week.
- **Fix:** queue A1 only.
- **Owner and cost:** Zach, about 30 Zach-minutes (existing row)

**P3. Nothing merged to an app since Dec 16 is live.** Evidence and fix are O1; counted here because 21 app PRs
shipped (template 10, Tallybin 7, Counterlot 4) and none reached a visitor.

**P4. `metrics.md` no longer matches the decisions.**

- **Evidence:** `docs/metrics.md:24` has Tallybin at "brief" with no build date, against `docs/decisions.md:150`
  ("Tallybin gets a build now"); `:25` says the pet-sitter pass mark awaits Zach, against queue C3, answered Dec 15.
- **Why it matters:** it is the page the gates are read from.
- **Fix:** one PR with O4's.
- **Owner and cost:** main session, 0 Zach-minutes

### Process overhead

**X1. 36 open rows wait on Zach, and January's planned load is several times the 30-minute sitting.**

- **Evidence:** 36 rows above "Delegated" in `docs/zach-queue.md` (48 on Dec 13); `:10` says one 30-minute sitting a
  week; `docs/decisions.md:53-54` puts one app in test at 2.5 to 4 hours of his week; the first-revenue plan adds
  95 minutes across Jan 3 to 17 (`:243-249`). The five-item cap from weak points 5 was never adopted.
- **Why it matters:** two tests from Jan 5 need 4 to 5 hours a week; the pet-sitter window was already lost this way.
- **Fix:** rank the queue to five rows per Sunday (A1 first) and mark the rest "not this month". D10's one line of
  real hours settles which of the two numbers is wrong.
- **Owner and cost:** main session, 0 Zach-minutes

**X2. Process cuts Zach accepted on Dec 18 are still written as rules.**

- **Evidence:** `docs/zach-queue.md:105-106` accepts them; still standing are "before and after every … prompt
  change" (`docs/guards.md:15`, `docs/factory.md:98`), the weekly drift report (`docs/guards.md:12`), and
  `docs/templates/session-brief.md:62-64`, which still tells every session about `.\gradlew.bat`.
- **Why it matters:** every brief starts from that template, so sessions keep paying for rules already dropped.
- **Fix:** one docs PR that applies the list.
- **Owner and cost:** main session, 0 Zach-minutes

**X3. The delegation rule is missing from the doc sessions read first, and status lines are stale.**

- **Evidence:** `grep -c -i 'delegat\|reversible' docs/factory.md` gives 0, and `docs/factory.md:18` still gives Zach
  "Every decision"; `:54` says nothing runs on its own, though `live-health` is scheduled; queue B13 is open, but
  PR 101 closed on 2026-12-18; the queue header says "Last updated 2026-12-16".
- **Why it matters:** a session reading `factory.md` asks Zach things that are now the main session's call.
- **Fix:** fold into X2's PR.
- **Owner and cost:** main session, 0 Zach-minutes

**X4. 58 merges to this repo and 21 to the apps since Dec 14, none reaching a buyer; docs outside the niche folder
grew from about 7,300 lines to about 10,300.**

- **Evidence:** `git log origin/main --merges --since=2026-12-14` (58, 29 of them on Dec 18); line counts in
  `docs/reviews/2026-12-14-cleanup.md:57-63` against `wc` today (reviews 2,123 to 3,167 lines; tests 1,847 to
  2,102). The cleanup review asked for no more reviews until the queue is under ten (`:396`).
- **Why it matters:** PR volume is the only number moving, and each doc is reading time for the one person who can
  unblock sends.
- **Fix:** see I2.
- **Owner and cost:** main session, 0 Zach-minutes

### Monetization readiness

**M1. No idea has a passed or near-passed test, and the one revenue vehicle carries a critic verdict of "drop".**

- **Evidence:** `docs/metrics.md:23-25`; `briefs/2026-12-08-organizer-client-purchase-ledger.md:151` ("Verdict:
  drop. Evidence 3"); `docs/decisions.md:421` ("Evidence 3 or lower means drop, with no exception"). The plan's own
  expectation is 0.4 to 1.2 payers from the first 30 contacts.
- **Why it matters:** January revenue rests on one untested idea that the lab's own rule would drop.
- **Fix:** one line in `decisions.md` that Tallybin proceeds as Zach's call despite the verdict, so rule and record
  agree. No new ask.
- **Owner and cost:** main session, 0 Zach-minutes

**M2. Tallybin's ledger, which the pass mark and the $99 offer depend on, isn't on `main`; its build session started
today and has no branch or PR yet.**

- **Evidence:** `tallybin:app/routes/` holds only the template's routes; `tallybin:app/db/schema.ts` has no client
  or client-purchase table; the repo's only open PR is Dependabot's. `docs/decisions.md:150` decided the build on
  Dec 18; a session titled "Tallybin first version: the purchase ledger" started at 17:10 UTC today; sends start
  Jan 5.
- **Why it matters:** 17 days over the holidays to build, review and deploy (and deploys are blocked, O1). If it
  slips, the day-14 offers and the first dollar leave January.
- **Fix:** add deploy as an acceptance step of that build, and A2's two ports; check its date weekly.
- **Owner and cost:** main session, 0 Zach-minutes

**M3. Form 1583 (queue A1) also gates the public address Stripe activation needs.** Evidence:
`docs/research/2027-01-first-revenue-plan.md:155-156,266`. Same action as P2; no second ask.

**M4. Every step before a first charge is still to do, and its owners and dates live only in the research doc.**

- **Evidence:** the table at `docs/research/2027-01-first-revenue-plan.md:129-139` and dates at `:240-253`: Stripe
  live mode (Jan 4 week), the test-mode checkout with Managed Payments ("hasn't been tried yet",
  `tallybin:docs/deploy.md:142`), a terms page (no terms route in Tallybin), a privacy note that names the payment
  processor (`tallybin:app/routes/home.tsx:142-143` names two processors, not that one), the restore drill (G5), the
  Payment Link (Jan 17). Queue D13 names only the Stripe step.
- **Why it matters:** Zach's roughly 2.5 January hours sit in four dated sittings; a missed one moves the charge.
- **Fix:** turn the table into at most four dated queue rows (G5 with Jan 10), and draft the terms, privacy diff and
  offer text by Jan 1 as the plan says.
- **Owner and cost:** main session, 0 Zach-minutes beyond the plan's own

**M5. The funnel's ceiling is still about $10,000 to $12,500 a year per idea, and `plan.md` doesn't say whether
income or autonomy is the aim (queue D4).**

- **Evidence:** `grep -n -i income docs/plan.md` returns nothing; `agents/critic.md:32`: "Revenue isn't scored"; the
  two briefs' high cases. New since Dec 14: three decisions of Dec 17 to 19 treat income as a goal without answering
  D4.
- **Why it matters:** the scout and critic still select ideas with no revenue floor, so the next ideas share the
  ceiling.
- **Fix:** Zach's one sentence (existing row D4, 2 minutes); the floor then follows as the main session's change.
- **Owner and cost:** Zach, 2 Zach-minutes (existing row, not a new ask)

### Improvements

**I1. Make the CI preview deploy real, once, instead of asking for a manual redeploy after every batch of merges.**
The job is merged and skips for want of a token (O1); G13 has been open since Dec 16 and will recur with every
template port. One 20-minute setup by Zach, done as S1 describes, replaces a 10-minute ask per deploy and gives
`metrics.md`'s deploy log its first rows. Owner: Zach, in top-5 action 3.

**I2. Hold new review, research and proposal sessions until A1 clears and the ledger is built.** X4 is the evidence.
The next state review is the one before Gate 1 (`docs/factory.md:108`), not sooner. Owner: main session, 0.

**I3. Give Zach one Sunday page of five rows.** X1 is the evidence: the queue is a 36-row reference, not a sitting.
The main session ranks; everything else is marked "not this month". Owner: main session, 0.

**I4. This skill can't finish as written from a cloud session.** In this run the private folder, the live hosts,
Actions secret names and `app-template`'s API were unreachable; the deny rule on `gh api *merge*` also stops the
skill's own auto-merge step and any listing of merged PRs (merge history came from `git log` instead). Fix: the
skill says to run on Zach's computer, or names these fallbacks. Owner: main session, 0.

## Other actions for the main session

Ten in all, counting top-5 actions 1 and 4 and the preparation for 3 and 5.

1. M2: hold the Tallybin ledger build to Jan 5 (top 5, action 1), with deploy and A2's ports in its brief.
2. O2: Counterlot's drift check to `warn` (top 5, action 4).
3. S1 and O1: prepare the workflow and Terraform PRs the private report describes, and rewrite G13 into one row.
4. P1: draft Gate 1's event wording for Zach's yes.
5. X2, X3, O3, M1: one docs PR (apply the accepted cuts; the delegation line in `factory.md`; the "30 minutes"
   lines; the queue's header, B13 and H3; the Tallybin-despite-drop line).
6. P4 and O4: fix the two `metrics.md` rows, fill the cost cells, start the weekly row.
7. M4: four dated queue rows from the first-revenue plan; drafts by Jan 1.
8. X1 and I3: the five-row Sunday page.
9. A3, A4, A5: the drift config PR; the call to stay on provider 0.1.0; the Dependabot entry for `autoshed-site`.
10. I4: correct the state-review skill for cloud runs.

## Considered and dropped

- "The apps are down": the local health check failed on every host only because this session's network blocks
  them; the 14:01 UTC run passed every smoke check.
- `security_and_analysis: null` on the two app repos may be the reading token's rights, not the features being off;
  only the alerts endpoint's 403 is reported.
- Two federation rules for agents not yet built (queue B14, low): sanctioned by `plan.md` Phase 0; no new evidence.
- A1's "may prefer private": Counterlot's sign-up and checkout are off in every environment, so it stays public.
- `docs/decisions.md:32` lost its dollar amounts ("A  year counts as .25 a month"); a typo for the docs PR, not a
  finding.
- The pet-sitter brief shows "test" on `main` while `metrics.md:80` records the API critic's "drop": two runs, both
  recorded; left for the Gate 1 read.
- Past the caps: stale branches (three, all from closed pilot PRs), the 73 unlinked niche files (unchanged since
  Dec 14).

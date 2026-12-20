# Factory comparison: Autoshed and `coleam00/ai-software-factory`

Research session, 2026-12-20, asked for by Zach through the main session. Research only: no code, setting or rule
changed. Everything under [What to adopt](#what-to-adopt) is a proposal until the main session or Zach takes it up.

## Summary

Their factory solves a different half of the problem. It takes a backlog someone else wrote and merges code nobody
reads, so nearly all of its design goes into trusting an unread merge. Autoshed decides what is worth building, with
evidence and a human gate at each step, and until Phase 2 a session's work is still seen by the main session.

- **They are stronger** at verification that is independent of the builder, at proving that the checks themselves
  can fail, at stopping agents from editing the files that judge them, and at writing down every failure.
- **We are stronger** at choosing what to build, at money, legal and privacy gates, at keeping secrets and deploys
  away from agents, at deploy checks and restore, and at tracking cost.
- **Three things are worth doing now**, about seven hours of session time and 30 minutes of Zach's: make the browser
  journeys a required check, add a merge gate for owner-only files, and name two more decisions that are always
  Zach's.
- **Before Phase 2** the builder agent needs four more: a permanent planted-defect set, a never-become list per app,
  its own GitHub identity, and an incidents log. **In Phase 2**: scenarios the builder can't read, a reviewer whose
  catch rate is measured, and halt and pause.
- **Not worth copying:** their runtime (Archon and the installer), the in-repo hook that hides scenarios, owner
  questions that answer themselves after 48 hours, and deploy-on-merge without rollback.

One caution about their evidence. Their own decisions log records that the loop's reviewer sent back 0 of 37 pull
requests, and that 5 of 12 defects that escaped had been seen before merge and graded as passing
(`DECISIONS.md:65-69`). Independent review alone didn't make their merges safe; scripted gates on recorded evidence
did. That supports the order below: deterministic gates first, a second reviewer later and only with its catch rate
measured.

## What was read, and how claims were checked

| Source | Commit | How it was read |
|---|---|---|
| `coleam00/ai-software-factory` (below: **ASF**) | `3c696c8` (2026-11-13) | Every file. Its Python test suites were run in a scratch clone ([results](#their-tests-run-here)) |
| `coleam00/Archon`, `.archon/workflows/sdlc/` (below: **Archon**) | `1cfb8fc`, the revision ASF pins in `template/factory/pack.json:3` | The workflow files, prompts and scripts. Not run: the scripts need `bun` or `uv`, and the pack's tests live outside that folder |
| `gebs2180/autonomy` | `5c68c74` | The docs the brief named |
| `gebs2180/app-template` | `2315b30` | `AGENTS.md`, `REVIEW.md`, `.claude/settings.json`, CI, tests, runbook, Stryker config; the rulesets of all three repos through `gh api` |

Citations to their files are `path:line` at the commits above. Paths starting `sdlc/` are under
`.archon/workflows/sdlc/` in Archon. "Prompt-only" below means a rule exists only as text an agent is asked to
follow; "scripted" means code enforces it.

Their README says the integration "still needs live end-to-end validation" (ASF `docs/first-hour.md:25-26`) and
"stays supervised" (ASF `docs/derivation.md:12-13`). Their numbers come from two of their own projects, as reported in
their decisions and incidents logs; nothing here verifies those numbers independently.

## 1. Where work comes from and who decides scope

**Theirs.** The owner writes a product document or files issues. `archon-backlog` slices a document into ordered
issues, and the owner approves them (ASF `README.md:173-188`). They say plainly that the factory "does not invent a
backlog" (ASF `README.md:413-416`). Scope is held by `MISSION.md`: what the product is, an out-of-scope list of
things it must never become ("never, not 'not yet'", at least five entries, things a reasonable person would ask
for), hard invariants no issue can change, and open questions the factory may propose answers to with the merge held
(ASF `template/MISSION.md:45-60`, `69-83`, `111-135`). A last section lists what stays human for good: whether it
feels, looks and reads right (`146-164`). In the loop, a pick agent reads the whole board and chooses one move
(Archon `sdlc/loop/commands/loop-pick.md:39-41`); a manager agent may add up to five issues a pass (Archon
`sdlc/manager/commands/manage.md:68`).

**Ours.** Zach picks niches; the scout files sourced briefs; the critic scores and ranks them; a deep check and a
demand test with a pass mark set in advance decide whether anything is built; Zach approves which ideas get built
(`docs/factory.md`, stages 1 to 9). Scope inside an app is set by a session brief with a Scope line and exact
expected values (`docs/templates/session-brief.md`), by the four-part rule and by the lab-wide never list
(`docs/reviews/2026-12-14-app-first-plan.md`, section 2).

**Who is stronger.** We are, on what to build: they have no step that asks whether anyone wants the product. They
are, on holding scope once an agent picks its own work. Our scope lives in each brief, written by the main session
for one task. A builder agent that chooses from a backlog has no brief, and an app has no file saying what it must
never become. Their never-become list fills exactly that hole, and their warning is apt: without it "every request
is arguably in scope" (ASF `README.md:197-201`).

**Evidence.** Read only; a scope list can't be tested from outside.

## 2. Building and orchestration

**Theirs.** One workflow run is one lap (Archon `sdlc/loop/archon-loop.yaml:3`). A timer fires laps; up to eight may
run at once (ASF `README.md:306-314`). Each lap claims its issue with a GitHub comment, waits five seconds, reads
back and withdraws if an older claim exists (Archon `sdlc/.shared/claims.ts:5-14`,
`sdlc/loop/scripts/claim.ts:26-54`). A simple item is built in the loop; anything touching auth, security, data or
migrations goes down a longer route, one way (Archon `sdlc/loop/commands/loop-pick.md:50-54`). An item gets three
attempts and two review send-backs before it is labelled `needs-owner` (Archon `sdlc/loop/archon-loop.yaml:44-53`).

Stopping is ASF's, not Archon's: `halt` writes a `STOP` file that blocks new launches and continuations, and `pause`
stops the timer starting laps while runs waiting on CI still finish (ASF `template/factory/consumer.py:336-366`,
`README.md:286-290`). The scheduler abandons a lap whose log has been silent for 60 minutes (ASF
`DECISIONS.md:29-33`). The Archon pack itself has no kill switch, lap limit or budget.

**Ours.** The main session writes a brief; each build session works in its own branch and opens one PR with
auto-merge; at most five heavy sessions run at once, by hand (`docs/factory.md`, "Agents and sessions" and
"Governance"). The scout and critic run only when Zach dispatches the workflow, and one repository variable,
`AGENT_RUNS_PAUSED`, stops every run before it spends anything (`agents/README.md`, "Pausing every run").

**Who is stronger.** They are, at unattended throughput, which we have chosen not to have yet (`docs/plan.md`: no
automation before its gate). Their history is a warning as much as a model: a 140-node lifecycle was thrown away
because its scripts stopped good work at least 15 times and never caught a defect (ASF `DECISIONS.md:83-87`), laps
reached 3.7 lap-hours per merge (`53-57`), and one dead lap held the only slot for five hours (`29-33`). Our pause
switch is equal to their `halt` for the agents we run today. What we lack is their second switch (let running work
finish, start nothing new) and any timeout for a run that has gone quiet; both matter only once a builder runs on a
schedule.

**Evidence.** Their halt and pause code read and their consumer tests run here. Claims and laps read only.

## 3. Review

**Theirs.** Two judges that didn't write the change. A black-box app check drives the running app and is kept from
the diff, the PR description and the builder's report by a script (Archon `sdlc/loop/scripts/subject.ts:1-9`). A
reviewer then reads the code in a fresh context (Archon `sdlc/loop/archon-loop.yaml:264-267`) and returns merge,
sent-back or needs-owner; it never merges itself. A scripted merge gate lands only what the record supports (Archon
`sdlc/.shared/merge-gate.ts:258-272`). ASF's policy asks for review evidence that names the PR's current head and is
"independent of the implementer"; "stale, ambiguous, or self-attested evidence holds" (ASF
`template/factory/WORKFLOW_POLICY.md:40-44`).

The independence is thinner than the README's "two reviewers that did not write it" suggests. The reviewer runs on
the same model tier as the builder, it is given the builder's report, and the only thing telling it that it isn't
the builder is a sentence in its prompt (Archon `sdlc/loop/commands/loop-review.md:3`). And by their own audit it
sent back 0 of 37 pull requests before the scripted gates were added (ASF `DECISIONS.md:65-69`).

**Ours.** The session that wrote the change runs `/code-review` on its own diff, medium by default and high for
money, auth, security and email (`docs/factory.md`, "Rules every session follows"). `REVIEW.md` in each app repo
tells that review what always matters: one account reaching another's data, auth bypass, wrong Stripe state, email
to the wrong person, a migration that loses data (`app-template` `REVIEW.md:6-17`). The main session reads the
session's report and checks the PR and CI. Auto-merge is on, so a PR that goes green merges whether or not anyone
has read it.

**Who is stronger.** They are in structure: the judge is not the author, and the merge decision is a script reading
a record. We are in what the reviewer is told to look for; their reviewer has no equivalent of `REVIEW.md`'s
five named failures. Today the difference costs us little, because the main session sees every report. It becomes
the main risk the day a builder agent's PRs merge without that.

**Evidence.** Read only. Their 0-of-37 figure is their own.

## 4. Verification

**Theirs.** Three layers beyond unit tests.

- **Runtime journeys:** two to five plain-English journeys in `harness/END-TO-END.md`, each naming the value
  expected, because "'The page loads' passes against an app that returns an empty body forever" (ASF
  `README.md:203-206`). An agent drives the running app against them; each line of its result must cite a file
  written during the check, and a script verifies that (ASF `DECISIONS.md:65-69`).
- **Holdouts:** scenarios written from the product document by a `holdout-writer` agent that never reads code or
  issues, and run by a `holdout-verifier` that returns only a verdict and what a user sees (Archon
  `sdlc/holdouts/commands/holdout-writer.md:8-12`, `holdout-verifier.md:86-98`). A Claude Code hook refuses every
  other agent any call that names the folder, searches across it or prints it from git, refuses changes to itself
  for everyone, fails closed on its own errors, and logs scenario text that still shows up in a tool result (ASF
  `template/.factory/hooks/holdout_fence.py:1-19`, `184-203`, `220-245`). Scenarios are "added and tightened, never
  loosened" (ASF `template/.factory/holdout/HOLDOUT.md:25`).
- **Calibration:** before trusting the setup, a baseline run must verify, a deliberate fault must fail, and a check
  against the wrong build must come back inconclusive (ASF `README.md:148-152`; Archon
  `sdlc/verify-runtime-suite/scripts/read-manifest.py:34-40`).

Three limits, from the code. The fence is a hook for one tool: with Codex or Pi "there is no fence" and they advise
keeping scenarios outside the repository (ASF `README.md:228-229`). The hook matches command text, so indirect reads
get past its before-call check: of six we tried in a scratch repository, two were refused and four were let through,
leaving the after-call log as the only trace. And the calibration suite isn't wired into the loop or the manager at
the pinned revision, so it runs only when someone runs it. Holdouts also cost them: the set grew from 9 to 44 in ten
days, and one lap spent 147 of 190 minutes on them (ASF `DECISIONS.md:17-21`).

**Ours.** Unit tests in the Workers runtime, fast-check property tests for the Stripe webhook, owner scoping and CSV
export from a fixed seed (`app-template` `docs/property-tests.md`), and seven Playwright journeys that build the app,
start it twice with fresh databases and let nothing leave the computer (`app-template` `AGENTS.md`, "End-to-end
tests"). Journeys are agreed before they are written, find elements as a user does, and have no retries. Brief
authors give exact expected values, and sessions write each test first (`docs/templates/session-brief.md`). Across
apps, the drift report shows which shared files an app has changed or lacks (`docs/guards.md`).

**Who is stronger.** We are on the checks themselves: our journeys are code, run the same way every time in minutes,
and the property tests cover orderings and repeats no scenario list would. Theirs are agent-driven, slower and vary
between runs (one lap wrote 160 driving scripts from scratch, ASF `DECISIONS.md:17-21`). They are stronger on
**who can see and change the checks**. Our journeys, tests and check scripts sit in the repository the builder edits,
and "don't change an end-to-end test to make it pass; ask the main session" is a sentence (`app-template`
`AGENTS.md`). Their rule that a builder can't modify its own judge is in the mission and enforced at merge.

One gap of ours needs no new idea. The `e2e` job runs in CI, but the rulesets require only `typecheck`, `lint`,
`test` and `build`, and the preview deploy waits for the same four. A PR whose journeys fail can merge and deploy.
The 2026-12-19 decision said the journeys would be "required in CI"; the ruleset never caught up. This is adoption
item N1.

**Evidence.** Their fence run here with six hand-made tool calls; their fence tests run here. Our rulesets read
through `gh api`; our CI file read.

## 5. Testing the tests

**Theirs.** A permanent defect set, `harness/mutations/defects.json`: six or seven deliberate one-line defects in
real source, each with a sentence written in advance saying what it would mean if it escaped (ASF
`template/harness/mutations/defects.json:2-8`, `10-17`). Each is applied to a throwaway copy and must turn the gate
red. The report names **which rung caught it** (static, unit, end-to-end or holdout), and the file tells you to
distrust a set where every line says "by unit": add one only a journey would catch and one only a holdout would
(`35-37`). Their measured lesson: of ten defects, two aimed at the end-to-end and app-start rungs were both caught by
unit tests, so "two of those rungs had never been shown to fail"; when re-aimed, one escaped, because a journey
checked for any table on the page (`49-67`). An anchor that no longer matches is reported as not injected, never as
a pass. The file is on the protected list: "a builder that can edit its own defect set can pass it" (`2-8`). ASF
applies the same idea to its own code: five planted defects in its consumer, each tied to the test that must catch
it (ASF `bin/selfcheck-mutations.py:9-20`).

**Ours.** Each new journey is broken on purpose once, and the break goes in the PR body and is reverted
(`app-template` `AGENTS.md`, "To add a journey", step 4). Stryker ran once on the landing-page code on 2026-12-09
and raised the score from 74% to 85%; it takes about 20 minutes and isn't in CI (`app-template`
`docs/mutation-testing.md`, `stryker.config.json`). Property tests print a seed that replays a failure.

**Who is stronger.** They are. Our deliberate breaks are done once and then live only in a PR body; nobody reruns
them after the journey or the app changes, so a journey that has quietly stopped checking anything stays green.
Stryker answers a different question (are unit tests thorough, file by file) and can't say whether the journeys or
the smoke test would notice anything. A dozen named defects with a rung report is small, permanent, and is also the
only fair way to measure a reviewer or a builder later. This is item B1.

**Evidence.** Their self-check and mutation-outcome tests run here ([results](#their-tests-run-here)).

## 6. Guarding governance

**Theirs.** The trigger was a real merge: "a reviewed delivery once rewrote `engineering.md` and merged" (ASF
`README.md:331-333`). New installs protect the mission, the rules, the harness, the holdouts and their fence, the
factory code, `.claude/settings.json` and `.ignore` (ASF `template/harness/harness.config.json:6`). The loop's merge
gate refuses any PR that touches a match and says the owner must make the change (Archon
`sdlc/loop/scripts/land.ts:78-82`); the merge queue holds it, and holds the whole batch if it can't read the file
list (Archon `sdlc/merge-queue/scripts/path-policy.ts:131-143`, `merge-action.ts:173-197`). A change to what a check
judges needs a link to the owner's own words (Archon `sdlc/.shared/merge-gate.ts:263-270`).

Three incidents show what the list alone misses. The guard once ran from the branch it was judging, so a PR could
switch it off in the same diff; it printed both violations and passed (ASF `docs/incidents.md:1070-1114`). Both
end-to-end rungs were deleted and every check stayed green, because the checks tested the gate and not whether
anything still fed it (`1252-1285`). A routine sync wiped a project's protected list and nothing went red
(`1563-1605`). Note also that in Archon itself nothing is protected unless the caller passes a list (Archon
`sdlc/loop/archon-loop.yaml:33-38`).

**Ours.** Three layers, each real, none at merge.

- **Deny rules** stop a session's tool call before it runs: reading secret files, deploys, remote database
  commands, force pushes, changing GitHub secrets, and editing the rules file itself (`docs/guards.md`, "Claude Code
  deny rules"). The same doc lists what they don't cover, since they match command text.
- **Rulesets** on every repo require a pull request and named checks pinned to GitHub Actions, block force pushes
  and have no bypass actors, checked by `scripts/check-repo.mjs`.
- **Prose rules:** changing the deny rules, the banned-terms list and the factory doc is Zach's edit or needs a
  decisions entry (`docs/factory.md`, "Changing the factory").

**Who is stronger.** They are at the one place it counts for an unattended builder: the merge. Our deny rules guard
a session's tools, not a pull request's contents, and nothing at merge tells apart a PR that fixes a bug from one
that edits the review guide, a CI job, a journey or a check script. Our checks also run from the PR's own copy, the
exact shape of their worst incident. We are stronger at guarding the tools: they have no deny rules, run the agent
unattended as root, and hand it a `gh` login that can merge and push workflow files (ASF `README.md:45-48`,
`387-391`).

The specifics of this gap are in the private note. Publicly: it needs a merge-time check that runs from `main`'s
copy, and a human signal a session doesn't produce. Item N2 now; item B3 makes the signal unforgeable once the
builder has its own identity.

**Evidence.** Their path-matching code and three merge-queue fixtures read; their consumer tests, which check that
the protected list reaches the merging workflows, run here. Our rulesets and settings read.

## 7. Irreversible actions and human holds

**Theirs.** One rule: "Changing identity, authentication or who may act as whom, and migrating or deleting stored
data, are never decided by an agent: an issue that needs one is held for a human" (ASF
`template/FACTORY_RULES.md:14-16`), repeated in the mission as the questions that "do stop the factory" (ASF
`template/MISSION.md:131-135`). Everything else undecided, the factory may guess at, record and build, with the
merge held (`124-126`). The manager collects owner questions in one issue, each with a default it applies after 48
hours, except direction, scope and look-and-feel (Archon `sdlc/manager/commands/manage.md:87`).

In the pinned Archon pack the hold on auth and data is prompt-only: such work is routed to the longer pipeline and
checked more deeply, but no script holds it (Archon `sdlc/loop/commands/loop-pick.md:50-54`; the policy texts at
`sdlc/.shared/policy/merge.md:26-33`). Their own incident explains why that matters: a hold that was "only a
sentence" was merged 45 seconds after the gate posted it, because the PR's state still read `passed` (ASF
`docs/incidents.md:223-257`). Their rule since: a hold is a state, not a message.

**Ours.** A longer list, and firmer where it is enforced: money, accounts, domains, legal, which ideas get built,
launch approval, every command that changes a server, every secret (`docs/plan.md`, "Always mine"; `docs/factory.md`,
"Governance"). Deny rules back the server and secret lines. Everything else reversible is the main session's call,
recorded and listed weekly. For data, CI fails a migration that drops, renames or adds a `NOT NULL` column without a
default unless it carries a written reason (`app-template` `AGENTS.md`, "Security and operations"), `REVIEW.md`
names data-losing migrations, the deploy job records a database bookmark first, and the restore has been drilled
(`app-template` `docs/ops/runbook.md`, "Restore drill").

**Who is stronger.** We are, on breadth and on enforcement of the money and server lines; they have nothing on
money, accounts or legal at all. They name two things we don't: changes to **who can sign in or act as whom**, and
**destructive changes to stored data**. Ours are reviewed harder but not held. The migration check's override is a
reason the same session writes, and CI then applies the migration to preview, which since 2026-12-18 holds early
access users' real records. Items N2 and N3. Their 48-hour defaults are the opposite of our rule that Zach's
decisions wait for Zach, and aren't proposed.

**Evidence.** Read only, both sides.

## 8. Deploy and operations

**Theirs.** Deployment is whatever the setup agent wires: a systemd service, a proxy, DNS (ASF `README.md:400-404`).
After a merge, `archon-deploy` runs the project's deploy command, polls health for about 30 seconds and can compare
the revision the service reports with the one deployed (Archon `sdlc/deploy/scripts/verify-deployment.py:26-36`).
In the loop that comparison is off: the loop passes an empty identity command (Archon
`sdlc/loop/archon-loop.yaml:340-348`), so a loop deploy proves health only. There is no rollback (Archon
`sdlc/deploy/README.md:28-32`), and their own log has "rollback had never been run, and was wrong four ways" (ASF
`docs/incidents.md:1187`). The factory runs from a systemd user timer as root, with the Claude Code token in a
mode-600 file and `IS_SANDBOX=1` set so it runs unattended (ASF `README.md:383-393`, `docs/server-cheat-sheet.md:184-189`).

Their operations asset is `docs/incidents.md`: 63 entries, each with what happened, why earlier testing
missed it, the fix and a general rule. It opens: "Every rule in this repository exists because something broke"
(ASF `docs/incidents.md:1-8`).

**Ours.** CI deploys `main` to preview after the checks: bookmark, migrations, deploy through a config check, smoke
test, then a check that `/healthz` reports the merged commit (`app-template` `.github/workflows/ci.yml`,
`deploy-preview`). The token is an environment secret only `main` can read, and a test file holds those properties
(`test/node/ci-workflow.test.ts`). Production is Zach's button. `live-health` checks every live host and compares
each deployed commit with `main` (`docs/guards.md`, "Live health check"). Each app has a runbook with five incidents,
a restore procedure and a drill.

**Who is stronger.** We are on deploy: revision read-back on every deploy, a scoped token, a drilled restore, and
no agent with server access. They are on remembering. Our failures are spread across `decisions.md`, review
reports, PR bodies and a Known pitfalls list that is emptied when a pitfall is fixed, which removes the lesson along
with the warning. Item B4.

**Evidence.** Their deploy scripts read, not run. Our CI file and its test read.

## 9. Cost and token tracking

**Theirs.** Advice only: "Instrument your tokens on day one" (ASF `README.md:423-427`). The Archon pack has no cost,
token or budget field anywhere: the words appear only in comments about wasted effort (for example Archon
`sdlc/.shared/workable.ts:5`). ASF's ledger file records run outcomes, not spend. What they do
measure is time: lap-hours per merge, the app check's share of a lap, merges per hour (ASF `DECISIONS.md:53-57`).
Their last incident is the cost of having no ceiling: an infrastructure fault looped overnight, about $78 for one
merge in eight hours (ASF `docs/incidents.md:1708-1777`).

**Ours.** Every API agent run has a dollar cap set at dispatch and its spend recorded against the idea it worked on
(`docs/metrics.md`, "Ideas" and the run tables), plus workspace spend limits and the 5-hour meter rule for sessions.
Build sessions on the Max plan show no cash cost, so their token use isn't recorded per PR.

**Who is stronger.** We are. Worth borrowing is their unit, not their tooling: cost per merged PR and session-hours
per merge are the numbers a builder agent should be judged on, and we record neither today. Item P5.

**Evidence.** A text search of both their repositories for cost, token, spend and budget.

## 10. Everything else

**We do, they don't.**

- **Demand testing:** landing pages, outreach with an approved envelope, pass marks set before the first send, and
  a critic calibrated against hand scores. Nothing in their system asks whether the product should exist.
- **Legal gates:** the banned-terms check in CI, the never list, launch approval, terms and privacy as Zach's.
- **Privacy:** personal data kept out of logs, alerts and Sentry; export and delete on the account page; people's
  names and prospect lists kept out of public repositories.
- **Supply chain:** actions pinned to commit SHAs, exact dependency versions, install scripts allow-listed, required
  checks pinned to the GitHub Actions app.
- **Agent output treated as untrusted:** the brief check refuses hidden or disguised content from scout and critic
  runs (`docs/guards.md`, "Brief check"). Their loop reads issues and comments from GitHub as its only state, and
  nothing in the pack screens that text.
- **A whole-lab review** on a schedule, with public and private reports.

**They do, we don't.**

- **A design rule for where scripts and agents belong:** "YAML coordinates. Code computes. Agents judge", with a
  check made deterministic when it needs no judgment and a mistake can't be undone (Archon
  `.archon/workflow-language-constitution.md:9`, `22`). We follow this without having written it down.
- **"A guard counts only after it has been seen red"** (Archon `.archon/engineering.md:40`), applied to their own
  tooling as well as the product.
- **Evidence-bound reports:** a claim in an agent's report must cite a file a script can check. Our session reports
  and PR bodies are prose. Item P6.
- **Check depth chosen per item** (light, normal, deep; ASF `DECISIONS.md:53-57`). Our review levels (medium, high)
  are the same idea for review only.
- **Stub fixtures for workflows:** 53 files that replay a workflow with canned agent answers. Useful only if we
  build a workflow engine, which isn't planned.

## Their tests, run here

Run in a scratch clone of ASF at `3c696c8`, with no network, nothing installed, and temp and home folders pointed
at the scratchpad. Nothing failed.

| Command | Result |
|---|---|
| `bin/test_holdout_fence.py` | 8 passed |
| `bin/test_runtime_host.py` | 13 passed |
| `bin/test_runtime_resource.py` | 5 passed |
| `bin/test_consumer.py` | 68 passed, 1 skipped (it needs a real pinned Archon checkout) |
| `bin/selfcheck-mutations.py` | 5 of 5 planted defects caught |
| `bin/audit.py` | 0 errors |
| The four small `bin/test-*.py` files | 37, 7, 12 and 12 passed; they re-run parts of the consumer suite |

What this does and doesn't show. It shows ASF's thin consumer does what its docs say: it refuses a workflow outside
the pinned pack, checks the pin, passes the protected list and required checks to the workflows that merge, and
honours halt and pause. It doesn't show the loop works: no Archon workflow was run, and none of the agent steps can
be tested from here.

Three things found while reading that their docs don't say:

- Most of `docs/incidents.md` describes code that is no longer in the repository (an earlier dispatcher, guard,
  gate, ledger and watchdog). The lessons stand; the fixes it describes now live in Archon or are gone.
- The committed `.factory/ledger.jsonl` is 20 rows of the invented history one of those incidents describes (ASF
  `docs/incidents.md:940-956`), and nothing reads it.
- The scheduler's launch gate fails open: if it can't read the board, it launches (ASF
  `template/factory/consumer.py:690-733`). Their merge gates fail closed; this one doesn't.

## What to adopt

Effort is session hours, plus Zach's minutes where he must act. "Zach's yes" marks anything that changes a rule, a
gate or what he sees. Briefs for the three "now" items are in the [appendix](#appendix-draft-briefs).

| # | Item | Protects against | Phase | Effort | Who | Depends on | Zach's yes |
|---|---|---|---|---|---|---|---|
| N1 | Make `e2e` a required check, and make the preview deploy wait for it, in `app-template`, Tallybin and the new-app Terraform default | A PR that breaks sign-up, checkout or export merging and deploying while its journeys are red | Now | 2 h; Zach 10 min | Build session; Zach applies the ruleset | None | No: it carries out the 2026-12-19 decision. He runs the apply |
| N2 | Owner-only paths gate in the app repos: a required check, run from `main`'s copy, that fails a PR touching the rules, review guide, deny rules, workflows, check scripts and their lists, or a migration the migration check flags, until Zach marks the PR | An agent (or a session that read a hostile page) weakening the checks that judge it; a destructive migration approved by its own author | Now | 4 to 5 h; Zach 15 min once, then one click per such PR | Build session; Zach for the label, deny rule and ruleset | N1 merges first (same files) | **Yes**: a new gate, and a new click for him |
| N3 | Add to "Always Zach's": changing who can sign in or act as whom, and destructive changes to a database that holds real users' data. In `AGENTS.md`, `factory.md` and the brief template | The two irreversible calls their rules name and ours don't | Now | 0.5 h | Main session (docs) | None | **Yes**: a rule change |
| B1 | Permanent planted-defect set in `app-template`: about 12 one-line defects, a script that applies each to a copy and runs the suites, a report of which rung caught each. Run on demand and before each gate; the file is owner-only | Tests and journeys that have stopped checking anything; no way to measure a reviewer or builder | Before Phase 2 | 8 h | Build session | N2 (to protect the file) | No |
| B2 | A never-become list and hard invariants for each app (one page, from the test plan and decisions already made), owner-only | A builder agent accepting plausible work that is drift | Before Phase 2 | 1 h per app; Zach 10 min each | Research session drafts; Zach strikes | N2 | **Yes**: scope is his |
| B3 | The builder agent gets its own GitHub identity; owner-only paths then need Zach's review through CODEOWNERS in place of N2's label | The N2 signal being produced by the agent itself | Before Phase 2 | 3 h; Zach 30 min | Session prepares; Zach creates the identity | N2 | **Yes**: an account |
| B4 | `docs/incidents.md`: one short entry per failure (what happened, why checks missed it, the fix, the rule), seeded from retired pitfalls and review findings | Lessons lost when a pitfall is retired; repeating them unattended | Before Phase 2 | 2 h to seed | Research session | None | No |
| P1 | Holdout scenarios for each app, kept in the private repository and run by a verifier job, never in the app repo | A builder fitting its code to the tests it can read | Phase 2 | 10 h | Build session | B1, B3 | **Yes**: a new gate |
| P2 | An independent reviewer on builder PRs, with its catch rate measured against B1's defect set before it is trusted | Self-review by the agent that wrote the change | Phase 2 | 6 h | Build session | B1 | **Yes**: a new gate |
| P3 | Halt and pause for builder runs: reuse `AGENT_RUNS_PAUSED` as halt, add "start nothing new", and time out a silent run | A runaway or stuck unattended builder | Phase 2 | 2 h | Build session | Builder exists | No |
| P4 | Holds as states: a `needs-owner` label the merge path respects, listed in the queue | A hold that is only a sentence being merged past | Phase 2 | 1 h | Build session | B3 | No |
| P5 | Cost and session-hours per merged PR in `metrics.md` | Judging the builder without a number | Phase 2 | 2 h | Main session | Builder exists | No |
| P6 | Builder reports whose claims cite files, checked by a script | A report that says "tested" with nothing behind it | Phase 2 | 4 h | Build session | Builder exists | No |
| X1 | Archon and their installer as our runtime | — | Never | — | — | — | — |
| X2 | The in-repository hook that hides scenarios | — | Never | — | — | — | — |
| X3 | Owner questions that take a default after 48 hours | — | Never | — | — | — | — |
| X4 | Deploy on merge with no rollback; an agent with a server login | — | Never | — | — | — | — |
| X5 | Parallel laps with claims | — | Not until volume asks for it | — | — | — | — |

**Why the "never" rows.** X1: the pin moves often, the engine broke twice in one day by their own account (ASF
`DECISIONS.md:47-51`), it runs an agent unattended as root with a merging `gh` login, and our gates, deny rules and
CI already cover what its scripts do. X2: a text-matching hook, for one tool, that their own README replaces with
"keep it outside the repository" for other tools; a private repository is simpler and stronger (P1). X3 and X4
contradict rules Zach has set. X5: we merge a handful of PRs a day by hand-started sessions.

**Order.** N1 first (small, and N2 touches the same workflow file). N3 can go at any time. B1 before any builder
pilot, since P2 and the Gate 2 judgment ("five clean auto-deploys") both lean on it.

## Appendix: draft briefs

Each brief follows `docs/templates/session-brief.md`. The **Standing rules** and **Known pitfalls** sections are to
be pasted from the template word for word when the main session starts the session; only the review level and the
task-specific pitfall are given here.

### Brief N1: journeys required before merge and deploy

**Background.** Autoshed's standard paragraph from the template, then: on 2026-12-19 the main session decided
browser end-to-end tests would be required in CI (`docs/decisions.md`, "Testing for agents"). The `e2e` job was
added to `app-template` and Tallybin, but the rulesets still require only `typecheck`, `lint`, `test` and `build`,
and `deploy-preview` needs the same four (factory comparison, section 4). This session closes that. It is stage 6 and
9 plumbing: nothing about the journeys themselves changes.

**Task.** In `gebs2180/app-template`, make the preview deploy wait for `e2e`, then port the same change to
`gebs2180/tallybin`. In `gebs2180/autonomy`, add `e2e` to the required checks the new-app Terraform module sets and
to the check list `scripts/check-repo.mjs` expects for an app, and prepare the apply for Zach.

**Read first:** `docs/factory.md`; `docs/research/2026-12-factory-comparison.md`, section 4; `app-template`
`.github/workflows/ci.yml` and `test/node/ci-workflow.test.ts`; `infra/apps/modules/lab-app/variables.tf`;
`scripts/check-repo.mjs`; `docs/guards.md`, "Repository settings check".

**Scope.** In: the `needs` line and its test; the module default; the check script's default list and its docs; a
note for Zach on how `app-template`'s own ruleset is managed (Terraform or by hand) with the exact step. Out:
changing any journey; Counterlot (parked, and it has no `e2e` job; say so in the report); applying Terraform.

**Deliverables.**

1. `app-template` PR: `deploy-preview` needs `e2e`; `ci-workflow.test.ts` expects all five.
2. `tallybin` PR: the same.
3. `autonomy` PR: module default and `check-repo.mjs` list include `e2e`; `docs/guards.md` updated; the apply
   steps for Zach in the PR body and in the report.

**Expected values.**

- `deploy-preview`'s `needs` is exactly `[typecheck, lint, test, build, e2e]`.
- `node scripts/check-repo.mjs tallybin` exits 1 naming `e2e` before Zach's apply and 0 after.
- A PR whose only failing job is `e2e` shows "merging is blocked" after the apply.

**Done means.** Three PRs with auto-merge on and CI green; `terraform validate` passes in `infra/apps`; the report
lists what Zach runs.

**Shared files and merge order.** `ci.yml` and `ci-workflow.test.ts` in both app repos are also touched by brief N2:
N1 merges first. Merge the app PRs before Zach applies the ruleset, so no open PR is blocked by a check its branch
doesn't run.

**Report.** PR links and the apply steps, to the Autoshed main session.

**Review level:** medium. **Task pitfall:** a required check that a workflow never reports blocks every PR in that
repo, so confirm each repo's `e2e` job reports under the name `e2e` before the apply.

### Brief N2: owner-only paths gate

**Background.** Autoshed's standard paragraph, then: nothing at merge stops a PR from changing the files that judge
it (factory comparison, section 6), and the migration check accepts a reason written by the session it is checking
(section 7). The reference design is the protected-paths gate in `coleam00/Archon` at `1cfb8fc`
(`sdlc/.shared/protected-paths.ts`, `sdlc/merge-queue/scripts/path-policy.ts`); read it as an example, copy no code.
Zach said yes to this gate on `<date>` (`docs/decisions.md`). The threat details and the limits of the design are in
the private note `2026-12-factory-comparison-private.md` in `autoshed-private`; read it before designing.

**Task.** In `gebs2180/app-template`, add a required check named `owner-paths` that fails a pull request touching an
owner-only path until Zach has marked it, then port it to `gebs2180/tallybin`.

**Read first:** `docs/factory.md`; the comparison, sections 6 and 7; the private note; `app-template` `AGENTS.md`
("Rules", "Security and operations"), `REVIEW.md`, `scripts/check-migrations.ts`, `.github/workflows/ci.yml`.

**Scope.** In: one new workflow, a small script with unit tests, the path list, docs. The workflow must run from
`main`'s copy and must never check out or run the pull request's code; it reads the changed-file list through the
API with a read-only token, except for the one permission it needs to clear a stale mark. Out: the autonomy repo
(its docs change in most PRs; a gate there is a separate question); CODEOWNERS (waits for item B3); holdouts;
editing `.claude/settings.json` (Zach's edit: propose the deny rule in the PR body).

**Deliverables.**

1. `.github/owner-paths.json`: the list. Start with `.claude/**`, `.github/**`, `REVIEW.md`, `AGENTS.md`,
   `CLAUDE.md`, `scripts/check-*.ts`, `scripts/banned-terms.json`,
   `test/node/ci-workflow.test.ts`, `stryker.config.json`, and deletions or renames under `e2e/journeys/**`.
2. `.github/workflows/owner-paths.yml` and its script: fail closed if the file list can't be read or is truncated;
   treat a migration that `check-migrations.ts` would flag as owner-only; pass when the PR carries Zach's mark;
   clear the mark when new commits arrive.
3. Tests for the matcher and the decision, including the fail-closed cases.
4. `AGENTS.md` and `docs/deploy.md` updated; a short "what Zach does" note: create the mark, add the deny rule,
   add `owner-paths` to the ruleset.

**Expected values.**

- A PR changing only `app/routes/home.tsx`: `owner-paths` passes.
- A PR changing `REVIEW.md` with no mark: fails, naming `REVIEW.md` and saying Zach must mark it.
- The same PR after the mark: passes. After one more commit: fails again.
- A PR that edits `owner-paths.yml` to always pass: still fails, because `main`'s copy ran.
- A PR adding `DROP TABLE note;` in a migration with a `-- migration-guard:` line and no mark: fails.
- A PR adding a new journey file under `e2e/journeys/open/`: passes. A PR deleting one: fails.
- The API returns an error or exactly the page limit of files with more pages unread: fails.

**Done means.** One PR in `app-template` and one in `tallybin`, CI green, auto-merge on; each PR itself needs Zach's
hand, since it adds a workflow; the report lists his steps in order.

**Shared files and merge order.** After N1 in both repos.

**Report.** PR links, Zach's steps, and anything in the path list that turned out too noisy, to the main session.

**Review level:** high (security). **Task pitfall:** `pull_request_target` runs with the base repository's
permissions; a workflow on that trigger that checks out or executes pull-request code is a well-known hole. The
state review counted "no `pull_request_target`" as a good sign, so the PR body must explain why this use is safe.

### Brief N3: two more calls that are always Zach's

Small enough for the main session to do itself as a docs PR once Zach has said yes.

**Task.** Add one line to "Always Zach's" in `AGENTS.md` (the autonomy repo and `app-template`), `docs/factory.md`
("Governance"), `docs/plan.md` ("Always mine") and the standing rules of `docs/templates/session-brief.md`:

> Changing who can sign in or act as whom (the auth model, roles, owner scoping), and any destructive change to a
> database that holds real users' data. A session that needs one stops and asks the main session.

**Scope.** In: those five files and a `decisions.md` entry (Zach, with the date of his yes). Out: enforcement, which
is brief N2.

**Done means.** One docs PR per repo, markdownlint passing, auto-merge on.

**Review level:** none (docs only).

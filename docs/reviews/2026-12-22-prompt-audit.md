# Prompt audit, 2026-12-22

An audit of the instructions the lab's agents and sessions run on: text written for older models, rules that contradict
each other, and rules that no longer match the repo. Report only: no audited file was changed.

This audit did not run your code or prompts, so it has not measured what any change does on your project. Test each
change before you rely on it.

## The short version

The instructions are in good shape. Most of what reads as heavy is a safety or approval rule with a reason, and stays.
Three findings matter most:

1. **A brief the critic must drop can take the batch's only `test` place** (finding 1). It happened in the 2026-12-21
   batch: a brief with evidence 3 ranked first of four, and in a batch of four only rank 1 can be `test`. It did not
   change a verdict that day.
2. **No instruction covers the scout's one recurring kind of error** (finding 2). Four of 16 checked claims were loose or
   wrong, each because the brief left out whose figure it was, what it covered or when it ended.
3. **The scout's own page describes a model and a way of running that real runs no longer use** (finding 3).

| Group | Findings |
|---|---|
| 1. Dated prompt text | 2 (findings 4, 9) |
| 2. Stale facts and conflicts | 5 (findings 1, 3, 5, 8, 10), plus two small ones |
| 3. Tool descriptions | 1 (finding 7) |
| 4. Request settings | 1 (finding 6) |
| Missing instruction | 1 (finding 2) |

**Timing.** Queue item D16 says "The scout and critic stay as they are until Gate 1." List B below changes their
prompts, so it waits for Gate 1 unless Zach says otherwise. List A can go now.

## Scope and assumptions

- **Read at:** `autonomy` `f59ef1d`, `app-template` `f1e71a5`, both `origin/main`. Line numbers are from those commits.
- **Target models:** Opus 5.6 for the critic and build sessions, Fable 5.2 for the scout. The API fallback scout is
  still on Opus 5.5.
- **Evidence from runs:** merged briefs and their Critic sections, the calibration notes in `agents/critic.md`,
  `docs/metrics.md` and the [scout comparison](2026-12-21-scout-comparison.md). No run's raw PR body was opened.
- **History:** this checkout is a git worktree, so blame and log were skipped. The order of changes comes from the dates
  in `docs/decisions.md`.
- **Guidance:** Anthropic's live pages, linked at each claim about a model.

| Surface | Read |
|---|---|
| Scout and critic | `agents/scout.md`, `agents/critic.md`, `infra/anthropic/agents.tf`, `agent-run.yml`, `scripts/agent-run*.mjs`, `scripts/check-briefs.mjs` |
| Sessions | `docs/templates/session-brief.md`, `AGENTS.md`, `CLAUDE.md`, the `state-review` skill (three files) |
| `app-template` | `AGENTS.md`, `CLAUDE.md` |
| Global rules | The shared rules file and the Claude Code one, read only |

**Not read:** `.claude/settings.json` in either repo and `.claude/launch.json` in `app-template`. .env files, credential
files, private keys, and a coding agent's settings and MCP files are outside this audit, so a prompt or model ID kept in
one may not have been checked. The live scout tasks' prompts aren't in the repo, so they weren't checked either.

## Findings, by expected effect

### 1. A dropped brief can take the only `test` place

- **Where:** `agents/critic.md:129-131`. List B. Zach decides.
- **Text:** "any brief with risk 3 or lower goes last; the rest by evidence + willingness to pay (higher first)".
- **Why it's a problem:** the verdict rules (`:138-147`) drop a brief for risk 3 or lower **or evidence 3 or lower**, but
  the ranking sends only the first kind to the bottom. `test` also needs a place in the top third. In the 2026-12-21
  batch the florist rental log scored 3 / 5 / 9 / 8, ranked 1 of 4 and was dropped. Its Critic section says it "ranks
  first only by the batch rule". No other brief could then be `test`, whatever it scored.
- **What it didn't do:** change that day's verdicts. With the fix, rain-day reshuffle ranks first and is still a hold,
  because the scout left an open "search first" note. The glass record ranks second, still outside the top third. Gate 1
  doesn't use these ranks.
- **Replacement:** "any brief with risk 3 or lower or evidence 3 or lower goes last (both are drops, below); the rest by
  evidence + willingness to pay". `scripts/check-briefs.mjs` enforces the order, so its code, its tests and
  `docs/guards.md:158` must change in the same PR. Full patch under
  [Finding 1, if Zach accepts it](#finding-1-if-zach-accepts-it).
- **Why it's Zach's:** it changes which briefs can reach `test`. The score bars stay the same.
- **Confidence:** High that the rules disagree; Medium on effect.
- **Shows it worked:** in later batches no dropped brief ranks above a held one, and `check-briefs` passes.

### 2. The scout isn't told to say whose figure it is

- **Where:** `agents/scout.md`, after the "Read the page" rules (`:77-89`). List B. Action: add.
- **Why it's a problem:** in the [eight-claim check](2026-12-21-scout-comparison.md#claims-that-failed-the-check), all
  four failures are of one kind. A lead price was given to the wrong payer. Another member's general figure was used as
  the case's own cost. A discount that had ended had no date. A thread's first page was counted as the whole thread. The
  prompt asks for links and dates, but not for these.
- **Replacement (new bullet):** "For every figure, say what it measures, who pays or reports it, and whether it is that
  person's own case or a general estimate. Give an offer's or price's end date when the page shows one. Count a thread
  across all its pages, or say that you read only the first."
- **Note:** three of the four failures are from the Opus set and one from Fable, which real runs use. The sample is
  small and chosen by hand.
- **Confidence:** High that the gap exists; Medium that the line closes it.
- **Shows it worked:** repeat the eight-claim check on the next scout run. Critic calibration can't show it, because the
  calibration briefs are already written.

### 3. The scout's page describes the fallback, not real runs

- **Where:** `agents/scout.md:12-17`, `docs/factory.md:23` and `:26-30`. List A. Action: rewrite.
- **Text:** "Claude Opus 5.5 (`claude-opus-5-5`), effort `high`"; "Manual (`workflow_dispatch` of `agent-run.yml`)";
  "The scout and critic run when Zach dispatches `.github/workflows/agent-run.yml` by hand"; GitHub access "None".
- **Why it's a problem:** real scout runs moved to Max-plan scheduled tasks on 2026-12-18, and are pinned to Fable since
  2026-12-20 (`docs/decisions.md:600`, `:236`). Those tasks push a branch themselves. `factory.md` is the page
  that says who can do what, so "None" there is wrong about the scout runs that matter.
- **Replacement:** in patch A. It adds a paragraph above the scout's settings table and corrects the two `factory.md`
  lines. The system prompt itself isn't touched, so there is nothing to apply or calibrate.
- **Confidence:** High.
- **Shows it worked:** the next session that sets up a scout task takes the model and limits from the page, with no
  correction from the main session.
- **Also worth doing:** keep each live task's prompt in the repo. Today only the pilot's version is there, in
  `docs/proposals/2026-12-max-subscription-agents.md:316-350`.

### 4. The scout is told to use up its budget

- **Where:** `agents/scout.md:124-125` and `:142-145`. List B. Action: rewrite.
- **Text:** "spend most of it on reading sources"; "Use the budget: a run that ends with most of it unspent and thin
  briefs is a worse result than one that reads more sources."
- **Why it's a problem:** it makes spending a goal. For Fable 5.2, Anthropic says the size of a budget shown to the model
  "changes how much Claude Fable 5.2 spends", and advises testing without it
  ([prompting Fable 5.2](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2#review-instructions-written-for-earlier-models)).
  That page's test was on coding tasks. Opus 5.6 "might read more than Claude Opus 5.5, and sometimes more than the task
  needs"
  ([what's new in Opus 5.6](https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6)). The evidence
  standard is the better place to stop.
- **Replacement:** "Keep reading for a candidate until each claim meets the evidence standard or you can say what is
  missing, then stop. Unspent budget is fine; a thin brief is not." The hard limits and the time kept back for writing
  up stay as they are.
- **Confidence:** Medium. No run shows padding caused by this text, and thin briefs are the risk of cutting too far.
- **Shows it worked:** the next run reads fewer pages, or the same number, per brief, with no drop in evidence scores or
  in the eight-claim check.

### 5. The calibration rule says two things

- **Where:** `agents/critic.md:221-224`. List A. Action: rewrite.
- **Text:** "Before and after every prompt change … ships with a calibration run before the change and one after it".
- **Why it's a problem:** `docs/guards.md:19`, `docs/factory.md:115-116` and `docs/decisions.md:383-393` all say one run
  after each change until the set has ten hand-scored briefs (Zach, 2026-12-18). The old wording was left because it was
  taken for part of the critic's prompt. It isn't: Terraform sends only the text block at lines 21-212, so this can
  change with no apply.
- **Replacement:** in patch A. It copies the rule Zach already set. It also says that a critic row can't show that a scout
  change helped.
- **For this report's list B:** the task asked for a run before and after. `cal3` is the "before" for the critic if its
  prompt hasn't changed by then.
- **Confidence:** High.
- **Shows it worked:** the next prompt PR follows one rule without asking which.

### 6. The critic's effort was carried over from the old model

- **Where:** `agents/critic.md:12` and `infra/anthropic/agents.tf:40-45`. List B. Flag only, because Zach set it.
- **Text:** "High effort for both agents (Zach, 2026-12-10)."
- **Why it's a problem:** the critic moved to Opus 5.6 on 2026-12-21. Anthropic says to start at `medium` and that a level
  isn't the same amount of thinking as on Opus 5.5, so "test several on your own tasks, including `low`"
  ([prompting Opus 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6#calibrate-effort)).
  `cal3` tried only `high`.
- **Suggestion:** one calibration run at `medium`. `cal3` cost $1.16, and this one may cost less. Keep `high` unless
  `medium` matches it on verdicts, pair order and spot-checks.
- **Leave the scout at `high`:** it is the documented starting point for Fable 5.2 on the page linked in finding 4.
- **Confidence:** High that it's untested; Low on which level wins.
- **Shows it worked:** a `cal4` row next to `cal3`: 3 of 4 verdicts, 6 of 6 pairs.

### 7. `run_status` doesn't say that "no spend yet" is normal

- **Where:** `infra/anthropic/agents.tf:52`, `agents/scout.md:148`, `agents/critic.md:157-158`. List B, and Zach applies
  the Terraform. API runs only.
- **Text:** "If `run_status` fails or returns no spend, say so under "Problems with this run"".
- **Why it's a problem:** the runner returns no spend until the session reports its first cost, with a note to ask again
  (`scripts/agent-run-lib.mjs:132-142`). The prompt calls the same thing a problem, and the tool description doesn't
  mention it. Anthropic calls detailed descriptions "by far the most important factor in tool performance" and asks for
  caveats and limits in them
  ([define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)).
- **Replacement:** in patch B. The description explains the empty value and says the tool only reports. The prompts say
  to call again, and to report a problem only if it goes on.
- **Confidence:** High on the mismatch; Low on how often it happens, because no merged file records it.
- **Shows it worked:** no run lists an early empty spend as a problem.

### 8. The template's `AGENTS.md` is more than twice the advised length

- **Where:** `app-template` `AGENTS.md` (481 lines). List C: the file needs Zach's `owner-approved` label.
- **Why it's a problem:** Anthropic advises under 200 lines, since longer files "reduce adherence", and says imports don't
  cut the cost ([Claude Code memory](https://code.claude.com/docs/en/memory)). Every build session in an app loads it.
- **What to do:** slop review A1 and A2 come first and take out about 70 lines. After that, move rules that matter for
  one area (Stripe, email, end-to-end tests) into `.claude/rules/` files with `paths:`. **Codex doesn't read those**, so
  leave a one-line pointer to each in `AGENTS.md`. Keep every security and approval rule in the main file. Flag only, no
  patch: the split needs its own PR.
- **Stale line to fix now:** `:191-192` says to "count the account's Cron Triggers first (5 on Workers Free)". All five
  are in use (`docs/decisions.md:5-6`), so patch C says to ask the main session first.
- **Going stale soon:** the lines on each app's own Resend setup (`:23` and about `:462-464`) will be wrong once the
  shared mail Worker reaches the template.
- **Confidence:** High on length and the stale line; Medium that a split improves how well rules are followed.
- **Shows it worked:** fewer `/code-review` findings that cite a broken `AGENTS.md` rule.

### 9. "Spread scores across the range" pushes against the anchors

- **Where:** `agents/critic.md:58-59`. List B. Action: rewrite.
- **Text:** "Spread scores across the range: a batch where everything is 6–8 is a sign you are not discriminating."
- **Why it's a problem:** scores are measured against written anchors, and the `test` bars are fixed numbers. Moving a
  score to widen a batch can push a brief over or under a bar. Real scores already run from 2 to 9, so the push isn't
  needed.
- **Replacement:** "Score each brief on its own against the anchors: don't move a score to spread the batch out or to
  separate two briefs."
- **Confidence:** Medium. No score was traced to this line.
- **Shows it worked:** calibration differences from Zach's scores get no larger, and the pair order holds.

### 10. The main session has two names

- **Where:** `docs/templates/session-brief.md:59` and `:72` (list A); `app-template` `AGENTS.md:361` (list C).
- **Text:** "send to the Autoshed main session"; "asks the Autoshed main session".
- **Why it's a problem:** the global rules and the `state-review` skill say "Autonomy main session", and so does line 441
  of the same `app-template` file. A session that looks for the wrong name may not find it.
- **Replacement:** "Autonomy main session" in all three.
- **Confidence:** High.
- **Shows it worked:** no build session reports that it couldn't find the main session.

### Two small stale lines (list A)

- `.claude/skills/state-review/dimensions.md:69-70` asks whether "Gate 1 (Jan 15)" is still tied to the calendar. Gate 1
  has been an event since 2026-12-19 (`docs/plan.md:20`). High.
- `infra/anthropic/agents.tf:41` says the critic is on Opus 5.6 "for calibration run cal3". `cal3` passed and the model
  stayed. High.

## Who can make each change

### List A: the main session, now

Findings 3, 5 and 10 (the brief template) and the two small lines. No prompt text changes, and nothing needs a Terraform
apply. The `agents.tf` edit is to a comment.

### List B: scout and critic changes, with a calibration run

Findings 1, 2, 4, 6, 7 and 9. They wait for Gate 1 (D16) or Zach's OK.

- **Merging a scout prompt change puts it live.** The Max-plan tasks read the prompt from `agents/scout.md`, so no
  Terraform apply stands in between. The critic changes only when Zach applies.
- **Change one thing per run.** Suggested order: finding 6 alone, then 9 and 7 together, then 1. Findings 2 and 4 go with
  a real scout run and the eight-claim check.
- **The calibration set is small:** four hand-scored verdicts, and Counterlot is the one that differs every time. Five
  more hand-scored briefs (queue E4) would make every result here easier to trust.

### List C: Zach's

- **`app-template` `AGENTS.md`** (label): patch C and the split in finding 8.
- **Global rules files:** nothing worth a patch. Any edit there affects every project. Two notes:
  - The shared file says a project's rules win "where the two differ". Claude Code's memory page says a user rule and a
    project rule that conflict aren't ranked, and Claude "may follow either one". Keep the two consistent rather than
    relying on that line. No live conflict was found.
  - The session-limit rule carries the history of its earlier values. The current number is enough.
- **Sign-in, permission and settings files:** no findings, and they weren't read.

## Left alone, though it reads as heavy

These are security, approval or evidence rules with a reason behind them. None should be shortened to save words.

- **Scout and critic:** the untrusted-text rules, no accounts and no contact with anyone, no Reddit, the legal and safety
  filters, the critic's score bars, the hard session budget and the pause switch.
- **Brief template:** secrets, what is always Zach's, where security findings go, full checks before a PR, and not
  overriding another agent's objection.
- **`app-template`:** secrets, live keys, trademarks, sign-in and users' data, deny rules, owner-only files and the
  end-to-end test rules.
- **`autonomy` `AGENTS.md`:** all of it, including the legal gate and the spoken-name check. At 40 lines it is fine.
- **`state-review` skill:** its eight numbered rules.
- **Global files:** the secrets and server rules.

Also not proposed: adding Anthropic's Opus 5.6 prompt snippets to `AGENTS.md` or the brief. Its
[Opus 5.6 page](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6) says
they are for API applications and that Claude Code doesn't need them. Rules repeated across `AGENTS.md`, `factory.md`,
`plan.md` and the brief stay too: Zach already declined merging them (slop review).

## Questions for Zach

1. Should a brief that must be dropped for weak evidence rank last, like one dropped for risk (finding 1)?
2. May any list B change land before Gate 1?
3. Is one calibration run of the critic at `medium` effort worth about a dollar (finding 6)?
4. Who builds in the critic's ease anchors ("A day or less.", `agents/critic.md:98-99`): a person or an agent? The critic
   has scored ease 1.00 to 1.25 below Zach in all three calibration runs, on both models.
5. Should the live scout tasks' prompts be kept in the repo (finding 3)?

## Not verified

- No replacement was tried on a model. The patches were checked with `git apply --check` against the commits above, and
  the edited Markdown passed the repo's lint. The tests in the finding 1 patch were not run.
- Whether the live scout tasks still match the pilot's prompt.
- Whether the CI-key exception in `AGENTS.md:23-24` is still needed.

## Next steps outside this audit

- `/claude-api harness-audit` for the runner's loop code (`scripts/agent-run*.mjs`). Anthropic says Opus 5.6 makes more
  tool calls in one response, so check that `run_status` handles that.
- `/claude-api build-eval` for the scout, which has no eval of its own.

## Proposed patches

None is applied. Patches A, B and 1 are against `autonomy` `f59ef1d` and also apply one after another in that order.
Patch C is against `app-template` `f1e71a5`. On Windows, use `git apply --ignore-whitespace`.

### Patch A: main session

```diff
diff --git a/.claude/skills/state-review/dimensions.md b/.claude/skills/state-review/dimensions.md
index ad80260..275f88c 100644
--- a/.claude/skills/state-review/dimensions.md
+++ b/.claude/skills/state-review/dimensions.md
@@ -68,4 +68,4 @@ Agents, apps, infra and the template.
 
-- Against `plan.md`: the phase, each gate's date and its wording, the days left. Is Gate 1 (Jan 15) still dated by
-  calendar or by an event, and can it be passed with what is running?
+- Against `plan.md`: the phase, each gate's date and its wording, the days left. Is Gate 1 still tied to
+  its event (three tests read), what is its earliest date now, and can it be passed with what is running?
 - Against `metrics.md`: buyers contacted, replies, tests read, since the last state review.
diff --git a/agents/critic.md b/agents/critic.md
index 0ae6b61..c8e9abf 100644
--- a/agents/critic.md
+++ b/agents/critic.md
@@ -220,6 +220,6 @@ real results.
 
-**Before and after every prompt change** (harness review change 4, Zach, 2026-12-08). Any change to `scout.md` or
-`critic.md`, including one from a prompt audit, ships with a calibration run before the change and one after it,
-each recorded as a row in "Calibration runs" below. A scout change needs the critic rows too: scouts write what the
-critic scores. This starts with the first change made after the critic can run; until then there is nothing to run.
+**After every prompt change** (Zach, 2026-12-18; before and after once the set has ten hand-scored briefs). Any change to
+the system prompt in `scout.md` or `critic.md`, including one from a prompt audit, ships with a calibration run after
+it, recorded as a row in "Calibration runs" below and compared with the row above it. A scout change needs the critic
+row too, but that row can't show the scout got better: the set's briefs are already written.
 To run one, dispatch `agent-run.yml` with `agent: critic` and calibration on (`README.md`, "Running an agent"): it
diff --git a/agents/scout.md b/agents/scout.md
index ba85812..b5b96fa 100644
--- a/agents/scout.md
+++ b/agents/scout.md
@@ -8,2 +8,7 @@ an agent"). Decided and dated in `docs/decisions.md`.
 
+The table is the API agent's (`agent-run.yml`), kept as the fallback. Real scout runs are Claude Code scheduled tasks on
+the Max plan, one per niche, which Zach starts with Run now (Zach, 2026-12-18), pinned to `claude-fable-5-2` (Zach,
+2026-12-20). Each reads the system prompt below through a task prompt whose differences win: no `run_status` and no
+dollar budget; at most 12 candidates screened, 5 researched and 3 written up; 120 minutes; its own branch and PR.
+
 | Setting | Value |
diff --git a/docs/factory.md b/docs/factory.md
index 5f1bba2..0686976 100644
--- a/docs/factory.md
+++ b/docs/factory.md
@@ -22,10 +22,11 @@ there instead of keeping their own lists.
 | **App-template orchestrator** | Its own session in `~/projects/app-template` | Template changes and their build sessions | Same |
-| **Scout agent** | [`agents/scout.md`](../agents/scout.md) | Researches one niche, files 0–3 briefs | None (Phase 1 design: no GitHub credential) |
+| **Scout agent** | [`agents/scout.md`](../agents/scout.md) | Researches one niche, files 0–3 briefs | Real runs push their own branch through Claude Code's GitHub access; the API fallback has none |
 | **Critic agent** | [`agents/critic.md`](../agents/critic.md) | Scores, ranks and gives verdicts on a batch of briefs | None |
 
-The scout and critic run when Zach dispatches `.github/workflows/agent-run.yml` by hand. They first ran on
-2026-12-14: the critic's calibration run `cal1` and two scout pilots, `pilot1` and `pilot2` (`decisions.md`). How to
-run them is in [`agents/README.md`](../agents/README.md); the wiring was decided on 2026-12-10 from the
-[Phase 1 readiness memo](archive/phase1-readiness-2026-12.md), now archived. Builder and ops agents are Phase 2 and 3
-and aren't drafted.
+The critic runs when Zach dispatches `.github/workflows/agent-run.yml` by hand. The scout runs as a Claude Code scheduled
+task on the Max plan, one per niche, which Zach starts with Run now; the workflow's scout is the fallback (Zach,
+2026-12-18). Both first ran on 2026-12-14: the critic's calibration run `cal1` and two scout pilots, `pilot1` and
+`pilot2` (`decisions.md`). How to run them is in [`agents/README.md`](../agents/README.md); the wiring was
+decided on 2026-12-10 from the [Phase 1 readiness memo](archive/phase1-readiness-2026-12.md), now archived. Builder
+and ops agents are Phase 2 and 3 and aren't drafted.
 
diff --git a/docs/templates/session-brief.md b/docs/templates/session-brief.md
index 473dd77..2eb3199 100644
--- a/docs/templates/session-brief.md
+++ b/docs/templates/session-brief.md
@@ -58,3 +58,3 @@ a check script). For research: the verdict and where it's written.>
 
-**Report:** send to the Autoshed main session, in this order:
+**Report:** send to the Autonomy main session, in this order:
 
@@ -71,3 +71,3 @@ a check script). For research: the verdict and where it's written.>
 
-- **Input from Zach** goes through the Autoshed main session. If you need a decision, data or an action from him,
+- **Input from Zach** goes through the Autonomy main session. If you need a decision, data or an action from him,
   message the main session and wait. Don't ask Zach directly.
diff --git a/infra/anthropic/agents.tf b/infra/anthropic/agents.tf
index 4c69267..8f229cb 100644
--- a/infra/anthropic/agents.tf
+++ b/infra/anthropic/agents.tf
@@ -40,3 +40,4 @@ locals {
   # High effort for both agents (Zach, 2026-12-10). Both models default to medium, so it is set.
-  # The scout stays on Opus 5.5; the critic is on Opus 5.6 for calibration run cal3 (Zach, 2026-12-21).
+  # The critic is on Opus 5.6 (Zach, 2026-12-21), kept after calibration run cal3. This scout is the API fallback and
+  # stays on Opus 5.5; real scout runs are Max-plan tasks on Fable (docs/decisions.md, 2026-12-18 and 2026-12-20).
   agent_models = {
```

### Patch B: scout and critic

```diff
diff --git a/agents/critic.md b/agents/critic.md
index 0ae6b61..5e9bc11 100644
--- a/agents/critic.md
+++ b/agents/critic.md
@@ -57,4 +57,4 @@ brief's Critic section is already filled in (by a person or an earlier run), ski
 Score what the brief shows, not what you believe about the market. Use the anchors, in whole numbers; when a brief
-sits between two rows, pick the nearer row's boundary number. Spread scores across the range: a batch where everything is 6–8 is a sign you are not
-discriminating.
+sits between two rows, pick the nearer row's boundary number. Score each brief on its own against the anchors: don't
+move a score to spread the batch out or to separate two briefs.
 
@@ -156,4 +156,5 @@ briefs and the PR body: the session budget stops the run when the spend reaches
 wall-clock limit, and files not yet in your output folder then are not filed. If the budget can't cover the whole
-batch, score fewer briefs fully rather than all of them thinly, and list the unscored ones as skipped. If
-`run_status` fails or returns no spend, say so under "Problems with this run" and work to the wall-clock limit.
+batch, score fewer briefs fully rather than all of them thinly, and list the unscored ones as skipped. `run_status`
+returns no spend until the session reports its first cost: carry on and call it again after your next step. If it
+fails, or later calls still return no spend, say so under "Problems with this run" and work to the wall-clock limit.
 
diff --git a/agents/scout.md b/agents/scout.md
index ba85812..62bafdc 100644
--- a/agents/scout.md
+++ b/agents/scout.md
@@ -77,2 +77,5 @@ lawful, that a name is clear or that overlap doesn't matter; say what you found
   shows. Also state, once, the date you read the pages ("All pages were read on YYYY-MM-DD").
+- For every figure, say what it measures, who pays or reports it, and whether it is that person's own case or a general
+  estimate. Give an offer's or price's end date when the page shows one. Count a thread across all its pages, or say
+  that you read only the first.
 - Quote short and link when someone describes the problem. Keep quotes under about 15 words. No usernames, profile
@@ -123,6 +126,6 @@ has any of these, and shows them in the PR body as plain text.
 
-Screen widely enough that the briefs you write are the best you found within the budget, and spend most of it on
-reading sources for the strongest candidates. Write up at most 3, only those that clear the evidence standard
-(Zach reviews every one; fewer is fine). Keep a one-line note per screened candidate (the problem, who has it, and
-the first filter it fails, if any) and list them all in the PR body, so Zach can see what was passed over.
+Screen widely first, then put most of the run into reading sources for the strongest candidates. Write up at most
+3, only those that clear the evidence standard (Zach reviews every one; fewer is fine). Keep a one-line note per
+screened candidate (the problem, who has it, and the first filter it fails, if any) and list them all in the PR body,
+so Zach can see what was passed over.
 
@@ -142,4 +145,5 @@ the first filter it fails, if any) and list them all in the PR body, so Zach can
 Your task message gives the run's start time, a wall-clock limit and a cost budget in USD. Call the `run_status`
-tool for the spend and elapsed time so far; check them between candidates, not from memory. Use the budget: a run
-that ends with most of it unspent and thin briefs is a worse result than one that reads more sources. Leave enough of
+tool for the spend and elapsed time so far; check them between candidates, not from memory. Keep reading for a
+candidate until each claim meets the evidence standard or you can say what is missing, then stop. Unspent budget is
+fine; a thin brief is not. Leave enough of
 the budget and time to write up what you have verified and write the PR body; finished, verified briefs come before
@@ -147,4 +151,5 @@ more screening. The session budget stops the run when the spend reaches it, and
 wall-clock limit, whatever you do. Files not yet in your output folder then are not filed: don't let it get there.
-If `run_status` fails or returns no spend, say so under "Problems with this run", work to the wall-clock limit, and
-stop at the 3-brief cap. List what was left unresearched in the PR body.
+`run_status` returns no spend until the session reports its first cost: carry on and call it again after your next step.
+If it fails, or later calls still return no spend, say so under "Problems with this run", work to the wall-clock limit,
+and stop at the 3-brief cap. List what was left unresearched in the PR body.
 
diff --git a/infra/anthropic/agents.tf b/infra/anthropic/agents.tf
index 4c69267..a5b7850 100644
--- a/infra/anthropic/agents.tf
+++ b/infra/anthropic/agents.tf
@@ -51,3 +51,3 @@ locals {
       name        = "run_status"
-      description = "Returns this run's spend and elapsed time so far, read from the session's own usage: {spent_usd, budget_usd, elapsed_minutes, limit_minutes}. Read-only. Call it between candidates or briefs instead of estimating."
+      description = "Returns this run's spend and elapsed time so far, read from the session's own usage: {spent_usd, budget_usd, elapsed_minutes, limit_minutes}, plus a note when there is no spend yet. spent_usd is null until the session reports its first cost: carry on and call again after your next step. It only reports: the platform stops the run at budget_usd and the run workflow stops it at limit_minutes, whether or not you call it. Read-only, takes no input. Call it between candidates or briefs instead of estimating."
       input_schema = jsonencode({
```

### Finding 1, if Zach accepts it

```diff
diff --git a/agents/critic.md b/agents/critic.md
index 0ae6b61..e16db19 100644
--- a/agents/critic.md
+++ b/agents/critic.md
@@ -128,5 +128,6 @@ issue scores no higher than 4 and gets noted for the scout.
 
-Rank the batch from best to worst by this order: any brief with risk 3 or lower goes last; the rest by evidence +
-willingness to pay (higher first); ties broken by ease, then risk. Give each brief a distinct rank; if two are truly
-level, break the tie by the one that is cheaper to test and say so.
+Rank the batch from best to worst by this order: any brief with risk 3 or lower or evidence
+3 or lower goes last (both are drops, below); the rest by evidence + willingness to pay (higher first); ties broken by
+ease, then risk. Give each brief a distinct rank; if two are truly level, break the tie by the one that is cheaper to
+test and say so.
 
diff --git a/docs/guards.md b/docs/guards.md
index 6a4fa6a..f141645 100644
--- a/docs/guards.md
+++ b/docs/guards.md
@@ -157,4 +157,4 @@ or not, with the base.
   ranks are distinct, each says "of N" for the batch size, and they follow the ranking rules in `agents/critic.md`
-  (risk 3 or lower last, then evidence + willingness to pay, then ease, then risk; level briefs in either order). A
-  test verdict meets every bar, with "top third" read as rank floor(N/3) or better, at least rank 1. A brief with
+  (risk or evidence 3 or lower last, then evidence + willingness to pay, then ease, then risk; level briefs in either
+  order). A test verdict meets every bar, with "top third" read as rank floor(N/3) or better, at least rank 1. A brief with
   risk or evidence 3 or lower is a drop. The critic's judgment calls (the cheaper-to-test tie-break, the "one more
diff --git a/scripts/check-briefs.mjs b/scripts/check-briefs.mjs
index 698350b..da64ad7 100644
--- a/scripts/check-briefs.mjs
+++ b/scripts/check-briefs.mjs
@@ -271,3 +271,3 @@ export function checkBrief(file, text) {
 export function rankOrder(a, b) {
-  const last = (s) => (s.risk <= 3 ? 1 : 0);
+  const last = (s) => (s.risk <= 3 || s.evidence <= 3 ? 1 : 0);
   return last(a) - last(b)
diff --git a/scripts/check-briefs.test.mjs b/scripts/check-briefs.test.mjs
index 23a0d2c..32529f2 100644
--- a/scripts/check-briefs.test.mjs
+++ b/scripts/check-briefs.test.mjs
@@ -243,4 +243,5 @@ const sc = (evidence, wtp, ease, risk, verdict, rank, of) => ({ evidence, wtp, e
 
-test("rank order: risk 3 or lower last, then evidence + willingness to pay, then ease, then risk", () => {
-  assert.ok(rankOrder(sc(2, 2, 5, 6), sc(9, 9, 9, 3)) < 0);
+test("rank order: risk or evidence 3 or lower last, then evidence + willingness to pay, then ease, then risk", () => {
+  assert.ok(rankOrder(sc(4, 2, 5, 6), sc(9, 9, 9, 3)) < 0);
+  assert.ok(rankOrder(sc(5, 3, 7, 6), sc(3, 5, 9, 8)) < 0);
   assert.ok(rankOrder(sc(5, 4, 1, 6), sc(4, 4, 9, 9)) < 0);
@@ -270,3 +271,3 @@ test("wrong order, shared ranks, wrong totals and verdicts that break the bars a
   assert.match(a, /above b \(2\), but the ranking rules put it below/);
-  assert.match(a, /above c \(2\)/);
+  assert.doesNotMatch(a, /above c/);
   assert.match(a, /misses the bar: evidence \+ willingness to pay at least 8$/m);
```

### Patch C: `app-template`, needs Zach's label

```diff
diff --git a/AGENTS.md b/AGENTS.md
index 49ad1e3..89d136f 100644
--- a/AGENTS.md
+++ b/AGENTS.md
@@ -191,3 +191,4 @@ uses `ring-ring` (not `ring-ring/50`) so it stays visible.
   (Zach), then `npm run typegen`. One Cron Trigger is on (`0 8 * * *`, the daily summary): add an app's jobs to
-  `app/lib/jobs.server.ts`, and count the account's Cron Triggers first (5 on Workers Free).
+  `app/lib/jobs.server.ts`. The account's 5 Workers Free slots were all in use on 2026-12-21, so ask the main session
+  before adding a schedule.
 - Two optional secrets are not in `secrets.required`, on purpose (Wrangler refuses to deploy while a required secret is
@@ -360,3 +361,3 @@ No retries are configured: a test that fails once has failed. On failure the tra
   destructive change to a database that holds real users' data are Zach's calls. A session that needs one stops and
-  asks the Autoshed main session. (Zach, 2026-12-20)
+  asks the Autonomy main session. (Zach, 2026-12-20)
 - **Deny rules**: `.claude/settings.json` stops Claude Code from reading `.env*` and `.dev.vars*` (not the `.example`
```

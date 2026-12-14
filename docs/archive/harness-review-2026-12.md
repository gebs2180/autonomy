# Harness review: "Unhobbling agent harnesses" against our workflow (2026-12)

> **Archived 2026-12-14** (moved from `docs/research/`): changes 1–5 approved and applied on 2026-12-08
> (`docs/decisions.md`).

Asked for by Zach on 2026-12-08 through the Autonomy main session. Nothing here is applied: every change below is a
proposal, and Zach picks which ones happen. No CLAUDE.md, agent prompt, setting or hook was edited for this report.

## The post

"Unhobbling agent harnesses", Lance Martin, claude.dev blog, published 2026-12-08
(https://claude.dev/blog/unhobbling-agent-harnesses/), read in full on 2026-12-08. Its lede:
"Harnesses need to balance adding structure with getting out of Claude's way."

In short: structure that patched an older model's weakness becomes cost without benefit once the model no longer has
that weakness. The post groups the anti-patterns into three families and backs each with a toy support-desk benchmark:

1. **Patching gaps the model no longer has:** "double-check your work" rituals, reviewer steps after every stage or
   tool call, and forced think-out-loud scaffolds.
2. **Telling the model how to solve the problem:** fixed step-by-step processes, narrow single-purpose tools, and
   mandatory delegation to predefined specialist roles.
3. **Hiding or distorting resource signals:** budgets too small for the model, no sense of elapsed time, and emphasis
   words (all-caps "must" and the like) in place of the effort setting.

Its guidance: one completion check on finished work against clear criteria, with failures sent back and retries
capped; give the goal, the reasons and the completion criteria, and prescribe steps only where order or completeness
matters; prefer general tools, but keep narrow ones that enforce a boundary; say when delegation is worth it instead of
mandating it; show real time and token limits and keep hard limits as backstops; raise effort before adding
instructions. For unattended runs, give the agent a way to report problems with its task or environment. It names
audit commands (`/doctor prompt-audit` in Claude Code, `/claude-api prompt-audit` and `harness-audit` for custom
harnesses) and says to measure score and cost before and after any change, since its own numbers come from planted
anti-patterns and may not transfer.

**Caveat on the evidence.** Every percentage in the post comes from Anthropic's own toy benchmark, which the post
says is illustrative. None of it was measured on our setup. That is why change 4 (a way to measure) ranks high.

## How our workflow differs from the post's target

The post is written for harnesses that run an agent toward a goal with little supervision. Ours is human-gated on
purpose (`CLAUDE.md` rule 1, `docs/plan.md` "Phases and gates" and "Always mine"). Two kinds of structure in our setup
look like the post's anti-patterns but are not:

- **Gates and approvals are not scaffolding.** The main-session relay, Zach's PR reviews of scout and critic runs, and
  "flag, don't decide" exist so a person decides money, legal, accounts and which ideas get built. The post itself
  says to keep required approvals. None of the changes below removes one.
- **Boundaries are not narrow tools.** The scout and critic tool lists (`agents/scout.md` Settings, `agents/critic.md`
  Settings) are a security boundary for agents that read the open web unattended. The post keeps narrow tools that
  enforce a boundary.

Each change below says which gate, if any, it touches.

## Ranked changes

Best first, by value for the cost. Phase notes refer to `CLAUDE.md` rule 1, "don't build automation for a later phase
early". Gate 0 passed on 2026-12-06, so Phase 1 (scouts and critic, run by hand) is the current phase.

### 1. Give the scout and critic real spend and time signals, and size the budget from a measured run

- **The post:** hidden or distorted resource signals hurt. A budget that is too small, shown as a countdown, made the
  model write hand-off notes instead of finishing; real time and token limits should be visible, with hard limits
  kept as a backstop.
- **Today:** `agents/scout.md` "Budget" (lines 120–125) tells the scout to "track what you have spent as best you
  can" and to wrap up at about 80%. Nothing in the planned harness shows it its spend, so it would be guessing. The
  budget itself is `$TBD` (`agents/scout.md` line 14, `agents/critic.md` line 14, `agents/README.md` "Left for the
  Terraform step" item 2). The hard backstops already exist: workspace spend limits and prepaid credits with
  auto-reload off (`docs/plan.md` Gate 0 checklist).
- **Change:**
  - In the run workflow that `agents/README.md` item 5 plans, put the run's start time, a wall-clock limit and the
    spend so far into the task message, or give the agent a read-only "run status" tool that returns spend and
    elapsed time. Which one the `anthropic_beta_agent` resources can express is unchecked; add that question to item 3.
  - Replace the scout's "track as best you can" sentence with: "Your task message (or the run-status tool) shows
    spend and elapsed time. Finish the briefs you have verified before the budget ends; the workspace limit stops the
    run at 100% regardless." Same idea for the critic's budget row.
  - Set the `$TBD` numbers from one measured pilot run each, not a guess: run the scout once with a generous cap,
    record its actual spend in `docs/metrics.md`, and set the budget at about 1.5 times that. Record the pick in
    `docs/decisions.md`.
- **Cost:** small. A paragraph in each prompt, one more field in the workflow, one pilot run each (a few dollars).
- **Risk:** low. The workspace limit and prepaid credits still cap spend if the signal is wrong.
- **Gate and phase:** touches no gate; budgets stay Zach's call. Phase 1 work, needed before the first agent run, so
  not blocked.

### 2. Add a "Problems with this run" section to scout and critic PRs

- **The post:** for unattended runs, give the agent a way to report problems with its task or environment (a missing
  file, a bad credential, a tool that silently fails), and use those reports as evidence when tuning the harness.
- **Today:** the scout's PR body lists screened candidates, unsure filters and spend (`agents/scout.md` "The pull
  request"); briefs list "found, not read" pages. The critic's PR body lists failed spot-checks. Neither has a place
  for a broken environment: a missing `docs/scout-brief.md`, a failing `gh`, a fetch tool that returns empty pages, an
  unclear task message. Today such a run would either stop silently or work around it.
- **Change:** add to both prompts' "The pull request" section: "End the body with `## Problems with this run`: anything
  wrong with your task, files, tools or access (missing file, failed command, a tool returning nothing, an unclear
  instruction), what you did instead, and what you could not do. Write `None` if nothing went wrong. Don't work around
  a broken tool by another route." Collect these sections in `docs/metrics.md` or a short log, and read them before
  changing a prompt. If a run can't open a PR at all, the workflow's own log is the fallback.
- **Cost:** a few lines per prompt.
- **Risk:** very low. It adds output, not permissions. The "don't work around" line keeps the Reddit rule's spirit
  (`docs/scout-brief.md` "Sources scouts can't read").
- **Gate and phase:** no gate. Phase 1.

### 3. One deterministic completion check for briefs and critic edits, with a retry cap

- **The post:** check the finished work once, against clear completion criteria; send specific failures back; cap
  retries; drop intermediate review steps.
- **Today:** the completion criteria are prose in `docs/scout-brief.md` and the prompts. `agents/README.md` item 8
  proposes a `briefs/` CI check but leaves it undrafted. The critic spends model time on mechanical checks: the
  revenue table's arithmetic (`agents/critic.md` "What you do" step 2). Zach's PR review is the only other check.
- **Change:** write `scripts/check-briefs.mjs` (plain Node, read-only, same style as `scripts/check-repo.mjs`) and run
  it in this repo's CI on PRs that touch `briefs/`. It checks what a script can: front matter fields and `id` matching
  the file name; `status: new` on new files; at least three rows in the Evidence table with a URL and a date or "date
  not shown"; the New entrants block present with at least one place searched; the Revenue potential arithmetic; and
  on critic PRs, that only Critic sections changed and scores are whole numbers from 1 to 10 with a verdict from the
  allowed three. In the run workflow, a failing check sends its output back to the agent once; a second failure opens
  the PR anyway, marked as failing, for Zach. Then remove the arithmetic check from the critic's prompt, since the
  script does it.
- **Cost:** medium. About a day of build-session work, plus a markdown parser for tables.
- **Risk:** low. A check that is too strict blocks a good brief; keep the first version to fields that are clearly
  right or wrong, and leave judgment (independence of sources, quality of evidence) to the critic and Zach.
- **Gate and phase:** no gate; Zach still merges every scout and critic PR (`agents/README.md` "What stays human").
  This is the item 8 already planned for Phase 1. The retry loop belongs to the run workflow, which is Phase 1 work
  too. It fits the "move judgment into deterministic checks" list Zach chose on 2026-12-08 (`docs/guards.md`).

### 4. A scripted critic calibration run, used before and after any prompt change

- **The post:** run your own evals before and after a harness change and compare score and cost; the benchmark
  figures may not transfer.
- **Today:** the calibration set is four hand-scored briefs (the 2026-12-04 example and the three 2026-12-06 blind-run
  briefs, `agents/critic.md` "Calibration"). The comparison is done by hand, and `agents/README.md` item 7 asks for it
  after any prompt change. There is no cost figure for a critic run, and the scout has no eval at all.
- **Change:** add `scripts/critic-calibration.mjs`. It reads Zach's scores from the four briefs' "Hand-scored by Zach"
  sections and the critic's scores from a critic run's output (the PR's edited briefs or the PR body table), and
  prints the per-score difference, verdict agreement, rank agreement and the run's spend. Store each comparison as a
  dated row under "Calibration" in `agents/critic.md`. Add the organizer brief and every brief Zach scores by hand
  later. Rule for prompt changes (wording for `agents/README.md` item 7): "Any change to `scout.md` or `critic.md`,
  including one from a prompt audit, ships with a calibration row before and after."
- **Cost:** medium. Half a day for the script; each calibration run costs one critic run.
- **Risk:** four briefs is a small set, so differences of one point are noise. Say so in the script's output.
- **Gate and phase:** protects Gate 1 (Jan 15), which compares the critic's picks with results; the rubric changes
  only by a decision (`agents/README.md` "What stays human"). Phase 1, not blocked.

### 5. Run a prompt audit on the agent prompts and the CLAUDE.md files, report only

- **The post:** names `/doctor prompt-audit` for CLAUDE.md files and skills, and `/claude-api prompt-audit` and
  `harness-audit` for custom harnesses, and says to measure before and after applying their advice.
- **Today:** nothing like it has run. A quick search for emphasis words found none in `agents/*.md`, the global
  `CLAUDE.md` or the three sibling CLAUDE.md files, so the cheapest anti-pattern is already absent. The prompts have
  not been checked for the others (outdated rules, fixed process steps).
- **Change:** one read-only session, Sonnet, runs `/doctor prompt-audit` over the global `CLAUDE.md` and each
  project's `CLAUDE.md`, and `/claude-api prompt-audit` over `agents/scout.md` and `agents/critic.md`, and writes the
  findings to `docs/research/prompt-audit-<date>.md`. Zach picks; agent-prompt changes go through change 4's
  calibration run first. The commands exist as the post describes them only on a current CLI; this report did not
  run them, so the session's first step is to check they exist. Rawmark, Combpatible and Trailmark get the same
  audit only if their main sessions ask.
- **Cost:** small. One session, one report.
- **Risk:** low as a report. The risk is in applying it blind: an audit may propose deleting a rule that exists for a
  human-gate reason. The report must mark each finding "gate rule, keep" or "candidate".
- **Gate and phase:** none.

### 6. Write each brief's "done when" as commands that pass or fail

- **The post:** give the goal, the reasons and the completion criteria; check finished work against those criteria.
- **Today:** build briefs name files, "done when", shared files, merge order, Known pitfalls and the `/code-review`
  line (global `CLAUDE.md` "Sessions"). That is already the post's recommended shape. The "done when" is usually
  prose, so the main session checks it by reading the report.
- **Change:** add to the global `CLAUDE.md` "Sessions" bullet on briefs: "Write 'done when' as checks someone can run
  (a test command, `npx.cmd markdownlint-cli2 <file>`, `node scripts/check-repo.mjs <repo>`, a URL that returns 200),
  plus any judgment left for Zach, named as such." The session's report then pastes each check's result.
- **Cost:** none beyond wording.
- **Risk:** some work (copy, design) has no command; the "named as such" clause covers it.
- **Gate and phase:** none.

### 7. Set effort per agent and per session, and raise it before adding instructions

- **The post:** the effort setting replaced emphasis words and scripted reasoning; if work looks shallow, raise effort
  before adding instructions.
- **Today:** the global `CLAUDE.md` says to pick the model when a session starts, and Rawmark's `CLAUDE.md` says which
  model for which work. Nothing says which effort. The agent settings tables have a Model row (`_to be chosen_`) and
  no Effort row.
- **Change:** add an Effort row to the Settings tables in `agents/scout.md` and `agents/critic.md`, filled in when the
  model is chosen (`agents/README.md` item 3). Add to the global "Pick the model" bullet: "Pick effort at the same
  time. When a session's or agent's work looks shallow, raise effort before adding a rule."
- **Cost:** none in wording. Higher effort raises spend per run; change 1's measured budget absorbs it.
- **Risk:** low.
- **Gate and phase:** none. Phase 1 wiring.

### 8. Retire the home-folder pitfall once the environment variable makes it impossible

- **The post:** remove outdated rules; for rules kept, say when they apply and why.
- **Today:** the `git rev-parse --show-toplevel` pitfall sits in this repo's `CLAUDE.md` "Known pitfalls" and is
  copied into every brief (this session's included). `docs/guards.md` explains the pre-commit hook can't catch it and
  proposes setting `GIT_CEILING_DIRECTORIES` to `C:\Users\chief` and deleting the empty `C:\Users\chief\.git`, both
  Zach's call.
- **Change:** if Zach applies those two, replace the pitfall with one line saying the variable is set and what it
  prevents, and drop it from briefs. Until then, keep it as is.
- **Cost:** none.
- **Risk:** low once the variable is set; the variable is per user, so a new Windows account would need it again.
- **Gate and phase:** none; the environment change is Zach's, as `docs/guards.md` says.

### 9. Brief the scout on the goal and the budget instead of fixed screening counts (after change 4)

- **The post:** prescribe steps only where order or completeness matters; fixed processes cap a stronger model.
- **Today:** `agents/scout.md` "How many to screen and write up" (lines 101–108) fixes 12 screened, 5 researched,
  at most 3 written up.
- **Change:** keep "at most 3 written up" (it bounds Zach's review time) and the "list every screened candidate"
  requirement (completeness). Replace the 12 and 5 with: "Screen widely enough that the written briefs are the best
  you found within the budget; spend most of it on reading sources for the strongest candidates." Try it only after
  change 1 (the agent can see its budget) and change 4 (a scout eval exists, at least: number of briefs that pass
  `check-briefs`, critic scores, spend).
- **Cost:** small wording; the eval is the real cost.
- **Risk:** medium. Without counts, a run may spend the whole budget screening. That is why it waits for changes 1
  and 4.
- **Gate and phase:** touches no gate, but changes inputs to Gate 1, so do it before the Gate 1 comparison window or
  record it in `docs/decisions.md` as a break in the series.

### 10. Hand build sessions what the main session already knows

- **The post:** mandatory delegation cost the most in its benchmark (about 55% more per ticket) because the
  specialist repeated lookups the main agent had already made; divide work by the context each part needs.
- **Today:** "Build work goes to its own session" is mandatory by rule (global `CLAUDE.md` "Sessions"), for good
  reasons: Zach's main sessions stay short, and five heavy sessions run at once. Briefs do not have a set place for
  findings, so a session may re-read files the main session has just read (this review re-read the plan, decisions
  and agent prompts the main session already knew).
- **Change:** add "what's already known" to the list of what a build brief names: facts found, files already read and
  what they say, and decisions already made, with paths. Keep the rule that build work goes to its own session; the
  existing "quick fixes" exception already says when delegation isn't worth it.
- **Cost:** a slightly longer brief.
- **Risk:** a stale "already known" line can mislead; the brief should date it.
- **Gate and phase:** none. The relay stays as it is.

## Considered and rejected

| Idea from the post | Why not here |
|---|---|
| Remove emphasis words | None found in `agents/*.md`, the global `CLAUDE.md` or the sibling CLAUDE.md files. Nothing to do. |
| Remove think-out-loud scaffolds | None in the prompts. The critic's "one short line saying why" is output for Zach, not scaffolding. |
| Drop "double-check" rituals | The critic's source spot-checks verify another agent's work, not its own, and they caught real failures: the 2026-12-06 batch had snippet claims not on the live pages (`agents/scout.md` evidence standard). Keep. |
| Drop `/code-review` before commits | It is a single check on the finished diff, which is what the post recommends, scaled by risk already (medium, high for money and auth, skipped for docs). |
| Merge scout and critic into one agent | Gate 1 measures the critic's picks against results; a judge separate from the author is the point. The post's warning is about roles that duplicate context, which these don't: the critic has no web search. |
| General tools for the agents (shell, SQL, broader web access) | The narrow tool lists are a boundary for agents reading untrusted web pages unattended. Widening them would touch the Phase 2 autonomy gate (Gate 2). The post itself keeps boundary tools. |
| Shared SQL database for agent coordination | Solves coordination for hundreds of agents. We run two agents by hand, one PR each. Revisit only if Phase 2 runs many builders. |
| Drop the main-session relay | It is the human gate for all of Zach's input (global `CLAUDE.md`, Zach, 2026-12-05). The post keeps required approvals. |
| Let agents loop toward a goal (`/goal`, dynamic workflows) and self-merge | Builder autonomy is Phase 2 and gated by Gate 2 (five clean auto-deploys). Agents don't enable auto-merge today (`agents/README.md`). Blocked by the later-phase rule. |
| Raise the five-session cap | That cap protects Zach's 5-hour usage meter and his review time, not the model's capacity. Not the post's subject. |
| Cut the scout's hard filters | The filters encode Zach's decisions (Rawmark overlap, no lawyer, Pokémon IP, filter F). They are boundaries with reasons, not process steps. |

## Suggested order

Changes 1, 2 and 7 are wording and one workflow field, and belong in the same build session that wires the first
scout run (`agents/README.md` items 2, 3 and 5). Change 3 and change 4 are one build session each. Change 5 is a
read-only session and can run at any time, but its findings for the agent prompts wait for change 4. Changes 6, 8 and
10 are edits to the global `CLAUDE.md`, made by the main session after Zach picks. Change 9 waits for 1 and 4.

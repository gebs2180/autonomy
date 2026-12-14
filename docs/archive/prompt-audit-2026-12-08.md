# Prompt audit, 2026-12-08

> **Archived 2026-12-14** (moved from `docs/research/`): findings approved and applied on 2026-12-08
> (`docs/decisions.md`).

Harness review change 5, approved by Zach on 2026-12-08. **This is a report only.** It changes no prompt, no
CLAUDE.md, no setting and no hook. Applying any finding is Zach's call, and every change to `agents/scout.md` or
`agents/critic.md` needs a calibration run before and after it (`agents/critic.md`, "Calibration").

## How it was run

- **The commands exist.** Claude Code 2.1.301 on this computer has `/doctor prompt-audit` (for CLAUDE.md files,
  skills, agents and commands) and the `claude-api` skill's `prompt-audit` subcommand (for prompts and tool
  descriptions). Both are listed in the CLI's local changelog.
- **`/doctor prompt-audit` could not run.** A headless, read-only run (`claude -p --permission-mode plan`) failed
  with "OAuth session expired and could not be refreshed". Signing in again is Zach's. So the CLAUDE.md part of the
  audit was done by hand, following the same guide the `claude-api` skill's `prompt-audit` uses
  (`shared/prompt-audit.md`), with its report shape.
- **Scope:** `agents/scout.md` and `agents/critic.md` (the system prompts and their settings), this repo's
  `CLAUDE.md`, and the global `C:\Users\chief\.claude\CLAUDE.md`. The global file is outside this project and loads
  in every project, so any edit to it affects Rawmark, Combpatible and Trailmark too. The sibling projects'
  CLAUDE.md files are not in scope (change 5 says their main sessions ask for their own audit). One cross-project
  conflict noticed while comparing is listed at the end for their main sessions.
- **Project root:** this repository's worktree. Files outside it were neither read nor searched, apart from the
  global CLAUDE.md named above. No symbolic links were found in the project.
- **Target model:** the scout and critic pin no model (`_to be chosen when wiring Terraform_`), and nothing in the
  repo names one, so the target is the current flagship, Claude Opus 5.5. The CLAUDE.md files are read by Claude
  Code sessions, audited against the model running this audit, also Claude Opus 5.5.
- **No git history.** This checkout's `.git` is a file (a `git worktree` checkout), so blame and log were skipped.
  Auditing the main checkout gets history. Where order mattered, dates came from `docs/decisions.md`.
- .env files, credential files, private keys, and a coding agent's settings and MCP files are outside this audit, so
  a prompt or model ID kept in one may not have been checked.

## Summary

The prompts are in good shape for a current model. There are no emphasis words, no think-step-by-step scaffolds, no
generic "double-check your work" lines and no delegation mandates. The critic's source spot-checks are a specific
check of another agent's work, and the prohibitions mostly carry their reasons.

The three findings that matter most:

1. **The scout and critic don't know hard filter F** (no apps for the financial services industry, decided
   2026-12-07). The scout's six hard filters and the critic's drop list predate it, so a scout run today could file
   a brief for bookkeeping firms and the critic would score it.
2. **The critic prompt contradicts itself on whole scores.** It asks for "four whole numbers" and, later, to "use
   in-between numbers when a brief sits between two". `scripts/check-briefs.mjs` now fails a non-whole score.
3. **The rank and the verdict bars are arithmetic the critic computes in its head.** They are fully determined by
   the four scores, except for two judgment parts. A script can check them, which keeps Gate 1's comparison clean.

Counts: Group 1 (dated prompt text) 3; Group 2 (configuration and stale facts) 5; Group 3 (tool descriptions) not
applicable, as no tool definitions exist yet; Group 4 (request config and harness) 1, about the planned run workflow.

This audit did not run your code or prompts, so it has not measured what any change does on your project. Test each
change before you rely on it.

## Findings

Ordered by confidence, highest first.

### 1. Hard filter F is missing from the scout and the critic

- **Location:** `agents/scout.md:38-61` (Hard filters 1 to 6); `agents/critic.md:138-140` (drop verdict).
- **Evidence:** the scout lists six filters (Rawmark overlap, needs a lawyer, Pokémon IP, no independent evidence,
  duplicate, needs more than the template). The critic drops "a hard filter from the scout prompt that the scout
  missed (grading, pricing, Rawmark overlap, Pokémon names or art needed, needs a lawyer)".
- **Pattern:** Group 2, volatile specifics: an instruction the repository has outgrown.
- **Why obsolete:** `docs/decisions.md` (Zach, 2026-12-07) adds "New hard filter **F**: no apps or niches serving the
  financial services industry", and `docs/niches-longlist.md:28-29` uses it. Neither prompt has it. The other
  longlist codes (L, G, M, C) are covered by scout filters 1 and 2.
- **Confidence:** high. The repository contradicts the prompt.
- **Action:** `add` a seventh scout filter and add it to the critic's drop list (hunks 1a and 1b).

### 2. The critic is told both "whole numbers" and "in-between numbers"

- **Location:** `agents/critic.md:37` against `agents/critic.md:53-54`.
- **Evidence:** "four whole numbers from 1 to 10" and "Use the anchors; use in-between numbers when a brief sits
  between two."
- **Pattern:** Group 2, instructions that contradict each other.
- **Why obsolete:** the two lines don't say which wins, and a current model often settles on one reading without
  saying so. A 6.5 also now fails `scripts/check-briefs.mjs` ("must be a whole number from 1 to 10"), which settles
  the direction: the code contradicts the second line.
- **Confidence:** high.
- **Action:** `rewrite` the second line (hunk 2).

### 3. Screening is a fixed script of counts and minutes

- **Location:** `agents/scout.md:101-108` ("How many to screen and write up").
- **Evidence:** "Screen up to 12 candidate problems with quick searches (a few minutes each)", "research at most the
  top 5 properly", "Write up at most 3".
- **Pattern:** Group 1c, step-by-step choreography (Fixed process guidance). "A few minutes each" is also Group 1d's
  "Limits that may not be real": the agent has no clock for it.
- **Why obsolete:** current models plan research well on their own. Fixed counts written before the agent could see
  its budget cap the work where the budget, now shown to the agent (change 1), is the real limit. Two parts carry
  real reasons and stay: at most 3 write-ups (Zach's review time) and listing every screened candidate
  (completeness, so Zach sees what was passed over).
- **Confidence:** medium. This is harness review change 9; it waits for a scout eval.
- **Action:** `rewrite` (hunk 3). Test it with a scout run before and after, scored by the critic and by
  `check-briefs`, plus the calibration rows.

### 4. Rank and verdict bars are arithmetic in the prompt

- **Location:** `agents/critic.md:123-140` ("Rank" and "Verdict").
- **Evidence:** "any brief with risk 3 or lower goes last; the rest by evidence + willingness to pay (higher first);
  ties broken by ease, then risk", and test needs "evidence at least 4, willingness to pay at least 3, evidence +
  willingness to pay at least 8, risk at least 5 ... ranked in the top third".
- **Pattern:** Group 1b, inline point systems and arithmetic rubrics the model must compute.
- **Why obsolete:** given the scores, the order and the bars are deterministic. Only two parts are judgment: the
  tie-break "cheaper to test" and the "one more search should come first" check. Arithmetic belongs in code, and a
  slip there would distort the Gate 1 comparison.
- **Confidence:** medium.
- **Action:** `move` the check into `scripts/check-briefs.mjs` (a verdict and rank consistency check across a
  critic run's batch). Keep the rubric text in the prompt unchanged as the definition, and add one sentence saying
  the script checks it (hunk 4). Changing who computes the rank is not a rubric change, but the rubric is governed by
  a decision (`agents/README.md`, "What stays human"), so record this in `docs/decisions.md` if Zach takes it.

### 5. "Today: pokemon-collecting" is stale

- **Location:** `agents/scout.md:25`; also `agents/README.md:17`.
- **Evidence:** "The niche for this run is given in your task message (today: pokemon-collecting)."
- **Pattern:** Group 2, volatile specifics.
- **Why obsolete:** the lab now researches many niches (`docs/research/niches/`, `docs/niches-longlist.md`), and the
  live test is `professional-organizers` (`briefs/2026-12-08-organizer-client-purchase-ledger.md`). The task message
  names the niche, so the parenthetical can only mislead.
- **Confidence:** medium. Which niche the next scout run gets is Zach's call, not settled in the repo.
- **Action:** `rewrite` (hunk 5).

### 6. An incident narrative inside a rule

- **Location:** `agents/scout.md:84-85`.
- **Evidence:** "In the 2026-12-06 batch, several snippet claims were not on the live pages."
- **Pattern:** Group 2, history narratives.
- **Why obsolete:** the rule's reason is already in the sentence before it ("snippets can be stale or stitched
  together"). The batch reference is archaeology the agent can't use, and it ages.
- **Confidence:** medium.
- **Action:** `remove` the sentence (hunk 6).

### 7. "Zach reviews and merges" is enforced only by prose

- **Location:** `agents/scout.md:143`, `agents/critic.md:173`; `agents/README.md` "What stays human".
- **Evidence:** "Do not enable auto-merge, approve or merge. Zach reviews scout PRs."
- **Pattern:** Group 2, approval rules. This gate was set up on purpose by Zach, so it stays.
- **Why it matters:** in this repo `main` requires checks but, on the evidence of every recent PR, no approving
  review, and auto-merge is allowed. A run token with `contents` and `pull-requests` write (one of the options in
  `agents/README.md` item 4) can enable auto-merge on its own PR, and a green PR would then merge with no review.
  Keep the prompt line; an action that must never run without a person needs enforcing outside the prompt.
- **Confidence:** medium.
- **Action:** `flag`. When item 4 is decided, choose a credential that can't merge, or add a ruleset rule requiring
  an approving review on `scout/*` and `critic/*` branches. Both are Zach's settings.

### 8. Run signals: prefer the platform's budget over a hand-built countdown

- **Location:** `agents/README.md` "Run signals" (added by harness review change 1).
- **Evidence:** "Spend and elapsed time: where to read them", with a run-status tool as one option.
- **Pattern:** Group 4, budget countdowns rendered into context (Undersized task budgets).
- **Why it matters:** the agents are planned on Anthropic's managed agents (`anthropic_beta_agent`). That platform
  has its own hard, dollar-denominated session budget, and the API has a task budget the model sees and paces
  against. Either is the supported form. A countdown the harness writes by hand can make the model wrap up early if
  it is wrong. The measured-pilot sizing already planned in "Run signals" is the right way to set either one.
- **Confidence:** medium.
- **Action:** `flag`. When Terraform item 3 checks what the agent resources can express, check the session budget
  and task budget first, and list them above the hand-built run-status tool in "Run signals".

### 9. One hand-written example is "the model"

- **Location:** `agents/scout.md:30-32` and `agents/scout.md:80-81`.
- **Evidence:** "match the example's standard of care" and "The example brief's 'How often does it come up?'
  paragraph is the model."
- **Pattern:** Group 1c, example over-indexing (a single gold output).
- **Why it matters:** a single example is the strongest signal in a prompt; the scout will tend to copy its length
  and shape. The example is also the calibration anchor, so it stays.
- **Confidence:** low. Flag only.
- **Action:** `flag`. When Zach has hand-scored a second, different brief, name both as illustrative examples.

### 10. Approval categories in this repo's CLAUDE.md

- **Location:** `CLAUDE.md:11-12`.
- **Evidence:** "Money, accounts, domains, legal, which ideas get built and launch approval are always Zach's.
  Sessions prepare them (Terraform plans, checklists) and never apply them."
- **Pattern:** Group 2, approval rules scoped to categories.
- **Why it's flagged, not changed:** Zach set this gate on purpose (`docs/plan.md`, "Always mine"), and it names its
  reason elsewhere. Categories are broad, but the plan lists the actions. The note is only that the commands behind
  them (`terraform apply`, a production `wrangler deploy`, Stripe live keys) could also be denied in Claude Code's
  permission settings, which are Zach's.
- **Confidence:** low.
- **Action:** `flag`.

### Considered, not findings

- **Global CLAUDE.md, "Build work goes to its own session".** It looks like a delegation mandate, but it has its
  when-not rule (quick fixes stay in the main session) and a stated human reason (Zach's input goes through one
  session). Keep.
- **The critic's spot-checks of at least two sources per brief.** A specific check of another agent's claims, which
  caught real failures. Keep.
- **The scout's "Filing a weak brief to have something to show is the worst outcome."** Emphatic, but it carries its
  reason and states the quality bar. Keep.
- **Prohibition runs** in the scout's naming rules and both PR sections: each encodes a real constraint (no accounts,
  no contact, one PR, Zach reviews). Keep.
- **This repo's Known pitfalls line** (`git rev-parse --show-toplevel`): a specific check for a specific failure.
  Harness review change 8 covers retiring it once `GIT_CEILING_DIRECTORIES` is set.

## Proposed diff

One finding per hunk, so each can be taken alone. Not applied.

Hunk 1a, `agents/scout.md` (finding 1):

```diff
 6. **Needs more than the template gives.** It needs a native app, hardware, heavy machine learning, or a backend that
    a small React Router app on Cloudflare Workers with D1 can't be.
+7. **Financial services.** The buyers are banks, lenders, brokers, advisers, insurers, or bookkeeping, tax or payroll
+   firms, or the app serves that industry. Drop it; don't redesign it (Zach's decision of 2026-12-07).
```

Hunk 1b, `agents/critic.md` (finding 1):

```diff
-- **drop:** risk 3 or lower, evidence 3 or lower, a duplicate of another brief, a hard filter from the scout prompt that
-  the scout missed (grading, pricing, Rawmark overlap, Pokémon names or art needed, needs a lawyer), or failed
-  spot-checks. Say which.
+- **drop:** risk 3 or lower, evidence 3 or lower, a duplicate of another brief, a hard filter from the scout prompt that
+  the scout missed (grading, pricing, Rawmark overlap, Pokémon names or art needed, needs a lawyer, serves the
+  financial services industry), or failed spot-checks. Say which.
```

Hunk 2, `agents/critic.md` (finding 2):

```diff
-Score what the brief shows, not what you believe about the market. Use the anchors; use in-between numbers when a
-brief sits between two. Spread scores across the range: a batch where everything is 6–8 is a sign you are not
-discriminating.
+Score what the brief shows, not what you believe about the market. Use the anchors, in whole numbers; when a brief
+sits between two rows, pick the nearer row's boundary number. Spread scores across the range: a batch where
+everything is 6–8 is a sign you are not discriminating.
```

Hunk 3, `agents/scout.md` (finding 3):

```diff
-1. Screen up to 12 candidate problems with quick searches (a few minutes each). Note each in a one-line list: the
-   problem, who has it, and the first filter it fails if it does.
-2. Take the candidates that passed the filters, rank them by how strong the evidence looks, and research at most the
-   top 5 properly.
-3. Write up at most 3, only those that still clear the evidence standard. Fewer is fine.
-4. List all screened candidates (written up, dropped, and why) in the PR body, so Zach can see what was passed over.
+Screen widely enough that the briefs you write are the best you found within the budget, and spend most of it on
+reading sources for the strongest candidates. Write up at most 3, only those that clear the evidence standard
+(Zach reviews every one; fewer is fine). Keep a one-line note per screened candidate (the problem, who has it, and
+the first filter it fails, if any) and list them all in the PR body, so Zach can see what was passed over.
```

Hunk 4, `agents/critic.md` (finding 4; needs the `check-briefs.mjs` consistency check first):

```diff
 Rank the batch from best to worst by this order: any brief with risk 3 or lower goes last; the rest by evidence +
 willingness to pay (higher first); ties broken by ease, then risk. Give each brief a distinct rank; if two are truly
 level, break the tie by the one that is cheaper to test and say so.
+
+A script checks the ranks and the verdict bars below against your scores, so put your effort into the scores, the
+cheaper-to-test tie-break and the verdict sentences.
```

Hunk 5, `agents/scout.md` (finding 5):

```diff
-The niche for this run is given in your task message (today: pokemon-collecting).
+The niche for this run is given in your task message.
```

Hunk 6, `agents/scout.md` (finding 6):

```diff
 - Read the page, not just the search snippet, before you cite it. If you could not read it, do not cite it as
   evidence; you may list it as "found, not read". Never quote a search snippet: snippets can be stale or stitched
-  together. In the 2026-12-06 batch, several snippet claims were not on the live pages.
+  together.
```

## How to test these

- **Critic hunks (1b, 2, 4):** run `node scripts/critic-calibration.mjs` before and after, as `docs/guards.md`
  describes, once the critic can run. Hunk 2 should not move any calibration score; if it does, read why.
- **Scout hunks (1a, 3, 5, 6):** there is no scout eval yet. The cheapest one is a pair of scout runs on the same
  niche, before and after, compared on how many briefs pass `check-briefs`, their critic scores and their spend.
  `/claude-api build-eval` can help design a fuller one.

## Outside scope, for the sibling main sessions

- **Rawmark's session cap conflicts with the global rule.** The global CLAUDE.md says "Run at most five heavy writing
  sessions at once" (raised from two, Zach, 2026-12-07). `pokemans/CLAUDE.md:15` still says "Run at most two heavy
  writers", and the global file says a repo's own CLAUDE.md wins where they differ, so Rawmark sessions are still
  held to two. It's a limit, so it's flagged, not fixed: Rawmark's main session should ask Zach which he meant.

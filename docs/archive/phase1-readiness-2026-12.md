# Phase 1 readiness: what stands between today and the first scout and critic run

> **Archived 2026-12-14** (moved from `docs/`): decided Dec 10, built Dec 10, piloted Dec 14 (`cal1`, scout `pilot1` and
> `pilot2`). Its checklist steps 6 and 7 are [queue](../zach-queue.md) items E2 and E5, both proposed for dropping;
> steps 8–10 follow from them and from Gate 1 (D3).

Written 2026-12-09 for Zach, at the Autonomy main session's request, so the blockers can be cleared in one sitting.
**Decided 2026-12-10 (Zach):** the three recommendations below, the workspace limits kept through the pilots, and
Tallybin added to the calibration batch; see `docs/decisions.md`. The Actions PR setting is on. Nothing is applied yet.
The sources read, Anthropic's and GitHub's docs included, are listed at the end.

## The three decisions that unblock everything

1. **How the agents touch GitHub (blocker 1).** Recommended: the agent gets **no GitHub credential at all**. The repo
   is public, so the agent can clone it without a token. It writes its files and PR body to the session's output
   folder, and the run workflow pushes the branch and opens the PR with its own short-lived `GITHUB_TOKEN`. The model
   then has nothing it could merge with, which settles prompt audit finding 7 without a review rule that would block
   your own PRs.
2. **Where the agents run, and how they see spend and time (blocker 2).** Recommended: Claude Managed Agents in the
   `scouts` and `critic` workspaces, started from a manual `workflow_dispatch` run. Each session gets a hard **session
   budget** in dollars, and the agent reads its real spend and elapsed time from a small **`run_status` custom tool**
   that the workflow answers from the session's own usage figures. Anthropic's docs don't say the agent can see its
   session budget, and task budgets (which the model does see) exist only on the Messages API.
3. **Pilot caps and models (blockers 3 and 4).** Recommended: both agents on Claude Opus 5.5. The critic pilot *is* the
   first calibration run (the four hand-scored briefs, a session budget of $5), and the scout pilot gets a session
   budget of $8, not the whole $20 scouts limit. Also decide whether the monthly workspace limits ($20 scouts,
   $10 critic) stay as they are through Gate 1. At my rough guess of $3–10 per scout run, they allow only two or
   three scout runs a month.

With those three answered, the rest is build-session work, plus about **1.5 hours of your time** spread over a week
(one Terraform apply, a few repo settings, two dispatches and two PR reviews). The checklist at the end gets the first
real scout and critic run done before Christmas and leaves three weeks of runs before Gate 1 on Jan 15.

## Where things stand

- Gate 0 passed on 2026-12-06. The lab's Anthropic organization, the four workspaces, the CI service account and the
  GitHub OIDC federation rules (`main` only; `push`, `schedule`, `workflow_dispatch`) are applied. Workspace spend
  limits are set in the Console, and prepaid credits have auto-reload off.
- The scout and critic prompts exist (`agents/scout.md`, `agents/critic.md`). The harness review and prompt audit
  changes are merged: run signals, "Problems with this run", `scripts/check-briefs.mjs` as the completion check,
  `scripts/critic-calibration.mjs`, and evidence 3 or lower means drop.
- **Nothing that runs an agent exists yet:** no agent or environment resource, no run workflow, no budgets. That gap
  is this memo.
- Repo settings, read-only (`gh api`, 2026-12-09): the `main` ruleset requires a PR and the `terraform`, `markdown` and
  `briefs` checks, with **0 approving reviews** and no bypass actors. Auto-merge is allowed. Default workflow
  permissions are read-only, and "Allow GitHub Actions to create and approve pull requests" is **off**.

## Blocker 1: GitHub write access, and the token that could merge its own PR

**What it is.** `agents/README.md` item 4. A run has to end in a PR, which needs a GitHub credential. The lab rule is
no long-lived keys. Prompt audit finding 7 adds that "Zach reviews and merges" is enforced only by the prompt: `main`
needs no approving review and auto-merge is allowed, so a run token that can push could get its own green PR merged.

**Why it blocks.** No credential means no PR, and the wrong credential gives the model the power to merge.

**What the docs say (verified 2026-12-09).**

- Managed Agents' `github_repository` resource takes an **optional** `authorization_token`. Anthropic's GitHub page
  says a public repository "clones without a token, and the agent can commit in its clone, but `git push` fails".
  When a token is given, a git proxy injects it outside the sandbox, so the agent can't read it. The docs ask for a
  fine-grained personal access token, and opening a PR from inside a session needs the GitHub MCP server with an OAuth
  credential in a vault. Both are long-lived credentials held on Anthropic's side.
- GitHub: merging a PR needs **Contents: write**, and opening one needs **Pull requests: write**. Whoever can push a
  branch (Contents: write) can therefore also merge. Auto-merge "merges a pull request automatically after all
  required reviews and status checks pass", and a PR's author can't enable auto-merge on their own PR.
- GitHub: events triggered by `GITHUB_TOKEN` don't start new workflow runs, except `workflow_dispatch` and
  `repository_dispatch`. CI runs on a PR that `GITHUB_TOKEN` opened **wait for approval** by someone with write access.
  The token expires when the job ends, or after at most 6 hours on GitHub-hosted runners.
- A ruleset's "Require a pull request before merging" rule applies to the **target** branch (`main`), not to the
  head branch. "Approvals required on `scout/*` and `critic/*` PRs only" therefore can't be expressed as a branch
  condition. It would have to be a review requirement on all of `main`.

**Options.**

| Option | How | Cost | Risk |
|---|---|---|---|
| **A. Workflow holds the write access** (recommended) | Mount the public repo with no token. The agent writes its files and `pr-body.md` to `/mnt/session/outputs/`. The workflow downloads them, runs `check-briefs`, commits, pushes `scout/<date>-<run id>` and opens the PR with `GITHUB_TOKEN` (`contents: write`, `pull-requests: write`, this job only). | No key to create or rotate. One repo setting to turn on. One click per run to approve the PR's CI. About one build session, which the run workflow needs anyway. | The workflow could merge, but it is reviewed code, and the model never holds the token. The setting also lets workflows approve PRs, which changes nothing while 0 approvals are required. Prompts need a small edit: the agent no longer opens the PR itself. |
| A′. Same, but the workflow only pushes the branch | The workflow pushes the branch and prints a compare link. You open the PR. | No settings change, and CI runs without an approval click. About 1 minute of your time per run. | Same as A. Fine as a stopgap if you'd rather not turn the setting on. |
| B. Agent pushes and opens the PR (Anthropic's documented path) | A fine-grained PAT (Contents and Pull requests write, this repo only) as the repo token, plus the GitHub MCP server with an OAuth credential in a vault. | A long-lived PAT that **breaks the no-long-lived-keys rule**. Rotation is yours. | The model can push, and Contents: write can merge. The token needs a review rule (option C) to be safe. |
| C. Require 1 approving review on `main` | Ruleset change, combined with B, or as belt and braces on A. | No build work. | Blocks your own PRs, which every session opens as you: you can't approve your own PR. Needs a bypass for you, and how bypass interacts with auto-merge is unverified. **Not recommended now.** |
| D. GitHub App with short-lived installation tokens | The workflow mints a 1-hour token from the App's key. | An App to create. Its private key is a long-lived secret in GitHub. | Same merge power as B unless the token is narrowed. Its PRs do trigger CI without approval. Worth it only once agents must push from inside the sandbox (Phase 2 builders). |

**Recommendation: A.** The agent holds no GitHub credential, so it can't merge whatever the prompt says, and the
lab keeps zero long-lived keys. The review rule (C) waits until a later phase gives an agent push access. Item 8's
`check-briefs` step fits naturally: the workflow already holds the files when it would run it. One open question for
the pilot: the `main` ruleset has `require_extra_approval_for_unattributed_changes` on. GitHub's ruleset page doesn't
describe it, so check that a bot-opened PR still merges with your review and no extra step.

**Zach vs session.**

- Zach: decide A, A′ or B. For A, turn on "Allow GitHub Actions to create and approve pull requests" (Settings →
  Actions → General). Leave default workflow permissions read-only: the workflow asks for write on one job.
- Session: write the run workflow (`.github/workflows/agent-run.yml`), the output-download and PR step, the prompt
  edits ("write the PR body to `/mnt/session/outputs/pr-body.md`"), and the `agents/README.md` item 4 update.

**Estimate.** Your decision and the setting: 10 minutes. Build: part of build session A (see the checklist).

## Blocker 2: where the agents run, and how spend and time reach the agent

**What it is.** `agents/README.md` item 3 and "Run signals": choose the runtime, and give each run's task message a
start time, a wall-clock limit, a cost budget and a real place to read spend and elapsed time.

**Why it blocks.** The prompts tell the agent to check its spend and time "not from memory". Without a source, every
run starts with a problem to report, and the `$TBD` budgets can't be set or enforced.

**What the docs say (verified 2026-12-09).**

- **Session budgets (Managed Agents, beta):** a hard cap per session in US cents, `budget.max_list_cost`, set at
  creation only. List cost counts model tokens at list price, web searches at $10 per 1,000 and running time at
  $0.08 an hour. The platform checks before each model request; at the cap the session pauses with `stop_reason:
  budget_reached`, keeps its sandbox, and resumes if the budget is raised. The docs don't say the model is shown the
  budget or its spend.
- **Spend and time are readable from outside:** the session's `usage.list_cost` and `usage.active_seconds`, and a
  `session.usage` event before every idle.
- **Task budgets** (a token countdown the model sees and paces against) are Messages API only. Anthropic's budgets
  page says session budgets are "distinct from" them, and task budgets aren't available in Managed Agents.
- **Terraform:** provider `anthropics/anthropic` 0.1.0 has `anthropic_beta_agent` (model, effort, system prompt,
  tools, MCP servers), `anthropic_beta_environment` (cloud, `limited` or `unrestricted` networking) and
  `anthropic_beta_deployment` (with a `budget` and an optional cron schedule). Managed Agents resources need "an API
  key or profile for the workspace", so they need a provider alias pinned to each workspace's `workspace_id`, not
  the org-level block alone.
- **Workload identity:** the existing `workspace:developer` rules cover Managed Agents. Anthropic caps a CI token's
  lifetime at about 10 minutes (twice the GitHub token's remaining validity), and a GitHub OIDC token can be
  exchanged once. A run longer than about 10 minutes must write a fresh OIDC token to `ANTHROPIC_IDENTITY_TOKEN_FILE`
  before each refresh. The build session must test this; the README's example fetches the token only once.

**Options for the runtime.**

| Option | Spend and time signal | Cost | Risk |
|---|---|---|---|
| **A. Managed Agents, cloud environment, started by the workflow** (recommended) | Hard session budget as the stop. A `run_status` custom tool, answered by the workflow from `usage.list_cost` and elapsed wall-clock time, as the agent's signal. | Session runtime $0.08 an hour on top of tokens. The workflow job stays connected for the run (GitHub-hosted job limit 6 hours). | Beta, and nothing of ours has run on it. `run_status` is a hand-built tool, but it reports the platform's own figure, not a count the workflow keeps. |
| B. Managed Agents, scheduled `anthropic_beta_deployment` | Budget on the deployment, copied onto each run. No custom tool, since nothing answers it. | No workflow job to babysit. | Runs on a schedule, which is a later-phase autonomy step (agents run manually until you say so). It also bypasses the workflow, so `check-briefs` and the PR step would need another home. **Not now.** |
| C. Messages API loop in GitHub Actions (tool runner) | Task budget the model sees; the workflow counts dollars. | More code of ours: the loop, web tools, a file sandbox. | The agent's tools run on the runner next to `GITHUB_TOKEN`, so prompt injection from a fetched page is closer to a credential. |
| D. Claude Code or the Agent SDK in Actions | Its own cost tracking. | The fastest to wire. | Same runner exposure as C. A different harness from the one the prompts were written for. |

**Recommendation: A**, with these run signals, in the order `agents/README.md` already prefers:

1. **Stop:** the session budget (the platform's hard cap), set from the pilot.
2. **Signal:** `run_status`, returning `{spent_usd, budget_usd, elapsed_minutes, limit_minutes}` from the session's
   own usage. The task message says: "Spend and elapsed time: call `run_status`."
3. **Wall clock:** the workflow sends `user.interrupt` at the limit, and the job's `timeout-minutes` sits above it.
4. **Backstops**, as today: the workspace spend limit and the prepaid credits.

Environment: `unrestricted` networking for the scout, since it reads the open web, with no secrets in the sandbox.
For the critic, either the same, or `limited` with no hosts if spot-check fetches turn out to work without it (to
verify in the pilot: under `limited`, `allowed_hosts` also limits `web_fetch`). Turn `web_search` off for the critic,
as its prompt says.

**Where the agents are defined.** `docs/plan.md` says "Phase 1: define the scout and critic agents in Terraform",
and the provider supports it, so keep Terraform. Add a second provider alias per workspace and read each system
prompt from a file, so the prompt keeps living in `agents/*.md`. Anthropic's own recommended path is `ant apply` with
agent files and a `claude-lock.json`. It would work too, but it would be a second way of applying things, and the plan
didn't choose it.

**Zach vs session.**

- Zach: choose the runtime. Later, apply the agent and environment Terraform and set the IDs it outputs as Actions
  **variables** (not secrets).
- Session: write `infra/anthropic/agents.tf` (or a separate root module), the workflow with `run_status` and the
  OIDC refresh loop, the task-message template, and the `agents/README.md` "Run signals" update.

**Estimate.** Decision: 10 minutes. Build: build session B (Terraform, plan only) and part of A (workflow). Your apply:
30 minutes with the runbook, including the variables.

## Blocker 3: the `$TBD` budgets and the measured pilot run

**What it is.** `agents/README.md` item 2 and "Setting the budgets". `scout.md` and `critic.md` each have a `$TBD`
cost budget per run, to be set at about 1.5 times one measured pilot run.

**Why it blocks.** A run needs a budget in its task message, and the agent needs one to pace against.

**The constraint nobody has written down.** The monthly workspace limits are $20 for scouts and $10 for critic. The
README's pilot step says to run the scout pilot "with a generous cap: the `scouts` workspace limit", which could spend
the whole month's scout budget on one run. My rough guess, not a measurement, for Opus 5.5 at $4 / $20 per million
tokens with caching: $3–10 for a scout run that reads 20–40 pages, and $1–4 for a critic run on four briefs with
spot-checks. At those numbers Gate 1's needs (two or three scout runs, two or three critic runs, and calibration runs)
don't fit in one month's limits.

**Options.**

| Option | Cost | Risk |
|---|---|---|
| **A. Pilot with a session budget below the workspace limit** (recommended) | Scout pilot $8, critic pilot $5. If the run pauses at `budget_reached`, the pilot has shown the budget is too small. You can raise the cap on the paused session and it resumes, so nothing is lost. | One extra decision if it pauses. |
| B. Pilot at the full workspace limit, as the README says | Up to $20 on one scout run. | Could leave nothing for real runs this month. |
| C. Set budgets by guess, no pilot | Free. | Goes against harness review change 1, which you approved: a guessed budget is what made agents write hand-off notes instead of finishing. |

**Recommendation: A**, then set each budget at about 1.5 times the measured spend, as the README says. Two related
calls for you:

- **Workspace limits for December and January.** Raising scouts to about $40 and critic to about $20 would cover
  Gate 1's runs. That's your money call; the prepaid credits stay the hard cap either way.
- **Where the number lives.** Put the budget in the task message and the session budget, not in the system prompt.
  Then a budget change isn't a prompt change, and doesn't trigger the before-and-after calibration rule. The
  `$TBD` rows in the Settings tables become "set per run by the workflow; current value in `docs/decisions.md`".

**Zach vs session.**

- Zach: the pilot caps, the workspace limits (Console), dispatching both pilots, reading spend from the Console and
  the PR, and setting the final numbers.
- Session: record the pilot rows in `docs/metrics.md`, propose the 1.5× numbers, and edit the Settings rows and
  `docs/decisions.md` once you've set them.

**Estimate.** Your time: 10 minutes to dispatch both pilots, 15 minutes to set the numbers afterwards. PR reviews are
counted under the runs themselves.

## Blocker 4: the first calibration run against the four hand-scored briefs

**What it is.** `agents/README.md` item 7 and `docs/guards.md`, "Critic calibration". The calibration set is the four
briefs with "Hand-scored by Zach":

| Brief | Your scores (evidence / willingness to pay / ease / risk) | Your verdict |
|---|---|---|
| `2026-12-04-card-shop-release-drawings` (Counterlot) | 5 / 3 / 8 / 7 | test |
| `2026-12-06-shop-collection-buying-appointments` | 3 / 3 / 8 / 8 | drop (hold superseded, 2026-12-08) |
| `2026-12-06-small-card-show-table-waitlist` | 1 / 1 / 8 / 6 | drop |
| `2026-12-06-prerelease-seat-waitlist` | 2 / 2 / 8 / 9 | drop |

**Why it blocks.** The rule that every prompt change ships with a calibration run before and after starts with "the
first change made after the critic can run". The first real critic run should also be trusted only after one
calibration run. Without one, there's no baseline to see a prompt change move.

**The flaw to design around.** The agent clones `main`, where those four briefs carry your scores and
`agents/critic.md` lists your blind-run table. A critic that reads them isn't blind (`docs/guards.md` notes this).

**Options.**

| Option | How | Cost | Risk |
|---|---|---|---|
| **A. Calibration mode in the run workflow** (recommended) | The workflow runs `critic-calibration.mjs prepare`, pushes a scratch branch `cal/<date>-<run id>` with the four reset briefs and the blind-run table removed from `critic.md`, and mounts that branch (`checkout: {type: branch}`). The critic writes scored copies to outputs, and the workflow runs `compare --run <folder>`. No PR is opened, and the branch is deleted afterwards. | Part of build session A. | Low. `compare` already accepts a folder. |
| B. Hand-run once | A session prepares the branch by hand; you dispatch the critic against it. | No workflow work now. | It has to be repeated for every prompt change, which is exactly what item 7 says to automate. |

**Recommendation: A, and make the critic pilot this run.** One $5 session gives the measured critic spend
(blocker 3), the first row of "Calibration runs" in `critic.md`, and the critic's **blind score of the Counterlot
brief**, a Gate 1 data point, since Counterlot is a live test. With four briefs, a one-point difference is noise (the
script says so). The things to look at are verdicts (3 of 4 agree, or 4 of 4) and whether Counterlot comes out
ranked first.

**For Gate 1, decide now:** the Tallybin (organizer) brief's Critic section holds a "No critic run" note, which the
critic prompt treats as filled, so it will be skipped. If Gate 1 should include the critic's blind score of Tallybin
too, add that brief to the calibration batch, with its note reset, as a scored-but-not-calibration brief. Gate 1
records Tallybin as your override either way (`docs/decisions.md`, 2026-12-08).

**Zach vs session.** Zach: dispatch the run and read the comparison (20 minutes). Session: calibration mode in the
workflow, and the `critic.md` row.

**Estimate.** Part of build session A; one run of about $1–4 (my guess).

## Blocker 5: what in `infra/` is unapplied or unpinned

Checked file by file on 2026-12-09.

**Pinned (no action):**

- Provider `anthropics/anthropic` at exactly `= 0.1.0`, the only release (2026-12-03, checked on GitHub today). The
  lock file is committed, and CI runs `init -lockfile=readonly`.
- Terraform `~> 1.17.0`, with CI on 1.17.3. Every GitHub Action in `ci.yml` is pinned by commit SHA.

**Applied (no action):** the 15 resources: four workspaces, the issuer, two service accounts, four memberships and four
federation rules (2026-12-06; a second plan showed no changes).

**Unapplied, on purpose:** `anthropic_beta_spend_limit` × 4, behind `manage_workspace_spend_limits = false` until
Anthropic enables the spend-limit API preview. Not a blocker: the Console limits are in force.

**Missing, and needed for the first run:**

1. **Agent and environment resources.** `anthropic_beta_agent` × 2 and `anthropic_beta_environment` × 1 or 2, under a
   provider alias per workspace (blocker 2). Session prepares; you plan and apply.
2. **The R2 state token and the admin sign-in** work as before. The plan for the new resources needs the same runbook,
   plus a workspace-scoped credential for the Managed Agents resources. Whether your `org:admin` sign-in with
   `workspace_id` set on the alias is enough, or a workspace profile is needed, is **unverified**. The provider docs
   say "An API key or profile for the workspace". The build session must find out, by reading the provider's
   authentication page and a `terraform plan` you run, not by guessing.

**Small, not blocking:**

- The runbook installs `Anthropic.Ant` through winget without a version. Pin it once the agents depend on `ant`.
- `outputs.tf` will need the agent and environment IDs for the workflow's Actions variables.

**Estimate.** Covered by build session B and your 30-minute apply.

## Smaller items that ride along

- **Models** (item 3). Opus 5.5 for both, effort `high`, set explicitly on the agent's `model` (Opus 5.5 defaults to
  `medium`). Revisit with Sonnet 5.5 for the scout once a few runs are measured: it's half the price.
- **Page coverage** (item 6). On Managed Agents, `web_fetch` runs on Anthropic's servers. The scout pilot's
  "found, not read" count is the measure. Decide after the pilot, not before.
- **Prompt edits before the first run.** Option A in blocker 1 changes how the PR is opened, and blocker 2 adds
  `run_status`. Both prompts need a few lines changed. These come before the critic can run, so the
  calibration-before-and-after rule doesn't apply yet; the first calibration run measures the edited prompt.
- **Bash in the sandbox.** The Managed Agents toolset includes bash, while the prompts say "no shell beyond git".
  With no GitHub credential in the sandbox, nothing sensitive is exposed. Keep the prompt line, and say in
  `agents/README.md` that the limit is in the prompt only.

## What Zach decides, and what sessions prepare

| Item | Zach (decision or action) | Session prepares |
|---|---|---|
| 1. GitHub access | Choose A, A′ or B; turn on the Actions PR setting (A) | Workflow PR step, prompt edits, README item 4 |
| 2. Runtime and signals | Choose Managed Agents; apply agent and environment Terraform; set Actions variables | `agents.tf`, the workflow, `run_status`, OIDC refresh, README "Run signals" |
| 3. Budgets | Pilot caps; workspace limits; dispatch pilots; set final numbers | Metrics rows, 1.5× proposal, Settings rows, decision entry |
| 4. Calibration | Dispatch; read the comparison; include Tallybin or not | Calibration mode, `critic.md` row |
| 5. `infra/` | `terraform plan` and `apply` | Terraform and the plan checklist |

## Ordered checklist to Gate 1 (Jan 15)

Half speed from Dec 21 to Jan 3. Dates are the latest that keep two full scout and critic cycles before the gate.

1. **By Thu Dec 10 — you, about 45 minutes in the main session:** the three decisions at the top, the workspace
   limits, and whether Tallybin joins the calibration batch.
2. **Dec 10–12 — two build sessions, in parallel:**
   - **B: Terraform** (`infra/anthropic/` only): provider aliases, `anthropic_beta_agent` × 2,
     `anthropic_beta_environment`, outputs, runbook additions. Ends with a PR and a plan checklist for you. One
     session.
   - **A: run workflow** (`.github/workflows/agent-run.yml`, `scripts/`, `agents/*.md`, `agents/README.md`): dispatch
     inputs, OIDC refresh, session creation with budget, `run_status`, wall-clock interrupt, output download,
     `check-briefs` with one retry, push and PR, calibration mode. One heavy session, `/code-review` at high (it
     handles a token and spend).
   - No shared files. Merge B first: A's workflow reads B's output IDs as Actions variables at run time, not from files.
3. **Sat Dec 13 — you, about 45 minutes:** `terraform plan` and `apply` for B; set the Actions variables; turn on the
   Actions PR setting if you chose A.
4. **Sun Dec 14 — you, about 25 minutes:** dispatch the **critic pilot and calibration run 1** ($5 cap). Read the
   comparison. A session records the row and the spend.
5. **Mon Dec 15 – Tue Dec 16 — you, about 50 minutes:** dispatch the **scout pilot** ($8 cap) on the niche you pick,
   approve its PR's CI run, and review the PR.
6. **Wed Dec 17 — you, 15 minutes:** set the two budgets from the pilots. A session writes the decision.
7. **Dec 18–20 — first real cycle:** a scout run on an active niche, then a critic run on its briefs. Fix anything
   the pilots' "Problems with this run" sections showed before this, with a calibration run before and after any
   prompt fix.
8. **Dec 21 – Jan 3 (half speed) — second cycle:** one scout run and one critic run, reviewed when you have time.
9. **Jan 4–9 — third cycle, if the budget allows,** and read Counterlot's and Tallybin's results against their agreed
   success measures.
10. **Jan 12–14 — Gate 1 write-up:** the critic's picks (including its blind Counterlot score, and Tallybin's if
    scored) against the test results, Tallybin recorded as an override. **Jan 15: Gate 1.**

Slack: if steps 2–6 slip by a week, cycle 1 moves into the holidays and cycle 3 drops. Gate 1 still has the
calibration run, two critic runs and both live tests to judge on.

## Sources read

Repo, at `main` (c272863): `docs/plan.md`, `docs/decisions.md`, `docs/guards.md`, `agents/README.md`,
`agents/scout.md`, `agents/critic.md`, `scripts/check-briefs.mjs`, `scripts/critic-calibration.mjs`,
`.github/workflows/ci.yml`, every file in `infra/anthropic/`, `docs/research/harness-review-2026-12.md`,
`docs/research/prompt-audit-2026-12-08.md` (findings 7 and 8), the briefs' Critic sections, and the repo's ruleset and
Actions settings (read-only `gh api`).

Anthropic, read 2026-12-09:

- Managed Agents: [Accessing GitHub](https://platform.claude.com/docs/en/managed-agents/github),
  [Start a session](https://platform.claude.com/docs/en/managed-agents/sessions),
  [Session budgets](https://platform.claude.com/docs/en/managed-agents/budgets),
  [Adding files](https://platform.claude.com/docs/en/managed-agents/files), and the environments, events and tools
  pages through the `claude-api` skill's reference.
- [Task budgets](https://platform.claude.com/docs/en/build-with-claude/task-budgets) (Messages API only, per the
  budgets page).
- Terraform provider `anthropics/anthropic`
  [releases](https://github.com/anthropics/terraform-provider-anthropic/releases) and the v0.1.0 docs for
  [`beta_agent`](https://github.com/anthropics/terraform-provider-anthropic/blob/v0.1.0/docs/resources/beta_agent.md),
  [`beta_environment`](https://github.com/anthropics/terraform-provider-anthropic/blob/v0.1.0/docs/resources/beta_environment.md),
  [`beta_deployment`](https://github.com/anthropics/terraform-provider-anthropic/blob/v0.1.0/docs/resources/beta_deployment.md)
  and the [provider index](https://github.com/anthropics/terraform-provider-anthropic/blob/v0.1.0/docs/index.md).

GitHub, read 2026-12-09:

- [`GITHUB_TOKEN`](https://docs.github.com/en/actions/concepts/security/github_token)
- [Managing GitHub Actions settings for a repository](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository)
- [Available rules for rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
- [Permissions required for fine-grained personal access tokens](https://docs.github.com/en/rest/authentication/permissions-required-for-fine-grained-personal-access-tokens)
- [Automatically merging a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/automatically-merging-a-pull-request)

Not verified, and named as such above: whether the agent sees its session budget (the docs don't say it does),
the `require_extra_approval_for_unattributed_changes` ruleset flag, how the provider authenticates Managed Agents
resources with an `org:admin` sign-in, and the OIDC token refresh during a long run.

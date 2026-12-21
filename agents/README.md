# Agents

Prompts and settings for the lab's Phase 1 agents. Each agent resource is defined in Terraform
(`anthropic_beta_agent`, provider `anthropics/anthropic` 0.1.0; see `infra/anthropic/README.md`) from the system prompt
in its file here, and each run is started by hand with `.github/workflows/agent-run.yml` (see
[Running an agent](#running-an-agent)). Phase 1's runtime was decided on 2026-12-10 (`docs/decisions.md`,
`docs/archive/phase1-readiness-2026-12.md`).

| Agent | File | Workspace | Job |
|---|---|---|---|
| Scout | [`scout.md`](scout.md) | `scouts` | Researches one niche and files briefs. |
| Critic | [`critic.md`](critic.md) | `critic` | Scores and ranks a batch of briefs. |

The `builders` and `ops` workspaces and their agents are Phase 2 and 3 and are not drafted.

## Scout

- **Input:** a niche, a run id, a cost budget in USD, a wall-clock limit, and a clone of the repo
  (`docs/scout-brief.md`, `briefs/`).
- **Output:** 0–3 briefs in the `docs/scout-brief.md` format, with status `new`, and a PR body listing every candidate
  it screened and why it dropped the rest, all written to the session's output folder. The run workflow opens one PR
  with the briefs as new files `briefs/YYYY-MM-DD-<slug>.md`.
- **Limits:** hard filters (no grading, pricing or anything Rawmark does; nothing that needs a lawyer; no Pokémon names,
  logos or card art; nothing for the financial services industry; at least three independent sources) and "flag,
  don't decide" on every legal, trademark and overlap question. It screens as widely as its budget allows and writes
  up at most 3.
- **Tools:** web search, web fetch, read and write files, `git` to read the clone, and the `run_status` tool.

## Critic

- **Input:** a batch of briefs (named, or all with an empty Critic section), a run id, a cost budget and a wall-clock
  limit.
- **Output:** each brief in the batch with only its Critic section filled in: four scores from 1 to 10 (evidence,
  willingness to pay, ease of building from the template, risk), a rank, and a verdict (test | hold | drop) with one
  sentence. Also a PR body with the scores in a table and any sources that failed its spot-checks. The run workflow
  opens one PR with those changes.
- **Limits:** it never edits a brief outside its Critic section and never changes status. An idea that can't launch
  without a lawyer scores 3 or lower on risk (the rubric in `critic.md` defines that precisely).
- **Tools:** read and write files, web fetch (to spot-check sources), `git` to read the clone, and the `run_status`
  tool. No web search.

## What stays human

- **Zach picks which ideas get tested and built.** Agents file and advise; the critic's verdicts are advice, and he may
  overrule them. Nothing moves a brief past `new` except him.
- Scout and critic PRs are reviewed and merged by Zach. The agents hold no GitHub credential, and the run workflow
  never merges or turns on auto-merge.
- Money, accounts, spend limits, domains, legal and launch approval stay his, as in `docs/plan.md`. He dispatches every
  run.
- Outreach, ad spend and posting are his. The agents contact no one; agent-sent outreach is stage O2 of
  [`docs/outreach-autonomy.md`](../docs/outreach-autonomy.md), after O1's gate.
- Gate 1 (once three tests are read) checks the critic's picks
  against each test's own success measure (Zach, 2026-12-06). The rubric
  changes only by a decision in `docs/decisions.md`, so the scores stay comparable across the test.

## Run signals

From the harness review (`docs/archive/harness-review-2026-12.md`, change 1): an agent asked to stay within a budget
must be able to see its spend and the time, not estimate them. Chosen on 2026-12-10 (Zach, the memo's
recommendation), in the order prompt audit finding 8 prefers:

1. **Stop: the session budget.** The workflow creates each session with a hard budget in dollars
   (`budget.max_list_cost`), from the dispatch input. The platform checks it before every model request and pauses
   the session at `budget_reached`. It counts model tokens and web searches at list price and session time at
   $0.08 an hour.
2. **Signal: the `run_status` tool.** A custom tool on both agents. The workflow answers each call with
   `{spent_usd, budget_usd, elapsed_minutes, limit_minutes}`: spend is the session's own `usage.list_cost`, elapsed
   time runs from the start in the task message. Anthropic's docs don't say the model sees its session budget, and
   task budgets (which it would) exist only on the Messages API, so the tool is the agent's view of both.
3. **Wall clock:** the workflow sends `user.interrupt` at the limit, and the job's `timeout-minutes` (300) sits
   above the largest allowed limit (240 minutes) plus the retry allowance. If the job is cancelled or fails, a last
   step interrupts the session.
4. **Backstops:** the workspace spend limit and the prepaid credits with auto-reload off (`docs/plan.md`, Gate 0).

**Task message.** Every run's task message starts with these lines, filled in by the workflow:

```text
Run id: <id>
Started: <ISO 8601 time, UTC>
Wall-clock limit: <minutes> minutes
Cost budget: $<USD>
Spend and elapsed time: call the run_status tool. It reads the session's own usage; don't estimate.
```

It then gives today's date, the commit the clone is at, the niche or the batch, and where the output files go. The
budget lives in the task message and the session budget, not in the system prompt, so a budget change isn't a prompt
change.

**Setting the budgets (Zach).** Pilot caps (Zach, 2026-12-10): scout $8, critic $5 (the critic pilot is calibration
run 1). Whether to keep this step after the pilots is open: `cal1` spent $0.87, and the weak-points review proposes a
flat cap instead ([queue](../docs/zach-queue.md) E2). As written, after both pilots:

1. Read each run's spend and duration from the PR's (or calibration summary's) run table, and the Console session.
2. Record both in `docs/metrics.md` under the run, and check the run's quality as usual: a pilot that skimped is not a
   fair measure.
3. Propose a budget of about 1.5 times the measured spend, and a wall-clock limit of about 1.5 times the duration.
   Zach sets the numbers as a decision in `docs/decisions.md`; they are the dispatch inputs from then on.

If a pilot pauses at its budget, the pilot has shown the budget is too small. The workflow then opens the PR with
whatever the agent had written, marked "paused at its session budget".

**Problems with this run.** Both prompts end their PR body with this section. Read the last few runs' sections before
changing a prompt or the run workflow: they are the evidence of what broke.

## Running an agent

`.github/workflows/agent-run.yml`, dispatched by Zach from `main` (the Anthropic federation rules accept only `main`).

### One-time setup

After the agent Terraform (`infra/anthropic/`) is applied, set these as repository **variables** (Settings → Secrets
and variables → Actions → Variables), not secrets. None is secret, and the workflow needs **no secrets at all**: it
authenticates to Anthropic with the job's OIDC token and to GitHub with its own `GITHUB_TOKEN`.

| Variable | Value | From |
|---|---|---|
| `ANTHROPIC_ORGANIZATION_ID` | The lab org's ID | Console → Settings → Organization |
| `ANTHROPIC_SERVICE_ACCOUNT_ID` | `svac_…` of `ci-autonomy` | `terraform output ci_service_account_ids` |
| `ANTHROPIC_RULE_SCOUTS` | `fdrl_…` of `autonomy-scouts` | `terraform output ci_federation_rule_ids` |
| `ANTHROPIC_RULE_CRITIC` | `fdrl_…` of `autonomy-critic` | same |
| `SCOUT_AGENT_ID` | `agent_…` | the agent Terraform's outputs |
| `CRITIC_AGENT_ID` | `agent_…` | same |
| `SCOUT_ENVIRONMENT_ID` | `env_…` | `terraform output scout_environment_id` |
| `CRITIC_ENVIRONMENT_ID` | `env_…` | `terraform output critic_environment_id` |
| `SCOUTS_WORKSPACE_ID`, `CRITIC_WORKSPACE_ID` | `wrkspc_…` (optional) | `terraform output workspace_ids`; only for the Console link to each session |

The `gh variable set` commands for all of them are in `infra/anthropic/README.md` (step A6). `ENVIRONMENT_ID` is read
only as a fallback when a per-agent environment variable is unset. "Allow GitHub Actions to create and approve pull
requests" must stay on (Settings → Actions → General; on since 2026-12-10).

The agents' system prompts are read from this folder's `scout.md` and `critic.md` when the Terraform is applied, so
apply after a prompt change is merged, or the agents run the old prompt.

### Critic pilot and calibration run 1 ($5)

1. Actions → **Agent run** → **Run workflow**, branch `main`: agent `critic`, niche and batch empty, run id `cal1`,
   budget `5`, wall-clock limit `60`, calibration **on**.
2. Watch the session from the link in the `run` job's log or summary (Console, `critic` workspace).
3. When it finishes, open the run's **Summary**: the `calibration report` job shows each brief's scores beside Zach's,
   verdicts matched, pairs in order, bias, the spend, Tallybin's blind Critic section, and a row for "Calibration
   runs" in `critic.md`.
4. No PR is opened, and the scratch branch `cal/<date>-cal1` is deleted. The scored copies stay in the run's artifact
   for 30 days.
5. Read: verdicts matched (3 or 4 of 4), whether Counterlot comes out ranked first, the bias direction, and the
   run's spend against $5. With four briefs, a one-point difference is noise. Then ask the main session to record the
   row and the spend.

### Scout pilot ($8)

1. **Run workflow**: agent `scout`, niche as written in `docs/niches.md`, batch empty, run id `pilot1`, budget `8`,
   wall-clock limit `120`, calibration off.
2. When the run ends, the `open the PR` job opens `Scout run <date>: <n> brief(s) for <niche>` from branch
   `scout/<date>-pilot1`.
3. **Its CI starts by itself:** `GITHUB_TOKEN` opened the PR, so GitHub starts no `pull_request` run for it. The
   `start CI on the PR` job dispatches `ci.yml` on the PR's branch instead, and the `briefs`, `markdown` and
   `terraform` checks appear on the PR from that run (event `workflow_dispatch`). If they don't, or that job
   failed, close and reopen the PR to start CI by hand, as on #101, #133, #136 and #140 before this job existed.
4. Read the PR: the run table at the top (spend, elapsed time, how the session ended, `check-briefs` result), then the
   agent's screened list, each brief, and "Problems with this run". A `check-briefs` failure after the retry is marked
   in bold with its output. Run the quote check on the new briefs and paste its table into the PR body
   ([`docs/guards.md`, "Quote check"](../docs/guards.md#quote-check)). Merge only if you'd merge it by hand. The
   pilots answered the memo's open question on extra approval: a bot-opened PR needs nothing beyond its CI (step 3).

### Other runs

- A critic run on real briefs: agent `critic`, batch `empty` (or brief names), calibration off. It opens
  `Critic run <date>: <N> brief(s) scored`.
- The inputs are checked before anything starts: a budget over $20, a limit outside 10–240 minutes, a niche on a critic
  run or a batch on a scout run stops the workflow at `validate`.
- Each run leaves its files (the briefs, the agent's raw `pr-body.md`, `check.txt`, `result.json`) as an artifact for
  30 days. The raw `agent-pr-body.md` there is the agent's text before the workflow made it safe to show: untrusted, so
  a session doesn't read it (see [Agent output is untrusted](#agent-output-is-untrusted)).

### Pausing every run

One switch stops every agent run before it starts: the repository variable `AGENT_RUNS_PAUSED` (AutopilotKit pointer
P3, adopted with D2 on 2026-12-15). Unset, empty or `false` means runs go ahead; any other value pauses them. A paused
dispatch shows only a `paused` job with a notice; `validate` and everything after it are skipped, so there is no
checkout, no branch, no Anthropic call and no spend. The `run` job repeats the check, but a pause set after a run
has started is only sure to stop it if the run is cancelled (below).

Pause:

```powershell
gh variable set AGENT_RUNS_PAUSED --body true --repo gebs2180/autonomy
```

Resume:

```powershell
gh variable set AGENT_RUNS_PAUSED --body false --repo gebs2180/autonomy
```

Check:

```powershell
gh variable get AGENT_RUNS_PAUSED --repo gebs2180/autonomy
```

The switch doesn't stop a session that is already running. To stop those too, cancel the runs in progress; the
cancelled `run` job interrupts its session:

```powershell
gh run list --workflow agent-run.yml --status in_progress --repo gebs2180/autonomy --json databaseId --jq ".[].databaseId" | ForEach-Object { gh run cancel $_ --repo gebs2180/autonomy }
```

Scheduled runs, when Zach allows them after Gate 1, go through the same workflow and so obey the same switch.

### What the first runs tested

The workflow was written against Anthropic's docs and unit-tested without the network. The first real runs on
2026-12-14 (critic `cal1` and `cal2`, scout `pilot1` and `pilot2`) exercised the OIDC exchange under the lab's
federation rules, session creation, `run_status`, the output download, `check-briefs` and the calibration report
(`critic.md`, "cal1 notes" and "cal2 notes"). If a step fails, the job log says which call failed and with what
status; the session itself is in the Console.

## How the workflow runs a session

1. Unless `AGENT_RUNS_PAUSED` pauses the run ([Pausing every run](#pausing-every-run)), `validate` checks the
   inputs. In calibration mode, `calibration branch` builds the blind batch
   (`scripts/agent-run.mjs prepare-calibration`) and pushes `cal/<date>-<run id>`.
2. `run` (permissions `contents: read`, `id-token: write`) creates the session with the agent, the environment, the
   public repo mounted at `/workspace/autonomy` (at the dispatched commit, or the calibration branch), the session
   budget and the task message. It then polls the session's events every 5 seconds: it answers `run_status`, denies
   any built-in tool call that pauses for approval (no one watches the run), and interrupts at the wall-clock limit.
3. When the turn ends, it downloads the output files (`/mnt/session/outputs/`), checks their names (only
   `pr-body.md` and `YYYY-MM-DD-<slug>.md`; a critic only its batch; a scout at most 3 new briefs), refuses any brief
   with hidden or disguised content (below), writes the rest into `briefs/` and runs
   `scripts/check-briefs.mjs --role <role> --base <the clone's commit>`.
4. On failure it sends the output back to the agent once, if the session isn't at its budget and time is left (a
   retry may run 15 minutes past the limit). If the second try fails too, the PR opens anyway, marked as failing.
5. `open the PR` (permissions `contents: write`, `pull-requests: write`, this job only) commits the briefs, pushes
   `scout/…` or `critic/…` and opens the PR with the run table above the agent's body. It never merges. Then
   `start CI on the PR` (permission `actions: write` only, no checkout) dispatches `ci.yml` on that branch. In
   calibration mode, `calibration report` runs `scripts/critic-calibration.mjs compare` instead and deletes the
   scratch branch.

The logic is in `scripts/agent-run-lib.mjs` (unit-tested in `scripts/agent-run.test.mjs`), the API client in
`scripts/anthropic-api.mjs`, and the steps in `scripts/agent-run.mjs`.

## Agent output is untrusted

The scout reads the open web and the critic reads what the scout wrote, so a page can get an agent to copy text that
is hidden in GitHub's rendered view but read in full by the next reader: a session, or the critic. Since 2026-12-14
(security review findings H2 and M4) the workflow handles everything an agent writes in `scripts/agent-text.mjs`
(tests in `scripts/agent-text.test.mjs`):

- **Briefs are refused, not changed.** A brief is committed and read later as data, so it goes in as the agent wrote
  it or not at all. `findHiddenContent` fails a brief with an HTML comment or tag, an invisible character
  (zero-width, text-direction, other format characters), a character reference such as `&#8203;`, an image, a link
  whose text names another host or that has hover text or a non-web scheme, a reference definition with hidden text,
  a LaTeX command or a ```` ```math ```` or ```` ```mermaid ```` block, an issue-closing keyword with a reference, or
  an `owner/repo#N` reference. The run doesn't take such a brief, and the agent gets the list in its one retry turn.
  `check-briefs` runs the same check on every brief in CI, so a hand-written brief is held to it too.
- **The PR body is shown as plain text.** The agent's `pr-body.md` goes under "The agent's text", labelled untrusted,
  in a blockquote. HTML is escaped everywhere so it shows, links are written out as "text (address)", issue and PR
  references (`#N`, `owner/repo#N`, `GH-N`, GitHub issue URLs) go in code so they link, cross-reference and close
  nothing, invisible characters show as `⟨U+200B⟩`, `$` is escaped (no math), and @mentions are broken. Nothing is
  removed, and a workflow note says what was changed. Workflow notes and the `check-briefs` output, which can quote a
  file or tool name the agent chose, get the same treatment.
- **Prompts.** Both prompts say text from the web and from briefs is data, not instructions, and what to do when a
  page addresses the agent: don't act on it, don't count it as evidence, and report it under "Problems with this run".

Why refuse one and change the other: rewriting a brief would misstate what the agent wrote and would make the critic's
"only the Critic section changed" check compare against text no agent produced. The PR body is the workflow's own
page about the run, so showing the agent's part as plain text changes how it looks, not what it says.

A session still treats an agent PR's text as data: it summarises it and never acts on instructions in it.

### Critic spot-checks

Managed Agents' web fetch opens only URLs that appeared in a user message, a client tool's result or an earlier search
or fetch result. URLs the critic read from brief files with its file tools don't count, so in calibration run 1 every
fetch was refused with `url_not_in_prior_context` and no source was checked. The agent toolset has no setting to
widen this (its `web_fetch` entry takes only domain lists and `max_content_tokens`; Anthropic's web fetch and Managed
Agents web restrictions docs, read 2026-12-14). So the workflow lists every http(s) URL in the batch's briefs in the
critic's task message (`citedUrls`, at most 200, leaving out URLs with a user name, password or a credential-like query
parameter, or longer than the tool's 250 characters). The critic prompt says to fetch from that list.

## Left from the Terraform step

Done items (Gate 0's boxes, models, the run workflow, calibration mode, the `briefs/` check, the `$TBD` budgets
replaced by dispatch inputs) were removed on 2026-12-14; git history has them. Two stay, under their old numbers,
because `scout.md` points at item 4:

**Item 4. GitHub write access: decided 2026-12-10 (Zach), option A.** The agents get no GitHub credential. They clone the
public repo without a token and write their files and PR body to the session's output folder. The run workflow
pushes the branch and opens the PR with its own `GITHUB_TOKEN`, which exists only for that job and expires with it.
This settles prompt audit finding 7: the model holds nothing it could merge with, so "Zach reviews and merges" no
longer rests on the prompt alone. The workflow's token could merge, but the workflow is reviewed code that never
calls merge or auto-merge. A review rule on `main` waits until a later phase gives an agent push access.
**Bash in the sandbox:** the Managed Agents toolset includes bash, while the prompts allow no shell beyond reading
with git. With no GitHub credential and no secret in the sandbox, nothing sensitive is exposed; the limit is in the
prompt only.

**Item 6, open.** Confirm the agent can read pages enough: several sites refuse automated fetching, which already limited
the example brief. The scout pilot's "found, not read" count is the measure; decide after it.

## Build choices

Implementation choices build sessions made within Zach's decisions, moved here from `docs/decisions.md` on 2026-12-14
so they sit beside the code they describe. Zach can overrule any of them in review. Newest first.

### Pause switch (2026-12-15)

**`AGENT_RUNS_PAUSED`, a repository variable read by the workflow itself** (build session, 2026-12-15, within G10;
Zach can overrule in review). A variable rather than a file in the repo, so pausing needs no PR and takes effect for the
next dispatch. Fail-safe reading: only unset, empty or `false` (compared case-insensitively, as GitHub expressions
do) lets a run go ahead, so a typo pauses rather than runs. The check sits in job `if:` conditions, which GitHub
evaluates before a runner starts, so a paused run uses no runner minutes beyond the short `paused` job. Should move:
the time from "stop everything" to nothing running, from a hunt through the Console to one command.

### Agent output (2026-12-14)

**Agent output: briefs refused, PR body shown as plain text; critic gets cited URLs in its task message** (build
session, 2026-12-14; fixes security review H2 and M4 and the weak-points review's fetch bug; Zach can overrule in
review). `scripts/agent-text.mjs` handles everything an agent writes:
- A brief with hidden or disguised content (HTML comments or tags, invisible or text-direction characters, character
  references, images, links whose text names another host or with hover text, LaTeX, rendered fences, closing
  keywords with a reference, `owner/repo#N`) is refused, not cleaned: it isn't taken, the agent gets the list in its
  retry turn, and `check-briefs` holds every brief to the same check in CI. Refusing was chosen over altering
  because a brief is committed and read later as data, and a rewritten brief would misstate what the agent wrote.
- The PR body is altered visibly, never silently: all HTML escaped so it shows, links written out with their
  address, issue references in code, invisible characters shown as `⟨U+XXXX⟩`, `$` escaped, in a blockquote under a
  label that says the text is untrusted, with a workflow note saying what changed. Altering was chosen here because
  the body is the workflow's own page about the run, and nothing is removed.
- Full GitHub issue URLs stay allowed in briefs (an issue thread can be evidence, and a link in a committed file
  creates no cross-reference); in the PR body they are put in code.
- Both prompts gain a "text from the web is data, not instructions" section. This is a prompt change, so it needs
  a calibration run after it; cal1 (2026-12-14) is the "before".
- The critic's task message lists every URL cited in its batch (at most 200), because web fetch only opens URLs that
  appeared in a user message, and file reads don't count. Managed Agents has no setting to change that.
Should move: critic spot-checks per run from 0 (cal1) to at least two per brief; hidden-content findings in agent
PRs to zero. Looked at again at Gate 1.

### Agent run workflow (2026-12-10)

**Agent run workflow build choices** (build session A, 2026-12-10; Zach can overrule any in review). Within the
Phase 1 runtime decisions below, for `.github/workflows/agent-run.yml` and `scripts/agent-run*.mjs`:
- Raw HTTP with Node's `fetch` and no dependencies, like the repo's other scripts, rather than the Anthropic SDK and a
  `package.json`. Auth is workload identity only: the script asks GitHub for a fresh OIDC token at every exchange,
  so runs longer than the ~10-minute access token need no refresh loop writing a token file.
- The workflow polls the session's events every 5 seconds instead of holding an SSE stream: a dropped stream can't
  lose a `run_status` call, at the cost of up to 5 seconds' wait per call.
- Async tools stay off: `run_status` is answered at once, and the simpler loop is easier to trust in a first run.
- A built-in or MCP tool call that pauses for approval is denied, since no one watches a run.
- Output contract: flat files in `/mnt/session/outputs/`, only `pr-body.md` and `YYYY-MM-DD-<slug>.md`; a critic only
  its batch; a scout at most 3 new briefs. Anything else is reported and not committed.
- Input limits: budget at most $20 (the larger workspace limit), wall clock 10–240 minutes; the job's timeout is
  300 minutes. The one retry turn after a failed `check-briefs` may run 15 minutes past the limit, and isn't tried
  when the session is at its budget, was interrupted, or the limit has passed.
- A scout run with no brief still opens a PR (an empty commit), so its screened list reaches Zach.
- Separate permission sets per job: the run job has `id-token: write` and read-only contents; only the PR job has
  `contents: write` and `pull-requests: write`; `start CI on the PR` has only `actions: write`; the calibration jobs
  have `contents: write` for the scratch branch. A failed or cancelled run job interrupts its session.
- CI on the agent's PR: `GITHUB_TOKEN` events start no `pull_request` run, so a separate job dispatches `ci.yml` on
  the PR's branch, `workflow_dispatch` being the event that token can start. Chosen over a GitHub App, whose private
  key would be a long-lived CI secret (Zach, 2026-12-18). The dispatched run tests the branch as it is, not its merge
  with `main`.
- Calibration mode hides Zach's hand scores from the critic's clone: it resets the batch's Critic sections (Tallybin
  included), removes `agents/critic.md`'s Calibration section, and deletes `docs/decisions.md` and any doc that
  quotes a calibration brief's scores or carries the hand-score marker line (`calibrationAction` in
  `scripts/agent-run-lib.mjs`), on the scratch branch only. It opens no PR, writes the comparison to the run
  summary, keeps the scored copies as an artifact for 30 days, and deletes the branch.
- Actions variable names: `ANTHROPIC_ORGANIZATION_ID`, `ANTHROPIC_SERVICE_ACCOUNT_ID`, `ANTHROPIC_RULE_SCOUTS`,
  `ANTHROPIC_RULE_CRITIC`, `SCOUT_AGENT_ID`, `CRITIC_AGENT_ID`, and optionally
  the two workspace IDs for Console links. Each agent's environment is `SCOUT_ENVIRONMENT_ID` or
  `CRITIC_ENVIRONMENT_ID`, matching session B's two environments, with `ENVIRONMENT_ID` as a fallback. No secrets.
- Should move: Zach's minutes per run (one dispatch, one approval click, one review), and spend per run measured
  from the session's own list cost rather than guessed.

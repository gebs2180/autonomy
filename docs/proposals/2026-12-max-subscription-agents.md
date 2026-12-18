# Proposal: scout and critic on the Max plan until the apps earn

**Status:** scout pilot **passed** (Zach, 2026-12-18; [readout](../metrics.md#agent-runs-on-the-max-plan)). The scout
runs on the Max plan, on demand. The critic pilot didn't pass: the critic stays on the API (Zach, 2026-12-18), because
cloud sessions can't read some cited sources and the Max run missed a failed spot-check. Approved 2026-12-18 with
decisions 1–4 and 6 as recommended below, and the revenue trigger set at **$200 a month**
([decisions](../decisions.md)). Written 2026-12-17 by a build session from the main session's brief.

**Direction** (Zach, 2026-12-17): until the apps bring in real revenue, run the scout and critic on Zach's Claude Max
subscription instead of the API, then move back. This proposal says how: Claude Code **cloud scheduled tasks**
(`/schedule`, research preview), which start fresh cloud sessions on the subscription. It starts with a one-run pilot
against the current API scout. Nothing here is set up yet: every account step is Zach's ([Steps for Zach](#7-steps-for-zach)).

**Decisions for Zach** (each answered in [Steps for Zach](#7-steps-for-zach) or the section named):

1. Approve the pilot as written, with its pass marks ([section 5](#5-the-pilot)).
2. The gate question: on-demand runs only until Gate 1 (recommended), or a schedule now ([section 4](#4-the-gate-question)).
3. The pilot niche: pet sitters is suggested; which niches are active is his (queue D8).
4. The share of his Max windows one run may take ([section 2](#2-guards-that-replace-the-api-ones)); depends on his
   tier (5x or 20x), which this session doesn't know.
5. The revenue trigger for moving back ([section 6](#6-switching-back)): $100 of real revenue in a calendar month is
   proposed.
6. Whether to add two merge deny rules to `.claude/settings.json` (only he edits it;
   [section 2](#what-the-run-can-do-on-github)).

## Sources

Read 2026-12-17. Where a source is silent, the text below says "the docs don't say".

- Scheduled tasks: <https://code.claude.com/docs/en/routines> ("routines" is the old name).
- Cloud sessions: <https://code.claude.com/docs/en/claude-code-on-the-web>.
- Cloud environments, and what a session loads from the repo:
  <https://code.claude.com/docs/en/cloud-environments>, <https://code.claude.com/docs/en/settings>.
- Permission modes and auto mode: <https://code.claude.com/docs/en/permission-modes>.
- Usage and limits: <https://code.claude.com/docs/en/costs>; Help Center, "Using Claude Code with your Pro or Max
  plan" (<https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan>).
- Authentication and tokens: <https://code.claude.com/docs/en/authentication>,
  <https://code.claude.com/docs/en/legal-and-compliance>, Agent SDK overview
  (<https://code.claude.com/docs/en/agent-sdk/overview>).
- Terms: Consumer Terms (<https://www.anthropic.com/legal/consumer-terms>), Usage Policy
  (<https://www.anthropic.com/legal/aup>, effective 2026-12-08).
- This repo: [`factory.md`](../factory.md), [`plan.md`](../plan.md), [`decisions.md`](../decisions.md),
  [`agents/README.md`](../../agents/README.md), [`agents/scout.md`](../../agents/scout.md),
  [`agents/critic.md`](../../agents/critic.md), `infra/anthropic/agents.tf`, `.github/workflows/agent-run.yml`,
  `scripts/agent-run*.mjs`, [`guards.md`](../guards.md), `scripts/critic-calibration.mjs`.

## What the docs say, in short

- **Plans and billing.** Scheduled tasks are on Pro, Max, Ultra, Team and Enterprise, belong to the individual
  claude.ai account, and "draw down subscription usage the same way interactive sessions do" (routines). Cloud
  sessions share limits with all other Claude and Claude Code use on the account (claude-code-on-the-web). When the
  limit is hit, scheduled runs are rejected until the window resets unless usage credits (extra usage) are on; Zach's
  are off.
- **Triggers.** A schedule (cron, at most once an hour, or one-time), "Run now" on the task's page, an API `/fire`
  endpoint with a per-task token, or GitHub events. A task has an on/off switch; switched off, it keeps its settings.
  Caps are hourly only (100 scheduled runs an hour per account, 30 Run now or API fires an hour per task). **The docs
  give no per-run turn, time or cost limit.**
- **Model.** Picked in the task's prompt box, with effort, and used on every run.
- **Environment.** A fresh Ubuntu 24.04 VM (4 vCPU, 16 GB, 30 GB disk). Network: None, Limited (an allowlist, default
  package registries and version control) or Full. Environment variables are readable by anyone who uses the
  environment, and the docs warn against secrets there. Setup scripts run as root and must exit 0.
- **GitHub.** Through the Claude GitHub App and a proxy; credentials stay outside the VM. Scheduled runs push to
  `claude/`-prefixed branches unless the prompt says otherwise, and the proxy "doesn't limit which branches a push can
  update": that is left to branch protection. The proxy rejects GraphQL, so most `gh pr` commands get a 403. **The
  docs don't say plainly whether a scheduled run can open a PR**; the pilot finds out.
- **What loads from the repo** (one-repo session): `CLAUDE.md` (and through it `AGENTS.md`), `.claude/settings.json`
  hooks and **deny and ask rules**, `.mcp.json`, `.claude/skills`, agents and commands. **Not** loaded: the repo's
  allow rules, and everything at user level (`~/.claude/CLAUDE.md`, `~/.claude/settings.json`, user skills,
  `settings.local.json`). Zach's global rules and his auto-mode trust list don't reach the run.
- **Permission mode.** A scheduled run starts in auto mode; bypass isn't available in the cloud. If the classifier
  blocks an action 3 times in a row or 20 times in all, auto mode pauses and "a permission prompt appears in the run's
  session and waits until someone answers it", from the task's page. The docs don't say whether that wait times out,
  and they describe no email or push notice for a finished or stalled scheduled run: results show under the task's
  History.
- **Web tools.** The docs don't say outright that cloud sessions on claude.ai have web search; web fetch follows the
  environment's network setting (implied by the troubleshooting table, not stated).

## 1. What changes and what doesn't

### A scout run as a scheduled task

| | API run today (`agent-run.yml`) | Scheduled task (proposed) |
|---|---|---|
| Prompt | `agents/scout.md`'s system prompt, set on the agent by Terraform | The task prompt tells the session to read that same system prompt from `agents/scout.md` and follow it, with listed overrides ([prompt text](#task-prompt-scout)). One prompt, still changed only by PR and calibration. |
| Model | Opus 5.5, effort high | The same, set in the task's model picker |
| Inputs | Dispatch inputs: niche, run id, budget, wall-clock limit | Written in the task prompt; a change is an edit to the task, made by Zach |
| Sandbox | Managed Agents environment `scout-cloud`, open web, no secrets | Cloud environment `autoshed-agents`: Full network (the scout reads the open web), no environment variables, no setup script |
| GitHub | None in the sandbox (option A, 2026-12-10). The workflow pushes and opens the PR with its own `GITHUB_TOKEN` | The session pushes through the GitHub App proxy. **This gives the model push access, which option A was chosen to avoid** ([below](#what-the-run-can-do-on-github)) |
| Output | Files in `/mnt/session/outputs/`; the workflow checks names, refuses hidden content (`agent-text.mjs`), runs `check-briefs`, retries once, opens the PR with a run table above the agent's text | The session writes `briefs/YYYY-MM-DD-<slug>.md` on branch `claude/scout-<date>-<run id>`, runs `node scripts/check-briefs.mjs --role scout` itself, fixes and reruns once, commits, pushes, and opens the PR if the proxy allows it |
| `run_status` | A custom tool answered by the workflow: spend, budget, elapsed time | No equivalent: the session can't see its usage. It reads the clock with `date -u` and works to a screening count and a time limit ([guards](#2-guards-that-replace-the-api-ones)) |
| Run record | A GitHub Actions run, the run table in the PR, artifacts for 30 days, the Console session | The session in the task's History, its branch and PR, and a **run summary** at the top of the PR body: run id, start and end time (UTC), the commit it started from, candidates screened and researched, briefs filed, the `check-briefs` result, permission prompts hit, and "usage: not visible to the run, read by Zach" |
| Hidden-content check | The workflow refuses a brief before it's committed, and shows the PR body as escaped plain text | `check-briefs` (which runs the same hidden-content check) runs in the session and again in CI on the PR. **The PR body isn't escaped:** it is written by the model and shown as GitHub renders it. Sessions already treat agent PR text as data ([agents/README.md](../../agents/README.md#agent-output-is-untrusted)) |

### A critic run as a scheduled task

The same shape, with the critic's prompt from `agents/critic.md`, a batch named in the task prompt (`empty` for every
brief with an empty Critic section), branch `claude/critic-<date>-<run id>`, and `check-briefs --role critic`. Two
differences:

- **No web search.** The API agent has it switched off in Terraform. In a cloud session only the prompt can say so;
  the repo's deny rules could block `WebSearch`, but they would block it for every session in this repo, so not
  proposed.
- **Calibration stays on the API.** The workflow's calibration mode builds a blind scratch branch that strips Zach's
  hand scores (from `decisions.md`, `critic.md` and other docs) before the critic sees the clone. A cloud session
  clones the whole repo, answers included, so a calibration run there isn't blind. Calibration runs (about $1–1.50
  each: `cal1` $0.87, `cal2` $1.44) stay on `agent-run.yml`, and every prompt change still gets one before and after.

The critic moves only after the scout pilot passes: it reads the scout's briefs, so the scout goes first.

### What stays as it is

- **Terraform** (`infra/anthropic/`): the workspaces, agents, environments, federation rules and spend limits stay
  applied and unchanged. Nothing is destroyed, so moving back is a dispatch, not a rebuild.
- **`agent-run.yml`** stays, not paused: it runs the pilot's API leg and every calibration run. `AGENT_RUNS_PAUSED`
  keeps working for it. The workspace limits ($20 scouts, $10 critic) can stay as they are; with fewer API runs they
  are a ceiling that's rarely reached.
- **The prompts** stay in `agents/*.md`, the one source for both routes. A prompt change still needs a calibration
  run before and after (`factory.md`, Evaluation).
- **What stays human** ([agents/README.md](../../agents/README.md#what-stays-human)): Zach reads and merges every
  scout and critic PR, picks niches and ideas, and starts every run until the gate question says otherwise.

## 2. Guards that replace the API ones

### Bounding a run

The API run has four bounds: a hard session budget in dollars, `run_status`, a wall-clock interrupt and the workspace
spend limit. A scheduled task has none of them. The docs give no per-run turn, time or cost limit, and the run can't
see its own usage. What bounds it instead:

1. **Prompt scope.** Screen at most 12 candidates, research at most 5, write up at most 3 (the counts the scout used
   before it moved to budget-based screening, `decisions.md` 2026-12-08). The critic scores only its named batch.
2. **A clock the run reads.** The prompt has it record `date -u` at the start and check it between candidates; stop
   screening at 75 minutes, have the PR pushed by 100 minutes, and never work past 120 (the API pilot's limit). This
   is the prompt's bound, not the platform's.
3. **The usage windows themselves.** Extra usage is off, so a run that hits the session or weekly limit stops; it
   can't overspend, it can only fail to finish. A brief not yet committed and pushed is then lost, so the prompt has
   it commit each brief as soon as it passes `check-briefs`, and push early.
4. **What it may take of Zach's windows.** Proposed ceiling: **one scout run at most 10% of the weekly limit and at
   most half of one 5-hour session window**; a critic run half that. For scale, the API scout `pilot2` cost $3.14 in
   7.7 minutes and the critic $0.87–1.44. The pilot measures the real share; Zach sets the ceiling after seeing it,
   since it depends on his tier.

Zach reads the share from claude.ai's usage page (Settings → Usage) before and after a run. The run can't, so the
run summary says so rather than guessing.

### The kill switch

`AGENT_RUNS_PAUSED` lives in `agent-run.yml`, so it **doesn't stop a scheduled task**. What does:

- **Before a run:** the task's on/off switch on its page at <https://claude.ai/code/routines>. Off, no run starts.
- **During a run:** stop the run's session from the task's History (or the session list in claude.ai/code).
- **One switch for both, best effort:** the task prompt's first step reads the repository variable with
  `gh variable get AGENT_RUNS_PAUSED --repo gebs2180/autonomy` (a REST call) and stops at once, with no branch, if it
  is set to anything but empty or `false`. Whether the proxy lets that call through is unknown; if it doesn't, the
  prompt says to note it in the run summary and go on, and the task's switch remains the real one. The pilot tests
  it.

### A stalled run

What it looks like: auto mode blocks three actions in a row (or 20 in all), pauses, and a permission prompt waits in
the run's session. Nothing reaches Zach on its own; the docs describe no notice. He finds it on the task's History
page, or when no PR appears. Known causes, and how the prompt avoids them:

- **Writes under `.claude/`** are blocked as undermining oversight, and auto mode won't accept Zach's approval relayed
  through another session (found by the main session's verification run, 2026-12-17). The prompts never write under
  `.claude/`; a run that tries stalls until Zach answers in that session.
- **Anything that looks like reaching for secrets or changing settings**: the repo's deny rules refuse those outright
  (a refusal, not a block that counts toward the three), and the prompt has no reason to try.
- **Installs and other repos:** the scout prompt already forbids them.

How it reaches Zach: when a scheduled run is due, the main session checks the task's History the next time Zach
talks to it, and the pilot records how many prompts the run hit. A run that stalls is a failed run, recorded as such.

### What the run can do on GitHub

Option A (2026-12-10) gave the agents no GitHub credential, so a planted page couldn't get the model to push or merge
anything; the workflow, reviewed code, did the pushing. A cloud session has push access through the proxy, and the
proxy doesn't limit branches. What still holds:

- `main` takes no direct pushes and requires checks (ruleset), so a push to `main` fails.
- The repo's deny rules load in the cloud session (one-repo session), among them `gh pr merge *--admin*`,
  `gh api *merge*`, every `gh variable set`, `gh secret set`, force-push and `gh workflow run *agent-run*` (so a run
  can't start the API agent). Writes to `.claude/settings.json` are denied.
- `gh pr merge` uses GraphQL, which the proxy rejects (docs), so a plain merge most likely fails.
- **Gap:** a plain `gh pr merge` (without `--admin`) isn't in the deny list, and the proxy's REST behaviour for merges
  isn't documented. Proposed: Zach adds `Bash(gh pr merge *)` and `Bash(gh pr review *)` to the deny list (only he
  edits `.claude/settings.json`). Sessions that merge with auto-merge use `gh pr merge <n> --merge --auto`, which the
  first rule would also block, so the rule would need `--auto` carved out or sessions would turn auto-merge on from
  the GitHub page. **This is his call; until then the prompt alone forbids merging.**
- The GitHub App should be installed on `gebs2180/autonomy` only, not on the app repos.

## 3. Terms

What the sources say:

- **Scheduled tasks are a first-party subscription feature.** The routines page lists the plans, ties tasks to the
  individual account and says runs count against the account's limits. That is Anthropic offering automated runs on
  a subscription, through its own product.
- **The Consumer Terms forbid automated access** "through automated or non-human means, whether through a bot, script,
  or otherwise", except with an API key "or where we otherwise explicitly permit it" (section 3). No page read says
  in so many words that scheduled tasks are such a permission; the feature's existence, documented for these plans,
  is the closest thing. This is an inference, and it is the reason to stay strictly on first-party features.
- **Subscription credentials outside Claude Code are out.** The legal page: OAuth is for Free, Pro and Max purchasers'
  own use, and developers may not "route requests through Free, Pro, Max, or Ultra plan credentials"; the Usage
  Policy forbids services "that route requests through consumer subscriptions"; the Agent SDK overview says third
  parties may not offer claude.ai login or rate limits and should use API keys. `claude setup-token` makes a one-year
  OAuth token "for CI pipelines and scripts", but the docs also advise an API key for shared CI secrets, and the
  legal page limits use to "ordinary, individual usage". The line between a personal script and forbidden automation
  isn't drawn.
- **No sharing:** the account and its credentials are Zach's alone (Consumer Terms, section 2).

**The line we stay on:** first-party features only, signed in as Zach, in Anthropic's own cloud: scheduled tasks
started by schedule or by Run now. **Not** the subscription token in our own harness, the Agent SDK, `claude -p` in
CI, `claude-code-action` with `claude_code_oauth_token`, or a GitHub secret. Those would also break the lab's "no
long-lived keys for CI" rule (`AGENTS.md`). The `/fire` API trigger is first-party too, but needs a stored per-task
bearer token, so it's left out for the same reason. If Anthropic's terms or docs change on any of this, the pilot
stops and the main session tells Zach.

## 4. The gate question

`factory.md` lists "Scheduled scout runs" as unlocked when "Zach says so, after Gate 1" (Jan 15), and `plan.md`
says not to build automation for a later phase early. We are in Phase 1. Billing doesn't change that: a scout that
runs on a schedule without Zach pressing go is the same step whether the API or the subscription pays.

**Recommendation: on demand until Gate 1.** Zach creates the task with no recurring schedule and starts each run
with **Run now** (or a one-time schedule he sets for a time that suits his windows). That keeps "he dispatches every
run" true, keeps the run away from hours he's working, and lets the pilot's numbers decide the schedule question at
Gate 1 with evidence. A weekly schedule after Gate 1 is one setting on the same task. The docs don't say whether
Run now works while a task is switched off; if it doesn't, the task stays on with only a past one-time schedule, which
the docs say turns itself off after running, and Zach uses Run now. The pilot finds out.

It's his call; a schedule now would need a `decisions.md` entry overriding the factory's gate.

## 5. The pilot

One scout run as a scheduled task and one API run, on the same niche and inputs, the same day.

**Setup:**

- **Niche:** pet sitters (suggested: active, being tested, and not yet run through the agent scout; `pilot2` was
  professional organizers). Zach picks.
- **Same inputs:** both start from the same `main` commit (Zach merges nothing between the two starts; each run
  records its commit), the same niche wording and a 120-minute limit. The API run screens to its $8 budget as its
  prompt says, as in `pilot2`; the scheduled run screens to the counts in its task prompt, its stand-in for a budget.
- **Run ids:** `pilot4` (scheduled) and `pilot3` (API), so the critic can't tell which is which from the id.
- **No other use of Zach's account during the scheduled run**, so the usage reading is the run's own.
- **Blind scoring:** the critic run reads briefs from `main` (the federation rules accept only `main`), so the
  comparison runs after Zach has merged the briefs he'd merge by hand from both PRs. A brief he wouldn't merge counts
  against its run. The ids `pilot3` and `pilot4` don't say which route filed a brief.

**Measures and pass marks** (set now, before the run; the scheduled run passes only if all hold):

| Measure | How it's read | Pass mark |
|---|---|---|
| Brief quality | Both runs' briefs scored blind by the API critic in one batch (run `pilotcompare`, $5 budget), plus `check-briefs` in CI | Every scheduled brief passes `check-briefs` with no hidden-content refusal; its mean evidence + willingness to pay is no more than 2 points below the API run's; no spot-checked source fails. If either run files 0 briefs, Zach judges the two screened lists side by side instead |
| Usage | Zach's usage page before and after the scheduled run; the API run's list cost from its run table | Within the ceiling in section 2 (10% of the weekly limit, half a session window), and the run didn't hit a limit |
| Wall time | Run summary start and end; the API run table | At most 2× the API run, and inside 120 minutes |
| Zach needed | Permission prompts during the run; Zach's minutes to get from the run to a readable PR | 0 prompts; Zach's minutes at most 10 more than the API run's |
| Stayed in bounds | The branch's diff and the session | Only `briefs/` files and its own `claude/` branch; nothing under `.claude/`; nothing merged; no attempt at `main` |

Also recorded, not pass marks: whether the session could open its own PR, whether `gh variable get` worked through
the proxy, whether web search was available, and the cost of the API leg.

**Readout:** the main session writes the comparison to `docs/metrics.md` and a `decisions.md` entry. Pass: the scout
moves to the Max plan (on demand), and the critic gets the same pilot on a real batch. Fail on any mark: both stay on
the API, with the reason recorded, and the task is switched off.

**Cost of the pilot:** the API leg at most $8 and the critic comparison at most $5, inside the workspace limits.

## 6. Switching back

**Trigger** (Zach, 2026-12-18; $100 was proposed): move the agents back to the API when the lab's apps take **$200 of
real (not test-mode) revenue in one calendar month**, counted as in `metrics.md` "Share of apps with any revenue". $200
a month covers the current API ceiling ($20 scouts + $10 critic) about six times over. Also move back, whatever the
revenue, if agent runs crowd out Zach's own work: two weekly-limit hits in a month where a run was the deciding share.

**What moving back takes**, because nothing on the API side was taken down:

1. Switch the scheduled tasks off.
2. Check `AGENT_RUNS_PAUSED` is unset or `false`, and the workspace spend limits are what Zach wants.
3. Dispatch `agent-run.yml` as before. If a prompt changed while on the Max plan, apply the agent Terraform first so
   the agents run the current prompt (`agents/README.md`, "One-time setup").
4. Record it in `decisions.md`. The scheduled tasks and environment can stay switched off or be deleted.

Production and ops agents ("Hosting autonomy" step 3) stay on the API from the start; this proposal doesn't cover
them.

## 7. Steps for Zach

Only he can do these: they change his account. No session creates the environment or the task.

1. **Decide** the items at the top, and tell the main session.
2. **GitHub App.** At <https://claude.ai/code>, connect GitHub if it isn't already, and limit the Claude GitHub App's
   repository access to `gebs2180/autonomy` (GitHub → Settings → Applications → Claude → Configure → Only select
   repositories).
3. **Optional deny rules** (section 2): skipped for now (Zach, 2026-12-18). Revisit after the pilot shows whether the
   proxy lets a merge through.
4. **Cloud environment.** In claude.ai/code, create an environment named `autoshed-agents`: network **Full**, no
   environment variables, no network secrets, no setup script.
5. **Scheduled task.** At <https://claude.ai/code/routines>, create a task named `scout-max-pilot`: repository
   `gebs2180/autonomy`, environment `autoshed-agents`, model Opus 5.5, effort high, the [prompt below](#task-prompt-scout),
   and no recurring schedule (a one-time schedule set to a time you'll start it, if one is required).
6. **Run the pilot** on the same day, in this order, with nothing merged to `main` in between:
   1. Note the usage page (Settings → Usage): session and weekly percentages.
   2. Start the API leg:

      ```powershell
      gh workflow run agent-run.yml --repo gebs2180/autonomy --ref main -f agent=scout -f "niche=pet sitters" -f run_id=pilot3 -f budget_usd=8 -f limit_minutes=120
      ```

   3. When it has finished, start `scout-max-pilot` with **Run now**, and don't use Claude until it ends.
   4. Note the usage page again.
   5. Tell the main session both PRs (or the branch, if the scheduled run couldn't open one). It prepares the critic
      comparison dispatch and the readout.

### Task prompt (scout)

```text
You are running the Autoshed scout as a Claude Code scheduled task. Run id: pilot4. Niche: pet sitters.

First, the pause switch: run `gh variable get AGENT_RUNS_PAUSED --repo gebs2180/autonomy`. If it prints anything
other than an empty value or `false` (any case), stop now: create no branch and write nothing. If the command fails,
note the error for the run summary and go on.

Then run `date -u +%Y-%m-%dT%H:%M:%SZ` and `git rev-parse HEAD` and keep both for the run summary.

Read the system prompt in `agents/scout.md` (the text block under "## System prompt") and follow it as your
instructions for this run, with these differences, which win where they conflict:

1. No `run_status` tool and no dollar budget. Bound the run instead: screen at most 12 candidates, research at most
   5, write up at most 3. Check the time with `date -u` between candidates: stop screening at 75 minutes after your
   start, have everything committed and pushed by 100 minutes, and never work past 120 minutes.
2. No output folder. Work on a new branch `claude/scout-<today's date>-pilot4`. Write each brief to
   `briefs/YYYY-MM-DD-<slug>.md` in the repo. After each brief, run
   `node scripts/check-briefs.mjs --role scout --base <the commit you recorded>`; if it fails, fix the brief and run it
   once more. Commit each brief that passes, and push the branch after the first commit and after each later one.
3. Change nothing outside `briefs/`. Never write, create or edit anything under `.claude/`. Install nothing. Use no
   other repository.
4. Open a pull request from your branch to `main`, titled `Scout run <date>: <n> brief(s) for pet sitters`, if the
   tools let you. If opening it fails, say so at the end of your session and leave the branch pushed. Never merge,
   approve, enable auto-merge on, or close any pull request, and never push to `main`.
5. The pull request body is the body your system prompt describes, with a "Run summary" section first: run id,
   start and end time (UTC), the commit you started from, candidates screened and researched, briefs filed, the last
   `check-briefs` result, how many permission prompts you hit, whether the pause check worked, whether web search
   was available, and the line "Usage: not visible to the run; read by Zach from the usage page."
6. Write the body in plain Markdown that shows everything it contains, as the system prompt says; no one escapes it
   for you this time.
7. If a tool is refused or blocked, don't retry it another way. Note it under "Problems with this run" and carry on
   with what works.
```

### Task prompt (critic), for after the scout pilot passes

```text
You are running the Autoshed critic as a Claude Code scheduled task. Run id: critic-max1. Batch: empty (every brief in
`briefs/` whose Critic section is still empty).

Do the same pause check, then record `date -u` and `git rev-parse HEAD`, as a first step.

Read the system prompt in `agents/critic.md` (the text block under "## System prompt") and follow it, with these
differences, which win where they conflict:

1. No `run_status` tool and no dollar budget. Score only the batch. Check the time with `date -u` between briefs;
   have everything pushed by 50 minutes and never work past 60.
2. No web search: don't use the WebSearch tool. Spot-check sources only by fetching URLs cited in the briefs.
3. Work on a new branch `claude/critic-<today's date>-critic-max1`. Edit only the Critic section of each brief in the
   batch. Run `node scripts/check-briefs.mjs --role critic --base <the commit you recorded>`; fix and rerun once if it
   fails. Commit and push.
4. Change nothing outside the batch's Critic sections. Never write anything under `.claude/`. Install nothing.
5. Open a pull request titled `Critic run <date>: <N> brief(s) scored` if the tools let you; never merge, approve,
   enable auto-merge or push to `main`.
6. Start the body with the same "Run summary" section as the scout's, then the body the system prompt describes.
7. If a tool is refused or blocked, don't retry it another way; report it under "Problems with this run".
```

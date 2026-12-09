# Agents

Prompts and settings for the lab's Phase 1 agents, written as markdown so they can be wired into Terraform later
(`anthropic_beta_agent` and related resources, provider `anthropics/anthropic` 0.1.0; see `infra/anthropic/README.md`).
**Nothing here runs.** There is no workflow, schedule or Terraform for these agents yet, and Phase 1 starts only after
Gate 0 passes (`docs/plan.md`). Drafting them early is allowed by the 2026-12-05 decision "Phase 1 prep before Gate 0".

| Agent | File | Workspace | Job |
|---|---|---|---|
| Scout | [`scout.md`](scout.md) | `scouts` | Researches one niche and files briefs. |
| Critic | [`critic.md`](critic.md) | `critic` | Scores and ranks a batch of briefs. |

The `builders` and `ops` workspaces and their agents are Phase 2 and 3 and are not drafted.

## Scout

- **Input:** a niche, a run id, a cost budget in USD, and the repo checkout (`docs/scout-brief.md`, `briefs/`).
- **Output:** one PR with 0–3 new files `briefs/YYYY-MM-DD-<slug>.md` in the `docs/scout-brief.md` format, with
  status `new`, and a PR body listing every candidate it screened and why it dropped the rest.
- **Limits:** hard filters (no grading, pricing or anything Rawmark does; nothing that needs a lawyer; no Pokémon names,
  logos or card art; nothing for the financial services industry; at least three independent sources) and "flag,
  don't decide" on every legal, trademark and overlap question. It screens as widely as its budget allows and writes
  up at most 3.
- **Tools:** web search, web fetch, read and write repo files, `git` and `gh` for a branch and a PR.

## Critic

- **Input:** a batch of briefs (named, or all with an empty Critic section), a run id and a cost budget.
- **Output:** one PR that changes only the Critic sections of those briefs: four scores from 1 to 10 (evidence,
  willingness to pay, ease of building from the template, risk), a rank, and a verdict (test | hold | drop) with one
  sentence. Also a PR body with the scores in a table and any sources that failed its spot-checks.
- **Limits:** it never edits a brief outside its Critic section and never changes status. An idea that can't launch
  without a lawyer scores 3 or lower on risk (the rubric in `critic.md` defines that precisely).
- **Tools:** read and edit repo files, web fetch (to spot-check sources), `git` and `gh`. No web search.

## What stays human

- **Zach picks which ideas get tested and built.** Agents file and advise; the critic's verdicts are advice, and he may
  overrule them. Nothing moves a brief past `new` except him.
- Scout and critic PRs are reviewed and merged by Zach. The agents don't enable auto-merge.
- Money, accounts, spend limits, domains, legal and launch approval stay his, as in `docs/plan.md`.
- Outreach, ad spend and posting are his. The agents contact no one.
- Gate 1 (Jan 15) checks the critic's picks against real landing-page signups. The rubric changes only by a decision in
  `docs/decisions.md`, so the scores stay comparable across the test.

## Run signals

From the harness review (`docs/research/harness-review-2026-12.md`, change 1): an agent asked to stay within a budget
must be able to see its spend and the time, not estimate them.

**Task message.** Every scout and critic run's task message starts with these lines, filled in by the run workflow:

```text
Run id: <id>
Started: <ISO 8601 time, UTC>
Wall-clock limit: <minutes>
Cost budget: <USD>
Spend and elapsed time: <where to read them>
```

**Where spend and time come from.** Not chosen yet: it depends on what the agent runtime exposes (item 3 below). In
order of preference (prompt audit finding 8, Zach, 2026-12-08):

1. The platform's own budget: a managed-agents session budget (a hard dollar cap per session) and, where the agent
   runs on the Messages API, a task budget, which the model sees and paces against. Both are supported forms, so the
   model isn't relying on a count the workflow wrote by hand.
2. The runtime's own per-session usage and clock, shown to the agent.
3. A read-only "run status" tool the workflow provides that returns spend and elapsed time. A hand-built count can
   make the agent wrap up early if it is wrong, so it comes last.
4. If none of these exists, the wall-clock limit alone, with the workspace spend limit as the only cost stop.

Size any of them from the measured pilot runs below. Whatever is chosen gets written here.

**Hard stops stay.** The workspace spend limit and the prepaid credits with auto-reload off (`docs/plan.md`, Gate 0)
are the backstop if the signal is wrong. The prompts tell the agent this.

**Setting the budgets (Zach).** The `$TBD` numbers are set from one measured pilot run per agent, not a guess:

1. Run the agent once by hand with a generous cap: for the scout, the `scouts` workspace limit; for the critic, a
   batch of the four calibration briefs (`critic.md`, "Calibration") under the `critic` workspace limit.
2. Read the run's actual spend and duration from the Console usage page, and the PR's "spend" line.
3. Record both in `docs/metrics.md` under the run, and check the PR's quality as usual: a pilot that skimped is not a
   fair measure.
4. Propose a budget of about 1.5 times the measured spend, and a wall-clock limit of about 1.5 times the duration.
   Zach sets the numbers, in `scout.md` and `critic.md` and as a decision in `docs/decisions.md`.

**Problems with this run.** Both prompts end their PR body with this section. Read the last few runs' sections before
changing a prompt or the run workflow: they are the evidence of what broke.

## Left for the Terraform step

1. Gate 0's agent-infrastructure boxes: Zach applies `infra/anthropic/` (workspaces `scouts` and `critic`), sets
   workspace spend limits in the Console, and loads prepaid credits with auto-reload off.
2. **Set the `$TBD` cost budgets** in `scout.md` and `critic.md` from measured pilot runs (see "Run signals"), and
   the same numbers as workspace spend limits.
3. Choose models for each agent, and check what `anthropic_beta_agent`, `anthropic_beta_environment` and friends can
   express: system prompt from these files, the tool list, a repo checkout, and whether the agent can see its own
   spend and elapsed time (see "Run signals"). None of this is verified yet.
4. **How agents get GitHub write access.** The federation rule in `infra/anthropic/` gives a short-lived Anthropic
   token, not a GitHub one. Pushing a branch and opening a PR needs a GitHub credential, and the lab rule is no
   long-lived keys. Options to decide (Zach's call): the workflow's own `GITHUB_TOKEN` with `contents` and
   `pull-requests` write permission on a `workflow_dispatch` run, or a GitHub App with short-lived tokens. The federation
   rules allow only `push`, `schedule` and `workflow_dispatch` on `main`, so a manual dispatch fits.
   **Open flag (prompt audit finding 7, not yet decided):** "Zach reviews and merges" is enforced only by the
   prompts. `main` needs no approving review and auto-merge is allowed, so a run token with `pull-requests` write
   could enable auto-merge on its own green PR. Choose a credential that can't merge, or require an approving review
   on `scout/*` and `critic/*` branches. Both are Zach's settings.
5. The workflows that start each agent (manual first), added only after Gate 0 passes. Each run's task message starts
   with the lines in "Run signals".
6. Confirm the agent can read pages enough: several sites refuse automated fetching, which already limited the example
   brief. Decide whether a search or fetch tool with better coverage is needed.
7. Calibration runs before and after any change to either prompt, with `scripts/critic-calibration.mjs` (see
   `critic.md`, "Calibration", and `docs/guards.md`), and again with the first real briefs. The run workflow needs a
   calibration mode: a scratch branch with the calibration briefs' Critic sections emptied (`prepare`), a critic run
   on them that is never merged, and `compare` on that branch.
8. ~~Add a `briefs/` check to CI.~~ Done: `scripts/check-briefs.mjs` (see `docs/guards.md`). The run workflow runs
   it with `--role scout` or `--role critic`, and `--base` set to the commit SHA it recorded before the agent started
   (`git rev-parse HEAD`), after the agent commits. Not `origin/main`: on a shallow checkout it may be missing, and
   once fetched it includes other merges. On failure it sends the output back to the agent once; if the second try
   fails too, the PR opens anyway with the output in its body, marked as failing, for Zach. Neither agent can run it
   itself: their tools allow no shell beyond `git`.

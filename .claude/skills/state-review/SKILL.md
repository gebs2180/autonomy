---
name: state-review
description: Full review of the Autoshed lab's state (architecture, security, operations, progress, process overhead, monetization readiness, improvements), ending in a public report PR, a private report and five ranked actions. Run by Zach on Claude Fable, monthly and before each gate.
argument-hint: "[focus, optional: e.g. monetization]"
disable-model-invocation: true
model: fable
allowed-tools: Bash(git fetch *) Bash(git log *) Bash(git status *) Bash(git rev-parse *) Bash(gh pr list *) Bash(gh pr view *) Bash(gh run list *) Bash(gh run view *) Bash(gh secret list *) Bash(gh variable list *) Bash(node scripts/health-check.mjs*) Bash(node scripts/template-drift.mjs*) PowerShell(git fetch *) PowerShell(git log *) PowerShell(git status *) PowerShell(git rev-parse *) PowerShell(gh pr list *) PowerShell(gh pr view *) PowerShell(gh run list *) PowerShell(gh run view *) PowerShell(gh secret list *) PowerShell(gh variable list *) PowerShell(node scripts/health-check.mjs*) PowerShell(node scripts/template-drift.mjs*)
disallowed-tools: Bash(gh workflow run *) Bash(gh run rerun *) Bash(gh run cancel *) Bash(gh pr close *) Bash(gh pr review *) Bash(gh pr comment *) Bash(gh issue create *) Bash(gh issue comment *) Bash(gh release *) Bash(gh ruleset *) Bash(terraform plan *) Bash(terraform -chdir=* plan *) PowerShell(gh workflow run *) PowerShell(gh run rerun *) PowerShell(gh run cancel *) PowerShell(gh pr close *) PowerShell(gh pr review *) PowerShell(gh pr comment *) PowerShell(gh issue create *) PowerShell(gh issue comment *) PowerShell(gh release *) PowerShell(gh ruleset *) PowerShell(terraform plan *) PowerShell(terraform -chdir=* plan *)
---

# /state-review

A full, verified review of where the Autoshed lab stands, written for a reader with little time. It ends in **one
public report** (a PR to `gebs2180/autonomy` with auto-merge), **one private report** (outside every repo) and
**five ranked actions**, reported to the Autonomy main session.

Focus requested for this run, if any: $ARGUMENTS. A focus gets more depth, not more findings: the caps still hold.

## Rules (read these first; they hold for the whole run)

1. **Read-only everywhere except the two report files.** You may write only
   `docs/reviews/<date>-state-review.md` (through a branch and PR) and
   `~/projects/autoshed-private/<date>-state-review-private.md`. Temporary clones and notes go in your scratchpad
   folder, never in Zach's working folders. Don't pull, check out, stash or reset anyone's clone or worktree:
   `git fetch` only.
2. **No changes to anything live.** No `terraform apply` (or `plan`: it needs credentials), no deploys, no
   `wrangler` writes, no repository, ruleset, secret, variable or account settings, no workflow dispatches or
   reruns, no PR or issue comments, no closing or merging anyone else's PR, no deleting branches.
3. **No email or contact with anyone.** Don't send, draft or forward mail. Don't contact a prospect or a vendor.
4. **Secrets are never printed.** Don't read `.env`, `.dev.vars`, `*.tfvars`, state or plan files (the deny rules
   in `.claude/settings.json` block them; don't work around them). If you must check that a `.env` exists or which
   keys it has, print key names with values masked. Never read a server's `.env`. When a search finds a key-shaped
   string, report its file, commit and first 4 characters only.
5. **Browsing:** no PDFs or file links in a browser (it prompts Zach to download); use web fetch or cite the
   search result. Don't script around sites that block automated reading (Reddit): note the gap and move on.
6. **No guesses.** Every finding carries a link or a command with the lines of output that show it (step 3).
7. **The public repo is public.** No people's names, personal email addresses, prospects or exploitable security
   details in `docs/reviews/`. Those go in the private report only (see "Public or private" below).
8. **Few asks.** The 2026-12-14 weak-points review (finding 7, "Stop doing") warned that reviews which produce dozens
   of asks cost Zach more than they return. The whole report holds at most **5 actions for Zach** and at most **10
   for the main session**. Everything else is a finding with no action, or is dropped.

If you need a decision, data or an action from Zach mid-run, and you are not in the main session, ask the Autonomy
main session (see step 5) and wait; don't ask Zach directly.

## Model

This skill's frontmatter sets `model: fable`, which Claude Code applies to the turn in which Zach types
`/state-review`, not to the session. Follow-up turns, and subagents that inherit the conversation's model, can fall
back to the session's model. So Zach starts the session with **Fable** already selected in the model picker. If you
can see that you are not running on Claude Fable (model id `claude-fable-5-2`), say so in one line at the start and
continue only if Zach confirms. Pass `model: fable` to each subagent you start if the tool takes a model.

The skill runs in the main conversation, not in a forked context, so Zach can watch it and you can start the
dimension subagents yourself.

## Where to run it

On **Zach's computer**, in a local Claude Code session (the desktop app's Code tab or `claude` in a terminal) in
`~/projects/autonomy`. Not in a cloud session: the 2026-12-19 run was in one and couldn't reach the private folder,
the live hosts, Actions secret names or `app-template`'s API (that review's I4). If you can see that you are in a
cloud session, say so in one line at the start and continue only if Zach confirms; then use the fallbacks below and
list everything they didn't cover in the report's "Not read" line.

| Can't reach | Fallback |
|---|---|
| `~/projects/autoshed-private` | Skip the last private reports; say "not read". Send the private findings to the Autonomy main session in your step 5 message, under a "Private findings, for the private folder" heading, so it files them there. If no main session can be reached, give them to Zach in your final message instead. Never write them anywhere else. |
| The live hosts (`node scripts/health-check.mjs` fails on every host at once) | Read the newest scheduled `live-health` run instead: `gh run list -R gebs2180/autonomy --workflow live-health.yml --limit 5`, then `gh run view <id> --log`. Say which run and its time. Don't report the apps as down from a local failure alone. |
| Actions secret and variable names (`gh secret list` refused) | Read which secrets each workflow uses (`secrets.` in `.github/workflows/*.yml`) and whether recent runs' token-check steps passed (`gh run view <id> --json jobs`). Say the names were not listed. |
| `gh api` calls with "merge" anywhere in the command (refused by the deny rule `gh api *merge*`, a path, field or `--jq` filter included) | Merged PRs: `gh pr list --state merged` or `gh pr view <n> --json mergedAt`, or `git log origin/main --merges`. Repo merge settings: `gh repo view gebs2180/<repo> --json squashMergeAllowed,rebaseMergeAllowed,mergeCommitAllowed`. Keep the word out of every `gh api` call. |
| `gh pr merge <n> --merge --auto` refused (step 4) | Ask the main session to turn on auto-merge for the PR, and say so in your report. |

## Whose action it is

- **Zach's:** money, accounts, domains, legal, which ideas get built, launch approval (an app going to `production`
  or charging money), every command that changes a server, account, DNS record or deploy, every secret.
- **Main session's:** everything else that is reversible, under the delegation rule (`docs/decisions.md`,
  2026-12-18): it decides, records the call in `decisions.md`, lists it in the weekly summary, and Zach can overturn
  it. Docs, code PRs, briefs for build sessions, preparing Terraform and checklists for Zach.

An action that needs both (for example, the main session prepares a Terraform change and Zach applies it) is
listed as Zach's, with the main session's part named in it, and costs only Zach's minutes.

## Step 1: Gather

Write raw notes to your scratchpad, not the repo. Start each list with the time you read it.

**This repo** (`gebs2180/autonomy`, the folder you are in; check `git rev-parse --show-toplevel` first):

- `git fetch origin` and read from `origin/main`, not the working tree, if they differ.
- Read: `AGENTS.md`, `docs/factory.md`, `docs/plan.md`, `docs/decisions.md` (newest first; read back to the last
  state review, or the last 30 days), `docs/zach-queue.md`, `docs/metrics.md`, `docs/guards.md`,
  `agents/README.md`, `docs/reviews/README.md`, `.claude/settings.json`, `.github/workflows/`, `infra/*/README.md`.
- **The previous state review:** the newest `docs/reviews/*-state-review.md`, if any. Note its scores and top 5;
  step 4 needs them. If there is none, say "first state review" and use the 2026-12-14 reviews as the baseline.
- The private folder `~/projects/autoshed-private`: file names, plus the newest private security report and the
  previous private state review. Read them for status only; quote nothing from them in the public report.

**The other repos** (`gebs2180/app-template`, `gebs2180/tallybin`, `gebs2180/counterlot`): use `gh`, and for code
make a shallow clone into your scratchpad (`gh repo clone gebs2180/<repo> <scratchpad>/<repo> -- --depth 50`),
never Zach's folders under `~/projects`, which may be behind `origin`.

**For every repo, with `gh`:**

- Open PRs, and recent merges since the last state review (or 30 days):

  ```text
  gh pr list -R gebs2180/<repo> --state open --json number,title,author,createdAt,isDraft,mergeStateStatus
  gh pr list -R gebs2180/<repo> --state merged --limit 100 --json number,title,mergedAt
  ```

- CI: `gh run list -R gebs2180/<repo> --limit 30 --json name,status,conclusion,createdAt,headBranch,event`.
- Rulesets: `gh api repos/gebs2180/<repo>/rulesets`, then each ruleset by id.
- Dependabot alerts: `gh api repos/gebs2180/<repo>/dependabot/alerts --paginate` (a 403 means alerts are off:
  that is a finding, queue B3).
- Visibility and settings: `gh api repos/gebs2180/<repo>` (read the fields; change nothing).
- Secret and variable names with their update dates: `gh secret list -R gebs2180/<repo>`,
  `gh variable list -R gebs2180/<repo>` (names and dates only; values can't be read).
- `.claude/settings.json` deny rules: `gh api repos/gebs2180/<repo>/contents/.claude/settings.json`.

**Live health, read-only:**

- `node scripts/health-check.mjs` from this repo's root: GETs and HEADs to every host in `scripts/live-hosts.json`
  and the deploy-drift check. Nothing else touches a live host: no sign-ins, no form posts, no load.
- The scheduled check's history: `gh run list -R gebs2180/autonomy --workflow live-health.yml --limit 20`.

**Template drift:** `node scripts/template-drift.mjs --template <scratchpad>/app-template <scratchpad>/tallybin
<scratchpad>/counterlot` against the fresh clones.

**Not read, say so in the report:** Zach's mailbox, the Anthropic, Cloudflare, Stripe, Resend and Sentry
dashboards, billing, anything behind a sign-in. Anything you couldn't read goes in the report's "Not read" line, not
in a guess.

## Step 2: Review the seven dimensions

The dimensions, what each covers and each one's **findings cap** are in [`dimensions.md`](dimensions.md). Read it
now.

Run them as parallel subagents where it helps: one subagent per dimension, or group the small ones (Progress with
Process overhead; Improvements last, by you, after the others return, since it builds on them). Give each subagent:

- the dimension's section of `dimensions.md` and its "Every finding has the same five fields" block;
- the Rules section above, word for word;
- the paths of your scratchpad notes and clones from step 1, so it doesn't fetch everything again;
- its cap, and the instruction to return findings in the five fields, each marked public or private, plus a 1–5
  health score for its dimension with one sentence of reasons.

Health score scale, the same for every dimension:

| Score | Means |
|---|---|
| 5 | Nothing needs doing before the next gate |
| 4 | Small gaps, none urgent |
| 3 | A gap that will cost something by the next gate if left |
| 2 | A gap that costs something now (a buyer, money, a security exposure, a missed date) |
| 1 | Broken or blocking: the lab can't move forward on this until it's fixed |

## Step 3: Verify every finding

Before a finding goes in either report:

- Open its link or rerun its command yourself (not the subagent that found it), and check the evidence says what
  the finding says, at the commit or time stated.
- Security and monetization findings, and every finding in the top 5, get this check from you. For the rest, one
  fresh verifier subagent may check them all in one pass; give it the findings and evidence, not your conclusions,
  and ask it to try to disprove each one.
- A finding whose evidence doesn't hold is dropped. One that holds only in part is rewritten to what holds.
- A finding that repeats an open queue item is kept only if it adds evidence or a new date; it points at the queue
  row (for example "queue B3") instead of becoming a new ask.

## Step 4: Write the reports

**Date:** today's date, `YYYY-MM-DD`. If a state review already exists for today, add `-2`.

### Public or private

A finding goes **only** in the private report if it names a person, a personal email address, a prospect or a
business on an outreach list, or a postal address, or describes a weakness someone could exploit before it is fixed
(a token's scope or expiry, an unguarded route, a missing check that lets something through, a path to data). The
public report may say "N private findings, in the private report" and give their scores' effect, nothing more.
When in doubt, private.

### The public report: `docs/reviews/<date>-state-review.md`

Follow [`report-template.md`](report-template.md). It opens with a one-screen summary: a health score per
dimension, the top 5 actions ranked by value per Zach-minute, and what changed since the last state review. Keep the
whole report under about 300 lines; findings past the caps were dropped in step 2.

**Ranking the top 5:** for each action, estimate its value (what it saves or unlocks: money, Zach's minutes over the
next month, a buyer's answer, a gate date, a closed exposure) and its cost in Zach's minutes (0 for the main
session's own work, plus about 2 for him to read and not overturn it). Rank by value ÷ (Zach-minutes + 2). Say each
one's owner, minutes and what it unlocks. Private findings may be in the top 5 as "private finding P1" with owner and
minutes, no details.

### The private report: `~/projects/autoshed-private/<date>-state-review-private.md`

Same format, private findings only, plus the status of each item from the last private security report. That
folder is not a repo: write the file, don't run git there.

**Never write the private report, or any private finding, into a repo**: not `autonomy` (it is public), not another
repo, not a branch, a commit, a PR body or a comment, and not into a scratchpad inside a clone. If the private folder
can't be reached, use the fallback in [Where to run it](#where-to-run-it).

### The PR

1. Check `git rev-parse --show-toplevel` is this repo, not `C:\Users\chief`.
2. If this checkout has uncommitted changes or isn't on `main`, make a worktree instead of touching it:
   `git worktree add <scratchpad>/state-review-wt -b claude/state-review-<date> origin/main`. Otherwise
   `git switch -c claude/state-review-<date> origin/main`.
3. Add only `docs/reviews/<date>-state-review.md`. Run `npx.cmd markdownlint-cli2 docs/reviews/<date>-state-review.md`
   and fix what it reports.
4. Before committing, search the staged diff for anything that belongs in the private report: names of people,
   `@` addresses other than `@autoshed.app` role addresses, street addresses, prospects' business names, token
   prefixes. Move any hit to the private report.
5. Commit with the co-author line for the model you are, push, write the PR body to a scratchpad file (summary
   table and top 5; no private details), `gh pr create --base main --body-file <file>`, then
   `gh pr merge <n> --merge --auto`. Don't poll checks. It's docs only, so `/code-review` is skipped.
6. Never push to `main` and never force-push.

## Step 5: Report

Send the Autonomy main session one message: the PR link, the summary score table, and the top 5 (owner, Zach's
minutes, what each unlocks), plus the private report's path and how many findings it holds (no details). Find the
session with `ListAgents` or `list_sessions` (titled "Autonomy main session" or "Autoshed main session") and use
`SendMessage` with its id. If you are the main session, or you can't find it, give the same text to Zach in your
final message instead.

Then stop. The main session decides what goes into `docs/zach-queue.md`, adds the review to
`docs/reviews/README.md`, and records any calls in `docs/decisions.md`; this skill doesn't edit those.

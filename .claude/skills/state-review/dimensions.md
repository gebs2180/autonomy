# State review: the seven dimensions

Read by the reviewer (and pasted into each dimension's subagent prompt) during step 2 of
[`SKILL.md`](SKILL.md). Each dimension has a **cap**: the most findings it may report. A finding past the cap is
dropped, not merged into another. A dimension with nothing worth reporting says so in one line; that is a good
result, not a gap to fill.

Every finding has the same five fields:

- **Finding:** one sentence, what is true now.
- **Evidence:** a link (file and line at a commit, a PR, an Actions run, an issue) or a command and the lines of its
  output that show it. No evidence, no finding.
- **Why it matters:** in terms of money, Zach's minutes, a buyer, a gate date or a security exposure.
- **Fix:** the smallest change that removes it.
- **Owner and cost:** `Zach` or `main session` (rules in `SKILL.md`, "Whose action it is"), and the minutes it costs
  Zach (0 if it is the main session's).

Mark a finding **private** when it names a person or a prospect, or when it describes a weakness someone could
exploit before it is fixed (a token's scope or expiry, a missing check that lets something through, a path to data).
Private findings go to the private report only; the public report may say "one private security finding, see the
private report" and nothing more.

## 1. Architecture (cap 5)

Agents, apps, infra and the template.

- `agents/`, `scripts/agent-run*.mjs`, `.github/workflows/agent-run.yml`: is the scout and critic wiring still what
  `agents/README.md` says? Anything built for a phase whose gate hasn't passed (`plan.md`: don't automate early)?
- The apps against the template: run `node scripts/template-drift.mjs` against fresh clones of `origin/main` (see
  `SKILL.md`, "Gather"), not Zach's working folders. Which shared files differ, and does any difference carry a fix
  one side lacks?
- `infra/` (anthropic, apps, outreach-dns): every provider pinned; anything declared that is unused; anything live
  that isn't in Terraform. Read `.tf` files only, never state, plans or tfvars.
- `workers/`: what each Worker does, whether it is deployed and needed now.
- Does the structure still fit a lab run by one person in about one 30-minute sitting a week plus sessions?

## 2. Security (cap 5)

- **Secrets:** search every repo's tracked files and history for key-shaped strings (`gh api` code search, or
  `git log -p` piped to a pattern match that prints only the file, commit and the first 4 characters). Never print a
  match in full.
- **Tokens and expiry:** list each token the docs name (`plan.md`, `decisions.md`, `infra/*/README.md`, the queue's
  H2), its scope as documented and its expiry. Flag anything expiring within 90 days or with no recorded expiry.
- **Permissions:** `.claude/settings.json` deny rules in this repo and in each app repo (read them with `gh api`);
  gaps between what they deny and what `AGENTS.md` says sessions must never do.
- **CI trust boundaries:** each workflow's `permissions:`, triggers (`pull_request_target`, `workflow_run`,
  `workflow_dispatch`), secrets it reads, third-party actions not pinned to a SHA, OIDC federation rules
  (`infra/anthropic`).
- **App auth and data isolation:** in the template and each app, owner-scoped queries, the route-listing auth test,
  session settings, the access mode (`closed`, `invite`, `open`). Read code; don't sign in or send requests beyond
  the read-only health checks.
- **The public repo's contents:** names of people, personal email addresses, prospects' names, postal addresses,
  anything from `autoshed-private` that leaked in. Search `gebs2180/autonomy` and any other public repo.
- Read the previous private security report in `~/projects/autoshed-private` and say which of its items are now
  fixed, by evidence.

## 3. Operations (cap 4)

- **Monitoring:** `.github/workflows/live-health.yml` runs (last 20, pass or fail), Sentry wiring per app (queue
  G2), whether failure alerts reach Zach (G11).
- **Backups:** D1 Time Travel and exports (G5, G6), the R2 Terraform state bucket.
- **Deploys:** does each live app's `/healthz` commit match its repo's `main` (`node scripts/health-check.mjs`)?
  The preview-deploy workflow in each app repo: last runs and their result.
- **Cost:** what the docs record (`metrics.md`, `decisions.md`, the weekly rows), Anthropic usage in the agent run
  logs, plan tiers named in the docs. Don't open a billing dashboard; say what isn't measured.

## 4. Progress (cap 4)

- Against `plan.md`: the phase, each gate's date and its wording, the days left. Is Gate 1 still tied to
  its event (three tests read), what is its earliest date now, and can it be passed with what is running?
- Against `metrics.md`: buyers contacted, replies, tests read, since the last state review.
- What shipped since the last state review (merged PRs per repo, grouped), and what was planned but didn't.
- The queue's oldest open items and how long each has been open.

## 5. Process overhead (cap 4)

- **Zach's hours:** the weekly rows and `decisions.md`; how many asks reached him since the last review; the queue's
  length against its five-item cap (weak points 5) and the 30-minute weekly sitting.
- **Docs and queue sprawl:** count files, lines and words in `docs/` by folder, as the cleanup review did, and
  compare with the last count. Docs no other doc links to. Rules written in more than one place that now differ.
- **Sessions:** open PRs older than 3 days, stale branches and worktrees (list them, don't delete them), reviews
  whose asks were never closed in the queue.
- What could be cut without losing a guard that has caught something.

## 6. Monetization readiness (cap 5)

The January target: Zach wants the lab moving toward revenue from January 2027.

- Is there an idea with a passed or near-passed test? Which, by evidence (test plan, `metrics.md`)?
- Stripe: test mode in the template, Managed Payments (`decisions.md`, 2026-12-05) and its pre-sale checklist, live
  keys guarded by `APP_ENV=production` and `STRIPE_ALLOW_LIVE_KEYS`. What is missing before a first real charge?
- The path from preview to `production`: what launch approval needs (Zach's), the privacy note, terms, refund
  handling, support promise, data export and deletion.
- The revenue ceiling of what is in the funnel (weak points 9) and whether `plan.md` now says income or autonomy is
  the aim (queue D4).
- Each blocker's owner. Anything about money, accounts, legal or launch is Zach's; preparing the checklist is the
  main session's.

## 7. Improvements (cap 5)

Not a repeat of the other six. Changes that would make the lab cheaper, faster to a buyer's answer, or less
dependent on Zach: things to stop, simplify, automate (only if its gate has passed) or delegate under the
2026-12-18 rule. Each still needs evidence that the problem exists.

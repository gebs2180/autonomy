# The first agent runs: pilot steps, December 2026

> **Archived 2026-12-21** (moved from `agents/README.md`): the pilots and calibration run 1 ran on 2026-12-14, and the
> step that set budgets from their spend was dropped on 2026-12-18 (queue E2). Kept word for word apart from links.
> How to run an agent now is in [`agents/README.md`](../../agents/README.md#running-an-agent); the results are in
> [`agents/critic.md`](../../agents/critic.md), "Calibration runs", and [`docs/decisions.md`](../decisions.md).

## Setting the budgets

**Setting the budgets (Zach).** Pilot caps (Zach, 2026-12-10): scout $8, critic $5 (the critic pilot is calibration
run 1). Whether to keep this step after the pilots is open: `cal1` spent $0.87, and the weak-points review proposes a
flat cap instead ([queue](../zach-queue.md) E2). As written, after both pilots:

1. Read each run's spend and duration from the PR's (or calibration summary's) run table, and the Console session.
2. Record both in `docs/metrics.md` under the run, and check the run's quality as usual: a pilot that skimped is not a
   fair measure.
3. Propose a budget of about 1.5 times the measured spend, and a wall-clock limit of about 1.5 times the duration.
   Zach sets the numbers as a decision in `docs/decisions.md`; they are the dispatch inputs from then on.

If a pilot pauses at its budget, the pilot has shown the budget is too small. The workflow then opens the PR with
whatever the agent had written, marked "paused at its session budget".

## Critic pilot and calibration run 1 ($5)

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

## Scout pilot ($8)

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
   ([`docs/guards.md`, "Quote check"](../guards.md#quote-check)). Merge only if you'd merge it by hand. The
   pilots answered the memo's open question on extra approval: a bot-opened PR needs nothing beyond its CI (step 3).

## What the first runs tested

The workflow was written against Anthropic's docs and unit-tested without the network. The first real runs on
2026-12-14 (critic `cal1` and `cal2`, scout `pilot1` and `pilot2`) exercised the OIDC exchange under the lab's
federation rules, session creation, `run_status`, the output download, `check-briefs` and the calibration report
(`critic.md`, "cal1 notes" and "cal2 notes"). If a step fails, the job log says which call failed and with what
status; the session itself is in the Console.

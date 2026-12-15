# AutopilotKit: what the lab can borrow

Written 2026-12-15 by the main session at Zach's request. Source: the public site `autopilotkit.dev` (home page,
pricing, and the docs pages on autopilot, growth and the cost book), read 2026-12-15. Nothing was bought or run. Like
every review, this is a proposal: nothing here is adopted until Zach decides.

## What it is

A paid kit (one-time $199 to $899, or $999 a month done for you) that runs a coding agent (Claude Code or Codex) on
the owner's machine to build, fix, support and grow software products. The owner brings the idea or an existing app.
It has no idea-finding or demand-validation stage; demand is judged by measuring channels after launch.

## How it compares with the lab

- **The same human gates.** Money, identity checks, legal, irreversible steps, creating accounts, ad spend,
  unsolicited mail and price changes stay with the owner. That matches our `CLAUDE.md` rules and is an outside check
  on them.
- **The same shape for agent runs.** A fixed runner, not the agent, makes the worktree, gathers a briefing, starts one
  bounded agent session, runs the checks and opens the PR. `agent-run.yml` already works this way for the scout and
  critic.
- **The opposite emphasis.** The lab is strong on finding and validating ideas and weak on running live apps (see the
  [operations review](2026-12-14-live-app-ops.md)). AutopilotKit is the reverse, so its useful ideas land on our gaps.

## Pointers

| # | Pointer | Where it fits | When |
|---|---|---|---|
| P1 | **Per-channel tracked links.** Links of the form `/go/<channel>/<campaign>`, a first-party cookie recording the first touch, and a filter that drops our own, test, preview and bot traffic. Makes the outreach funnel's `signed_up` count attributable to a channel without asking. | `app-template`; the "What to record per send" table in the [outreach review](2026-12-14-outreach-effectiveness.md), section 7 | With D2, before the next test's sends. Small. |
| P2 | **Fixed stop rules for a channel.** Theirs: after 28 days with no one reaching pricing or sign-up, run it less often; after 56 days with no sign-up, stop it; a queue unread for 14 days is turned off. Ours would be set per test, in the test plan, before sending. | Test plans; the O-stages; Gate 1 (D3) | With D2 and D3. Docs only. |
| P3 | **One pause switch.** A single flag (their `PAUSED` file) that stops every agent run and is checked again before merge and release. We cap spend per run (`budget_usd`) but have no one-step stop for everything. A repository variable read by `agent-run.yml` would do. | `.github/workflows/agent-run.yml` | Cheap; now or with B4. |
| P4 | **Daily spend caps with an alert at 80%.** Per app and per agent, not only per run. Their cost book answers each paid call with allow, degrade (a cheaper path) or deny. | Workspace limits (E2); the operations kit's limits section | With E2. |
| P5 | **An error-triggered fix run.** A briefing built from open errors, user reports and numbers; an urgent error starts a bug-fix run; at most two fix rounds on failing checks, then stop and report. | Operations kit, after Sentry (G2) | Later phase. Write down, don't build (the `CLAUDE.md` rule on automation for a later phase). |
| P6 | **Merge by risk.** Routine fixes merge when checks pass; anything touching money or pricing waits for a person. Today no agent PR merges without Zach. | A possible later gate in `plan.md` | Later phase. |

## What not to take

- The "fully autonomous company" framing. Their own docs keep a person on every gate above.
- Self-hosted replacements for Sentry, uptime checks and similar services. More upkeep than the free tiers we use.
- Their social-posting add-on.

## Their numbers

Their dashboard image (dated 2026-12-13) shows 18 products, $2,699 revenue in the first 13 days of December and $174
in costs. The site labels these its own numbers, not a promise; they can't be checked. If true, it points to many small
products each earning a little, which is worth having in mind when restating Gate 1 (D3).

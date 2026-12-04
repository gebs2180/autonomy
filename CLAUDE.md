# Autonomy

Autonomous App Lab: human-gated agents that find gaps, build apps from a golden template and host them. The plan, gates
and open questions are in `docs/plan.md`; decisions go in `docs/decisions.md` with who made them and the date.

The global CLAUDE.md rules apply. This file adds the project's own.

## Rules

- Agents gain autonomy only after a gate passes (see `docs/plan.md`). Don't build automation for a later phase early.
- Money, accounts, domains, legal, which ideas get built and launch approval are always Zach's. Sessions prepare them
  (Terraform plans, checklists) and never apply them.
- Pin every Terraform provider version. The Anthropic provider's source is `anthropics/anthropic`.
- No long-lived keys for CI: use workload identity.

## Known pitfalls

- The first `git init` for this repo ran in the home folder (`C:\Users\chief`). Check `git rev-parse --show-toplevel`
  before staging anything.

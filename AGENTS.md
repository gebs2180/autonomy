# Autonomy

Autonomous App Lab: human-gated agents that find gaps, build apps from a golden template and host them. The plan, gates
and open questions are in `docs/plan.md`; decisions go in `docs/decisions.md` with who made them and the date.

Every coding tool reads this file: Codex directly, Claude Code through `CLAUDE.md`. The global rules
(`~/.codex/AGENTS.md`) apply; this file adds the project's own.

How the lab works end to end (stages, gates, who approves, what enforces it) is in `docs/factory.md`. Every build or
research session brief starts from `docs/templates/session-brief.md`.

## Rules

- Agents gain autonomy only after a gate passes (see `docs/plan.md`). Don't build automation for a later phase early.
- Money, accounts, domains, legal, which ideas get built and launch approval are always Zach's. Sessions prepare them
  (Terraform plans, checklists) and never apply them.
- Pin every Terraform provider version. The Anthropic provider's source is `anthropics/anthropic`.
- No long-lived keys for CI: use workload identity.
- App stack: React Router v8 on Cloudflare Workers, shadcn/ui + Tailwind, D1 through Drizzle, Better Auth in the app,
  Stripe test mode. Use `npm.cmd` and `npx.cmd wrangler` on this computer.
- Pokémon collecting was the first niche; professional organizers and pet sitters are being tested now. Lab apps
  share no database, tenant or server with Rawmark, and use no Pokémon names, logos or card art without passing the
  legal gate.

## Known pitfalls

- The first `git init` for this repo ran in the home folder (`C:\Users\chief`). Check `git rev-parse --show-toplevel`
  before staging anything.

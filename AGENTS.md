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
  (Terraform plans, checklists) and never apply them. So is changing who can sign in or act as whom (the auth
  model, roles, owner scoping), and any destructive change to a database that holds real users' data: a session that
  needs one stops and asks the main session (Zach, 2026-12-20).
- Anything else that is reversible is the main session's call (Zach, 2026-12-18): it records the call in
  `docs/decisions.md` and lists it in the weekly summary, and Zach can overturn it. Build sessions still ask the main
  session, not Zach.
- **Raise doubts when you notice them** (Zach, 2026-12-23), about any decision or approach, settled ones included: say
  what worries you, the evidence and what you'd do instead. Build sessions tell the main session, which tells Zach. If
  you work around something odd, report the oddity too. The decision stays with whoever owns it.
- Pin every Terraform provider version. The Anthropic provider's source is `anthropics/anthropic`.
- **Log every live problem** in `docs/incidents.md` (Zach, 2026-12-27): the session that fixes it adds the symptom,
  cause, fix and what to check next time. Read the log before working on one.
- No long-lived keys for CI: use workload identity. One exception: each app repo's preview-deploy Cloudflare token,
  scoped to Workers and D1, created by Zach (`docs/decisions.md`, 2026-12-18).
- App stack: React Router v8 on Cloudflare Workers, shadcn/ui + Tailwind, D1 through Drizzle, Better Auth in the app,
  Stripe test mode. Use `npm.cmd` and `npx.cmd wrangler` on this computer.
- Active niches (`docs/niches.md`): professional organizers, pet sitters, carpet and upholstery cleaners, independent
  florists and residential window cleaners; Pokémon collecting is parked. Lab apps share no
  database, tenant or server with Rawmark.
- **The legal gate** (Zach, 2026-12-20), for any app name, logo or image: no other company's names, marks, logos or
  art (a rival named in plain words on a page is fine, no logos); a free USPTO trademark search on the name before
  launch, recorded in the test plan; Zach signs off. Pokémon names, logos and card art stay out.
- **App names are checked spoken aloud** (Zach, 2026-12-21), before any is proposed to him: in a sentence, at normal
  speed, in at least three voices, with speech recognition writing down what it hears. Drop a name that comes back
  as another word, or that a person could mishear as something crude, offensive or frightening. Record the result in
  the test plan's name table.

## Known pitfalls

None open. Retired 2026-12-19: the home-folder `git init` (the empty `C:\Users\chief\.git` is gone).

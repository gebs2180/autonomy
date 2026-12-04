# Launch plan

Copied from the "Autonomous App Lab — Launch Plan" whiteboard
(https://claude.ai/artifact/1UHFFhBMbXqTSvXQv7XTyy) and the dementiaHelper "Project setup and initial steps" session,
2026-12-04. The board stays the visual version; keep the two in step.

A 12-week plan, starting Fri 2026-12-04. Phase 1 falls over the holidays, so plan for half speed then.

## Phases and gates

| Phase | Weeks | Work | Gate that ends it |
|---|---|---|---|
| 0 · Foundation | W1–W2 (Dec 4–17) | Niche + guardrails | **Gate 0, Dec 18**: foundation ready |
| 1 · Find gaps | W3–W6 (Dec 18–Jan 14) | Scouts + critic; I build 1 landing-page test every 1–2 weeks | **Gate 1, Jan 15**: critic's picks match real signups |
| 2 · Agents build | W7–W12 (Jan 15–Feb 25) | MVPs from the template; I approve ~1 in 20 ideas | **Gate 2, Feb 26**: 5 clean auto-deploys in a row |
| 3 · Run | Feb 26 → | Ongoing ops + reports | — |

## Hosting autonomy (ramps alongside the phases)

0. Golden template, one host, budget caps.
1. Pipeline: repo → CI → preview → smoke test + design audit → live (I press go).
2. Agents press go: wildcard subdomains, auto-rollback, 30-day teardown of dead apps.
3. Ops agent opens fixes as PRs.

## Day 1 steps

1. Pick the first niche.
2. Choose one stack and one host with a strong CLI/API.
3. Create a separate cloud org with budget alerts and scoped tokens; set up Anthropic workspaces and a CI service
   account with Terraform.
4. Buy one parent domain; set up wildcard DNS.
5. Scaffold the golden template repo: auth, database, Stripe test mode, shadcn/ui, Impeccable DESIGN.md.
6. Write the scout brief format: problem, evidence, who pays.

Steps 3 and 4 are mine (accounts, money, keys). Build sessions do 5 and 6, and write the Terraform for me to apply.

## Always mine (human gate)

- Money: Stripe, billing, spend caps.
- Accounts, identity checks, domains.
- Legal and terms of service.
- Which ideas get built.
- Launch approval and graduating winners.

## Track from day one

- Cost per idea tested.
- Days from idea to live.
- Share of apps with any revenue.
- Manual fixes per deploy: the real autonomy score.

## Design layer (baked into the template)

- Components: shadcn/ui official skill.
- Look + DESIGN.md: Impeccable (builds on Anthropic's frontend-design).
- Gate before live: Impeccable detector rules + Vercel web-design-guidelines (pinned copy).
- Once per niche: UI/UX Pro Max to pick palette and fonts.
- Skipped: Taste Skill, Hallmark, Scroll World, Website Cloner.

## Agent infrastructure as code

Anthropic Terraform provider, beta 0.1.0.

- Source must be `anthropics/anthropic`; pin the version.
- Phase 0: one workspace per agent role (scouts, critic, builders, ops) + a CI service account using workload
  identity, no long-lived keys.
- Phase 1: define the scout and critic agents in Terraform.
- Agents open PRs with a plan; I run `apply` for org-level changes.
- Still through the Admin API: developer keys, invites, usage reports.

## Open questions

| Question | Board's guess | Notes |
|---|---|---|
| Which niche first? | Card grading / collectibles | Overlaps Rawmark. Decide whether that's on purpose (the lab feeds Rawmark) or pick a niche Rawmark doesn't cover. |
| Hours per week? | About 5–8, evenings | Decides how many ideas can be approved. |
| Which host for the template? | Vercel or Cloudflare | My other projects run on Hetzner + Cloudflare. For agent-made preview deploys on wildcard subdomains, Cloudflare is the easier fit, and the account exists. |
| Which stack? | — | Keep Spring Boot + React (copied from Combpatible), or a JS stack that runs on the host itself? shadcn/ui and Cloudflare/Vercel lean JS. |
| Repo layout? | — | The setup session suggested two repos: `app-lab` (Terraform, agent definitions, scout brief format, decisions log) and `app-template` (golden template, a GitHub template repo). This repo, `autonomy`, can be the lab repo. |

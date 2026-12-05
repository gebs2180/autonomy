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

1. ~~Pick the first niche.~~ Pokémon collecting.
2. ~~Choose one stack and one host with a strong CLI/API.~~ React Router v8 on Cloudflare Workers.
3. ~~Separate Cloudflare account and scoped deploy token~~ (Workers Free plan, so no overage bills; budget alerts
   once on Workers Paid). Still to do: Anthropic workspaces and a CI service account with Terraform.
4. ~~Buy one parent domain; set up wildcard DNS.~~ `autoshed.app`: wildcard `*` record, DNSSEC, Full (strict) TLS.
5. ~~Scaffold the golden template repo.~~ `gebs2180/app-template`: rulesets, template flag and decisions done; Stripe
   test checkout passed locally on a separate Autoshed Stripe account (2026-12-04).
6. ~~Write the scout brief format.~~ See `scout-brief.md`.

Steps 3 and 4 are mine (accounts, money, keys). Build sessions do 5 and 6, and write the Terraform for me to apply.

## Open decisions

- **Stripe Managed Payments** (Stripe as merchant of record, handling sales tax and VAT) is on by default in the new
  Stripe account. It is off in test mode for now. Decide before any app takes real payments; either way, products
  need a tax code.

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

## Answered setup questions

Settled 2026-12-04; the reasons are in `decisions.md`.

- Niche: Pokémon collecting.
- Hours: 8 per week.
- Host: Cloudflare.
- Stack: React Router v8 on Workers, shadcn/ui, D1 + Drizzle, Better Auth, Stripe test mode.
- Repos: this repo is the lab; the golden template gets its own template repo.

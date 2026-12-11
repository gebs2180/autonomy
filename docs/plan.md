# Launch plan

Copied from the "Autonomous App Lab — Launch Plan" whiteboard
(https://claude.ai/artifact/1UHFFhBMbXqTSvXQv7XTyy) and the dementiaHelper "Project setup and initial steps" session,
2026-12-04. The board stays the visual version; keep the two in step.

A 12-week plan, starting Fri 2026-12-04. Phase 1 falls over the holidays, so plan for half speed then.

## Phases and gates

| Phase | Weeks | Work | Gate that ends it |
|---|---|---|---|
| 0 · Foundation | W1–W2 (Dec 4–17) | Niche + guardrails | **Gate 0, Dec 18**: foundation ready |
| 1 · Find gaps | W3–W6 (Dec 18–Jan 14; started Dec 6) | Scouts + critic; I run 1 test every 1–2 weeks (a landing page or a small first version) | **Gate 1, Jan 15**: critic's picks match each test's agreed success measure |
| 2 · Agents build | W7–W12 (Jan 15–Feb 25) | MVPs from the template; I approve ~1 in 20 ideas | **Gate 2, Feb 26**: 5 clean auto-deploys in a row |
| 3 · Run | Feb 26 → | Ongoing ops + reports | — |

## Gate 0 checklist (Dec 18: foundation ready)

Gate 0 passes when every box is ticked, or when I waive a box with an entry in `decisions.md`. Phase 1 work (scouts,
critic, pipeline) starts only after it passes.

**Gate 0 passed on 2026-12-06**, every box ticked and none waived, 12 days ahead of schedule.

**Template and hosting**
- [x] `app-template` on `main` with required checks, marked as a template, decisions recorded.
- [x] Stripe test checkout passes locally.
- [x] Preview live at `template.autoshed.app`, and the smoke script passes against it.
- [x] On the live preview: sign-up with email confirmation, and a Stripe test checkout with its webhook recorded.
- [x] `docs/deploy.md` runbook followed end to end once (done 2026-12-04), including one rollback (2026-12-05: rolled
      the preview back to `ef364aac`, smoke test passed, redeployed `main` at `ebbf1f6`, smoke test passed).
- [x] `npm run new-app` tried once on a throwaway copy, and the copy deploys to its own subdomain, then is torn down
      (`dryrun.autoshed.app`, 2026-12-04; fixes in app-template #15).

**Accounts and guardrails**
- [x] Separate Cloudflare account on Workers Free; `autoshed.app` with wildcard DNS, DNSSEC, Full (strict) TLS.
- [x] Deploy token scoped to the lab account and zone, with an expiry date. Rotation date noted here:
      **before 2027-12-06** (the token expires that day).
- [x] Separate Autoshed Stripe account in test mode.
- [x] Resend: `autoshed.app` verified as a sending domain; a sending-only key in the preview environment.
- [x] GitHub secret scanning with push protection on both repos (on for `autonomy`, `app-template` and `counterlot`,
      checked 2026-12-05).

**Agent infrastructure**
- [x] Anthropic organization or workspaces decided, and one workspace per agent role (scouts, critic, builders, ops)
      created through Terraform, which I applied (separate Autoshed organization, applied 2026-12-06; a second plan
      showed no changes).
- [x] A spend limit on every workspace (in the Console for now): scouts $20, critic $10, builders $25, ops $5 a month.
- [x] Prepaid credits with auto-reload off, as the hard cap on the lab's Anthropic spend.
- [x] CI identity for agents uses workload identity, with no long-lived keys in GitHub (GitHub OIDC federation
      issuer, service accounts and `main`-only rules, applied 2026-12-06).
- [x] `autonomy` has CI (at least `terraform fmt` and `validate`) and a ruleset that requires it.

**Process**
- [x] Scout brief format (`scout-brief.md`).
- [x] One example brief written by hand in `briefs/`, to calibrate the scouts and the critic
      (`2026-12-04-card-shop-release-drawings.md`, reviewed and hand-scored by Zach, 2026-12-05).
- [x] Where the four day-one metrics are tracked, and how each is counted: `metrics.md`.

## Hosting autonomy (ramps alongside the phases)

0. Golden template, one host, budget caps.
1. Pipeline: repo → CI → preview → smoke test + design audit → live (I press go).
2. Agents press go: wildcard subdomains, auto-rollback, 30-day teardown of dead apps.
3. Ops agent opens fixes as PRs.

## The factory

The whole pipeline on one page, with each stage's gate, approver, check and metric: [`factory.md`](factory.md).

## Outreach autonomy

Staged from "agents draft, I send" to "agents send within limits I set", with a gate at each step:
[`outreach-autonomy.md`](outreach-autonomy.md). Approved 2026-12-10, without paid ads; O1 setup first.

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

Known gaps, found while writing `infra/anthropic/` (checked 2026-12-04; details in its README):

- **Workspace spend limits through the API are early access.** The provider has `anthropic_beta_spend_limit`, but
  Anthropic must enable workspace limits for the org. Interim: set them in the Console; Terraform takes them over
  once enabled.
- **An Admin API key can't manage service accounts or federation.** Apply with `ant auth login --scope org:admin`
  instead, a short-lived sign-in. Workload identity itself works: GitHub Actions OIDC, keyless.
- **No CI plan of org resources yet.** It would need an `org:admin` federation rule, which only the Console can
  create and which can change anything in the org. CI runs `fmt` and `validate` only.

## Answered setup questions

Settled 2026-12-04; the reasons are in `decisions.md`.

- Niche: Pokémon collecting.
- Hours: 8 per week.
- Host: Cloudflare.
- Stack: React Router v8 on Workers, shadcn/ui, D1 + Drizzle, Better Auth, Stripe test mode.
- Repos: this repo is the lab; the golden template gets its own template repo.

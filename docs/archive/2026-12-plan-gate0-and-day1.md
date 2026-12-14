# Launch plan: Gate 0 checklist, Day 1 steps and answered setup questions

> **Archived 2026-12-14** (moved from `docs/plan.md`): every box ticked and every step done or struck. Gate 0
> passed on 2026-12-06. Kept word for word; the live plan is [`plan.md`](../plan.md).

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

## Answered setup questions

Settled 2026-12-04; the reasons are in `decisions.md`.

- Niche: Pokémon collecting.
- Hours: 8 per week.
- Host: Cloudflare.
- Stack: React Router v8 on Workers, shadcn/ui, D1 + Drizzle, Better Auth, Stripe test mode.
- Repos: this repo is the lab; the golden template gets its own template repo.

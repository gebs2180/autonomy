# Decisions

Newest first. Each entry says who decided and when.

- **Stripe Managed Payments for every digital app that takes real payments**, from the first paid MVPs (about February
  2027). The template sets `managed_payments[enabled]` explicitly on each Checkout session, on by default, with
  product tax code `txcd_10103000` (personal) or `txcd_10103001` (business). We accept the extra 3.5% (about $35 per
  $1,000) instead of registering for and filing US sales tax and EU/UK VAT. Apps that don't qualify (physical goods,
  services, marketplaces) don't launch without a separate tax decision. Before the first live sale: confirm the
  account's eligibility and refund settings, pass a test-mode checkout with it on, and have the template revoke
  access on refund. Revisit at $3,000 monthly revenue (Zach, 2026-12-05).
- **Metrics** live in `docs/metrics.md`, one row per idea, updated by PR. Cost per idea is cash spent on that idea
  only, with my hours logged separately. Days to live run from my build decision to the first passing smoke test.
  Any human change during an agent deploy counts as a manual fix (Zach, 2026-12-04).
- **Agent infrastructure Terraform** (`infra/anthropic/`, provider `anthropics/anthropic` 0.1.0 pinned exactly), as the
  build session proposed (Zach, 2026-12-04):
  - Apply after `ant auth login --profile admin --scope org:admin`, not with an Admin API key (Admin keys are refused
    for service accounts and federation). Sign out after each apply.
  - Workspace spend limits are set in the Console until Anthropic enables the spend-limit API preview, then handed to
    Terraform (`manage_workspace_spend_limits = true`), after checking that plan's diff.
  - One service account and GitHub OIDC federation rule per repository, `main` only, for push, schedule and manual
    runs; pull requests get no token. Each new app repo needs its own account and rule.
  - CI runs `fmt` and `validate` only. No CI `plan` until Phase 2 needs one, since it would need an org-admin identity.
  - Hard cap on spend: prepaid credits with auto-reload off, so the lab can't spend more than was loaded.
- **Separate Anthropic organization for the lab**, so the Terraform Admin API key, spend limits and bills can't
  touch Rawmark's or other projects' API use (Zach, 2026-12-04).
- **Brand and parent domain: Autoshed, `autoshed.app`**, bought at Cloudflare's registrar. Apps live at
  `<app>.autoshed.app`. A web trademark screen found no AUTOSHED mark; the nearest sound-alike is Autodesk, judged low
  risk. Rejected: pilotkiln and the other kiln names (KILN is used in software), batchloft, ovenlab (Zach, 2026-12-04).
- **Template decisions approved**, as the build sessions proposed them, except the password minimum. The full list is
  in `gebs2180/app-template`'s `CLAUDE.md` (Zach, 2026-12-04):
  - Auth guards in every loader and action, enforced by a route-listing test; Better Auth called from the browser; rate
    limits stored in D1.
  - **Minimum password length 15**, not the proposed 12 (NIST SP 800-63B rev. 4, passwords as the only factor).
  - Config validated on every request; live Stripe keys need both `APP_ENV=production` and `STRIPE_ALLOW_LIVE_KEYS`.
  - Webhook idempotency through `stripe_event`, no downgrading a paid purchase, other apps' checkouts ignored through
    `metadata.appUrl`.
  - Look: shadcn `radix-vega`, Atkinson Hyperlegible Next, dark mode following the system.
  - `@cloudflare/vitest-plugin`; exact pins; Dependabot with a 3-day cooldown; `secrets.required` in all environments.
  - Held majors: TypeScript 7 (until typescript-eslint supports it), ESLint 10 (until eslint-plugin-jsx-a11y does);
    `@types/node` follows the Node runtime major (24).
- **`main` rulesets** on both repos: PRs required, no force pushes or deletions; `app-template` also requires
  `typecheck`, `lint`, `test` and `build`. `autonomy` adds required checks once it has CI (Zach, 2026-12-04).
- **React Router v8** (the successor to v7, and what Cloudflare's official template installs) instead of v7 (Zach,
  2026-12-04).
- **Stack:** React Router on Cloudflare Workers; React + shadcn/ui + Tailwind; D1 through Drizzle; Better Auth inside
  each app; R2, Queues and Cron Triggers for files and jobs; Stripe test mode. Apps that outgrow D1 move to Postgres
  through Hyperdrive (Neon or the existing Hetzner Postgres); apps that need heavy backend work can graduate to the
  Spring Boot setup on Hetzner. Rejected: Next.js through OpenNext (the adapter adds a deploy failure point, and Gate 2
  needs clean auto-deploys), Next.js on Vercel (a second host), Spring Boot per app (too heavy for short-lived apps)
  (Zach, 2026-12-04).
- **Host:** Cloudflare (Zach, 2026-12-04).
- **Repos:** `gebs2180/autonomy` is the lab repo (Terraform, agent definitions, scout brief format, decisions). The
  golden template gets its own GitHub template repo (Zach, 2026-12-04).
- **Time:** 8 hours per week (Zach, 2026-12-04).
- **First niche:** Pokémon collecting. It overlaps Rawmark, so lab apps share no database, tenant or server with it.
  Pokémon names and art are trademarked, so scouts flag any idea that leans on them, and naming and imagery go
  through the legal gate (Zach, 2026-12-04).
- Project lives in `~/projects/autonomy`, repo `gebs2180/autonomy` (Zach, 2026-12-04).

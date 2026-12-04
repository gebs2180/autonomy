# Decisions

Newest first. Each entry says who decided and when.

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

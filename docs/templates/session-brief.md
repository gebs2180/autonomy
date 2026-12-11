# Session brief template

The main session starts every build and research session from this template ([the factory](../factory.md), Zach,
2026-12-10). Fill in the `<...>` parts; keep the standing sections word for word unless a decision changes them, and
then change them here first.

A brief goes in two parts: **Background** (the start tool's `background` field: what the lab is, what's decided, how
this piece fits) and **Task** (the `prompt` field).

---

## Background

Autoshed (Autonomous App Lab, `gebs2180/autonomy`) finds problems small businesses have, tests demand with a landing
page and outreach, and builds apps from `gebs2180/app-template` (React Router on Cloudflare Workers, D1 through
Drizzle, Better Auth, Stripe test mode). How the lab works is in `docs/factory.md`.

<What has been decided so far that this session needs, with who decided and when. How this piece fits: which stage
of the factory it is, and what comes before and after it.>

## Task

<One paragraph: what to build or research, in which repo and folder.>

**Read first:** `docs/factory.md`, then <the docs, code or PRs this task depends on>.

**Scope:** <what is in. What is out, and why (for example: "not the sending tool; it waits for O1's gate").>

**Deliverables:**

1. `<file or folder>`: what it contains
2. <...>

**Done means:** <the PR(s) and what must pass: tests, CI, `terraform validate`, a check script. For research: the
verdict and where it's written.>

**Shared files and merge order:** <files another session may also touch, and which PR merges first. "None" if so.>

**Report:** send the PR link and anything Zach must do or decide to the Autoshed main session.

## Standing rules (every brief, word for word)

- **Input from Zach** goes through the Autoshed main session. If you need a decision, data or an action from him,
  message the main session and wait. Don't ask Zach directly.
- **PRs:** write the body to a file and open with `--body-file`; turn on `gh pr merge <n> --merge --auto`; don't
  poll checks; `main` takes no direct pushes. Delete the branch, remote and local, once merged.
- **Review:** run `/code-review` on the diff before committing: <medium | high, for money, auth, security or
  anything that sends email>. Docs-only changes skip it.
- **Secrets and servers:** secrets never pass through a session; Zach pastes keys himself. Check `.env` files only
  with masked output, never a server's `.env`. Zach runs every command that changes a server, account, DNS record or
  deploy; you prepare them (Terraform, checklists) and never apply them.
- **Always Zach's:** money, accounts, domains, legal, which ideas get built, launch approval. Never send email or
  contact anyone.
- **Decisions:** record any you make in `docs/decisions.md` with who made them and the date.
- **Docs for Zach:** a doc you point him to must be merged to `main` or sent as a file.
- **Browsing:** don't open PDFs or file links in a browser (it prompts Zach to download); use web fetch or cite the
  search result. Don't script around sites that block automated reading (Reddit).

## Known pitfalls (every brief, word for word)

- The first `git init` for this repo ran in the home folder (`C:\Users\chief`). Check `git rev-parse --show-toplevel`
  before staging anything.
- This computer is Windows: use `npm.cmd`, `npx.cmd wrangler` and `.\gradlew.bat`. Write files with the Write tool,
  not Bash heredocs.
- Docker Desktop must be running, or Testcontainers tests are skipped rather than failed.
- <Any pitfall specific to this task's repo, for example the app's `wrangler.jsonc` being auto-edited by wrangler.>

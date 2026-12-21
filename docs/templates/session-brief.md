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

**Expected values (code tasks):** <exact inputs and outputs the tests must check, one line each, for example
"a $100.00 purchase marked 50% returned shows $50.00 owed". Pricing, totals, dates, permissions and limits need one.>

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
- **Always Zach's:** money, accounts, domains, legal, which ideas get built, launch approval, changing who can sign in
  or act as whom, and destructive changes to a database that holds real users' data (stop and ask the main session).
  Never send email or contact anyone.
- **Security findings:** the details (path, line, how to trigger it) go in a note in `gebs2180/autoshed-private`,
  named in your report; the public PR title, body and commit message say only "security fix, details recorded
  privately" until the fix is deployed.
- **Decisions:** a call that changes a plan, a rule, a test or what Zach sees goes in `docs/decisions.md`, with who
  made it and the date. Implementation choices go in the PR body, not there.
- **Tests (code tasks):** check the brief's expected values (exact inputs and outputs) with tests, and don't
  reinterpret them; ask the main session if one looks wrong. Write each new test first and watch it fail before the
  code makes it pass. For a bug fix, write a test that reproduces the bug before fixing it. If an existing test seems
  wrong, ask the main session before changing it; never weaken or delete a test to get green.
- **Docs for Zach:** a doc you point him to must be merged to `main` or sent as a file.
- **Browsing:** don't open PDFs or file links in a browser (it prompts Zach to download); use web fetch or cite the
  search result. Don't script around sites that block automated reading (Reddit).

## Known pitfalls (every brief, word for word)

- This computer is Windows: use `npm.cmd` and `npx.cmd wrangler`. Write files with the Write tool, not Bash
  heredocs.
- <Any pitfall specific to this task's repo, for example the app's `wrangler.jsonc` being auto-edited by wrangler.>

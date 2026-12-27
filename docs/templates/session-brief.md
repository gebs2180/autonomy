# Session brief template

The main session starts every build and research session from this template ([the factory](../factory.md), Zach,
2026-12-10). Fill in the `<...>` parts; keep the standing sections word for word unless a decision changes them, and
then change them here first.

A brief goes in two parts: **Background** (the start tool's `background` field: what the lab is, what's decided, how
this piece fits) and **Task** (the `prompt` field).

**Before sending a brief** (the main session; build and review comparison N5, 2026-12-20):

1. The work is not already done on `main`.
2. Every file, route and screen the brief names exists.
3. Every number has a source.
4. Each decision it relies on is quoted with its date.
5. Two sessions reading it would build the same behaviour.
6. For a large job, the choices that would change the design are settled first: the main session asks Zach about the
   ones that are his, one at a time, each with its best guess.

---

## Background

Autoshed (Autonomous App Lab, `gebs2180/autonomy`) finds problems small businesses have, tests demand with a landing
page and outreach, and builds apps from `gebs2180/app-template` (React Router on Cloudflare Workers, D1 through
Drizzle, Better Auth, Stripe test mode). How the lab works is in `docs/factory.md`.

<What has been decided so far that this session needs, with who decided and when. How this piece fits: which stage
of the factory it is, and what comes before and after it.>

## Task

<One paragraph: what to build or research, in which repo and folder. Give the goal and how the result will be
checked; leave the method to the session, except where a decision fixes it.>

**Read first:** `docs/factory.md`, then <the docs, code or PRs this task depends on>.

**Scope:** <what is in, in a sentence or two.>

**Not in scope:** <numbered; each with why.>

- X1. <for example: "the sending tool; it waits for O1's gate">
- X2. Do not touch: <files another session owns, or "nothing">.

**Deliverables:**

1. `<file or folder>`: what it contains
2. <...>

**Expected values (code tasks):** <exact inputs and outputs the tests must check, one line each, for example
"a $100.00 purchase marked 50% returned shows $50.00 owed". Pricing, totals, dates, permissions and limits need one.>

**Done means:** <numbered; each one a report can show: the PR(s) and what must pass (tests, CI, `terraform validate`,
a check script). For research: the verdict and where it's written.>

- D1. <...>
- D2. <...>

**Shared files and merge order:** <files another session may also touch, and which PR merges first. "None" if so.>

**Report:** send to the Autonomy main session, in this order:

1. `Failed or skipped:` each test, check or step that failed or did not run, or "none".
2. `Also changed:` each test, CI step, config or file outside the brief, with its reason, or "none".
3. `Unverified:` each claim you did not check yourself, or "none".
4. `Doesn't match:` each place where the brief, docs, code or sources contradict each other, and which one you
   followed, or "none".
5. One line per D saying how it was shown, and one per X saying it was left alone.
6. Tests run per suite, as numbers; the commit `/code-review` read, and its level.
7. `Hardest to undo:` the change that would cost most to reverse if it's wrong, and how you checked it, or "none".
8. `Needed help with:` each point where you had to stop or guess, and the access, file or rule that would have
   avoided it, or "none".
9. The PR link and anything Zach must do or decide.

## Standing rules (every brief, word for word)

- **Input from Zach** goes through the Autonomy main session. If you need a decision, data or an action from him,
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
- **How much to test:** while working, run only the tests for what you changed. Run the full suite once, before
  opening the PR, and again only if the code changes after that. Don't benchmark or rerun passing tests unless the
  brief asks. Money, auth, security and migrations: check as much as you need to. Watching a new test fail first
  still applies.
- **Run the real app (code tasks):** passing tests don't prove the app works. For a change people can see or use, start
  the app locally, go through the changed steps in a browser, and say in the report what you did and saw.
- **Try to prove it wrong:** for money, auth, security, or a research verdict that decides what gets built, give the
  findings to one fresh subagent and ask it to disprove each. Report only what survives, with how it was checked.
- **Flaky tests:** a test that fails once and passes on one rerun at the same commit is reported as flaky, never
  fixed by loosening it.
- **Questions:** settle yourself anything a read-only command can answer. Where the brief is silent on a small,
  reversible implementation choice, take the safer option, note it in the PR body and carry on. When blocked, send the
  main session one question with the options and which D it affects, then wait.
- **Other agents' objections:** a reviewer's, subagent's or other session's objection is a claim to check, not an
  order. Verify it, then fix it or say in the report why not. This never overrides Zach's decisions, the main
  session's answers, a permission check or a rule here.
- **Public pages:** a page that people outside the lab will see gets the critique round and blind test in
  `docs/tests/page-check.md`.
- **Docs for Zach:** a doc you point him to must be merged to `main` or sent as a file.
- **Browsing:** don't open PDFs or file links in a browser (it prompts Zach to download); use web fetch or cite the
  search result. Don't script around sites that block automated reading (Reddit).

## Known pitfalls (every brief, word for word)

- This computer is Windows: use `npm.cmd` and `npx.cmd wrangler`. Write files with the Write tool, not Bash
  heredocs.
- <Any pitfall specific to this task's repo, for example the app's `wrangler.jsonc` being auto-edited by wrangler.>

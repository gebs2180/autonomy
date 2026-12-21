# Slop review, 2026-12-21

What is worth cleaning up in the five Autoshed repos: duplicated text and code, dead code, finished process text, and
tests that repeat each other. This is a review only. Nothing was changed, and each cleanup is a proposal for the main
session and Zach to pick from.

Read at: `autonomy` `a511f6d`, `app-template` `9c7a3f6`, `counterlot` `0c5b80e`, `tallybin` `9d7506e`, `sitslot`
`4007521`. Line numbers are from those commits.

## The five most worth doing

1. **Shorten the template's `AGENTS.md` and port it to the apps** (A1, A2). Every session in an app loads about 480
   lines. Most of its `## Decisions` section repeats rules above it, and the new-app steps are no use in an app that
   already exists. About 60 lines off every session in three repos, fewer in Counterlot.
2. **Bring "full checks once, before the PR" to the three apps** (A3). They still say all four checks run before every
   commit, which contradicts the 2026-12-21 rule and costs time in every build session.
3. **Merge the repeated sections of `agents/README.md`** (B1). The same output rules appear twice in full, and finished
   pilot steps sit among the live ones. About 60 to 90 lines.
4. **Archive the finished Phase 1 runbook in `infra/anthropic/README.md`** (B2). About 160 lines describe a one-time
   apply that is done. The steps still needed for a prompt change are spread through it.
5. **Share the template's repeated test helpers** (C1). About 80 lines, and each new app copies them again.

One real mismatch turned up as well, and it matters before sends start on Jan 5: **the bounce stop rule differs at
exactly 5%** (E1).

The code has little dead weight. Most of the excess is in documents.

## How to read the findings

- **Risk:** low, medium, or needs care.
- **Who:** "session" means any build session can do it. "Label" means a file is in that repo's
  `.github/owner-paths.json`, so the PR needs Zach's `owner-approved` label. `autonomy` and `counterlot` have no such
  file.
- **Lines** are counted unless marked "est." (estimate).

## A. Agent instructions in the template and apps

### A1. `## Decisions` repeats the rules above it

- **Where:** app-template `AGENTS.md:428-479` (52 lines). Sitslot has the same lines. Tallybin (from `:453`) and
  Counterlot (from `:306`) carry their own versions.
- **What's wrong:** most entries restate a rule already in the file. Pairs (rule, then repeat): auth-guards test 118 and
  435; `ownedBy` 70, 98, 103, 281 and 437; browser auth forms 134, 142 and 440; password length 131 and 442; live-key
  gate 349, 420 and 445; `stripe_event` 165 and 446; Managed Payments 154, 158 and 449; shadcn style 19 and 452; Vitest
  plugin 24 and 454; install scripts 383 and 455; `secrets.required` 183, 191, 208 and 458; `ACCESS_MODE` 209, 222, 246
  and 464; `ADMIN_EMAILS` 206-260 and 467.
- **Change:** move the section to a new `docs/decisions.md` in the template, with dates and names kept. Leave one line
  pointing to it. Entries found nowhere else must survive the move: rejected stacks and the Postgres way out, held major
  versions, reasons for the deny rules, why rate limits live in D1. A held version is also a rule, so keep that one in
  `AGENTS.md`.
- **Lines:** about 45 leave `AGENTS.md` (est.). **Risk:** low; no rule changes. **Who:** session plus label (template,
  sitslot, tallybin); session only for counterlot.

### A2. "Start a new app" is loaded in every existing app

- **Where:** app-template and sitslot `AGENTS.md:402-427` (26 lines), tallybin `:429-452` (24). Counterlot has none.
- **What's wrong:** these steps create an app from the template. Sitslot and Tallybin already exist.
- **Change:** move them to `docs/new-app.md` in the template and have `scripts/new-app.ts` leave that file out of the
  new app. Delete the section from the two apps. Fix the pointers at `AGENTS.md:51`, `docs/deploy.md:5` and
  `scripts/new-app.ts:3,171`. The Stripe event list inside it (about 413-415) also stands at `AGENTS.md:172`,
  `README.md:48` and `docs/deploy.md:118-123`; keep the `deploy.md` one, which a test checks, and link to it.
- **Lines:** 26, 26 and 24. **Risk:** low; run `new-app` once on a scratch copy. **Who:** session plus label.

### A3. The apps still ask for all checks before every commit

- **Where:** counterlot `AGENTS.md:116`, tallybin `:133`, sitslot `:58`, app-template `:58`.
- **What's wrong:** the rule since 2026-12-21 is the full suite once, before the PR. app-template PR 58 fixes the
  template only.
- **Change:** port that PR's wording to the three apps after it merges. Put it in the same PR as A1 and A2.
- **Lines:** about 0. **Risk:** low; CI still runs everything. **Who:** session plus label (tallybin, sitslot); session
  only for counterlot.

## B. Documents in `autonomy`

All of these are for a session, with no label.

### B1. `agents/README.md` says things twice (370 lines)

- **Where and what:**
  - "Agent output is untrusted" (241-268) and "Agent output" under Build choices (313-334) are close to the same text.
  - "How the workflow runs a session" (217-239) overlaps "Agent run workflow" (336-370): polling, denied tool calls, the
    output contract, the retry and calibration.
  - Finished pilot text: 89-100, 134-146, 148-162, 209-215 and 296-297.
- **Why it's safe to ask again:** the [2026-12-14 cleanup review](2026-12-14-cleanup.md) (item 14) asked for a pruning
  when the file had 219 lines. It has 370 now.
- **Change:** merge each pair into its first section. Keep the lines only the second copy has: GitHub issue links are
  allowed, and the critic's task message lists the cited links. Move finished pilot text to `docs/archive/`. Keep the
  CI-start and quote-check steps at 148-162, which still guide runs.
- **Keep these headings,** because the workflow, scripts or prompts name them: "Running an agent", "Pausing every run",
  "Run signals", "Critic spot-checks" and "Agent output is untrusted". `agents/scout.md:185` also points to item 4.
- **Lines:** 60 to 90 removed or moved (est.). **Risk:** low. This file isn't a prompt, so it need not wait for `cal3`,
  as long as those headings stay.

### B2. A finished runbook in `infra/anthropic/README.md`

- **Where:** lines 326-494 (169 lines), "Adding the Phase 1 agents (checklist step 3, Sat Dec 13)".
- **What's wrong:** it describes a one-time apply ("4 to add") that is done. Only "Later prompt changes" (488-494) is
  live; queue item E6 links to it. It relies on sign-in steps buried in the finished part. Steps A3 and A6 also hold
  `<placeholder>` values, which the global rules forbid in commands.
- **Change:** write one short "Plan and apply a prompt change" runbook (sign in, plan, apply, clean up). Move the rest
  to `docs/archive/`. Fix the pointers at `agents/README.md:127` and queue E6.
- **Lines:** about 120 moved (est.). **Risk:** medium: Zach runs these commands, so the new runbook needs a check
  against a real plan. **When:** after Zach's pending E6 apply, so steps don't change under them.

### B3. The home-folder commit guard guards nothing now

- **Where:** `.githooks/pre-commit` (17 lines), `docs/guards.md:111-140` (30) and its table row at `:15`, and a mention
  at `docs/factory.md:103`.
- **What's wrong:** it was for a stray repo in the home folder. That repo was deleted and the pitfall retired on
  2026-12-19. `guards.md` itself says the hook only runs where the mistake can't happen.
- **Change:** delete the hook and its text, then run `git config --unset core.hooksPath` in the main clone.
- **Lines:** about 48. **Risk:** low; `GIT_CEILING_DIRECTORIES` stays. **Who:** session, but Zach chose the hook on
  2026-12-08, so the main session should record the reversal.

### B4 to B7. Smaller documents

- **B4. `docs/guards.md` has facts that are out of date.** **Where:** `:3` says "Three scripts and a hook" above a much
  longer table. `:349` says "identical in all three". `:408` says "all four repos", leaving out Sitslot. **Change:**
  drop the counts and name the repos in one place. **Lines:** about 0. **Risk:** low. Same file as B3, so do them
  together.
- **B5. Superseded niche scores in `docs/niches.md`.** **Where:** `:56-95` (40 lines), marked "Superseded" and "kept as
  a record". **Change:** move to `docs/archive/`; leave one linking line. **Lines:** about 39 moved. **Risk:** low.
- **B6. Parts of `docs/plan.md` repeat other files.** **Where:** "Track from day one" (101-106) lists measures that
  `docs/factory.md` and `docs/metrics.md` cover. "Known gaps" (126-135) repeats `infra/anthropic/README.md:7-78`. "Agent
  infrastructure as code" (116-125) is Phase 0 and 1 work that is done. **Change:** replace each with a link;
  `docs/metrics.md:15,21` already defines and tracks these measures. Leave "Design layer" (108-114): I found its
  skipped-tools list nowhere else. **Lines:** about 25 (est.). **Risk:** low.
- **B7. The dropped Reddit application still reads as open.** **Where:** `docs/research/reddit-api-application.md`. Its
  status line says it awaits Zach's OK to drop. The queue records the drop on 2026-12-18. **Change:** move to
  `docs/archive/`, correct the status and fix its two inbound links. **Lines:** the whole file. **Risk:** low.

## C. Template tests and code

These touch no owner-label file: a session can do them. Fix the template first. "Carried by" lists the apps with a copy.

### C1. Test helpers copied between files

| Helper | Where (under `test/workers/`) | Lines saved |
|---|---|---|
| `problemsFor`, three identical copies | `config.test.ts:38`, `landing.test.ts:30`, `price-click.test.tsx:62` | about 18 |
| The local config object, eight times | `access-mode.test.ts:65`, `alerts.test.tsx:78,177`, `config.test.ts:18`, `early-access.test.tsx:24`, `email.test.ts:56`, `landing.test.ts:45,85` | about 20 (est.) |
| `renderHome`, `BROWSER` | `home-page.test.tsx:9`, `price-click.test.tsx:29,310`, `landing.test.ts:15` | about 14 (est.) |
| `checkoutEvent` rebuilds what `eventJson` builds | `webhook.test.ts:29-65` | about 8 |

- **Change:** move them to `test/workers/helpers.ts`, which exists.
- **Risk:** low; no assertion changes. **Carried by:** sitslot (all); `problemsFor` also in tallybin (two files) and
  counterlot (one, so nothing to share there).

### C2 to C4. Smaller template items

- **C2. Two email tests that prove nothing new.** **Where:** `alerts.test.tsx:159-169` checks that Reply-To is left out,
  which the exact match at `email.test.ts:10-36` already proves. `email.test.ts:71-75` checks that the console mailer
  resolves, which 59-64 covers. **Lines:** 16. **Risk:** low. **Carried by:** sitslot. Check the other apps' copies
  before porting.
- **C3. `utcDay` written five times.** **Where:** exported at `app/lib/activity.server.ts:17`; repeated at
  `alerts.server.ts:69`, `price-click.server.ts:29`, `page-views.server.ts:32` and `routes/account.export-csv.ts:10`.
  **Change:** import the exported one. **Lines:** about 5. **Risk:** low. **Carried by:** sitslot, tallybin (plus
  `ledger.server.ts:15`), counterlot (`alerts.server.ts:103,389`, `page-views.server.ts:30`).
- **C4. A comment names something that doesn't exist.** **Where:** `app/db/schema.ts:191` refers to `FAILURE_SOURCES`; a
  search finds only that comment. Also in sitslot, and tallybin `schema.ts:270`. **Change:** name the real source or
  drop the reference. **Lines:** 1. **Risk:** low; comment only, no migration.

### C5. Stryker is installed for a one-off run (a choice)

- **Where:** two dev dependencies, `stryker.config.json`, the `mutation` script, ignore lines in `.gitignore`,
  `.prettierignore` and `eslint.config.js`, an entry in autonomy's `scripts/template-drift.config.json`, and
  `docs/mutation-testing.md` (79 lines). In the template and sitslot.
- **What's wrong:** the doc calls it "a one-off Stryker run". CI doesn't run it, and every new app inherits it.
- **Options:** remove the setup, keeping the doc's results as an archived note; or decide when it is run again. I'd
  remove it: it can be reinstalled for the next run. The doc does give a reason for pinning it over `npx`.
- **Lines:** about 40 plus lock file entries (est.). **Risk:** low. **Who:** session plus label (`stryker.config.json`,
  `AGENTS.md`, owner-paths and its test).

## D. Code in `autonomy`

### D1 to D3. Terraform, CI and scripts

- **D1. Unused Terraform input `extra_actions_variables`.** **Where:** `infra/apps/modules/lab-app/variables.tf:59-72`,
  `main.tf:16,20`, and its test in `infra/apps/tests/lab_app.tftest.hcl:127-147`. Nothing else sets it. **Lines:** about
  35. **Risk:** low; an empty default means no plan change. **Who:** session. No apply is needed.
- **D2. Six CI steps that could be one.** **Where:** `.github/workflows/ci.yml:165-186`: six steps each run `node
  --test` on one file. **Change:** one step listing the six files. The job name, a required check, stays. **Lines:**
  about 15. **Risk:** low. The only loss is a step name per file.
- **D3. Send-log header reading is written twice.** **Where:** `workers/outreach-replies/scripts/record-sends.mjs:64-73`
  and `scripts/due-today.mjs:127-136`. **Change:** export one header reader next to `parseCsv`, which `due-today`
  already imports. Keep one difference: an empty file is an error in the first and an empty list in the second.
  **Lines:** about 7. **Risk:** low.

### D4. Small leftovers in the replies Worker

- `src/digest.ts:19-20,73-74`: `id` and `receivedAt` are loaded for each message and never used (4 lines).
- `test/workers/inbound.test.ts:234`: the title says "but still forwards". Nothing has been forwarded since 2026-12-15.
- Same file, `:33,83,95,117,127,149,167`: "forward was not called" is checked seven times, though no code in `src/`
  forwards. Keep the first, which guards the decision.
- **Lines:** about 10. **Risk:** low.

### D5. After `cal3` only

A subagent reported these; I confirmed the first three in the code. Leave them until the calibration run is read.

- `criticText` is written twice: `scripts/agent-run.mjs:76-79` and `critic-calibration.mjs:26-29`.
- `decideRetry` takes `retried` (`agent-run-lib.mjs:318,320`), but its one caller always passes `false`
  (`agent-run.mjs:302-303`).
- `orderAgreement` in `critic-calibration.mjs:90-105` guards against scores that its own comment says can't be missing.
- The hand-run `prepare` path in `critic-calibration.mjs:191-205` may be replaced by the workflow (not confirmed;
  `docs/guards.md:312,320` documents it).
- **Lines:** about 15, or 45 with `prepare` (est.). **Risk:** medium, since these score the critic.

## E. Not slop, but worth fixing

- **E1. The bounce stop rule differs at exactly 5%.** `workers/outreach-replies/src/digest.ts:228` says stop at 5% or
  more. `scripts/due-today.mjs:236`, `docs/guards.md:270` and `docs/tests/envelope-template.md:55` say over 5%. With 100
  contacts and 5 bounces, the digest says pause and the due list carries on. Pick one before Jan 5. Following the
  envelope wording means a one-character change in the digest, its message and its tests, then a deploy by Zach.
- **E2. Sitslot isn't in the drift check.** `scripts/template-drift.config.json` lists only Counterlot and Tallybin.
- **E3. Dependabot skips one Worker.** The npm entry in `.github/dependabot.yml:33-34` covers `outreach-replies`, not
  `autoshed-site`, whose versions already trail (TypeScript 6.0.3 against 7.0.2).

## Plan: PRs and merge order

PRs that share a file run one after the other, in the order the last column gives.

| PR | Repo | Findings | Files shared with another PR | Merge after |
|---|---|---|---|---|
| 1 | autonomy | E1, D3, D4 | none | first: before Jan 5 |
| 2 | autonomy | B1 | `agents/README.md`, `docs/archive/README.md` | any time |
| 3 | autonomy | B3, B4, E2 | `docs/guards.md`, `docs/factory.md` | any time |
| 4 | autonomy | B5, B6, B7 | `docs/archive/README.md` | PR 2 |
| 5 | autonomy | D1, D2, E3 | none | any time |
| 6 | autonomy | B2 | `agents/README.md`, `docs/archive/README.md` | PR 4 and Zach's E6 apply |
| 7 | autonomy | D5 | `docs/guards.md` | PR 3 and the `cal3` read |
| 8 | app-template | A1, A2, C5 | `AGENTS.md`; C5's drift-config entry goes in PR 3 | app-template PR 58 |
| 9 | app-template | C1 to C4 | none | any time |
| 10 | sitslot | ports of 8 and 9, A3 | `AGENTS.md`, tests | PRs 8 and 9, and sitslot PR 7 |
| 11 | tallybin | ports of 8 and 9, A3 | `AGENTS.md` | PRs 8 and 9 |
| 12 | counterlot | A1, A3, C3 | `AGENTS.md` | PRs 8 and 9 |

- PRs 1, 2, 3, 5, 8 and 9 can run side by side. PRs 10, 11 and 12 are in separate repos and can too.
- B3 also edits `docs/factory.md`, and B2 and B7 may touch `docs/zach-queue.md` or `docs/decisions.md`. Other sessions
  use those, so the main session should make those small edits itself.
- Zach's label is needed on PRs 8, 10 and 11: three labels in all.
- **Sitslot PR 7** (waitlist page) changes that app's `AGENTS.md`, home page, migrations and tests. It doesn't remove
  any finding, but line numbers will move, so the port waits for it.

If only part of this gets done, PRs 1, 8 and the three ports give the most.

## Looked at and left alone

- **Rules repeated across `AGENTS.md`, `factory.md`, `plan.md` and the brief template:** Zach declined merging these on
  2026-12-20 (cleanup review, item 7). One file per test was declined too (item 9).
- **`docs/decisions.md`** (about 1,000 lines): long, but it is the evidence. Many files link to it, and calibration
  treats that path specially. Splitting off older entries is possible, but not worth the broken links now.
- **`docs/niches-quickscore.md`** (323 lines): kept on purpose for niches without their own file.
- **The queue's Closed list:** kept for a month on purpose.
- **Unlinked briefs, test plans and research:** evidence for decisions or running tests.
- **Three separate Terraform CI jobs:** their names are required checks.
- **Scripts run by hand** (`check-repo`, `check-domains`, `due-today`, `template-drift` and its flags): documented or
  used by a skill.
- **`htmlToText` and `pageText`:** similar names, different jobs.
- **The pinned fetch in `check-quotes` and the deny list in `.claude/settings.json`:** security checks.
- **Unused shadcn parts in the template:** a generated kit; apps use different parts.
- **`OwnedQueries`, `alertEmails` and `NOT_FOR_SALE_PHRASES` in the template:** used by Tallybin, or documented.
- **`safeRedirectPath`, the `createMailer` guard, and the overlap between the auth-guards and data-isolation tests:**
  security, and I couldn't prove another check covers each case.
- **Closed sign-up tested in both `access-mode.test.ts:109-121` and `landing.test.ts:155-169`:** close, but one sends a
  valid invite code and the other also turns checkout off.
- **The repeated HMAC code in `rate-limit.server.ts:50-58` and `price-click.server.ts:31-44`:** 8 lines, and any slip
  would change stored keys.
- **The vendored `react-router` skill:** loaded on demand and maintained upstream.

## What I didn't read

- **autonomy, not read:** `docs/scout-brief.md`, `docs/outreach-autonomy.md`, the Worker READMEs, and the bodies of
  `infra/apps/README.md` and most research, proposal, revenue and test documents.
- **autonomy, searched or read in part:** `docs/metrics.md`, `agents/critic.md`, `agents/scout.md`, `docs/decisions.md`,
  `infra/anthropic/README.md:1-243`, the state-review skill, three large test files (`agent-run`, `check-quotes`,
  `agent-text`) and `build_tools.py`.
- **app-template:** the owner-scoping and webhook property tests, the redirects and Sentry tests, most of `test/node`,
  the Playwright tests, and parts of the sign-up, account, payments and auth files. For `deploy.md`, the runbooks and
  `DESIGN.md` I read headings only, so repeats inside them are likely missed.
- **counterlot and tallybin:** searched for the template findings. Code found only in these apps (drawings, the ledger)
  wasn't read line by line, so this report can't say it is clean.
- **All repos:** lock files, generated migrations and fixtures. No tests were run. Nothing here depends on a test
  result, but each cleanup PR has to run them.

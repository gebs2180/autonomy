# Guards: checks that used to be done by hand

The first of these were chosen by Zach on 2026-12-08; the table lists them all. None changes a repository or a
setting, except the Dependabot auto-merge workflow, which turns on auto-merge for minor and patch bumps, and the agent
hold, which removes its own label when it no longer counts; the only file
any of them writes is the calibration batch, in a folder outside `briefs/`. A further guard, the banned-terms check,
lives in `gebs2180/app-template` and runs in its CI (`scripts/check-banned-terms.ts` there). It was added on
2026-12-08, after Counterlot and Bowerkeep were copied. Counterlot, which is parked, still lacks it (cleanup review
2026-12-14, item 10); Bowerkeep and apps made from the template since then have it.

| Guard | Command | When |
|---|---|---|
| Template drift report | `node scripts/template-drift.mjs` | Before porting a fix between apps (the weekly run was cut, Zach, 2026-12-18) |
| Repository settings check | `node scripts/check-repo.mjs <repo>` | Right after Zach creates a repo, and after he changes its settings |
| Brief check | `node scripts/check-briefs.mjs` | In CI on every PR; after each scout or critic run, with `--role` |
| Quote check | `node scripts/check-quotes.mjs` | By hand on each scout run's PR, before merging it; report-only (adopted 2026-12-20) |
| Outreach domain check | `node scripts/check-domains.mjs <batch file>` | By hand before each outreach batch ([below](#outreach-domain-check)) |
| Outreach due list | `node scripts/due-today.mjs <send log> <date>` | By hand each sending day, before the batch ([below](#outreach-due-list)) |
| Evening batch | `node scripts/evening-batch.mjs <private folder>` | By hand the evening before each sending day ([below](#evening-batch)) |
| Reply Worker opt-out matching | `workers/outreach-replies/src/triage.ts` | On every reply the Worker reads ([below](#reply-worker-opt-out-matching)) |
| Critic calibration | `node scripts/critic-calibration.mjs` | Once after each change to a scout or critic prompt; before and after once the set has ten hand-scored briefs (Zach, 2026-12-18) |
| Live health check | `node scripts/health-check.mjs` | On a schedule on GitHub Actions (about every 5 hours in practice); by hand after a deploy or an alert |
| Dependabot auto-merge | `.github/workflows/dependabot-automerge.yml` | On every Dependabot PR; turns on auto-merge for minor and patch ([below](#dependabot-auto-merge)) |
| Agent hold | `.github/workflows/agent-hold.yml` | On every PR; fails one from an agent run until somebody has read it ([below](#agent-hold)) |
| Claude Code deny rules | `.claude/settings.json` | On every Claude Code tool call in this repo ([below](#claude-code-deny-rules)) |

Plain Node 24, no dependencies: run them from the repository root in PowerShell.

**The lab's public repos**, wherever this page says "every repo": `autonomy`, `app-template` and the app repos `tallybin`
(Bowerkeep), `counterlot` and `sitslot`.

On Zach's computer the user environment variable `GIT_CEILING_DIRECTORIES` is `C:\Users\chief`, so git never walks up
into the home folder looking for a repository (the first `git init` for this repo ran there). A command run in the home
folder itself would still find one.

## Template drift report

Every app is a copy of `gebs2180/app-template`, so a fix in one copy doesn't reach the others. The report lists the
files meant to stay shared with the template and says, for each app, whether each one is the same, changed, missing
or app-only.

```powershell
node scripts/template-drift.mjs
```

```powershell
node scripts/template-drift.mjs --json
```

- **Input:** with no arguments it reads `scripts/template-drift.config.json`: the template folder, every app repo and
  the lists below. Folders given on the command line replace the config's apps; `--template <dir>` and
  `--config <file>` replace the others.
- **What is compared:** the working trees on disk, on whatever branch each folder has checked out (the report prints
  the branch, commit and number of uncommitted files). The template's files are its tracked files; an app's are its
  tracked and untracked files, minus ignored ones. Line endings don't count as a change.
- **`shared`:** globs for files that should match the template. Each is reported as `same`, `changed` (with an
  approximate `+added -removed` line count) or `missing`.
- **`expected`:** globs for files every app changes on purpose: routes, `wrangler.jsonc` names, branding (`site.ts`,
  `app.css`, `root.tsx`, the favicon), the schema and migrations, docs. They are only counted. `expected` wins over
  `shared`.
- **`appOnlyIn`:** folders where a file the template lacks is reported as `app-only` (library code, scripts, tests,
  Workers code). Pages under `app/routes/` are left out on purpose: every app has its own.
- **`jsonIgnoreKeys`:** keys left out when comparing a JSON file, so `package.json` is compared without the `name` and
  `description` that `new-app` rewrites, and a dependency bump still shows.
- **`app/db/owned.server.ts`** is `shared` but never shows `same` in an app with its own tables: the app's entries in
  `USER_OWNED_TABLES` (and their comments) are an expected difference. Anything else changed in that file, in the
  scoping helpers, is real drift (main session, 2026-12-20).
- **"In more than one app":** files changed or added in two or more apps, and whether the copies are identical. These
  are the best candidates to fold back into the template.
- **Unclassified:** a template file matched by neither list is printed at the end, so a new template file can't
  escape the report. Add it to `shared` or `expected`.

It exits 0 whenever it prints a report, however much drift it finds: it is a report, not a gate. It exits 2 on a
bad option, an unreadable config or a folder that isn't a git working tree. Codemods that apply template changes to
the apps are out of scope until the report has been used for a while.

## Repository settings check

Bowerkeep's repository (`tallybin`) was created with auto-merge off, and nobody noticed until `gh pr merge --auto`
failed. This script checks a new repo against the lab's rules:

```powershell
node scripts/check-repo.mjs tallybin
```

A bare name means `gebs2180/<name>`; several repos can be given at once. It checks that:

- auto-merge is allowed;
- head branches are deleted on merge;
- an active ruleset on the default branch requires the `typecheck`, `lint`, `test`, `build` and `e2e` checks, blocks
  force pushes and restricts deletion;
- those checks are pinned to GitHub Actions (integration id 15368), so a status posted by another app with the same
  name can't satisfy them;
- the ruleset requires a pull request, and its allowed merge methods include merge commits, which
  `gh pr merge --merge --auto` uses;
- none of those rulesets has bypass actors (a bypass would let its holder force-push past the rules).

It exits 0 when everything is in place, 1 with a list of what is missing, and 2 when `gh` fails (not signed in, repo
not found). It only sends `GET` requests through `gh api` and never changes a setting: Zach fixes what it reports.
`--checks=a,b` replaces the five checks for a repo that isn't an app. For this repo, with the seven checks its ruleset
requires:

```powershell
node scripts/check-repo.mjs --checks=terraform,markdown,briefs,outreach-replies,agent-run-scripts,terraform-outreach-dns,terraform-apps autonomy
```

Counterlot is parked and its CI has no `e2e` job, so the default list reports `e2e` as missing there. Don't add it to
Counterlot's ruleset: a required check that no workflow reports blocks every pull request. Until Counterlot gets the
job, check it with its four:

```powershell
node scripts/check-repo.mjs --checks=typecheck,lint,test,build counterlot
```

Seeing `allow_auto_merge` and `delete_branch_on_merge` needs a token with admin access to the repo, which Zach's `gh`
login has. The rules come from `GET /repos/{owner}/{repo}/rules/branches/{branch}`, which lists only rules from active
rulesets; classic branch protection isn't counted.

## Brief check

Added with harness review change 3 (approved by Zach, 2026-12-08): the one completion check for briefs, covering
the parts of `docs/scout-brief.md` a script can judge. Judgment (whether sources are independent, whether evidence is
strong) stays with the critic and Zach.

```powershell
node scripts/check-briefs.mjs
```

```powershell
node scripts/check-briefs.mjs --role scout --base 0f0a6ee
```

**Every brief** (no arguments, or a list of brief files):

- front matter has `id`, `scout`, `niche`, `status` and `filed`; `id` matches the file name and `filed` its date;
  status is one of the format's five;
- a title line and every section of the format;
- at least three Evidence rows, each with a URL and a date (or "date not shown");
- no hidden or disguised content: HTML comments or tags, invisible or text-direction characters, character
  references, images, links whose text names another host, link hover text, LaTeX or rendered fences, closing keywords
  with a reference, `owner/repo#N` (added 2026-12-14 for security review H2; `scripts/agent-text.mjs`, and
  `agents/README.md`, "Agent output is untrusted");
- the Revenue potential arithmetic: app buyers, the fixed 0.5%, 2% and 5% shares, customers rounded down, monthly
  revenue (to the dollar) and yearly revenue, from a Price line written "$N a month"; an empty table must say "no
  count found";
- the New entrants block with a Count and a Searched line;
- a filled-in Critic section: four whole scores from 1 to 10, a rank "n of N" and a verdict of test, hold or drop.

Revenue potential and New entrants are required only from briefs filed on or after 2026-12-07, when they were added
to the format; older briefs predate them.

**What a run changed** (`--role scout` or `--role critic`, with `--base` the commit SHA the run started from, recorded
before the agent starts; not `origin/main`, which may be missing or have moved): compares the working tree, committed
or not, with the base.

- Scout: only files in `briefs/`; new briefs have `status: new`, `scout: scout, run <id>`, and the template's Critic
  and Results sections unchanged; an existing brief may only gain a `## More evidence` section.
- Critic: only the Critic sections of existing briefs change; a Critic section that was already filled is left alone;
  each new one has scores and the line `Scored by the critic agent, run <id>, <date>.` Across the run's batch, the
  ranks are distinct, each says "of N" for the batch size, and they follow the ranking rules in `agents/critic.md`
  (risk 3 or lower last, then evidence + willingness to pay, then ease, then risk; level briefs in either order). A
  test verdict meets every bar, with "top third" read as rank floor(N/3) or better, at least rank 1. A brief with
  risk or evidence 3 or lower is a drop. The critic's judgment calls (the cheaper-to-test tie-break, the "one more
  search" note, the other drop reasons) aren't checked (Zach, 2026-12-08).

Exit 0 when everything passes, 1 with a list of problems per file, 2 on a bad option or a git error. CI's `briefs`
job runs it, and its tests (`scripts/check-briefs.test.mjs`, `scripts/agent-text.test.mjs`), on every PR, and
`main`'s ruleset requires it. How the agents' run workflow uses it is in `agents/README.md`, "How the workflow runs a
session".

## Quote check

Demand-side comparison N2 (`docs/research/2026-12-demand-side-comparison.md`), adopted by the main session on
2026-12-20 (`docs/decisions.md`). The critic fetches two cited sources per brief; this checks every quote. For each
quoted passage in a brief's Evidence table and `## More evidence`, it fetches the URL on the same table row, list
item or paragraph and says whether the page holds the quote.

- **found**: every word of the quote is on the page, in order and unbroken, ignoring case, spacing, punctuation and
  curly or straight quotes. An ellipsis in the quote may stand for up to 60 words, none of them "not", "no", "never"
  or "nor". "n't" counts as a separate "not", so a quote that drops one from the page is **not found**, as is one
  with a word added, dropped or changed.
- **too short to check**: fewer than four words. Never found, since short phrases turn up by chance.
- **unreadable**: an error status (404, 403, 429...), a timeout (15 s), a file that isn't HTML or text, or a page with
  under 80 words of text without scripts on which the quote isn't found (its text is probably drawn by scripts). The
  note gives the status or reason. No second try by another route.
- **not fetched**, with no request made: reddit (`docs/scout-brief.md`, "Sources scouts can't read"), a URL that isn't
  https, or a host that is, resolves to or redirects to a private or loopback address.
- **no URL**: a quote whose row or item has no link.

**What it can't do.** It runs no scripts, so a page drawn by JavaScript shows as unreadable, not as a missing quote.
Sites that refuse automated reading show as unreadable too. A page that changed since the scout read it shows its
quote as not found, so read a not found against the page before calling it invented. It checks wording only: whether
the quote means what the brief says it means stays with the critic and Zach. Each hop's host is looked up once and
the request connects to the address that was checked, with no second lookup, so a host that changes its answer can't
move the fetch to a private address (closed 2026-12-21).

**Running it.** Report-only: it fails nothing and exits 0 whatever it finds (2 only for a bad option or a missing
file); no CI job runs it. On a scout run's PR, before merging, check out its branch and run it on the briefs the run
added, from the repository root:

```powershell
node scripts/check-quotes.mjs $(git diff --name-only origin/main...HEAD -- briefs/)
```

It prints a Markdown table and a count line. Copy both into the PR body under a `## Quote check` heading, and call out
each not found. With no file named it checks every brief in `briefs/`; `--json` prints the rows as JSON instead.
Its tests (`scripts/check-quotes.test.mjs`) use fixture pages in `scripts/fixtures/check-quotes/` and a fake fetch:
no network. CI's `agent-run-scripts` job runs them, which is not a required check.

## Outreach domain check

Outreach comparison N2 ([report](research/2026-12-outreach-comparison.md#what-to-adopt)), adopted by the main
session on 2026-12-21. A certain bounce costs reputation, counts towards a test's 5% bounce stop and the O2 gate's
3% bar, so before each batch Zach checks every address's domain takes mail:

```powershell
node scripts/check-domains.mjs C:\path\to\batch.csv
```

It reads every address in the file (any CSV or text, such as the batch rows of the private send log), or addresses
given on the command line, and looks up each domain once: an MX record is **ok**; no MX but an A or AAAA record is
**ok, A only** (mail goes to that host, RFC 5321); a null MX (RFC 7505) or no record at all is **no mail**, listed
with its addresses, to drop or replace before sending. A lookup that times out or fails is listed as **failed**: run
it again, and don't send to that domain until it passes. Exit code 1 when anything is no mail or failed.

Read-only DNS through the computer's own resolver: no service, account or key, and it writes nothing. It can't tell
whether a mailbox exists at a domain that takes mail; the bounce count still does that. Its tests
(`scripts/check-domains.test.mjs`) use a fake resolver, no network, and run in CI's `agent-run-scripts` job.

## Outreach due list

Outreach comparison L2, adopted by the main session on 2026-12-21. Three tests share one mailbox's caps (15 first
notes and 30 sends a day), so each sending day, before the batch:

```powershell
node scripts/due-today.mjs C:\path\to\sends.csv 2027-01-12
```

It reads the private send log ([envelope template](tests/envelope-template.md#send-log-private) format) and prints:

- **Follow-ups due**, overdue ones first: follow-up 1 three business days after the first note, follow-up 2 five
  business days after follow-up 1, then none; one follow-up at most for a form contact. Business days skip weekends
  and US federal holidays on their observed dates, MLK Day included. Over the 30-send cap, the rest are listed as
  carried to the next business day.
- **First notes** that fit: follow-ups go first (N4), and sends already logged that day count. Zero outside Tuesday
  to Thursday. `--first-cap 5` sets a lower limit than 15; `--send-cap` changes the daily total.
- **Stops**: contacts a stop rule has ended and tests stopped by 2 complaints or by bounces (over 5% of first notes
  once 20 have gone, 2 before that),
  whose follow-ups aren't listed. A person's reply (`referral`, `opt-out`, `no`, `answer`, `yes`), a bounce or a
  complaint ends the contact for its test, and a person's reply ends every other contact at the same business (the
  same `business` name, case ignored, or the same email domain unless it is free mail such as gmail.com) for that
  test. An opt-out or complaint ends the address in every test.
- **Auto-replies** (N1, Zach, 2026-12-21): `auto` and `ooo` don't end the contact. If the row's `notes` holds a
  return date written `YYYY-MM-DD`, the next touch moves to the first business day on or after it (the template keeps
  the return date in `notes`; the latest such date there counts). An `ooo` row with no date keeps its date and prints
  a warning.

It reads `reply_class` from the log: the template's values, plus `bounce` and `complaint`, which Zach writes on the
row a bounce or complaint answers. An unknown value stops the script with the line number rather than guessing. It
reads the one file it's given and writes nothing; the suppression list in D1 and the digest are still checked as the
envelope's "Before each batch" says. Its tests (`scripts/due-today.test.mjs`) use the made-up logs in
`scripts/fixtures/due-today/` and run in CI's `agent-run-scripts` job.

## Evening batch

Adopted 2026-12-24 (Zach, "Schedule by hand"). It takes who is due and which tests are stopped from the due list above,
applies the rest of the envelope's rules and lays out each note with a send time. It sends nothing. Steps, files and
rules are in [its own page](tests/evening-batch.md). Its tests (`scripts/evening-batch.test.mjs`) use made-up contacts
and run in CI's `agent-run-scripts` job.

## Reply Worker opt-out matching

Outreach comparison N5, adopted by the main session on 2026-12-21. The reply Worker labels a reply `opt_out` by
keyword and puts the address on the suppression list for every test, so a false opt-out silently loses a real
answer. Two checks keep that down ([Worker README](../workers/outreach-replies/README.md#triage-labels)):

- Before matching, it drops quoted lines (`>`), our footer's `Autoshed ·` line and our footer's opt-out sentence
  wherever it appears, so a client that quotes with no markers, or folds the quote into one line, doesn't turn our
  own "Reply "no thanks"" into an opt-out. "no thanks" the contact typed above the quote still counts.
- "remove" counts only with "me", "us" or "my" close after it, "be removed", a list in the same sentence ("remove
  this address from your list"), or a line that is only the request ("Please remove."). "We remove pet hair and
  stains before we start" is a reply.

Its tests are in `workers/outreach-replies/test/workers/triage.test.ts`, run by the required `outreach-replies` CI
check. CI doesn't deploy the Worker: Zach deploys it by hand after the merge (the README's checklist).

## Critic calibration

Added with harness review change 4 (approved by Zach, 2026-12-08). Gate 1 compares the critic's picks with real
results, so a prompt change that moves its scores should be seen before it ships. The calibration set is every brief
whose Critic section says "Hand-scored by Zach" (four on 2026-12-08). The rule for prompt changes is in
`agents/critic.md`, "Calibration".

1. Make a batch with the hand scores removed. This writes copies to a folder and never touches `briefs/`:

   ```powershell
   node scripts/critic-calibration.mjs prepare --out ..\calibration-batch
   ```

2. On a scratch branch, copy those files over `briefs/`, run the critic on them, and keep its branch. Never merge it:
   it would replace Zach's scores.
3. Compare the critic's scores on that branch (or in a folder of its scored copies) with Zach's:

   ```powershell
   node scripts/critic-calibration.mjs compare --run critic/2026-12-20-cal1 --spend 1.40 --label "before: rubric v3"
   ```

It prints each brief's scores side by side, how many verdicts match, how many pairs of briefs are in the same order by
evidence + willingness to pay, the mean difference and mean absolute difference per score, and a row to paste into
"Calibration runs" in `agents/critic.md`. With four briefs a one-point difference is noise, and the report says so.

**Not fully blind, by hand.** A scratch branch made by hand still holds `agents/critic.md`, whose Calibration section
lists Zach's scores for the first blind run, and other docs that quote them. The run workflow's calibration mode
(`agents/README.md`, "Running an agent") does all three steps and also removes those: the Calibration section and every
doc that quotes a calibration brief's scores.

Exit 0 when it prints a report, 2 on a bad option or when the run's briefs can't be read. It only writes in `prepare`,
and only to the `--out` folder, which may not be `briefs/`.

## Live health check

Added 2026-12-15 as item A of the operations review's ops kit
([live-app ops review](reviews/2026-12-14-live-app-ops.md), "A minimal ops kit for the first live version"). Before
it, nothing told Zach a live app was down or behind `main`.

The workflow [live-health](../.github/workflows/live-health.yml) runs `scripts/health-check.mjs` on a schedule and on
demand (**Actions > live-health > Run workflow**). The cron asks for every 30 minutes (at :07 and :37), but GitHub
starts scheduled runs far less often: 14 runs between 2026-12-16 and 12-19 came 3.2 to 7.4 hours apart, about every
5.4 hours (state review 2026-12-19, O3), so an outage can go about seven hours before the first failed run. It reads
every host in
[scripts/live-hosts.json](../scripts/live-hosts.json), the one list of live hosts:

- **Each app, and the template's preview**: the four checks shared by every copy of the apps' own smoke script
  (`scripts/smoke.ts`): `/healthz` answers ok, the home page has its security headers, `/dashboard` sends anonymous
  visitors to sign-in, and `GET /api/stripe/webhook` is refused. Network errors and 5xx answers are retried twice, 5
  seconds apart.
- **Deploy drift**: the commit `/healthz` reports, compared with the app repo's `main` through GitHub's public compare
  API (the repos are public, so no token is needed; the run's own `GITHUB_TOKEN` only raises the rate limit). `main`
  ahead of the deployed commit passes for 72 hours from the first undeployed merge (`driftGraceHours`), then fails:
  a merged fix that isn't live. If every file changed since the deployed commit is one that never reaches the Worker
  (`driftIgnore`: Markdown, `docs/`, `.github/`, `test/`, `scripts/`), drift passes however old it is, so a docs PR
  doesn't call for a deploy. Once a code file changes, the 72 hours count from the first undeployed merge, docs
  included. A deployed commit that isn't on `main`, or that GitHub doesn't know, fails at once.
  If GitHub's API doesn't answer, or `/healthz` failed, the drift check is skipped, not failed. The template's
  preview is set to `warn`: it holds no users, so its drift shows in the run's summary without failing it.
- **The `autoshed.app` pages**: the home page answers 200 with HTML, the tracked link
  `/go/direct-note/bowerkeep` answers 302 to Bowerkeep's page with its UTM tags, and `hello.autoshed.app` answers 302
  to `https://autoshed.app/`. The site Worker has no `/healthz`, so its drift isn't checked.
- **The email key**: `https://autoshed.app/status/mail` says whether Resend accepts the key in the shared
  [mail Worker](../workers/autoshed-mail/README.md), found out without sending an email. `refused` fails the run: no
  app can send, and the apps' own failure alerts can't either, because they use the same key. `unknown` (a Resend
  outage, a rate limit, the mail Worker down) only warns. Resend is asked at most once every ten minutes. Until the
  apps that still hold their own Resend key have moved to the mail Worker, this says nothing about those keys.

It only sends GET and HEAD requests and stores nothing. Its User-Agent starts with `smoke-test/`, so the apps don't
count its visits as page views. One side effect: the tracked-link check is a HEAD request, which
the site Worker counts as a **bot click** (48 a day in `link_click.bot_clicks` for `direct-note`/`bowerkeep`). Human
`clicks` aren't touched, and bot clicks are kept apart for this reason. A run starts no work and fixes nothing.

Each run's page shows a table of every check (the job summary), and each failure or warning is an annotation. Exit 0
when nothing failed, 1 when a check failed, 2 on a bad `live-hosts.json`. Tests:
`node --test scripts/health-check.test.mjs` (in CI, job `agent-run-scripts`).

### Getting a failed run to Zach's phone

GitHub sends a scheduled workflow's run notifications to the user who added the workflow, or who last changed its
`cron` line (or who re-enabled it after it was turned off). Those PRs are merged from Zach's account, so that is
Zach. A run started by hand notifies whoever started it. Zach turns on (5 minutes, once):

1. **GitHub, on the web:** profile picture > **Settings > Notifications**. Under **System**, **Actions**: open the
   dropdown (it may say "Don't notify") and tick **Email** and **On GitHub**, then tick **Only notify for failed
   workflows**, and **Save**. Check that the default notification email under **Default notifications email** is an
   inbox that reaches his phone.
2. **Watching:** `gebs2180/autonomy` must be watched (**Watch** at the top of the repo: "All Activity" or "Participating
   and @mentions" both work for Actions). The owner watches his repositories by default; check it once.
3. **Phone:** GitHub Mobile doesn't send push notifications for workflow runs (its push list is mentions, assignments,
   review and deployment requests), but failed runs appear in its **Inbox**. The push that reaches the phone is the
   **email**: make sure the mail app on the phone notifies for mail from `notifications@github.com` (in Gmail: a
   filter on that sender with "Always mark it as important", and the Gmail app's notifications set to "High priority
   only" or "All").
4. **Test it:** after the PR merges, start the workflow by hand (**Actions > live-health > Run workflow**). A green
   run sends nothing. To see a failure reach the phone, ask a session to open a PR that points one `url` in
   `live-hosts.json` at a host that doesn't exist, and run the workflow on that branch from **Run workflow**'s branch
   picker; don't merge it.

**Limits.** GitHub's scheduled runs can start late at busy times and are skipped now and then; this is a floor, not a
pager. In a public repository, scheduled workflows are turned off after 60 days with no activity in the repository:
GitHub emails a warning first, and **Actions > live-health > Enable workflow** turns it back on (Zach then gets its
notifications). A failure emails once per failed run, so an outage that lasts an evening sends one email per scheduled
run (every few hours) until it is fixed or the workflow is disabled from the same page.

**Adding or removing a host:** edit `scripts/live-hosts.json` by PR when an app goes live or is torn down (the
teardown in each app's `docs/deploy.md` says so). What to do when a check fails is in each app's
`docs/ops/runbook.md`.

## Dependabot auto-merge

`.github/workflows/dependabot-automerge.yml` runs on Dependabot's pull requests in every repo. It reads the update
type with `dependabot/fetch-metadata` (pinned to a commit) and turns on auto-merge (`gh pr merge --auto --merge`) when
the highest update in the PR is minor or patch; GitHub then merges once every required check passes. Majors, and
groups with a major in them, get no action and wait for a person (Zach, 2026-12-20; queue B3). Autonomy leaves
every folder under `/infra/` manual, because no required check runs a plan against the live accounts. It also leaves
`/workers/autoshed-site` and `/workers/autoshed-mail` manual until their checks are required on `main`. A person
pushing to a Dependabot branch turns auto-merge off. Alerts are separate and Zach's.

## Agent hold

Holds a pull request from a builder or ops run until somebody has read it (main session, 2026-12-29). The check is
called `agent-hold`. It fails a pull request whose branch starts with `claude/agent-` until the pull request has the
label `agent-pr-read`, and passes every other one. Merging and auto-merge wait for it once it is a required check on
`main`. The app repos run the same script as a second job in their `owner-paths.yml`.

**Marking a pull request** (the main session, after reading the whole change and checking it out of draft):

1. Note the commit you read: `gh pr view <n> --json headRefOid`.
2. Add the label: `gh pr edit <n> --add-label agent-pr-read`.
3. Turn on auto-merge for that commit only: `gh pr merge <n> --merge --auto --match-head-commit <commit>`.

**When the label counts:**

- The repository's owner added it, at least a minute after the last push and after the pull request was opened. A label
  that arrives with the pull request, or right behind a push, doesn't count.
- A new commit, reopening the pull request or a new base branch undoes it. The check removes a label that doesn't
  count, so a label that shows is one that counts.
- Adding another label or editing the description afterwards doesn't undo it. In the app repos a pull request that also
  needs `owner-approved` gets `agent-pr-read` first and `owner-approved` last: the `owner-paths` check counts only the
  run its own label started.
- Anything the check can't read or confirm on GitHub fails it. Remove the label and add it again to run it once more.

**What it doesn't stop.** It stops accidents: an agent's change merging before anybody has looked at it. It doesn't
stop a run that sets out to get round it, because an agent run on the Max plan acts on GitHub as Zach, and GitHub can't
tell the two apart. Nor does it check the reading: a label says that somebody added it, not that they read well. It
knows an agent's pull request only by its branch name, so a run that uses another name isn't held (the agents'
instructions require the name, and the main session checks it). The real lock is a separate GitHub identity for agent
runs.

**How it is built.** `scripts/check-agent-hold.ts` holds the rule and `scripts/check-agent-hold-run.ts` runs it. The
workflow uses `pull_request_target`, so main's copy judges every pull request, and it never checks out or runs anything
from one; `scripts/agent-hold-workflows.test.mjs` holds that. Scout and critic pull requests are opened with the
workflow token, which starts no such run, so `agent-run.yml` starts `agent-hold-dispatch.yml` for them. That one only
makes the check report. It is not a guard, and a green result from it doesn't mean that anybody read the pull request.

**Setting it up in a repository** (Zach, in this order, so that no open pull request waits on a check that never
reports):

1. Merge the workflow.
2. Allow its trigger. GitHub refuses `pull_request_target` in a public repository until an Actions policy allows it;
   `docs/ops/actions-policy-agent-hold.json` allows it for this one file. The app repos' `owner-paths` policy already
   covers them.

   ```powershell
   gh api --method POST "repos/gebs2180/autonomy/actions/policies" -H "X-GitHub-Api-Version: 2026-03-10" --input docs/ops/actions-policy-agent-hold.json
   ```

3. Create the label:

   ```powershell
   gh label create agent-pr-read --repo gebs2180/autonomy --color 0E8A16 --description "Somebody has read this agent pull request's commits"
   ```

4. Push to every open pull request, or close and reopen it, and see `agent-hold` report on each.
5. Make `agent-hold` a required check on `main`.

## Claude Code deny rules

Added 2026-12-17 ([decision](decisions.md)). `.claude/settings.json` holds `permissions.deny` rules that Claude Code
checks before a tool call runs, in every permission mode and before the auto-mode classifier. They turn two prose
rules into guards: sessions don't read secret files, and Zach runs every command that changes a server, account, DNS
record or deploy.

**What they cover:**

- **Secret files** (Read, which also blocks Edit and Write, and `cat`/`head`/`tail`/`sed` in Bash): `.env` and
  `.env.*` except `.env.example`, `.dev.vars*` except `.dev.vars.example`, `*.tfvars`, `*.tfvars.json`,
  `backend.hcl`, `*.tfstate*`, `tfplan`, `*.tfplan` and `.terraform/`, at any depth.
- **Server, account and deploy commands** (Bash and PowerShell): `wrangler` deploys, versions, rollbacks, secrets,
  remote D1 commands, R2 and KV writes and deletes, typed as `wrangler`, `npx wrangler` or `npx.cmd wrangler`; the
  `deploy:production` and `db:migrate:production` npm scripts; `npm publish`; Terraform `apply`, `destroy`,
  `import`, `state rm|mv|push` and `force-unlock`, with or without `-chdir=`.
- **Git and GitHub that can't be undone:** `git reset --hard`, `git clean`, `git checkout -- …`, `git restore`,
  `git stash drop|clear`, force pushes, `gh pr merge --admin`, `gh api` merge and dispatch calls, starting the
  agent-run workflow, `gh secret|variable set|delete` (so a session can't flip `AGENT_RUNS_PAUSED`) and
  `gh repo edit|delete`. Plain `gh pr merge <n> --merge --auto` stays allowed.
- **The file itself:** an Edit deny on `.claude/settings.json`, so a session can't loosen its own rules.

**What they don't cover:** rules match the command's text, not what it does. A command spelled another way gets
through and falls back on the classifier and the prose rules: `sh -c '…'`, `bash -c`, `powershell -c`, a script
(`node`, `.ps1`, `.sh`) that runs the command or opens the file, `npm exec`, `npx --yes wrangler`, a full path to the
binary, `terraform.exe`, `git -C <dir> …`, `npm --prefix <dir> run …`, PowerShell file cmdlets (`Get-Content .env`),
`grep -r` over a folder, `gh workflow run` with the workflow's numeric ID, and removing `.claude/settings.json` with
`rm`, `Remove-Item`, `git rm` or `git mv`. `gh api *merge*` also blocks read-only calls that mention merge
(`--jq .mergeable`): use `gh pr view` for those. Cloudflare's `cf` CLI is denied outright, under both its names
(`cf` and `cloudflare`, also through `npx`), because every API command hits the live account and its write verbs
aren't all listed (Zach, 2026-12-19); sessions use `wrangler`. Native Windows has no Claude Code sandbox, so nothing
stops a command at the operating system: these rules are the only deterministic guard, and the classifier the backstop.

**Changing them is Zach's edit.** Sessions propose a rule in a PR description or a message; Zach edits the file.
Claude Code reloads settings while a session runs, but a session that started before the file existed may not pick
it up: start a new session after changing it, and check it with the commands in its PR.

**They stay after Gate 2** (Zach, 2026-12-17). When agents start deploying on their own ([plan](plan.md), "Hosting
autonomy" steps 2 and 3), the deploy runs in a CI job on merge to `main`, with a scoped Cloudflare token kept in a
GitHub environment that only `main` can use, followed by the smoke check and auto-rollback. What changes at the gate is
who approves the merge, not where the deploy runs: no session deploys, migrates or rolls back from a laptop, so these
rules are never removed to make room for autonomy. If an ops agent needs read-only production data, give it a
read-only script or token rather than loosening the remote D1 rule.

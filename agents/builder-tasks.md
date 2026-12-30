# Builder tasks

The tasks for the [builder agent](builder.md), one at a time. The main session writes them and is the only one that
changes a status.

| # | Task | Repository | Status |
|---|---|---|---|
| 1 | [Sample items out of "To return"](#task-1-sample-items-out-of-to-return) | `gebs2180/tallybin` | waiting |
| 2 | [Warn when the site Worker is behind](#task-2-warn-when-the-site-worker-is-behind-main) | `gebs2180/autonomy` | waiting |
| 3 | [`new-app` renames `REVIEW.md`](#task-3-new-app-renames-reviewmd) | `gebs2180/app-template` | waiting |
| 4 | [Vulnerable packages in `video-sketch/`](#task-4-vulnerable-packages-in-video-sketch) | `gebs2180/autonomy` | waiting |
| 5 | [One reader for the send log](#task-5-one-reader-for-the-send-log) | `gebs2180/autonomy` | waiting |

**Statuses:** `waiting` (not to be started), `ready` (the one the next run does), `in review` (its pull request is
open), `done`, `stopped` (the builder handed it back; the reason is in [metrics](../docs/metrics.md)).

- Only one task is `ready` at a time. The main session sets it by pull request, once the last one has merged and the
  guard rails are in. A run that finds none or two does nothing.
- Before setting `ready`, check again on `main` that the problem is still there and that the files and numbers below
  are right. All five were checked on 2026-12-29.

## Task format

Copy this for a new task. Every heading stays; write "None" rather than leaving one out. The builder stops if two
readings of a task would give different behaviour, so expected results are exact: the text on the screen, the number,
the exit code.

```markdown
## Task N: <what will be true afterwards>

- **Slug:** `<branch becomes claude/agent-builder-<slug>>`
- **Repository:** `gebs2180/<repo>`
- **Problem today:** <what is wrong, and where it shows on `main`, with the date it was checked>
- **Goal:** <one sentence>
- **Files expected to change:** <paths. Another file is allowed only if the change can't work without it, and the pull
  request says why>
- **Rule:** <the exact behaviour, with the edge cases decided>
- **Expected results:** <a numbered list: this input or state, this exact output>
- **Must stay the same:** <what a careless change would break>
- **Tests:** <what to add, and where>
- **Checks to run:** <commands>
- **Out of scope:** <the nearby things not to touch>
- **Can't be checked in the run:** <what the main session checks before merging>
```

## Task 1: sample items out of "To return"

- **Slug:** `sample-to-return`
- **Repository:** `gebs2180/tallybin` (Bowerkeep)
- **Problem today:** a new account starts with a made-up client, The Parkers (sample). Its two items count in the
  dashboard's return summary and on `/to-return` as if they were real: "2 items to return", $100.93. `listToReturn` in
  `app/lib/ledger.server.ts` selects every `to_return` purchase (checked 2026-12-29, commit `2950d8a`).
- **Goal:** the dashboard summary and `/to-return` count only real items.
- **Files expected to change:** `app/lib/ledger.server.ts`, `test/workers/ledger.test.ts`, `docs/ledger.md`, and one
  line of `e2e/journeys/first-sign-in.spec.ts` (below).
- **Rule:** leave a purchase out of `listToReturn` when the purchase has `sample = true` **and** its client has
  `sample = true`. This is the rule "Clear sample data" uses to decide what it deletes. So a sample purchase moved to a
  real client still counts, and so does a real purchase added to the sample client.
- **Expected results:**
  1. New account, sample data only: the dashboard says "Nothing to return right now." and `/to-return` says "Nothing
     to return across your clients."
  2. The same account plus one real client with one $20.00 item to return: "1 item to return" on the dashboard and
     "1 item · $20.00" on `/to-return`.
  3. The sample item "4 wire baskets" ($55.96) moved to a real client, nothing else real: "1 item to return" and
     "1 item · $55.96".
  4. A real $20.00 item to return added to the sample client, nothing else real: "1 item to return" and
     "1 item · $20.00".
- **Must stay the same:** the client list row "6 purchases · 2 to return · owes $140.91", everything on the sample
  client's own page, the order of `/to-return` (soonest return-by day first, then those with none), what "Clear sample
  data" removes, and one account never seeing another's items.
- **Tests:** the four results above in `test/workers/ledger.test.ts`, each failing before the change except where the
  old code already gave the right answer (say which). In `e2e/journeys/first-sign-in.spec.ts`, step 1 expects a link
  named `/^2 items to return/`. Replace that one assertion with one that the text "Nothing to return right now." is
  visible. **This is the only journey line you may change.**
- **Checks to run:** `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`. Run the journeys if a browser is
  available (`docs/` says how); if not, say so and read the `e2e` check on the pull request.
- **Out of scope:** the sample data itself, the client list's own "to return" count, the admin counts, the wording of
  either page.
- **Can't be checked in the run:** how the dashboard reads on a phone with the sample client showing "2 to return"
  under a summary that says "Nothing to return right now."

## Task 2: warn when the site Worker is behind `main`

- **Slug:** `site-worker-drift`
- **Repository:** `gebs2180/autonomy`
- **Problem today:** Zach deploys `workers/autoshed-site` by hand. If a merge changes it and nobody deploys, nothing
  says so: the site has no page that reports its commit, and `docs/guards.md` says "The site Worker has no `/healthz`,
  so its drift isn't checked" (checked 2026-12-29, commit `46f27ee`).
- **Goal:** the live health check warns when `main` has a change to that Worker that isn't deployed.
- **Files expected to change:** in `workers/autoshed-site/`: `package.json` (the `deploy:production` script only), a
  new `scripts/deploy-production.mjs`, `src/index.ts`, `test/site.test.ts`, a test for the new script, `README.md`, and
  the binding's type if the type check needs it. In `scripts/`: `health-check.mjs`, `health-check.test.mjs`,
  `live-hosts.json`. In `docs/guards.md`: the sentence quoted above and the list of what the check reads. `docs/guards.md`
  and `scripts/health-check.mjs` are allowed for this task.
- **Rule:**
  - `deploy:production` runs `node scripts/deploy-production.mjs`. That script reads `git rev-parse HEAD` and runs
    `wrangler deploy --env production --var DEPLOYED_COMMIT:<the full commit>`, passes wrangler's output through and
    exits with its exit code. If `git status --porcelain -- .` shows a change in the Worker's folder, it prints
    "Uncommitted changes in workers/autoshed-site: commit or discard them first." and exits 1 without deploying. It
    must work on Windows, where running a `.cmd` file directly from Node fails: start wrangler's own script with
    `process.execPath`. Build the argument list in an exported function so it can be tested. **Never run the script.**
  - `GET /status/commit` on the site answers 200, `text/plain; charset=utf-8`, `Cache-Control: no-store`, with the
    commit and a newline, or `unknown` and a newline when `DEPLOYED_COMMIT` isn't set. `HEAD` gives the same headers and
    no body.
  - `live-hosts.json` gets a `workers` list with one entry: name `autoshed-site`, url
    `https://autoshed.app/status/commit`, repo `gebs2180/autonomy`, branch `main`, path `workers/autoshed-site/`,
    drift `warn`, ignore `*.md` and `workers/autoshed-site/test/`. `validateConfig` refuses an entry with a missing
    name, repo, branch or path, or a url that isn't https. A config with no `workers` list stays valid.
  - The check reuses `checkDrift` and counts only changed files under the entry's path that `ignore` doesn't match. The
    300-file limit stays: a list that long counts as a change.
- **Expected results** (each a test with made-up answers from the site and GitHub, `driftGraceHours` 72):
  1. Deployed commit is the tip of `main`: `pass`, as for the apps.
  2. `main` is 3 commits ahead, all in other folders, the oldest 100 hours old: `pass`, detail "main is 3 commit(s)
     ahead of deployed `<commit>`, none that changes workers/autoshed-site".
  3. `main` is 3 commits ahead, one changes `workers/autoshed-site/src/index.ts`, the first is 100 hours old: `warn`,
     detail ending "(100 h): deploy it (workers/autoshed-site/README.md)". The script exits 0.
  4. As 3, but the first is 10 hours old: `pass`, detail ending "(10 h); within 72 h".
  5. Only `workers/autoshed-site/README.md` or a file in its `test/` changed: `pass`, as in 2.
  6. A file moved out of `workers/autoshed-site/src/`: counts as a change (`warn` past 72 hours).
  7. The page answers `unknown`, 404 or not at all: `warn`, never `fail`, saying that the site reports no commit.
  8. GitHub's API doesn't answer: `skip`, as for the apps.
- **Must stay the same:** every check on the apps, pages and mail key, with their exact messages, and Zach's command,
  `npm.cmd run deploy:production`.
- **Tests:** the eight results in `scripts/health-check.test.mjs`; the route in `test/site.test.ts` (set, not set,
  `HEAD`); the argument list and the refusal on uncommitted changes.
- **Checks to run:** `node --test scripts/health-check.test.mjs`; in `workers/autoshed-site`, `npm ci`,
  `npm run typecheck`, `npm test`; the markdown lint from the repository root
  (`npx --yes markdownlint-cli2 "docs/**/*.md" "agents/*.md"`).
- **Out of scope:** `autoshed-mail` and `outreach-replies`. They are deployed by hand too, but have no public page to
  read a commit from. Workflows, `wrangler.jsonc`, a real deploy.
- **Can't be checked in the run:** the real deploy. Until Zach next deploys the site, the check warns that it reports
  no commit; that is expected. The age counts from the first commit on `main` after the deployed one, not from the first
  that touches the Worker, so a warning can come sooner than 72 hours after the change.

## Task 3: `new-app` renames `REVIEW.md`

- **Slug:** `new-app-review-guide`
- **Repository:** `gebs2180/app-template`
- **Problem today:** `scripts/new-app.ts` already renames the app in `README.md`, `AGENTS.md`, `docs/deploy.md`,
  `docs/ops/runbook.md` and `docs/ops/monitoring.md`. It misses `REVIEW.md`, so a new app's review guide says it judges
  `gebs2180/app-template` and that every lab app copies it. Sitslot's still does (checked 2026-12-29 by running the
  script on a copy, commit `ddabd49`).
- **Goal:** a new app's `REVIEW.md` names the new app.
- **Files expected to change:** `scripts/new-app.ts`, `test/node/scripts.test.ts`.
- **Rule:** add `REVIEW.md` to the files the script edits. In the copy, the first paragraph becomes, for slug
  `bench-tally`:

  ```text
  How `/code-review` judges a change in `gebs2180/bench-tally` (public). This guide started as a copy of the one in
  `gebs2180/app-template`. Decided by Zach, 2026-12-17.
  ```

  Match the template's sentences whatever their line breaks. If they aren't there, leave the file as it is, as
  `describeInAgentsMd` does.
- **Expected results:** after `node scripts/new-app.ts bench-tally "Bench Tally" "A test."` in a scratch copy:
  1. `REVIEW.md` starts with its heading and the paragraph above; no other line of it changes.
  2. The printed list of changed files includes `REVIEW.md`.
  3. "Every lab app copies this repo" appears nowhere in `REVIEW.md`.
  4. `README.md` still says it was built from `gebs2180/app-template`, and `AGENTS.md` still says it started as a copy
     of it.
- **Must stay the same:** the template's own `REVIEW.md`, which is a rule file: don't edit it. The script edits only a
  new app's copy. Every other file the script changes, byte for byte.
- **Tests:** results 1 to 3 in `test/node/scripts.test.ts`, plus a `REVIEW.md` without the sentences left unchanged.
- **Checks to run:** `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, and the script on a scratch copy
  outside the clone. Never run it in the clone itself.
- **Out of scope:** Sitslot's `REVIEW.md`, and any other wording in the copied docs.
- **Can't be checked in the run:** None.

## Task 4: vulnerable packages in `video-sketch/`

- **Slug:** `video-sketch-packages`
- **Repository:** `gebs2180/autonomy`
- **Problem today:** `npm audit` in `video-sketch/` reports 4 high: `tar`, `sharp`, and `@huggingface/transformers` and
  `kokoro-js`, which use them. `npm audit fix` can't fix them without changing the two direct packages (checked
  2026-12-29).
- **Goal:** no known vulnerability, with the four direct packages at the versions they have now.
- **Files expected to change:** `video-sketch/package.json`, `video-sketch/package-lock.json`.
- **Rule:** add `"overrides": { "sharp": "0.35.6", "tar": "8.2.3" }` to `package.json`, then update the lock file with
  `npm install --package-lock-only`. These two versions are the only ones the task allows. If `npm audit` finds
  something new by the time you run, don't pick other versions: stop and report it.
- **Expected results**, in `video-sketch/`:
  1. `npm audit` prints "found 0 vulnerabilities".
  2. `npm ci --ignore-scripts` succeeds; `npm ls tar sharp` shows only `tar` 8.2.3 and `sharp` 0.35.6.
  3. The direct packages are unchanged: `@huggingface/transformers` 3.8.1, `kokoro-js` 1.2.1, `ffmpeg-static` 5.3.0,
     `playwright` 1.66.1.
  4. A one-line Node script can import all three: `typeof pipeline` from `@huggingface/transformers` and
     `typeof KokoroTTS` from `kokoro-js` are both `function`, and `sharp` makes a small PNG.
- **Must stay the same:** every script and setting in `video-sketch/`. The lock file changes only for `tar`, `sharp` and
  what they need.
- **Tests:** no automatic test is possible; the four results are the check. Don't add one.
- **Checks to run:** the four commands above, with their output in the pull request.
- **Out of scope:** newer versions of the direct packages, `.github/dependabot.yml`, other folders.
- **Can't be checked in the run:** a real video. It downloads a voice model of about 326 MB from an address the run
  can't reach, and `--ignore-scripts` skips the packages' own install steps, one of which uses `tar`. Say both under
  "Failed or not checked". The main session does a full `npm.cmd ci` and one `npm.cmd run render` before merging.

## Task 5: one reader for the send log

- **Slug:** `one-send-log-reader`
- **Repository:** `gebs2180/autonomy`
- **Problem today:** `toSql` in `workers/outreach-replies/scripts/record-sends.mjs` and `readLog` in
  `scripts/due-today.mjs` hold the same lines: drop the byte-order mark, parse, lower-case the column names, require
  `test_id`, `contact_email`, `template` and `sent_at`, and read a cell by column name (checked 2026-12-29, commit
  `46f27ee`).
- **Goal:** those lines exist once, and both scripts behave exactly as before.
- **Files expected to change:** `workers/outreach-replies/scripts/record-sends.mjs`, `scripts/due-today.mjs`, and
  the tests: `workers/outreach-replies/test/node/record-sends.test.mjs` and `scripts/due-today.test.mjs` (add to them;
  change no existing test).
- **Rule:** export one function from `record-sends.mjs`, which `due-today.mjs` already imports `parseCsv` from. It takes
  the CSV text and returns the data rows and the function that reads a cell, or something both callers can tell is an
  empty file. Each caller keeps its own answer to an empty file and its own rules for a bad row: those differ on
  purpose.
- **Expected results:**
  1. Empty text: `toSql` throws "The CSV is empty."; `readLog` returns `[]`.
  2. No `sent_at` column: both throw "Missing column: sent_at". With several missing, both name the first in the order
     above.
  3. A file that starts with a byte-order mark, or has `Test_ID` as a heading: read as today by both.
  4. A bad address in the second data row: both throw a message that starts "Fix these rows and run again:" and has
     "line 3: contact_email is not an address".
  5. Every existing test passes with no change to it.
- **Must stay the same:** every message, line number, exit code and line of output of both scripts. Outreach uses them
  every weekday.
- **Tests:** results 1 to 4 for the shared function and both callers. Write them first, against the old code, where they
  must already pass (this task changes no behaviour, so they don't fail first).
- **Checks to run:** `node --test scripts/due-today.test.mjs scripts/evening-batch.test.mjs`, and in
  `workers/outreach-replies`, `npm ci` and `npm test`. Use only the made-up files in `scripts/fixtures/due-today/`. Never
  look for the real send log.
- **Out of scope:** `scripts/evening-batch.mjs`, which has a third, slightly different reader; the rules for a bad row.
- **Can't be checked in the run:** the real log. The main session runs `due-today` on it before and after the change
  and compares the output.

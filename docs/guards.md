# Guards: checks that used to be done by hand

Three scripts and a hook in this repo, chosen by Zach on 2026-12-08, and the brief check and critic calibration added
the same day. None changes a repository or a setting; the only file any of them writes is the calibration batch, in a
folder outside `briefs/`. A further guard, the banned-terms check, lives in `gebs2180/app-template` and runs in its CI
(`scripts/check-banned-terms.ts` there). It was added on 2026-12-08, after Counterlot and Tallybin were copied, so
neither app has it yet (cleanup review 2026-12-14, item 10); apps made from the template since then do.

| Guard | Command | When |
|---|---|---|
| Template drift report | `node scripts/template-drift.mjs` | Before porting a fix between apps, and weekly |
| Repository settings check | `node scripts/check-repo.mjs <repo>` | Right after Zach creates a repo, and after he changes its settings |
| Home-folder commit guard | `.githooks/pre-commit` | On every commit, in a clone where it is turned on (on in `autonomy`) |
| Brief check | `node scripts/check-briefs.mjs` | In CI on every PR; after each scout or critic run, with `--role` |
| Critic calibration | `node scripts/critic-calibration.mjs` | Before and after every change to a scout or critic prompt |

Plain Node 24, no dependencies: run them from the repository root in PowerShell.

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

- **Input:** with no arguments it reads `scripts/template-drift.config.json`: the template folder, the apps
  (Counterlot and Tallybin today) and the lists below. Folders given on the command line replace the config's apps;
  `--template <dir>` and `--config <file>` replace the others.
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
- **"In more than one app":** files changed or added in two or more apps, and whether the copies are identical. These
  are the best candidates to fold back into the template.
- **Unclassified:** a template file matched by neither list is printed at the end, so a new template file can't
  escape the report. Add it to `shared` or `expected`.

It exits 0 whenever it prints a report, however much drift it finds: it is a report, not a gate. It exits 2 on a
bad option, an unreadable config or a folder that isn't a git working tree. Codemods that apply template changes to
the apps are out of scope until the report has been used for a while.

## Repository settings check

Tallybin's repository was created with auto-merge off, and nobody noticed until `gh pr merge --auto` failed. This
script checks a new repo against the lab's rules:

```powershell
node scripts/check-repo.mjs tallybin
```

A bare name means `gebs2180/<name>`; several repos can be given at once. It checks that:

- auto-merge is allowed;
- head branches are deleted on merge;
- an active ruleset on the default branch requires the `typecheck`, `lint`, `test` and `build` checks, blocks force
  pushes and restricts deletion;
- none of those rulesets has bypass actors (a bypass would let its holder force-push past the rules).

It exits 0 when everything is in place, 1 with a list of what is missing, and 2 when `gh` fails (not signed in, repo
not found). It only sends `GET` requests through `gh api` and never changes a setting: Zach fixes what it reports.
`--checks=a,b` replaces the four checks for a repo that isn't an app, for example
`node scripts/check-repo.mjs --checks=terraform,markdown autonomy`.

Seeing `allow_auto_merge` and `delete_branch_on_merge` needs a token with admin access to the repo, which Zach's `gh`
login has. The rules come from `GET /repos/{owner}/{repo}/rules/branches/{branch}`, which lists only rules from active
rulesets; classic branch protection isn't counted.

## Home-folder commit guard

The first `git init` for this repo ran in `C:\Users\chief`. `.githooks/pre-commit` refuses a commit whose
`git rev-parse --show-toplevel` is `C:/Users/chief`, in any letter case and with either slash style (including Git
Bash's `/c/Users/chief`).

Turn it on once in each clone, from the repository root (Zach):

```powershell
git config core.hooksPath .githooks
```

Linked worktrees share the clone's config, so one run covers them too.

**What it doesn't cover:** a hook only runs in a repository whose `core.hooksPath` points at it. A repository whose
top level is the home folder is a different repository, with its own empty hooks, so this hook never runs there. It
catches the mistake only in a clone that someone set up, which is exactly where the mistake can't happen. On
2026-12-08 `C:\Users\chief\.git` is an empty folder, which git doesn't treat as a repository.

Two further steps were proposed, both Zach's:

1. **Done:** the user environment variable `GIT_CEILING_DIRECTORIES` is set to `C:\Users\chief`. Git then never walks
   up into the home folder looking for a repository, so a command run in a project folder that isn't a repo fails with
   "not a git repository" instead of finding a home-folder repo. A command run in the home folder itself still finds
   one.
2. **Open** ([queue](zach-queue.md) B7): delete the empty `C:\Users\chief\.git` folder, so an old leftover can't be
   mistaken for a repository later.

A global `core.hooksPath` pointing at this hook would cover the home folder too, but it would replace every other
repo's own hooks (Rawmark's and Combpatible's included), so it isn't proposed.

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

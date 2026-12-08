# Guards: checks that used to be done by hand

Three scripts and a hook in this repo, chosen by Zach on 2026-12-08. All of them only read: none changes a repository,
a setting or a file. A fourth guard, the banned-terms check, lives in `gebs2180/app-template` and runs in every app's
CI (`scripts/check-banned-terms.mjs` there).

| Guard | Command | When |
|---|---|---|
| Template drift report | `node scripts/template-drift.mjs` | Before porting a fix between apps, and weekly |
| Repository settings check | `node scripts/check-repo.mjs <repo>` | Right after Zach creates a repo, and after he changes its settings |
| Home-folder commit guard | `.githooks/pre-commit` | On every commit, once turned on |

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

Proposed instead, both Zach's call:

1. Set the user environment variable `GIT_CEILING_DIRECTORIES` to `C:\Users\chief`. Git then never walks up into the
   home folder looking for a repository, so a command run in a project folder that isn't a repo fails with "not a git
   repository" instead of finding a home-folder repo. A command run in the home folder itself still finds one.
2. Delete the empty `C:\Users\chief\.git` folder, so an old leftover can't be mistaken for a repository later.

A global `core.hooksPath` pointing at this hook would cover the home folder too, but it would replace every other
repo's own hooks (Rawmark's and Combpatible's included), so it isn't proposed.

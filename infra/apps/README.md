# New lab apps (Terraform)

Everything a new lab app needs before its first preview deploy, from one `terraform apply`: the GitHub repository
from [`gebs2180/app-template`](https://github.com/gebs2180/app-template) with the lab's ruleset, the preview D1
database, the Turnstile widget for `<slug>.autoshed.app`, and the Actions variables that carry the new IDs into the
repository. It replaces the hand steps at [factory](../../docs/factory.md#workflow) stage 6 that took Zach about 45
minutes per app (`decisions.md`, 2026-12-18, item 3).

Zach runs `plan` and `apply`; sessions and CI only run `fmt`, `validate` and `test` (mock providers, no credentials).

## What one app gets

`modules/lab-app` creates, for slug `kennelnote`:

| Resource | Name | Notes |
| --- | --- | --- |
| GitHub repository | `gebs2180/kennelnote` | Public, from `app-template`, settings copied from `tallybin` (auto-merge allowed, head branches deleted on merge; GitHub turns on secret scanning and push protection for new public repositories itself). Archived, not deleted, if the app is removed. |
| Ruleset on `main` | `main` | Tallybin's: no deletion, no force push, requires `typecheck`, `lint`, `test`, `build` and `e2e` from GitHub Actions, changes only through a PR, no review count, nobody bypasses. `node scripts/check-repo.mjs kennelnote` passes. |
| D1 database | `kennelnote-preview` | The name `npm run new-app` writes into `wrangler.jsonc`. Terraform refuses to destroy it (`prevent_destroy`). |
| Turnstile widget | `kennelnote preview` | Managed mode, domain `kennelnote.autoshed.app`. |
| `preview` environment | `preview` | What the CI preview deploy job runs in. Deployment branches: custom policies only, one policy, branch `main`; no reviewers, no wait timer, admins can bypass. The same as the hand-made ones in `app-template` and `tallybin` (2026-12-19). Its `CLOUDFLARE_API_TOKEN` secret is Zach's, set with `gh secret set --env preview`; Terraform never sees it. |
| 4 Actions variables | `PREVIEW_HOST`, `PREVIEW_D1_DATABASE_NAME`, `PREVIEW_D1_DATABASE_ID`, `PREVIEW_TURNSTILE_SITE_KEY` | Not secrets. The session that renames the copy reads them with `gh variable list`, so Zach doesn't copy IDs anywhere. |

A first `plan` for one new app shows **10 to add, 0 to change, 0 to destroy**. Nothing else in either account changes.

**Not here:**

- **Secrets.** Zach still sets them, at [deploy.md](https://github.com/gebs2180/app-template/blob/main/docs/deploy.md)
  step 6: `BETTER_AUTH_SECRET` (generated and piped), `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`,
  `RESEND_API_KEY`, `ADMIN_EMAILS`, and `TURNSTILE_SECRET_KEY`, which can come straight from this state (step 6
  below). The CI preview deploy's Cloudflare token goes into the `preview` environment this module makes, with
  `gh secret set --env preview` (the template's `docs/deploy.md`, "The Cloudflare API token").
- **DNS.** The deploy's Workers Custom Domain makes `<slug>.autoshed.app`'s record and certificate; no lab Terraform
  manages app hosts.
- **Production** resources, Stripe and Resend.
- **The CI deploy workflow**: the app-template orchestrator's work (`decisions.md`, 2026-12-18, item 2).

## Adding an app

**Before the PR, count the account's Cron Triggers.** Workers Free allows 5, and all 5 are used (2026-12-21). An app with
a scheduled job fails its first deploy without a free slot, so tell the main session: Zach decides on Workers Paid then
(`docs/decisions.md`, 2026-12-21).

One file per app, `app-<slug>.tf`, in this folder. A build session adds it by PR from the test's brief, once Zach has
picked the name (his USPTO search, factory stage 5). This is the whole file for a made-up app, Kennelnote:

```hcl
module "kennelnote" {
  source = "./modules/lab-app"

  slug                  = "kennelnote"
  description           = "Kennelnote: visit notes for pet sitters"
  cloudflare_account_id = var.cloudflare_account_id
}

output "kennelnote" {
  value = module.kennelnote.summary
}

output "kennelnote_turnstile_secret_key" {
  value     = module.kennelnote.turnstile_secret_key
  sensitive = true
}
```

For a real app, change every `kennelnote` (the file name, the module and output names, and `slug`) to the app's slug,
and the description. The slug is the same one `npm run new-app` takes: 3 to 40 lowercase letters, digits and
hyphens. Then Zach runs the steps below. Commands in this README use `kennelnote`; change it to the app's slug.

## Once: tools, tokens and the state backend (Zach)

Terraform 1.17 is already installed (`infra/anthropic` runbook, step 1). The R2 state bucket and its token are the
same as for `infra/anthropic`.

1. **A Cloudflare API token for this config.** Dashboard > **My Profile > API Tokens > Create Token > Custom
   token**. Name `terraform-apps`. Permissions: **Account · D1 · Edit** and **Account · Turnstile · Edit**. Account
   resources: **Include** the lab account only. Set an end date (for example a year) and put it in your calendar.
   Keep the token in your password manager. It can't touch Workers, DNS or another account.
2. **The GitHub token is your `gh` sign-in.** It needs the `repo` scope, which `gh auth login` grants. Check:

   ```powershell
   gh auth status
   ```

3. **The backend file**, copied from the Anthropic config (same bucket, same endpoint):

   ```powershell
   Copy-Item "$HOME\projects\autonomy\infra\anthropic\backend.hcl" "$HOME\projects\autonomy\infra\apps\backend.hcl"
   ```

   There is no `terraform.tfvars`: the only input, the lab account ID, is already public in every app's
   `wrangler.jsonc`, so it is the default in `variables.tf`.

## Each new app (Zach, about 10 minutes)

After the PR that adds `app-<slug>.tf` has merged. One PowerShell window, closed at the end; nothing is pasted into a
Claude session.

### 1. Get the merged config

```powershell
Set-Location "$HOME\projects\autonomy"; git switch main; git pull; Set-Location infra\apps
```

### 2. Put the credentials in this shell

The R2 state keys and the Cloudflare token, each typed at a hidden prompt:

```powershell
$env:AWS_ACCESS_KEY_ID = [Net.NetworkCredential]::new('', (Read-Host -AsSecureString 'R2 Access Key ID')).Password
```

```powershell
$env:AWS_SECRET_ACCESS_KEY = [Net.NetworkCredential]::new('', (Read-Host -AsSecureString 'R2 Secret Access Key')).Password
```

```powershell
$env:CLOUDFLARE_API_TOKEN = [Net.NetworkCredential]::new('', (Read-Host -AsSecureString 'Cloudflare terraform-apps token')).Password
```

The GitHub token from your `gh` sign-in (assigned, not printed):

```powershell
$env:GITHUB_TOKEN = gh auth token
```

### 3. Init and plan

```powershell
terraform init "-backend-config=backend.hcl"
```

`init` must not change `.terraform.lock.hcl`. If `git status` shows it modified, stop and ask in the main session.

```powershell
terraform plan "-out=tfplan"
```

### 4. Read the plan

- `Plan: 10 to add, 0 to change, 0 to destroy.` for one new app. Anything under **destroy** or **must be replaced**
  is a red flag: don't apply, ask in the main session.
- `module.kennelnote.github_repository.app`: `name = "kennelnote"`, `visibility = "public"`, `template` names
  `gebs2180` / `app-template`.
- `module.kennelnote.github_repository_ruleset.main`: the five `required_check` contexts.
- `module.kennelnote.cloudflare_d1_database.preview`: `name = "kennelnote-preview"`.
- `module.kennelnote.cloudflare_turnstile_widget.preview`: `domains = ["kennelnote.autoshed.app"]`.
- `module.kennelnote.github_repository_environment.preview`: `environment = "preview"`, `custom_branch_policies = true`,
  `protected_branches = false`.
- `module.kennelnote.github_repository_environment_deployment_policy.preview_main`: `branch_pattern = "main"`.
- 4 × `module.kennelnote.github_actions_variable.app[...]`.

### 5. Apply

```powershell
terraform apply tfplan
```

Then plan once more. It should say `No changes.`; anything else is worth reporting in the main session.

```powershell
terraform plan
```

```powershell
terraform output kennelnote
```

The output lists the repository, the database ID and the Turnstile site key. None is secret. Tell the main session
the repository exists; the build session takes it from there.

### 6. The Turnstile secret, straight into the Worker (at deploy time)

At deploy.md step 6, instead of copying the Turnstile secret key from the dashboard, pipe it from this state. Run it
in the app's folder, after its rename PR has merged and you've pulled (`wrangler.jsonc` must already name the
`kennelnote` Worker), in a shell that has the R2 keys from step 2:

```powershell
terraform "-chdir=$HOME\projects\autonomy\infra\apps" output -raw kennelnote_turnstile_secret_key | npx.cmd wrangler secret put TURNSTILE_SECRET_KEY --config wrangler.jsonc --env preview
```

The key is never shown. `wrangler secret put` trims the line break PowerShell adds to piped text. Step 8 of
deploy.md (joining the waitlist through the spam check) proves it works. If that check fails, copy the secret key from
**Turnstile > kennelnote preview > Settings** in the dashboard and paste it at the prompt of deploy.md's own
`TURNSTILE_SECRET_KEY` command instead.

### 7. Clean up

```powershell
Remove-Item tfplan; Remove-Item Env:AWS_ACCESS_KEY_ID, Env:AWS_SECRET_ACCESS_KEY, Env:CLOUDFLARE_API_TOKEN, Env:GITHUB_TOKEN
```

## What happens next (sessions)

1. The build session clones the new repository, runs
   `npm run new-app -- kennelnote "Kennelnote" "Visit notes for pet sitters"` as the template's `AGENTS.md` says, and
   reads the IDs:

   ```powershell
   gh variable list -R gebs2180/kennelnote
   ```

   It writes `PREVIEW_D1_DATABASE_ID` into `env.preview.d1_databases[0].database_id` and
   `PREVIEW_TURNSTILE_SITE_KEY` into `env.preview.vars.TURNSTILE_SITE_KEY` in `wrangler.jsonc`, in the same PR as the
   rename.
2. Zach's deploy follows deploy.md with two steps already done: **skip step 2** (create the database) and **step 3a**
   (Turnstile widget). Step 1 (sign in) and step 3 (migrations) onward are as before. Template step 7 (the ruleset
   and `check-repo.mjs`) is done too; `node scripts/check-repo.mjs kennelnote` in this repo confirms it, read-only.
3. A session adds the host to `scripts/live-hosts.json` after the first deploy, as before.

## Retiring an app

The database is protected from `terraform destroy`, so the order is:

1. deploy.md "Tear down" steps 0 to 3: keep the app's promises, export if allowed, delete the Worker, then delete the
   database with `wrangler d1 delete`.
2. Take the deleted database out of the state, from this folder with the step 2 credentials:

   ```powershell
   terraform state rm module.kennelnote.cloudflare_d1_database.preview
   ```

3. A session deletes `app-kennelnote.tf` by PR. After it merges, `terraform plan` shows the widget and the 4
   variables to destroy and the repository to destroy, which archives it (`archive_on_destroy`). Apply that plan.

## Bringing Tallybin under Terraform (not done)

Tallybin's preview resources were made by hand before this config. They could be imported, so later changes go
through the same plan. Not done in this PR (out of scope); if Zach wants it, a session adds `app-tallybin.tf` with the
module block above (slug `tallybin`) and these import blocks, using IDs that are already public in Tallybin's
`wrangler.jsonc` and the ruleset API:

```hcl
import {
  to = module.tallybin.github_repository.app
  id = "tallybin"
}

import {
  to = module.tallybin.github_repository_ruleset.main
  id = "tallybin:29017837"
}

import {
  to = module.tallybin.cloudflare_d1_database.preview
  id = "5e36ff3b0d724c5ae832f7c8b4886076/72671b1a-8d24-4e00-aac0-4455ad0f8cc4"
}

import {
  to = module.tallybin.cloudflare_turnstile_widget.preview
  id = "5e36ff3b0d724c5ae832f7c8b4886076/0x4AAAAAAGnCBuhhTzSViu2c"
}

import {
  to = module.tallybin.github_repository_environment.preview
  id = "tallybin:preview"
}

import {
  to = module.tallybin.github_repository_environment_deployment_policy.preview_main
  id = "tallybin:preview:71770638"
}
```

The plan would then show 6 to import and 4 variables to add, plus in-place updates wherever Tallybin differs from the
module (the widget's name, the repository's description). It must show nothing to destroy or replace. Tallybin's
repository wasn't generated from the template; the module ignores `template`, so that doesn't force a replacement.

## The `preview` environment in the existing repositories (Zach)

Zach made `preview` by hand in `app-template` and `tallybin` on 2026-12-19; since 2026-12-20 the module makes it for
every new app. **Neither repository is in this config's state today**: no `app-<slug>.tf` exists yet, so your next
`apply` creates new apps only and touches neither. There is nothing to import before it.

- **Tallybin**, if it is brought under Terraform (the section above): the two `import` blocks for the environment and
  its policy are already in that list. If you would rather import by command, run these from this folder with the
  step 2 credentials, after `app-tallybin.tf` has merged and before its first `apply` (looked up with `gh api` on
  2026-12-20: environment `preview`, branch policy `main` with ID 71770638):

  ```powershell
  terraform import "module.tallybin.github_repository_environment.preview" "tallybin:preview"
  ```

  ```powershell
  terraform import "module.tallybin.github_repository_environment_deployment_policy.preview_main" "tallybin:preview:71770638"
  ```

  Without the import, the apply would fail creating a policy for `main` that already exists.
- **app-template** is the template, not an app, so this module never manages it. Its environment stays hand-made
  (branch policy `main`, ID 71770950).

To check either repository still matches, read-only:

```powershell
gh api repos/gebs2180/tallybin/environments/preview/deployment-branch-policies --jq '.branch_policies[] | [.id, .name, .type]'
```

## Notes

- **Providers:** `cloudflare/cloudflare` pinned exactly to `5.30.0` (as in `infra/outreach-dns`) and
  `integrations/github` to `6.13.0`, in `versions.tf`, with the lock file committed for Linux, Windows and macOS.
  `modules/lab-app` names the sources without versions, so Dependabot's bump of `versions.tf` is the only change a
  new version needs.
- **State:** the private R2 bucket `autoshed-tfstate`, key `apps/terraform.tfstate`. Unlike the other two configs,
  this state **holds secrets**: each Turnstile widget's secret key (the provider reads it back). Only Zach's R2 token
  reads the bucket.
- **GitHub token:** `gh auth token` is Zach's own sign-in, which can do anything his account can. It lives in this
  shell for the apply and is removed in step 7. A fine-grained token limited to Administration, Contents, Secrets and
  Variables on new repositories would be narrower, but needs one more token to create and renew.
- **Ruleset:** GitHub sets `require_extra_approval_for_unattributed_changes` to `true` on new rulesets by itself
  (Tallybin shows it); the provider has no argument for it, so it is neither set nor compared.
- **Second plan not empty:** if the plan after the apply shows a change on the widget (`clearance_level`, `region`)
  or the database (`read_replication`), the provider is filling a default the API returned. Report it in the main
  session; the fix is to set that value in the module.
- **Tests:** `tests/lab_app.tftest.hcl` runs the module against mock providers (`terraform test`, in CI): names,
  ruleset, variables, that the Turnstile secret never becomes a variable, the `preview` environment (custom branch
  policies only, one policy, branch `main`, no tags), and the slug checks.

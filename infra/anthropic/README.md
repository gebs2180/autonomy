# Anthropic organization (Terraform)

Terraform for the lab's own Anthropic organization: one workspace per agent role, their spend limits, a keyless
CI identity for GitHub Actions, and the Phase 1 scout and critic agents (Claude Managed Agents). Zach runs `plan` and
`apply`; sessions and CI never do.

## What the provider offers (checked 2026-12-04)

Sources: the [Terraform Registry entry](https://registry.terraform.io/providers/anthropics/anthropic/latest/docs),
the provider's [GitHub repository](https://github.com/anthropics/terraform-provider-anthropic) at tag `v0.1.0`, and
the Claude Platform docs for the
[Terraform provider](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform),
[authentication](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform/authentication),
[behavior](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform/behavior) and
[Workload Identity Federation with GitHub Actions](https://platform.claude.com/docs/en/manage-claude/wif-providers/github-actions).

- **Source and version:** `anthropics/anthropic`, latest and only release `0.1.0` (published 2026-12-03), public
  beta. Breaking changes can ship in a minor release, so it is pinned exactly (`= 0.1.0`) and the lock file is
  committed. Terraform 1.11 or later is required; this config pins `~> 1.17.0` (CI runs 1.17.3).
- **Organization resources:** `anthropic_workspace`, `anthropic_workspace_member`, `anthropic_service_account`,
  `anthropic_workspace_service_account`, `anthropic_federation_issuer`, `anthropic_federation_rule`,
  `anthropic_federation_rule_workspace`, `anthropic_external_key` (CMEK), `anthropic_compliance_settings`,
  `anthropic_beta_telemetry_destination`, `anthropic_beta_organization_webhook`.
- **Spend limits:** `anthropic_beta_spend_limit`, with `organization`, `workspace` or `user` scope and a daily,
  weekly or monthly period. Its docs say setting organization and workspace limits through the API is an
  **early-access preview** that the Anthropic account team must enable. There is a read-only
  `anthropic_effective_spend_limits` data source.
- **Rate limits:** read-only data sources only (`anthropic_rate_limits`, `anthropic_workspace_rate_limits`). No
  resource sets a workspace's rate limits.
- **Managed Agents (for Phase 1):** `anthropic_beta_agent`, `anthropic_beta_environment`, `anthropic_beta_vault`,
  `anthropic_beta_vault_credential`, `anthropic_skill`, `anthropic_beta_memory_store`, `anthropic_beta_memory`,
  `anthropic_beta_deployment`. Phase 1 uses `anthropic_beta_agent` and `anthropic_beta_environment` (see "Phase 1
  agents" below); the rest are not used yet.
- **Enterprise only:** RBAC groups, Claude Tag and plugin marketplaces need an Enterprise Admin API key. Not used.
- **Not in the provider:** Developer API keys, invites and usage reports. Those stay with the Admin API, as the plan
  says.
- **Deletion protection:** workspaces, service accounts, issuers and rules default to `deletion_protection = true`.
  Destroying any of them archives it permanently.

### How it authenticates

The provider takes the first credential it finds: `profile`/`api_key`/`auth_token` in the provider block, then
`ANTHROPIC_API_KEY`, `ANTHROPIC_AUTH_TOKEN`, the profile named by `ANTHROPIC_PROFILE`, the federation variables, and
last the `ant` CLI's active profile. `organization_id` is required, and the provider refuses to plan if the
credential belongs to another organization.

The credential depends on the resource:

| Resources | Admin API key (`ANTHROPIC_API_KEY`) | `ant auth login --scope org:admin` |
| --- | --- | --- |
| Workspaces, workspace members | Yes | Yes |
| Service accounts, federation issuers and rules | **No**, refused | Yes |
| Workspace spend limits | Yes, once the preview is enabled | Yes, once the preview is enabled |
| Managed Agents (agents, environments) | No | **No**: an `org:admin`-only sign-in acts in no workspace. A default-scope sign-in to the workspace works. |

So **an Admin API key can't apply this config.** The CI identity needs an `org:admin` OAuth token, which an
organization admin gets by signing in with the `ant` CLI. That token is short-lived and is stored by the CLI, not in
an environment variable. `providers.tf` sets `profile = "admin"`, so the provider uses only that sign-in and ignores
any `ANTHROPIC_API_KEY` in the shell.

### Workload identity federation

Supported today. GitHub Actions requests an OIDC token (`permissions: id-token: write`) with audience
`https://api.anthropic.com`, writes it to a file and exchanges it at `POST /v1/oauth/token` for a short-lived
`sk-ant-oat01-` token that acts as a service account in one workspace. The SDKs and the `ant` CLI do the exchange
themselves when `ANTHROPIC_FEDERATION_RULE_ID`, `ANTHROPIC_ORGANIZATION_ID`, `ANTHROPIC_SERVICE_ACCOUNT_ID` and
`ANTHROPIC_IDENTITY_TOKEN_FILE` are set. None of those are secrets. Rules can use only the `workspace:developer` or
`workspace:inference` scope through the API; an `org:admin` rule can only be made in the Console.

## Where this differs from the plan

| The plan assumed | What exists | What this config does |
| --- | --- | --- |
| Zach applies with an Admin API key | Admin keys are refused for service accounts and federation | Apply with `ant auth login --profile admin --scope org:admin`. No Admin key is needed for Terraform. |
| A spend limit on every workspace through Terraform | The resource exists; the API behind it is early-access | `manage_workspace_spend_limits = false` by default. Set the same numbers in the Console. Flip to `true` once Anthropic enables the preview; Terraform then takes over the Console limits. |
| One CI service account | Supported | One service account per repository (`ci-autonomy`, `ci-app-template`), one federation rule per repository and workspace, `main` branch only. |
| One provider block, `org:admin`, for everything | Managed Agents resources go in the credential's workspace; an `org:admin`-only sign-in has none | A provider alias per agent workspace, each with its own default-scope `ant` sign-in (`agents.tf`). |
| Agents open PRs with a plan | A CI `plan` of org resources needs an `org:admin` credential | CI only runs `fmt` and `validate`. A CI plan would need an `org:admin` rule made in the Console, which can change anything in the org. Deferred until Phase 2 needs it. |

## What it creates

- Workspaces `scouts`, `critic`, `builders` and `ops`, from `local.roles` in `main.tf`. To add a role, add it there
  and give it a spend limit in `workspace_monthly_spend_limit_usd`.
- The `github-actions` federation issuer (GitHub's OIDC issuer, keys through discovery, replay check on).
- Service accounts `ci-autonomy` and `ci-app-template`, with the default `developer` organization role.
- Memberships and rules from `local.ci_repositories`:
  - `autonomy` runs may act in `scouts`, `critic` and `ops`;
  - `app-template` runs may act in `builders`.
- Each rule (`gha-<repo>-<workspace>`) matches the numeric `repository_id` and `repository_owner_id`,
  `ref = refs/heads/main`, and only `push`, `schedule` and `workflow_dispatch` events (the variable rejects any
  other). Pull requests, other branches, and events such as `pull_request_target`, `workflow_run` or
  `issue_comment` (which run on `main` but anyone can start) get no token. Tokens have the `workspace:developer`
  scope in one workspace. Their lifetime is capped at 1 hour and at twice the GitHub token's remaining validity, so
  in practice about 10 minutes.
- Spend limits only when `manage_workspace_spend_limits = true`.
- The Phase 1 agents, in `agents.tf` (added 2026-12-10, see below): the `scout` agent and `scout-cloud` environment in
  `scouts`, the `critic` agent and `critic-cloud` environment in `critic`.

A first `plan` of the org resources showed **15 to add, 0 to change, 0 to destroy** (19 with spend limits on); those
are applied. With the agents added, the next plan shows **4 to add, 0 to change, 0 to destroy**.

## Phase 1 agents

`agents.tf` defines the two agents and their environments. Decided by Zach on 2026-12-10 (`docs/decisions.md`):
Managed Agents in the `scouts` and `critic` workspaces, Opus 5.5 for both, no GitHub credential for the agents. The
critic moved to Opus 5.6 for a calibration run (Zach, 2026-12-21).

- **Where they live.** Managed Agents resources go in the workspace the provider's credential acts in, and an
  `org:admin`-only sign-in acts in none. So `agents.tf` adds a provider alias per workspace (`anthropic.scouts`,
  `anthropic.critic`), each with its own `ant` profile: a default-scope sign-in to that one workspace. Each alias also
  sets `workspace_id`, so the provider stops if the profile is signed in to the wrong workspace. The default
  (`admin`) block still manages everything else.
- **System prompt.** Read at plan time from the ` ```text ` block under `## System prompt` in `agents/scout.md` and
  `agents/critic.md`. A prompt change merged to `main` shows on the next plan as `1 to change` on that agent, and
  applying it makes a new agent version. Nothing changes in the Anthropic org until you apply.
- **Model.** Scout `claude-opus-5-5`, critic `claude-opus-5-6`; effort `high` for both.
- **Tools.** The Managed Agents toolset (bash, read, write, edit, glob, grep, web fetch, web search) with
  `always_allow`, since nobody is there to approve a call mid-run. The critic has web search off. Both have the
  `run_status` custom tool, which the run workflow answers with `spent_usd`, `budget_usd`, `elapsed_minutes` and
  `limit_minutes`. The prompts' "no shell beyond git" is enforced by the prompt only; nothing secret is in the sandbox.
- **No subagents, workflows or advisor.** Turned off on both, so each run is one thread on one budget.
- **Environments.** One cloud environment per workspace, `unrestricted` networking for both. The critic may move to
  `limited` after the pilot, if `web_fetch` spot-checks still work under it.
- **Not here:** session budgets, the task message and the GitHub repo mount. The run workflow sets those per session.
- **Deletion protection** is on for agents and environments (the provider's default). Destroying an agent archives it.

Outputs, for the run workflow's GitHub Actions **variables** (not secrets; none of these IDs is secret):

| Output | Actions variable |
| --- | --- |
| `scout_agent_id` | `SCOUT_AGENT_ID` |
| `critic_agent_id` | `CRITIC_AGENT_ID` |
| `scout_environment_id` | `SCOUT_ENVIRONMENT_ID` |
| `critic_environment_id` | `CRITIC_ENVIRONMENT_ID` |

The workflow also needs the federation IDs it already has from `ci_service_account_ids` and `ci_federation_rule_ids`
(`autonomy-scouts`, `autonomy-critic`); session A's workflow names those variables.

### Build choices (2026-12-10)

Moved here from `docs/decisions.md` on 2026-12-14, so they sit beside the Terraform they describe.

**Phase 1 agent Terraform choices** (build session B, 2026-12-10; Zach can overrule any in review). Within his
2026-12-10 runtime decisions, for `infra/anthropic/agents.tf`:
- **A provider alias and an `ant` sign-in per workspace** (`scouts`, `critic`). The provider's docs say Managed
  Agents resources go in the workspace the credential acts in, and an `org:admin`-only sign-in acts in none, so the
  existing admin block can't create them. Each alias also sets `workspace_id`, so a sign-in to the wrong workspace
  stops the plan. Not yet run against the real org; Zach's Dec 13 plan is the test.
- **Two environments, not one:** `scout-cloud` and `critic-cloud`, one per workspace, because each is created in its
  alias's workspace. Four Actions variables: `SCOUT_AGENT_ID`, `CRITIC_AGENT_ID`, `SCOUT_ENVIRONMENT_ID`,
  `CRITIC_ENVIRONMENT_ID`. Both environments `unrestricted` for the pilots; the critic's may move to `limited` after.
- **System prompts read from `agents/*.md`** at plan time (the `text` block under "System prompt"), so a merged
  prompt change shows as an agent update in the next plan.
- **Tools:** the full Managed Agents toolset with `always_allow` (no one approves mid-run), web search off for the
  critic, and the `run_status` custom tool on both, taking no input. Bash stays on because git runs through it; the
  "git only" limit is in the prompts.
- **Subagents, workflows and advisor turned off** on both agents: one thread per run, as the prompts assume.
- **`ant` pinned to 2.17.0** in the runbook (memo blocker 5).

## State

State is never committed (`.gitignore` covers `*.tfstate*`, `.terraform/`, `*.tfvars` and `backend.hcl`). For this
config it holds no secrets, but it maps who and what can act in the org, so it lives in a private R2 bucket in the
lab's Cloudflare account, through Terraform's S3 backend with `use_lockfile` (R2 supports the conditional writes
that locking needs). The bucket name `autoshed-tfstate` is in `versions.tf`; the account-specific endpoint goes in a
gitignored `backend.hcl`.

## Runbook (Windows PowerShell)

Do this in one PowerShell window kept for the purpose, in `~\projects\autonomy\infra\anthropic`. Close it when done.
Nothing here is pasted into a Claude session.

### 1. Install the tools (once)

```powershell
winget install --id Hashicorp.Terraform --exact --version 1.17.2
```

```powershell
winget install --id Anthropic.Ant --exact --version 2.17.0
```

winget may not carry the newest patch; any 1.17.x satisfies `versions.tf`. `ant` is pinned to the version these
steps were written against (2.17.0, 2026-12-10); if you already have it, `winget upgrade --id Anthropic.Ant --exact
--version 2.17.0`. Open a new PowerShell window, then
check both. `winget show Anthropic.Ant` should list Anthropic as the publisher.

```powershell
terraform version
```

```powershell
ant --version
```

### 2. Create the state bucket and its token (once, Cloudflare dashboard, lab account)

1. **R2 Object Storage > Create bucket.** Name `autoshed-tfstate`, location Automatic, Standard storage. Leave
   public access off (the default).
2. **R2 Object Storage > Manage API tokens > Create Account API token.** Name `terraform-state-anthropic`.
   Permissions **Object Read & Write**. Under "Specify bucket(s)", choose **Apply to specific buckets only** and pick
   `autoshed-tfstate`. Set a TTL (for example 1 year) and note the date for rotation.
3. Keep the **Access Key ID** and **Secret Access Key** in your password manager. They are shown once.
4. Copy the **Account ID** from the R2 overview page for step 4.

### 3. Sign in to the lab organization as an admin

You need the admin role in the lab organization. The sign-in opens a browser; pick the **lab** organization, not
Rawmark's.

```powershell
ant profile list
```

```powershell
ant auth login --profile admin --scope org:admin
```

```powershell
ant auth status
```

`ant auth status` shows the organization ID. Check it is the lab organization.

### 4. Fill in the local config files (once)

```powershell
Copy-Item terraform.tfvars.example terraform.tfvars; Copy-Item backend.hcl.example backend.hcl
```

Get the GitHub IDs:

```powershell
gh api repos/gebs2180/autonomy --jq '.id, .owner.id'
```

```powershell
gh api repos/gebs2180/app-template --jq .id
```

Edit `terraform.tfvars`: the organization ID from step 3, the GitHub IDs, and your spend limits. Edit `backend.hcl`:
the Cloudflare account ID. Both files are gitignored; `git status` should not list them.

### 5. Put the state credentials in this shell

Typed at a hidden prompt, so they stay out of your history. Also clear any Anthropic key variable (the provider
ignores it, but nothing else in this shell needs it).

```powershell
Remove-Item Env:ANTHROPIC_API_KEY, Env:ANTHROPIC_AUTH_TOKEN -ErrorAction SilentlyContinue
```

```powershell
$env:AWS_ACCESS_KEY_ID = [Net.NetworkCredential]::new('', (Read-Host -AsSecureString 'R2 Access Key ID')).Password
```

```powershell
$env:AWS_SECRET_ACCESS_KEY = [Net.NetworkCredential]::new('', (Read-Host -AsSecureString 'R2 Secret Access Key')).Password
```

### 6. Init and plan

```powershell
terraform init "-backend-config=backend.hcl"
```

PowerShell splits an unquoted `-flag=value` that contains a dot, so keep these arguments in quotes.

`init` must not change `.terraform.lock.hcl`. If `git status` shows it modified, stop and ask in the main session.

```powershell
terraform plan "-out=tfplan"
```

### 7. Read the plan before applying

- The summary line is `Plan: 15 to add, 0 to change, 0 to destroy.` (19 with spend limits on). On later runs,
  anything under **destroy** or **must be replaced** is a red flag: a destroyed workspace archives it and its keys
  for good. Deletion protection should stop it, but don't apply until you know why it's there.
- 4 × `anthropic_workspace.role[...]`: names `scouts`, `critic`, `builders`, `ops`.
- 1 × `anthropic_federation_issuer.github_actions`: `issuer_url = "https://token.actions.githubusercontent.com"`.
- 2 × `anthropic_service_account.ci[...]`: no `organization_role = "admin"`.
- 4 × `anthropic_workspace_service_account.ci[...]`: `workspace_role = "workspace_developer"`.
- 4 × `anthropic_federation_rule.ci[...]`: each `match.claims` has the right numeric `repository_id`, your
  `repository_owner_id` and `ref = "refs/heads/main"`; `oauth_scope = "workspace:developer"`. Nothing should say
  `org:admin`.
- With spend limits on: 4 × `anthropic_beta_spend_limit.workspace[...]` with `amount` in **cents** (`"2000"` is $20).

To see it again in full: `terraform show tfplan`.

### 8. Apply

```powershell
terraform apply tfplan
```

Then run `terraform plan` once more. It should say `No changes.` Anything else is worth reporting.

```powershell
terraform output
```

The outputs (workspace, service account and rule IDs) are not secrets. They go into GitHub as Actions
**variables** when a workflow first needs them.

### 9. Spend limits in the Console (until the API preview is on)

In the [Claude Console](https://platform.claude.com/settings/workspaces), open each workspace and set its monthly
spend limit to the number in `terraform.tfvars`. Also set an organization-wide limit under the organization's
billing limits. If Anthropic later enables the preview, set `manage_workspace_spend_limits = true`, plan (4 to add,
taking over the Console limits) and apply.

### 10. Clean up the shell

```powershell
Remove-Item tfplan; Remove-Item Env:AWS_ACCESS_KEY_ID, Env:AWS_SECRET_ACCESS_KEY
```

```powershell
ant auth logout --profile admin
```

`logout` revokes the admin token on the server. If you had another profile active before step 3, switch back to it
with `ant profile activate <name>`.

## Runbook: adding the Phase 1 agents (checklist step 3, Sat Dec 13)

About 30 minutes. Steps 1, 2 and 4 of the runbook above are done once and stay done; this replaces steps 3 and 5–10
for this apply. Same PowerShell window rules: one window, closed at the end, nothing pasted into a Claude session.

**Apply after session A's workflow PR has merged,** if it has: A edits the prompts in `agents/*.md`, and this config
reads them from `main`. Applying earlier is fine too; the next plan then shows `1 to change` per edited agent.

### A1. Check the tools and the checkout

```powershell
git switch main; git pull
```

```powershell
ant --version
```

`ant` should be 2.17.0 (see step 1). Then `cd infra\anthropic`.

### A2. State credentials and init

Run step 5's three commands (clear the Anthropic variables, then the two R2 keys at hidden prompts). Then:

```powershell
terraform init "-backend-config=backend.hcl"
```

`git status` must not show `.terraform.lock.hcl` modified. This PR doesn't change the provider, so `init` shouldn't
either.

```powershell
terraform output workspace_ids
```

Note the `scouts` and `critic` IDs (`wrkspc_...`) for the next step.

### A3. Sign in three times

The admin sign-in manages the org resources, as before. The two workspace sign-ins manage the agents: they use the
default scopes (no `--scope`), and each is bound to one workspace. In each browser sign-in, pick the **lab**
organization.

```powershell
ant auth login --profile admin --scope org:admin
```

```powershell
ant auth login --profile scouts --workspace-id <scouts wrkspc_ ID>
```

```powershell
ant auth login --profile critic --workspace-id <critic wrkspc_ ID>
```

```powershell
ant profile list
```

All three profiles should be listed. If a profile already existed with another workspace, run
`ant profile set workspace_id <ID> --profile <name>` and sign in again: setting the ID alone doesn't rebind a token.

### A4. Plan

```powershell
terraform plan "-out=tfplan"
```

**Not yet verified:** that these workspace sign-ins are what the provider wants for Managed Agents. Anthropic's docs
say so ("an API key or profile for the workspace"), but nobody has run it. If the plan stops with an authentication
or workspace error, don't work around it: copy the error text (never a token) into the main session.

Check:

- The summary line is `Plan: 4 to add, 0 to change, 0 to destroy.` Anything to change or destroy in the existing 15
  resources means stop.
- `anthropic_beta_environment.scouts`: `name = "scout-cloud"`, `networking = { unrestricted = {} }`.
- `anthropic_beta_environment.critic`: `name = "critic-cloud"`, the same networking.
- `anthropic_beta_agent.scout`:
  - `model = { id = "claude-opus-5-5", effort = "high" }`;
  - `system` starts with `You are a scout for Autoshed`;
  - `tools` has the `agent_toolset_20260401` with `permission_policy = "always_allow"`, and a `custom` tool named
    `run_status`;
  - `multiagent` has `advisor`, `subagents` and `workflows` all `disabled`;
  - no `mcp_servers` and no `skills`.
- `anthropic_beta_agent.critic`: the same, except the model is `claude-opus-5-6`, `system` starts with
  `You are the critic for Autoshed` and `configs` turns `web_search` off (`enabled = false`).

### A5. Apply and check

```powershell
terraform apply tfplan
```

```powershell
terraform plan
```

The second plan should say `No changes.`

### A6. Set the Actions variables

None of these is secret, so they are **variables**, not secrets. From `infra\anthropic`:

```powershell
gh variable set SCOUT_AGENT_ID --repo gebs2180/autonomy --body "$(terraform output -raw scout_agent_id)"
```

```powershell
gh variable set CRITIC_AGENT_ID --repo gebs2180/autonomy --body "$(terraform output -raw critic_agent_id)"
```

```powershell
gh variable set SCOUT_ENVIRONMENT_ID --repo gebs2180/autonomy --body "$(terraform output -raw scout_environment_id)"
```

```powershell
gh variable set CRITIC_ENVIRONMENT_ID --repo gebs2180/autonomy --body "$(terraform output -raw critic_environment_id)"
```

```powershell
gh variable list --repo gebs2180/autonomy
```

The workflow also reads these auth and link variables. Set any that aren't set yet (`gh variable list` shows which):

```powershell
gh variable set ANTHROPIC_ORGANIZATION_ID --repo gebs2180/autonomy --body "<organization_id from terraform.tfvars>"
```

```powershell
gh variable set ANTHROPIC_SERVICE_ACCOUNT_ID --repo gebs2180/autonomy --body "$(terraform output -json ci_service_account_ids | ConvertFrom-Json | Select-Object -ExpandProperty autonomy)"
```

```powershell
gh variable set ANTHROPIC_RULE_SCOUTS --repo gebs2180/autonomy --body "$(terraform output -json ci_federation_rule_ids | ConvertFrom-Json | Select-Object -ExpandProperty autonomy-scouts)"
```

```powershell
gh variable set ANTHROPIC_RULE_CRITIC --repo gebs2180/autonomy --body "$(terraform output -json ci_federation_rule_ids | ConvertFrom-Json | Select-Object -ExpandProperty autonomy-critic)"
```

```powershell
gh variable set SCOUTS_WORKSPACE_ID --repo gebs2180/autonomy --body "$(terraform output -json workspace_ids | ConvertFrom-Json | Select-Object -ExpandProperty scouts)"
```

```powershell
gh variable set CRITIC_WORKSPACE_ID --repo gebs2180/autonomy --body "$(terraform output -json workspace_ids | ConvertFrom-Json | Select-Object -ExpandProperty critic)"
```

The two workspace IDs are only for the workflow's Console links. `ENVIRONMENT_ID` is not needed: the workflow uses the
two per-agent environment variables and falls back to it only when they are unset.

### A7. Clean up

```powershell
Remove-Item tfplan; Remove-Item Env:AWS_ACCESS_KEY_ID, Env:AWS_SECRET_ACCESS_KEY
```

```powershell
ant auth logout --profile admin; ant auth logout --profile scouts; ant auth logout --profile critic
```

### Later prompt changes

A merged change to `agents/scout.md` or `agents/critic.md` reaches the agent only when you plan and apply: the plan
shows `1 to change` on that agent, with the `system` diff. Read the diff, apply, and check the new version in
`terraform output agent_versions`. Sessions started afterwards use the new version.

## Admin API key

Terraform doesn't use one. Create it only when something needs the rest of the Admin API (usage reports, invites,
Developer API keys):

1. In the Console's organization settings, open **Admin keys** and create one, in the lab organization. Name it
   for its use and the date, for example `usage-reports-2026-12`.
2. Store it in your password manager. Never commit it, paste it into a Claude session or set it with `setx` (that
   writes it to the registry for every new shell).
3. Set it for one shell only:

```powershell
$env:ANTHROPIC_ADMIN_KEY = [Net.NetworkCredential]::new('', (Read-Host -AsSecureString 'Admin API key')).Password
```

This uses `ANTHROPIC_ADMIN_KEY`, not `ANTHROPIC_API_KEY`, so SDKs and the CLI don't pick it up by accident; pass it
explicitly where it's needed.

**Rotation:** create the new key, switch whatever uses it, confirm it works, then delete the old key in the
Console. Do it every 90 days, and at once if a key may have leaked.

## Rotation and renewal

- **Admin sign-in:** short-lived; sign in again (step 3) for each session. Nothing to rotate.
- **R2 state token:** `terraform-state-anthropic` expires 2027-12-06. Before then, create a new token for the same
  bucket (step 2), use it for one `terraform plan`, then delete the old one.
- **CI identity:** nothing stored in GitHub, so nothing to rotate. To cut off a repository, remove it from
  `local.ci_repositories`, after first setting `deletion_protection = false` on its rules and service account and
  applying that.

## Using the CI identity in a workflow (later phases)

```yaml
permissions:
  id-token: write
  contents: read

jobs:
  scout:
    runs-on: ubuntu-24.04
    env:
      ANTHROPIC_ORGANIZATION_ID: ${{ vars.ANTHROPIC_ORGANIZATION_ID }}
      ANTHROPIC_FEDERATION_RULE_ID: ${{ vars.ANTHROPIC_RULE_SCOUTS }}
      ANTHROPIC_SERVICE_ACCOUNT_ID: ${{ vars.ANTHROPIC_SERVICE_ACCOUNT_ID }}
      ANTHROPIC_IDENTITY_TOKEN_FILE: /tmp/gha-jwt
    steps:
      - name: Fetch GitHub OIDC token
        run: |
          curl -sS -H "Authorization: Bearer $ACTIONS_ID_TOKEN_REQUEST_TOKEN" \
            "$ACTIONS_ID_TOKEN_REQUEST_URL&audience=https://api.anthropic.com" \
            | jq -r .value > "$ANTHROPIC_IDENTITY_TOKEN_FILE"
```

GitHub's token expires after about 5 minutes and can be exchanged once; fetch a fresh one before each exchange in
long jobs. To run Terraform itself from CI (Managed Agents in a workspace), use a federation profile file rather than
these variables, because `apply` connects twice. See the provider's authentication docs.

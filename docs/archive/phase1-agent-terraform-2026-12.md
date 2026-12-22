# Adding the Phase 1 agents with Terraform, December 2026

> **Archived 2026-12-22** (moved from `infra/anthropic/README.md`): the agents, their environments and the Actions
> variables were set up before the first runs on 2026-12-14. Kept word for word apart from heading levels. Don't run it
> as it stands: the values in angle brackets were filled in by hand. "Above" and steps 1 to 10 are the setup runbook in
> [`infra/anthropic/README.md`](../../infra/anthropic/README.md#runbook-windows-powershell). To apply a change now, use
> ["Later prompt changes"](../../infra/anthropic/README.md#later-prompt-changes) there.

## Runbook: adding the Phase 1 agents (checklist step 3, Sat Dec 13)

About 30 minutes. Steps 1, 2 and 4 of the runbook above are done once and stay done; this replaces steps 3 and 5–10
for this apply. Same PowerShell window rules: one window, closed at the end, nothing pasted into a Claude session.

**Apply after session A's workflow PR has merged,** if it has: A edits the prompts in `agents/*.md`, and this config
reads them from `main`. Applying earlier is fine too; the next plan then shows `1 to change` per edited agent.

## A1. Check the tools and the checkout

```powershell
git switch main; git pull
```

```powershell
ant --version
```

`ant` should be 2.17.0 (see step 1). Then `cd infra\anthropic`.

## A2. State credentials and init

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

## A3. Sign in three times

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

## A4. Plan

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

## A5. Apply and check

```powershell
terraform apply tfplan
```

```powershell
terraform plan
```

The second plan should say `No changes.`

## A6. Set the Actions variables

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

## A7. Clean up

```powershell
Remove-Item tfplan; Remove-Item Env:AWS_ACCESS_KEY_ID, Env:AWS_SECRET_ACCESS_KEY
```

```powershell
ant auth logout --profile admin; ant auth logout --profile scouts; ant auth logout --profile critic
```

# Keyless CI identity: GitHub Actions exchanges its OIDC token for a short-lived Anthropic token that acts
# as a service account in one workspace. Nothing is stored in GitHub except non-secret IDs.

resource "anthropic_federation_issuer" "github_actions" {
  name       = "github-actions"
  issuer_url = "https://token.actions.githubusercontent.com"
  # Keys come from OIDC discovery and rotate with GitHub's. check_jti (replay protection) defaults to true.
}

resource "anthropic_service_account" "ci" {
  for_each = local.ci_repositories

  name        = "ci-${each.key}"
  description = "GitHub Actions on gebs2180/${each.key}, main branch only."
  # organization_role defaults to developer. Never admin: org changes stay with Zach.

  # A rename replaces the account; the API won't archive the old one while a rule still targets it.
  lifecycle {
    create_before_destroy = true
  }
}

resource "anthropic_workspace_service_account" "ci" {
  for_each = local.ci_bindings

  workspace_id       = anthropic_workspace.role[each.value.workspace].id
  service_account_id = anthropic_service_account.ci[each.value.repository].id
  workspace_role     = "workspace_developer"
}

resource "anthropic_federation_rule" "ci" {
  for_each = local.ci_bindings

  name        = "gha-${each.key}"
  description = "gebs2180/${each.value.repository} main-branch runs act in the ${each.value.workspace} workspace."
  issuer_id   = anthropic_federation_issuer.github_actions.id

  # Match on IDs, not names: a name can be reused after a rename or deletion. ref pins main, so pull
  # requests and other branches don't match; the condition keeps out events a fork can start on main.
  match = {
    claims = {
      repository_id       = var.github_repository_ids[each.value.repository]
      repository_owner_id = var.github_repository_owner_id
      ref                 = "refs/heads/main"
    }
    condition = "claims.event_name in ${jsonencode(var.ci_allowed_events)}"
  }

  # workspace:developer covers Messages and Managed Agents in this one workspace, nothing org-level.
  oauth_scope            = "workspace:developer"
  token_lifetime_seconds = var.ci_token_lifetime_seconds

  target = {
    service_account = {
      service_account_id = anthropic_service_account.ci[each.value.repository].id
    }
  }
  workspace_id = anthropic_workspace.role[each.value.workspace].id

  # The service account must be a member of the workspace before the rule can mint tokens for it.
  depends_on = [anthropic_workspace_service_account.ci]
}

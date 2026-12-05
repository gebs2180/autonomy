# None of these are secrets. Workflows need them as GitHub Actions variables (not secrets) to exchange
# their OIDC token.

output "workspace_ids" {
  description = "Workspace ID for each role."
  value       = { for role, ws in anthropic_workspace.role : role => ws.id }
}

output "ci_service_account_ids" {
  description = "Service account ID for each repository (ANTHROPIC_SERVICE_ACCOUNT_ID)."
  value       = { for repo, sa in anthropic_service_account.ci : repo => sa.id }
}

output "ci_federation_rule_ids" {
  description = "Federation rule ID for each repository-workspace pair (ANTHROPIC_FEDERATION_RULE_ID)."
  value       = { for k, r in anthropic_federation_rule.ci : k => r.id }
}

output "managed_spend_limits" {
  description = "Spend limits Terraform manages, in cents. Empty while var.manage_workspace_spend_limits is false."
  value       = { for role, l in anthropic_beta_spend_limit.workspace : role => l.amount }
}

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

output "scout_agent_id" {
  description = "Scout agent ID (Actions variable SCOUT_AGENT_ID). Sessions in the scouts workspace."
  value       = anthropic_beta_agent.scout.id
}

output "critic_agent_id" {
  description = "Critic agent ID (Actions variable CRITIC_AGENT_ID). Sessions in the critic workspace."
  value       = anthropic_beta_agent.critic.id
}

output "scout_environment_id" {
  description = "Scout cloud environment ID (Actions variable SCOUT_ENVIRONMENT_ID)."
  value       = anthropic_beta_environment.scouts.id
}

output "critic_environment_id" {
  description = "Critic cloud environment ID (Actions variable CRITIC_ENVIRONMENT_ID)."
  value       = anthropic_beta_environment.critic.id
}

output "agent_versions" {
  description = "Current version of each agent. A prompt or tool change bumps it; sessions use the latest unless pinned."
  value = {
    scout  = anthropic_beta_agent.scout.version
    critic = anthropic_beta_agent.critic.version
  }
}

output "managed_spend_limits" {
  description = "Spend limits Terraform manages, in cents. Empty while var.manage_workspace_spend_limits is false."
  value       = { for role, l in anthropic_beta_spend_limit.workspace : role => l.amount }
}

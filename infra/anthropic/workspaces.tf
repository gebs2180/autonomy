resource "anthropic_workspace" "role" {
  for_each = local.roles

  name          = each.key
  display_color = each.value.display_color
  tags = {
    lab  = "autoshed"
    role = each.key
  }

  # deletion_protection defaults to true: destroying a workspace archives it and its keys permanently.
}

# Workspace spend limits. The API for organization and workspace limits is an early-access preview, so
# this is off until Anthropic enables it for the org (see var.manage_workspace_spend_limits). If a limit
# already exists for the workspace and period, applying takes it over and sets the amount.
resource "anthropic_beta_spend_limit" "workspace" {
  for_each = var.manage_workspace_spend_limits ? local.roles : {}

  # Minor units of the billing currency: cents for USD.
  amount = tostring(var.workspace_monthly_spend_limit_usd[each.key] * 100)
  period = "monthly"
  scope = {
    workspace = {
      workspace_id = anthropic_workspace.role[each.key].id
    }
  }
}

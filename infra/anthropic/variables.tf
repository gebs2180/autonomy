variable "organization_id" {
  description = "UUID of the lab's Anthropic organization (Console > Settings > Organization, or `ant auth status`)."
  type        = string

  validation {
    condition     = can(regex("^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$", var.organization_id))
    error_message = "organization_id must be the organization's UUID."
  }
}

variable "anthropic_profile" {
  description = "The `ant` CLI profile to authenticate with: an `ant auth login --profile admin --scope org:admin` sign-in."
  type        = string
  default     = "admin"
}

variable "agent_workspace_profiles" {
  description = <<-EOT
    The `ant` CLI profile for each workspace that holds Managed Agents resources. Each is a default-scope
    sign-in to that one workspace: `ant auth login --profile <name> --workspace-id <wrkspc_...>`. An
    org:admin-only sign-in acts in no workspace, so it can't manage agents or environments.
  EOT
  type        = map(string)
  default = {
    scouts = "scouts"
    critic = "critic"
  }

  validation {
    condition     = length(setsubtract(["scouts", "critic"], keys(var.agent_workspace_profiles))) == 0
    error_message = "agent_workspace_profiles needs a profile for both scouts and critic."
  }
}

variable "workspace_monthly_spend_limit_usd" {
  description = "Monthly spend cap per workspace, in whole US dollars. Keys must match local.roles. Zach sets the final numbers."
  type        = map(number)
  default = {
    scouts   = 20
    critic   = 10
    builders = 25
    ops      = 5
  }

  validation {
    condition     = alltrue([for v in values(var.workspace_monthly_spend_limit_usd) : v >= 0 && floor(v) == v])
    error_message = "Spend limits must be whole, non-negative dollar amounts."
  }
}

variable "manage_workspace_spend_limits" {
  description = <<-EOT
    Manage workspace spend limits in Terraform. Setting workspace limits through the API is an early-access
    preview that Anthropic must enable for the organization; until it does, leave this false and set the
    same numbers in the Console. Once enabled, flipping this to true takes over the Console limits.
  EOT
  type        = bool
  default     = false
}

variable "github_repository_owner_id" {
  description = "Numeric GitHub ID of the repositories' owner: `gh api repos/gebs2180/autonomy --jq .owner.id`."
  type        = string

  validation {
    condition     = can(regex("^[0-9]+$", var.github_repository_owner_id))
    error_message = "github_repository_owner_id must be the numeric owner ID, not the login."
  }
}

variable "github_repository_ids" {
  description = "Numeric GitHub repository ID for each key of local.ci_repositories: `gh api repos/gebs2180/<repo> --jq .id`."
  type        = map(string)

  validation {
    condition     = alltrue([for v in values(var.github_repository_ids) : can(regex("^[0-9]+$", v))])
    error_message = "Each repository ID must be numeric. Names can be reused after a rename; IDs can't."
  }
}

variable "ci_allowed_events" {
  description = <<-EOT
    GitHub events whose runs may exchange an OIDC token. Runs must also be on refs/heads/main. Only events
    that someone with write access starts are allowed: pull_request_target, workflow_run, issue_comment,
    issues and the like also run on main, but anyone can start them.
  EOT
  type        = list(string)
  default     = ["push", "schedule", "workflow_dispatch"]

  validation {
    condition     = length(var.ci_allowed_events) > 0 && length(setsubtract(var.ci_allowed_events, ["push", "schedule", "workflow_dispatch"])) == 0
    error_message = "Allowed events are push, schedule and workflow_dispatch only."
  }
}

variable "ci_token_lifetime_seconds" {
  description = "Upper bound on a CI access token's lifetime (60-86400). Anthropic also caps it at twice the GitHub token's remaining validity, about 10 minutes."
  type        = number
  default     = 3600

  validation {
    condition     = var.ci_token_lifetime_seconds >= 60 && var.ci_token_lifetime_seconds <= 86400
    error_message = "Must be between 60 and 86400 seconds."
  }
}

locals {
  # One workspace per agent role. Add a role here (and a spend limit in the variable) to add a workspace.
  roles = {
    scouts = {
      description   = "Scout agents that look for product gaps."
      display_color = "#2F80ED"
    }
    critic = {
      description   = "Critic agent that ranks scout briefs."
      display_color = "#9B51E0"
    }
    builders = {
      description   = "Builder agents that make apps from the golden template."
      display_color = "#27AE60"
    }
    ops = {
      description   = "Ops agent that watches live apps and opens fix PRs."
      display_color = "#F2994A"
    }
  }

  # Which repositories' GitHub Actions runs may act in which workspaces. Each repository gets its own
  # service account, and each (repository, workspace) pair gets its own federation rule, so a rule can
  # be revoked without touching the others.
  ci_repositories = {
    autonomy = {
      workspaces = ["scouts", "critic", "ops"]
    }
    app-template = {
      workspaces = ["builders"]
    }
  }

  ci_bindings = merge([
    for repo, cfg in local.ci_repositories : {
      for ws in cfg.workspaces : "${repo}-${ws}" => {
        repository = repo
        workspace  = ws
      }
    }
  ]...)
}

check "spend_limit_for_every_role" {
  assert {
    condition     = length(setsubtract(keys(local.roles), keys(var.workspace_monthly_spend_limit_usd))) == 0
    error_message = "Every role in local.roles needs an entry in workspace_monthly_spend_limit_usd."
  }
}

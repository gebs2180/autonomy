# Runs modules/lab-app against mock providers: no Cloudflare or GitHub credentials, nothing real is created. CI runs
# it with `terraform test`; so can anyone, after `terraform init -backend=false`.
mock_provider "cloudflare" {
  mock_resource "cloudflare_turnstile_widget" {
    defaults = {
      sitekey = "0x4AAAAAAAmocksitekey"
      secret  = "0x4AAAAAAAmocksecret"
    }
  }
  mock_resource "cloudflare_d1_database" {
    defaults = {
      id = "11111111-2222-4333-8444-555555555555"
    }
  }
}

mock_provider "github" {
  mock_resource "github_repository" {
    defaults = {
      full_name = "gebs2180/kennelnote"
      html_url  = "https://github.com/gebs2180/kennelnote"
    }
  }
}

variables {
  slug                  = "kennelnote"
  description           = "Kennelnote: visit notes for pet sitters"
  cloudflare_account_id = "5e36ff3b0d724c5ae832f7c8b4886076"
}

run "creates_one_app" {
  command = apply

  module {
    source = "./modules/lab-app"
  }

  assert {
    condition     = github_repository.app.name == "kennelnote" && github_repository.app.visibility == "public"
    error_message = "The repository is public and named after the slug."
  }

  assert {
    condition     = github_repository.app.template[0].repository == "app-template" && github_repository.app.template[0].owner == "gebs2180"
    error_message = "The repository comes from gebs2180/app-template."
  }

  assert {
    condition     = github_repository.app.allow_auto_merge && github_repository.app.delete_branch_on_merge && github_repository.app.archive_on_destroy
    error_message = "Auto-merge on, head branches deleted, archived rather than deleted."
  }

  assert {
    condition = (
      github_repository_ruleset.main.rules[0].deletion &&
      github_repository_ruleset.main.rules[0].non_fast_forward &&
      toset([for c in github_repository_ruleset.main.rules[0].required_status_checks[0].required_check : c.context]) == toset(["typecheck", "lint", "test", "build", "e2e"]) &&
      alltrue([for c in github_repository_ruleset.main.rules[0].required_status_checks[0].required_check : c.integration_id == 15368])
    )
    error_message = "The ruleset blocks deletion and force pushes and requires the five checks from GitHub Actions."
  }

  assert {
    condition     = length(github_repository_ruleset.main.bypass_actors) == 0
    error_message = "Nobody bypasses the ruleset."
  }

  assert {
    condition     = cloudflare_d1_database.preview.name == "kennelnote-preview"
    error_message = "The database is named <slug>-preview, as new-app writes it."
  }

  assert {
    condition     = cloudflare_turnstile_widget.preview.domains == tolist(["kennelnote.autoshed.app"]) && cloudflare_turnstile_widget.preview.mode == "managed"
    error_message = "The widget covers the preview host only, in managed mode."
  }

  assert {
    condition = (
      github_actions_variable.app["PREVIEW_D1_DATABASE_ID"].value == "11111111-2222-4333-8444-555555555555" &&
      github_actions_variable.app["PREVIEW_TURNSTILE_SITE_KEY"].value == "0x4AAAAAAAmocksitekey" &&
      github_actions_variable.app["PREVIEW_HOST"].value == "kennelnote.autoshed.app" &&
      github_actions_variable.app["PREVIEW_D1_DATABASE_NAME"].value == "kennelnote-preview"
    )
    error_message = "The four Actions variables carry the new IDs."
  }

  assert {
    condition     = !contains([for v in github_actions_variable.app : v.value], "0x4AAAAAAAmocksecret")
    error_message = "The Turnstile secret never becomes an Actions variable."
  }

  # The preview environment the CI deploy job runs in, as Zach made it by hand in app-template and tallybin on
  # 2026-12-19: custom branch policies only, one policy, branch main, nothing else (no tags, no protected branches).
  assert {
    condition = (
      github_repository_environment.preview.repository == "kennelnote" &&
      github_repository_environment.preview.environment == "preview" &&
      github_repository_environment.preview.deployment_branch_policy[0].custom_branch_policies == true &&
      github_repository_environment.preview.deployment_branch_policy[0].protected_branches == false
    )
    error_message = "The repository has a preview environment limited to custom branch policies."
  }

  assert {
    condition = (
      github_repository_environment.preview.can_admins_bypass == true &&
      github_repository_environment.preview.prevent_self_review == false &&
      github_repository_environment.preview.wait_timer == null &&
      length(github_repository_environment.preview.reviewers) == 0
    )
    error_message = "The environment has no reviewers or wait timer, and admins can bypass, as the hand-made ones."
  }

  assert {
    condition = (
      github_repository_environment_deployment_policy.preview_main.repository == "kennelnote" &&
      github_repository_environment_deployment_policy.preview_main.environment == "preview" &&
      github_repository_environment_deployment_policy.preview_main.branch_pattern == "main" &&
      github_repository_environment_deployment_policy.preview_main.tag_pattern == null
    )
    error_message = "The preview environment's only deployment policy allows branch main and no tags."
  }
}

run "extra_variables_cannot_override" {
  command = apply

  module {
    source = "./modules/lab-app"
  }

  variables {
    extra_actions_variables = {
      PREVIEW_HOST  = "elsewhere.example"
      DEPLOY_REGION = "auto"
    }
  }

  assert {
    condition     = github_actions_variable.app["PREVIEW_HOST"].value == "kennelnote.autoshed.app" && github_actions_variable.app["DEPLOY_REGION"].value == "auto"
    error_message = "The module's own variables win; extra ones are added."
  }
}

run "rejects_bad_slug" {
  command = plan

  module {
    source = "./modules/lab-app"
  }

  variables {
    slug = "Kennel_Note"
  }

  expect_failures = [var.slug]
}

run "rejects_taken_slug" {
  command = plan

  module {
    source = "./modules/lab-app"
  }

  variables {
    slug = "hello"
  }

  expect_failures = [var.slug]
}

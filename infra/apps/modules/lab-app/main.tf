# Everything one lab app needs before its first preview deploy: the repository from the golden template, the ruleset
# on main, the preview D1 database, the Turnstile widget for the preview host, and the non-secret Actions variables
# that carry the new IDs into the repository. No secrets, no DNS (the deploy's Workers Custom Domain makes the host's
# record) and nothing for production.

locals {
  preview_host  = "${var.slug}.autoshed.app"
  database_name = "${var.slug}-preview"

  # The GitHub Actions app. Tying each required check to it means a status from anything else can't satisfy it.
  github_actions_integration_id = 15368

  # Read by the session that runs `npm run new-app` (`gh variable list`), which writes the database ID and site key
  # into wrangler.jsonc. Also there for the CI preview deploy. None of these is a secret; the Turnstile site key is
  # served in every page. The module's own names win over extra_actions_variables.
  actions_variables = merge(var.extra_actions_variables, {
    PREVIEW_HOST               = local.preview_host
    PREVIEW_D1_DATABASE_NAME   = cloudflare_d1_database.preview.name
    PREVIEW_D1_DATABASE_ID     = cloudflare_d1_database.preview.id
    PREVIEW_TURNSTILE_SITE_KEY = cloudflare_turnstile_widget.preview.sitekey
  })
}

# ---------------------------------------------------------------------------------------------------------------- GitHub

# Settings copied from gebs2180/tallybin (read through the API, 2026-12-18), which scripts/check-repo.mjs accepts.
resource "github_repository" "app" {
  name        = var.slug
  description = var.description
  visibility  = "public"

  template {
    owner                = var.github_owner
    repository           = var.template_repository
    include_all_branches = false
  }

  has_issues      = true
  has_projects    = true
  has_wiki        = true
  has_discussions = false

  allow_merge_commit          = true
  allow_squash_merge          = true
  allow_rebase_merge          = true
  allow_auto_merge            = true
  allow_update_branch         = false
  delete_branch_on_merge      = true
  merge_commit_title          = "MERGE_MESSAGE"
  merge_commit_message        = "PR_TITLE"
  squash_merge_commit_title   = "COMMIT_OR_PR_TITLE"
  squash_merge_commit_message = "COMMIT_MESSAGES"
  web_commit_signoff_required = false

  # No security_and_analysis block: GitHub turns secret scanning and push protection on for every new public
  # repository (Tallybin shows both on), and setting them through the API on a personal account's public repository
  # can be refused, which would fail the apply halfway.

  # Removing the app from Terraform archives the repository instead of deleting it: code and history stay.
  archive_on_destroy = true

  # The template only matters when the repository is created, and a change to it would replace (delete and recreate)
  # the repository. Ignoring it also lets an existing repository that wasn't made from the template be imported.
  lifecycle {
    ignore_changes = [template]
  }
}

# The ruleset the app repositories use today (tallybin's "main", ruleset 29017837): no deletion, no force push, the
# four CI checks, and changes only through a pull request with no review required (auto-merge does the merging).
# GitHub adds require_extra_approval_for_unattributed_changes = true itself; the provider has no setting for it.
resource "github_repository_ruleset" "main" {
  repository  = github_repository.app.name
  name        = "main"
  target      = "branch"
  enforcement = "active"

  conditions {
    ref_name {
      include = ["~DEFAULT_BRANCH"]
      exclude = []
    }
  }

  rules {
    deletion         = true
    non_fast_forward = true

    required_status_checks {
      strict_required_status_checks_policy = false
      do_not_enforce_on_create             = false

      dynamic "required_check" {
        for_each = toset(var.required_checks)
        content {
          context        = required_check.value
          integration_id = local.github_actions_integration_id
        }
      }
    }

    pull_request {
      required_approving_review_count   = 0
      dismiss_stale_reviews_on_push     = false
      require_code_owner_review         = false
      require_last_push_approval        = false
      required_review_thread_resolution = false
      allowed_merge_methods             = ["merge", "squash", "rebase"]
    }
  }
}

# The environment the CI preview deploy job runs in (`environment: preview` in the template's ci.yml). Its
# CLOUDFLARE_API_TOKEN secret is an environment secret, so only jobs on branches the policy below allows can read it.
# Matches what Zach made by hand in app-template and tallybin (2026-12-19). The secret's value is never modelled: Zach
# sets it with `gh secret set --env preview` (the template's docs/deploy.md).
resource "github_repository_environment" "preview" {
  repository  = github_repository.app.name
  environment = "preview"

  # The provider's defaults, written out because they are what the hand-made environments show. No wait_timer: the
  # hand-made ones have no wait-timer rule, which the provider reads back as null, so setting 0 would never settle.
  can_admins_bypass   = true
  prevent_self_review = false

  # Only branches named by a deployment policy, not every protected branch.
  deployment_branch_policy {
    protected_branches     = false
    custom_branch_policies = true
  }
}

# The one deployment policy: branch main. A pull request's branch can't deploy to preview or read its token.
resource "github_repository_environment_deployment_policy" "preview_main" {
  repository     = github_repository.app.name
  environment    = github_repository_environment.preview.environment
  branch_pattern = "main"
}

resource "github_actions_variable" "app" {
  for_each = local.actions_variables

  repository    = github_repository.app.name
  variable_name = each.key
  value         = each.value
}

# ------------------------------------------------------------------------------------------------------------ Cloudflare

# The name matches what `npm run new-app` writes into wrangler.jsonc (env.preview.d1_databases).
resource "cloudflare_d1_database" "preview" {
  account_id = var.cloudflare_account_id
  name       = local.database_name

  # Destroying the database deletes every record in it. To retire an app, follow the teardown in infra/apps/README.md:
  # the database goes with wrangler, after an export, and then leaves the state with `terraform state rm`.
  lifecycle {
    prevent_destroy = true
  }
}

# Managed mode, as docs/deploy.md step 3a asks. Production gets its own domain added when the app launches.
resource "cloudflare_turnstile_widget" "preview" {
  account_id = var.cloudflare_account_id
  name       = "${var.slug} preview"
  domains    = [local.preview_host]
  mode       = "managed"
}

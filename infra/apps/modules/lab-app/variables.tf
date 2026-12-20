variable "slug" {
  description = <<-EOT
    The app's slug, the same one `npm run new-app` takes: it names the repository, the preview database
    (<slug>-preview) and the preview host (<slug>.autoshed.app). Lowercase letters, digits and hyphens.
  EOT
  type        = string

  validation {
    condition     = can(regex("^[a-z][a-z0-9-]{1,38}[a-z0-9]$", var.slug)) && !strcontains(var.slug, "--")
    error_message = "slug is 3 to 40 lowercase letters, digits and single hyphens, starting with a letter."
  }

  # Hosts on autoshed.app that already mean something else. A Workers Custom Domain on one of them would take it over.
  validation {
    condition     = !contains(["app-template", "template", "www", "hello", "in", "mail", "send", "api", "admin", "dryrun"], var.slug)
    error_message = "That slug is taken by the template, the site or the mail setup on autoshed.app."
  }
}

variable "description" {
  description = "The repository's one-line description on GitHub."
  type        = string
  default     = ""
}

variable "cloudflare_account_id" {
  description = "The lab Cloudflare account, where the database and the Turnstile widget go."
  type        = string

  validation {
    condition     = can(regex("^[0-9a-f]{32}$", var.cloudflare_account_id))
    error_message = "cloudflare_account_id is the 32-character hex account ID."
  }
}

variable "github_owner" {
  description = "Owner of the template repository. The new repository goes to the GitHub provider's owner."
  type        = string
  default     = "gebs2180"
}

variable "template_repository" {
  description = "The golden template the repository is created from."
  type        = string
  default     = "app-template"
}

variable "required_checks" {
  description = "CI jobs the ruleset on main requires, as GitHub Actions check names. The template's CI runs these five."
  type        = list(string)
  default     = ["typecheck", "lint", "test", "build", "e2e"]

  validation {
    condition     = length(var.required_checks) > 0
    error_message = "Require at least one check: main takes no unchecked merges."
  }
}

variable "extra_actions_variables" {
  description = <<-EOT
    More non-secret GitHub Actions variables for the repository, added to the ones this module always sets. For
    settings a workflow reads, such as the CI preview deploy's. Never a secret: variables are readable by anyone
    with read access to the repository, and this repository is public.
  EOT
  type        = map(string)
  default     = {}

  validation {
    condition     = alltrue([for k in keys(var.extra_actions_variables) : can(regex("^[A-Z][A-Z0-9_]*$", k)) && !startswith(k, "GITHUB_")])
    error_message = "Variable names are UPPER_SNAKE_CASE and can't start with GITHUB_."
  }
}

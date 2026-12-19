terraform {
  required_version = "~> 1.17.0"

  # Sources only. The exact versions are pinned once, in infra/apps/versions.tf, and locked in its
  # .terraform.lock.hcl, so a Dependabot bump there is the only change a new provider version needs.
  required_providers {
    cloudflare = {
      source = "cloudflare/cloudflare"
    }
    github = {
      source = "integrations/github"
    }
  }
}

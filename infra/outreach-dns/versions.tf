terraform {
  # Pinned to one minor. CI runs the exact patch in .github/workflows/ci.yml.
  required_version = "~> 1.17.0"

  required_providers {
    cloudflare = {
      source = "cloudflare/cloudflare"
      # Exact pin: v5 renames attributes between minors. Review every Dependabot bump against the changelog.
      version = "= 5.30.0"
    }
  }

  # Same R2 state bucket as infra/anthropic, under its own key. The account-specific endpoint is in backend.hcl
  # (gitignored); copy backend.hcl.example. Credentials come from AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY in
  # your shell, never from a file in this repo.
  backend "s3" {
    bucket       = "autoshed-tfstate"
    key          = "outreach-dns/terraform.tfstate"
    region       = "auto"
    use_lockfile = true

    # R2 is S3-compatible but is not AWS.
    skip_credentials_validation = true
    skip_metadata_api_check     = true
    skip_region_validation      = true
    skip_requesting_account_id  = true
    skip_s3_checksum            = true
    use_path_style              = true
  }
}

terraform {
  # Pinned to one minor. CI runs the exact patch in .github/workflows/ci.yml.
  required_version = "~> 1.17.0"

  required_providers {
    anthropic = {
      # The only official source. A provider from any other address could read the org credential.
      source = "anthropics/anthropic"
      # Exact pin: the provider is in beta and may break in a minor release.
      version = "= 0.1.0"
    }
  }

  # State lives in a Cloudflare R2 bucket through the S3 backend. The account-specific endpoint is in
  # backend.hcl (gitignored); copy backend.hcl.example. Credentials come from AWS_ACCESS_KEY_ID and
  # AWS_SECRET_ACCESS_KEY in your shell, never from a file in this repo.
  backend "s3" {
    bucket       = "autoshed-tfstate"
    key          = "anthropic/terraform.tfstate"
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

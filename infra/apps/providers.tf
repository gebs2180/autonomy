# The token comes from CLOUDFLARE_API_TOKEN in the shell, typed at a hidden prompt. Its scopes are in README.md: the
# lab account only, D1 and Turnstile, with an expiry date.
provider "cloudflare" {}

# The token comes from GITHUB_TOKEN in the shell (README: `gh auth token`), never from a file. New repositories are
# created under this owner.
provider "github" {
  owner = var.github_owner
}

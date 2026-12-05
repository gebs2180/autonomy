# One provider block, organization-level. `profile` makes the block ignore ANTHROPIC_API_KEY and
# ANTHROPIC_AUTH_TOKEN, so a stray key in the shell can't be used by mistake. Service accounts and
# federation need an org:admin OAuth token; an Admin API key is refused for them.
provider "anthropic" {
  # The provider stops before planning if the credential belongs to another organization.
  organization_id = var.organization_id
  profile         = var.anthropic_profile
}

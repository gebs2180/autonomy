variable "cloudflare_account_id" {
  description = <<-EOT
    The lab Cloudflare account. Kept here rather than in a tfvars file because it is already public: every app's
    wrangler.jsonc carries it as account_id.
  EOT
  type        = string
  default     = "5e36ff3b0d724c5ae832f7c8b4886076"

  validation {
    condition     = can(regex("^[0-9a-f]{32}$", var.cloudflare_account_id))
    error_message = "cloudflare_account_id is the 32-character hex account ID."
  }
}

variable "github_owner" {
  description = "The GitHub account that owns the template and every app repository."
  type        = string
  default     = "gebs2180"
}

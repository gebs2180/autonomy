output "summary" {
  description = "What was created, for `terraform output`. Nothing here is a secret."
  value = {
    repository                 = github_repository.app.full_name
    repository_url             = github_repository.app.html_url
    preview_host               = local.preview_host
    preview_d1_database_name   = cloudflare_d1_database.preview.name
    preview_d1_database_id     = cloudflare_d1_database.preview.id
    preview_turnstile_site_key = cloudflare_turnstile_widget.preview.sitekey
    actions_variables          = sort(keys(local.actions_variables))
  }
}

output "turnstile_secret_key" {
  description = <<-EOT
    The Turnstile widget's secret key. Piped straight into `wrangler secret put TURNSTILE_SECRET_KEY` (README), never
    printed. It is also in the state file, which is why that state stays in the private R2 bucket.
  EOT
  value       = cloudflare_turnstile_widget.preview.secret
  sensitive   = true
}

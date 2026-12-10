variable "zone_id" {
  description = "Zone ID of autoshed.app (Cloudflare dashboard > autoshed.app > Overview, right column, \"Zone ID\")."
  type        = string

  validation {
    condition     = can(regex("^[0-9a-f]{32}$", var.zone_id))
    error_message = "zone_id must be the 32-character hex zone ID, not the domain name."
  }
}

variable "sending_subdomain" {
  description = "The outreach subdomain, verified in Resend and routed by Cloudflare Email Routing."
  type        = string
  default     = "hello.autoshed.app"

  validation {
    condition     = endswith(var.sending_subdomain, ".autoshed.app") && var.sending_subdomain != "autoshed.app"
    error_message = "Outreach mail uses a subdomain of autoshed.app, never the root domain."
  }
}

variable "resend_dkim_value" {
  description = <<-EOT
    The DKIM public key Resend shows for the subdomain (Resend > Domains > hello.autoshed.app > Records, the TXT
    record named resend._domainkey). Paste the whole value, starting with "p=". A public key, not a secret.
  EOT
  type        = string

  validation {
    condition     = startswith(var.resend_dkim_value, "p=") && length(var.resend_dkim_value) > 100
    error_message = "Paste the full DKIM value from Resend; it starts with \"p=\"."
  }
}

variable "resend_return_path_mx" {
  description = <<-EOT
    Mail server of the MX record Resend shows for the return path (name "send"). Region-dependent, for example
    feedback-smtp.us-east-1.amazonses.com. Copy it exactly from the Records tab.
  EOT
  type        = string

  validation {
    condition     = can(regex("^feedback-smtp\\.[a-z0-9-]+\\.amazon(ses|aws)\\.com$", var.resend_return_path_mx))
    error_message = "Expected Resend's return-path host, like feedback-smtp.us-east-1.amazonses.com."
  }
}

variable "resend_return_path_spf" {
  description = "SPF value Resend shows for the return path's TXT record (name \"send\"). Its documented default is below."
  type        = string
  default     = "v=spf1 include:amazonses.com ~all"

  validation {
    condition     = startswith(var.resend_return_path_spf, "v=spf1 ")
    error_message = "An SPF record starts with \"v=spf1 \"."
  }
}

variable "dmarc_rua" {
  description = <<-EOT
    Where aggregate DMARC reports go, as a mailto: URI. The default is a mailbox on the subdomain itself, routed to
    the reply Worker (which labels it "report" and forwards it), so no personal address goes in the repo and no
    cross-domain authorization record is needed.
  EOT
  type        = string
  default     = "mailto:dmarc@hello.autoshed.app"

  validation {
    condition     = can(regex("^mailto:[^@\\s;,]+@[^@\\s;,]+$", var.dmarc_rua))
    error_message = "dmarc_rua must be one mailto: address with no ';' or ','."
  }
}

variable "dmarc_policy" {
  description = "DMARC policy. Starts at none; move to quarantine after the warm-up weeks once reports show SPF and DKIM passing."
  type        = string
  default     = "none"

  validation {
    condition     = contains(["none", "quarantine", "reject"], var.dmarc_policy)
    error_message = "dmarc_policy is none, quarantine or reject."
  }
}

variable "manage_email_routing_dns" {
  description = <<-EOT
    Turn on Email Routing for the subdomain from Terraform; Cloudflare then adds its MX and SPF records itself. Set
    false if the apply fails here (for example because the zone's Email Routing isn't on yet) and use the dashboard
    instead, as the setup checklist describes.
  EOT
  type        = bool
  default     = true
}

variable "reply_worker_name" {
  description = "Script name of the deployed reply Worker (workers/outreach-replies, env production)."
  type        = string
  default     = "outreach-replies"
}

variable "routed_local_parts" {
  description = "Mailboxes on the subdomain that go to the reply Worker. Anything else is not accepted."
  type        = set(string)
  default     = ["zach", "hello", "dmarc"]

  validation {
    condition     = alltrue([for p in var.routed_local_parts : can(regex("^[a-z0-9._-]+$", p))])
    error_message = "Local parts are lowercase letters, digits, '.', '_' or '-'."
  }
}

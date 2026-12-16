variable "zone_id" {
  description = "Zone ID of autoshed.app (Cloudflare dashboard > autoshed.app > Overview, right column, \"Zone ID\")."
  type        = string

  validation {
    condition     = can(regex("^[0-9a-f]{32}$", var.zone_id))
    error_message = "zone_id must be the 32-character hex zone ID, not the domain name."
  }
}

variable "sending_subdomain" {
  description = "The outreach subdomain: the Google Workspace domain. The reply Worker's inbound subdomain is in.<this>."
  type        = string
  default     = "hello.autoshed.app"

  validation {
    condition     = endswith(var.sending_subdomain, ".autoshed.app") && var.sending_subdomain != "autoshed.app"
    error_message = "Outreach mail uses a subdomain of autoshed.app, never the root domain."
  }
}

variable "google_dkim_value" {
  description = <<-EOT
    The DKIM record Google generates for the subdomain (Admin console > Apps > Google Workspace > Gmail >
    Authenticate email > hello.autoshed.app > Generate new record, 2048 bits, prefix "google"). Paste the whole TXT
    value, starting "v=DKIM1;". A public key, not a secret.
  EOT
  type        = string

  validation {
    condition     = startswith(var.google_dkim_value, "v=DKIM1;") && can(regex("p=[A-Za-z0-9+/=]{200,}", var.google_dkim_value))
    error_message = "Paste the full DKIM value from Google; it starts with \"v=DKIM1;\" and holds a long p= key."
  }
}

variable "dmarc_rua" {
  description = <<-EOT
    Where aggregate DMARC reports go, as a mailto: URI. The default is on the reply Worker's inbound subdomain, which
    labels it "report" and logs it, so no personal address goes in the repo. It is under the same organizational
    domain, so no cross-domain authorization record is needed.
  EOT
  type        = string
  default     = "mailto:dmarc@in.hello.autoshed.app"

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
    Turn on Email Routing for in.<subdomain> from Terraform; Cloudflare then adds its MX and SPF records itself. Set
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
  description = "Mailboxes on in.<subdomain> that go to the reply Worker: the Workspace copy and DMARC reports."
  type        = set(string)
  default     = ["log", "dmarc"]

  validation {
    condition     = alltrue([for p in var.routed_local_parts : can(regex("^[a-z0-9._-]+$", p))])
    error_message = "Local parts are lowercase letters, digits, '.', '_' or '-'."
  }
}

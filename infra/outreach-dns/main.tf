# DNS for the outreach subdomain (docs/outreach-autonomy.md, stage O1).
#
# Sending: Resend. The From address is zach@hello.autoshed.app. Resend signs with DKIM as hello.autoshed.app and
# uses send.hello.autoshed.app as the envelope sender (return path), so SPF and DKIM both align with the From domain
# under DMARC's default relaxed alignment.
#
# Receiving: Cloudflare Email Routing on hello.autoshed.app itself, into the reply Worker. Resend's return-path MX
# sits on send.hello.autoshed.app, so the two MX sets never overlap.
#
# The root domain autoshed.app is not touched: its own Resend records and reputation stay as they are.

locals {
  subdomain   = var.sending_subdomain
  return_path = "send.${var.sending_subdomain}"
  comment     = "Outreach O1, infra/outreach-dns (Terraform)"
}

# ------------------------------------------------------------------------------------------------------------------
# Resend: DKIM and return path. Values are copied from the Resend dashboard into terraform.tfvars.

resource "cloudflare_dns_record" "resend_dkim" {
  zone_id = var.zone_id
  name    = "resend._domainkey.${local.subdomain}"
  type    = "TXT"
  content = var.resend_dkim_value
  ttl     = 1 # automatic
  proxied = false
  comment = local.comment
}

resource "cloudflare_dns_record" "resend_return_path_mx" {
  zone_id  = var.zone_id
  name     = local.return_path
  type     = "MX"
  content  = var.resend_return_path_mx
  priority = 10
  ttl      = 1
  proxied  = false
  comment  = local.comment
}

resource "cloudflare_dns_record" "resend_return_path_spf" {
  zone_id = var.zone_id
  name    = local.return_path
  type    = "TXT"
  content = var.resend_return_path_spf
  ttl     = 1
  proxied = false
  comment = local.comment
}

# ------------------------------------------------------------------------------------------------------------------
# DMARC for the subdomain. Starts at p=none so nothing is lost while the setup is checked; the reports show whether
# every source passes. After the warm-up weeks, if two weeks of reports show only Resend sending and passing, set
# dmarc_policy = "quarantine" (Zach decides; see docs/tests/outreach-o1-setup-checklist.md), later "reject".
# adkim/aspf stay relaxed: the return path is send.hello.autoshed.app, a child of the From domain.

resource "cloudflare_dns_record" "dmarc" {
  zone_id = var.zone_id
  name    = "_dmarc.${local.subdomain}"
  type    = "TXT"
  content = "v=DMARC1; p=${var.dmarc_policy}; rua=${var.dmarc_rua}; fo=1"
  ttl     = 1
  proxied = false
  comment = local.comment
}

# ------------------------------------------------------------------------------------------------------------------
# Cloudflare Email Routing for the subdomain. Cloudflare creates and locks the MX (route1-3.mx.cloudflare.net) and
# SPF (include:_spf.mx.cloudflare.net) records for hello.autoshed.app itself, so they are not written out here.
# Destroying this resource removes them.

resource "cloudflare_email_routing_dns" "subdomain" {
  count = var.manage_email_routing_dns ? 1 : 0

  zone_id = var.zone_id
  name    = local.subdomain
}

# One literal rule per routed mailbox, each into the reply Worker. The Worker must be deployed before this applies
# (checklist step order). No catch-all: catch-all rules exist only on the apex, and other addresses are refused.
resource "cloudflare_email_routing_rule" "to_reply_worker" {
  for_each = var.routed_local_parts

  zone_id  = var.zone_id
  name     = "outreach: ${each.key}@${local.subdomain} to ${var.reply_worker_name}"
  enabled  = true
  priority = 10

  matchers = [{
    type  = "literal"
    field = "to"
    value = "${each.key}@${local.subdomain}"
  }]

  actions = [{
    type  = "worker"
    value = [var.reply_worker_name]
  }]

  depends_on = [cloudflare_email_routing_dns.subdomain]
}

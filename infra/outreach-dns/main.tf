# DNS for the outreach subdomain (docs/outreach-autonomy.md, stage O1; D2, 2026-12-15).
#
# Sending and receiving: a Google Workspace mailbox, zach@hello.autoshed.app. hello.autoshed.app's MX points at
# Google; Google signs outgoing mail with DKIM as hello.autoshed.app (selector "google") and SPF covers Google's
# servers, so both align with the From domain under DMARC. Resend is not used for outreach (its terms ban it).
#
# Google's domain-verification TXT record on hello.autoshed.app is added by hand by Zach and is not managed here; it
# sits beside the SPF TXT record below without conflict.
#
# The reply Worker: a Workspace routing rule copies every inbound message to log@in.hello.autoshed.app. Email Routing
# on that second subdomain hands it to the Worker, which logs it (no forward). DMARC reports go straight to
# dmarc@in.hello.autoshed.app. The two MX sets (Google on hello., Cloudflare on in.hello.) never overlap.
#
# The root domain autoshed.app is not touched: its own Email Routing (privacy@, support@) and Resend records stay.

locals {
  subdomain         = var.sending_subdomain
  inbound_subdomain = "in.${var.sending_subdomain}"
  comment           = "Outreach O1, infra/outreach-dns (Terraform)"
}

# ------------------------------------------------------------------------------------------------------------------
# Google Workspace: MX, SPF and DKIM for hello.autoshed.app.

# Google's single MX host for Workspace domains set up since 2023.
resource "cloudflare_dns_record" "google_mx" {
  zone_id  = var.zone_id
  name     = local.subdomain
  type     = "MX"
  content  = "smtp.google.com"
  priority = 1
  ttl      = 1 # automatic
  proxied  = false
  comment  = local.comment
}

resource "cloudflare_dns_record" "spf" {
  zone_id = var.zone_id
  name    = local.subdomain
  type    = "TXT"
  content = "v=spf1 include:_spf.google.com ~all"
  ttl     = 1
  proxied = false
  comment = local.comment
}

# The 2048-bit key is longer than one 255-character TXT string. Cloudflare splits long TXT content into strings
# itself; if a second plan shows this record changing, its stored form differs from the input (see README).
resource "cloudflare_dns_record" "google_dkim" {
  zone_id = var.zone_id
  name    = "google._domainkey.${local.subdomain}"
  type    = "TXT"
  content = var.google_dkim_value
  ttl     = 1
  proxied = false
  comment = local.comment
}

# ------------------------------------------------------------------------------------------------------------------
# DMARC for the subdomain. Starts at p=none so nothing is lost while the setup is checked; the reports show whether
# every source passes. After the warm-up weeks, if two weeks of reports show only Google sending and passing, set
# dmarc_policy = "quarantine" (Zach decides; see docs/tests/outreach-o1-setup-checklist.md), later "reject".
# The rua address is on in.hello.autoshed.app, under the same organizational domain, so no external-destination
# authorization record is needed.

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
# Cloudflare Email Routing for in.hello.autoshed.app, the reply Worker's own subdomain. Cloudflare creates and locks
# the MX (route1-3.mx.cloudflare.net) and SPF (include:_spf.mx.cloudflare.net) records for it, so they are not
# written out here. Destroying this resource removes them.

resource "cloudflare_email_routing_dns" "inbound" {
  count = var.manage_email_routing_dns ? 1 : 0

  zone_id = var.zone_id
  name    = local.inbound_subdomain
}

# One literal rule per routed mailbox, each into the reply Worker. The Worker must be deployed before this applies
# (checklist step order). No catch-all: catch-all rules exist only on the apex, and other addresses are refused.
resource "cloudflare_email_routing_rule" "to_reply_worker" {
  for_each = var.routed_local_parts

  zone_id  = var.zone_id
  name     = "outreach: ${each.key}@${local.inbound_subdomain} to ${var.reply_worker_name}"
  enabled  = true
  priority = 10

  matchers = [{
    type  = "literal"
    field = "to"
    value = "${each.key}@${local.inbound_subdomain}"
  }]

  actions = [{
    type  = "worker"
    value = [var.reply_worker_name]
  }]

  depends_on = [cloudflare_email_routing_dns.inbound]
}

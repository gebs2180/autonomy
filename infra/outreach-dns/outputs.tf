output "records" {
  description = "Names and values of the records this config manages, to compare with the Workspace Admin console."
  value = {
    mx               = "${cloudflare_dns_record.google_mx.name} MX ${cloudflare_dns_record.google_mx.priority} ${cloudflare_dns_record.google_mx.content}"
    spf              = cloudflare_dns_record.spf.content
    dkim             = cloudflare_dns_record.google_dkim.name
    dmarc            = cloudflare_dns_record.dmarc.name
    dmarc_value      = cloudflare_dns_record.dmarc.content
    routed_addresses = sort([for r in cloudflare_email_routing_rule.to_reply_worker : r.matchers[0].value])
  }
}

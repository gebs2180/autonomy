output "records" {
  description = "Names of the records this config manages, to compare with the Resend Records tab."
  value = {
    dkim             = cloudflare_dns_record.resend_dkim.name
    return_path_mx   = cloudflare_dns_record.resend_return_path_mx.name
    return_path_spf  = cloudflare_dns_record.resend_return_path_spf.name
    dmarc            = cloudflare_dns_record.dmarc.name
    dmarc_value      = cloudflare_dns_record.dmarc.content
    routed_addresses = sort([for r in cloudflare_email_routing_rule.to_reply_worker : r.matchers[0].value])
  }
}

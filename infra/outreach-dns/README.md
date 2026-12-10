# Outreach DNS (Terraform)

DNS for `hello.autoshed.app`, the outreach subdomain from the
[outreach autonomy plan](../../docs/outreach-autonomy.md). Zach runs `plan` and `apply`; sessions and CI only run
`fmt` and `validate`. The step-by-step runbook is in the
[O1 setup checklist](../../docs/tests/outreach-o1-setup-checklist.md).

## What it creates

| Record or object | Name | Value | Why |
| --- | --- | --- | --- |
| TXT | `resend._domainkey.hello.autoshed.app` | `p=…` from Resend (`resend_dkim_value`) | DKIM for mail sent through Resend |
| MX 10 | `send.hello.autoshed.app` | `feedback-smtp.<region>.amazonses.com` from Resend | Return path (bounces to Resend) |
| TXT | `send.hello.autoshed.app` | `v=spf1 include:amazonses.com ~all` | SPF for the return path |
| TXT | `_dmarc.hello.autoshed.app` | `v=DMARC1; p=none; rua=mailto:dmarc@hello.autoshed.app; fo=1` | DMARC, reporting only to start |
| Email Routing DNS | `hello.autoshed.app` | Cloudflare adds and locks MX `route1-3.mx.cloudflare.net` and SPF `include:_spf.mx.cloudflare.net` | Inbound mail for the subdomain |
| 3 routing rules | `zach@`, `hello@`, `dmarc@hello.autoshed.app` | action: Worker `outreach-replies` | Into the reply Worker |

A first `plan` shows **8 to add** (7 with `manage_email_routing_dns = false`). Nothing on the root domain
`autoshed.app` changes, and nothing should say **destroy** or **replace**.

## Notes

- **Resend's DKIM is a TXT record**, not CNAMEs. If the Resend Records tab shows CNAMEs for this domain instead, stop
  and ask in the main session: the config needs a change.
- **Provider:** `cloudflare/cloudflare` pinned exactly to `5.30.0`, with the lock file committed for Linux, Windows
  and macOS. v5 uses list attributes (`matchers = [{ … }]`), not blocks.
- **Email Routing for a subdomain** is documented as a dashboard step. `cloudflare_email_routing_dns` with
  `name = "hello.autoshed.app"` calls the same API. If the apply fails on that resource, set
  `manage_email_routing_dns = false`, add the subdomain in the dashboard instead (checklist step 5, fallback), and
  apply again.
- **DMARC policy:** `p=none` until the warm-up is over and two weeks of reports show only Resend sending, all
  passing. Then Zach sets `dmarc_policy = "quarantine"` and applies. `rua` points at `dmarc@` on the subdomain, which
  the reply Worker labels `report` and forwards, so no personal address goes in the repo.
- **Token:** a Cloudflare API token scoped to the `autoshed.app` zone with **DNS: Edit**, **Email Routing Rules:
  Edit** and **Zone Settings: Read**, with an expiry date. Typed at a hidden prompt into `CLOUDFLARE_API_TOKEN`; never
  in a file.
- **State:** the same private R2 bucket as `infra/anthropic`, key `outreach-dns/terraform.tfstate`. The existing
  bucket-scoped R2 token works for both.

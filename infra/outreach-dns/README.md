# Outreach DNS (Terraform)

DNS for `hello.autoshed.app`, the outreach subdomain from the
[outreach autonomy plan](../../docs/outreach-autonomy.md), and for `in.hello.autoshed.app`, the reply Worker's inbound
subdomain. Since D2 (2026-12-15) outreach is sent and received in a Google Workspace mailbox,
`zach@hello.autoshed.app`. Zach runs `plan` and `apply`; sessions and CI only run `fmt` and `validate`. The
step-by-step runbook is in the [O1 setup checklist](../../docs/tests/outreach-o1-setup-checklist.md).

## What it creates

| Record or object | Name | Value | Why |
| --- | --- | --- | --- |
| MX 1 | `hello.autoshed.app` | `smtp.google.com` | Mail for the mailbox goes to Google |
| TXT | `hello.autoshed.app` | `v=spf1 include:_spf.google.com ~all` | SPF: Google's servers send for the subdomain |
| TXT | `google._domainkey.hello.autoshed.app` | `v=DKIM1; k=rsa; p=…` from the Admin console (`google_dkim_value`) | DKIM for mail Google sends |
| TXT | `_dmarc.hello.autoshed.app` | `v=DMARC1; p=none; rua=mailto:dmarc@in.hello.autoshed.app; fo=1` | DMARC, reporting only to start |
| Email Routing DNS | `in.hello.autoshed.app` | Cloudflare adds and locks MX `route1-3.mx.cloudflare.net` and SPF `include:_spf.mx.cloudflare.net` | Inbound mail for the Worker's subdomain |
| 2 routing rules | `log@`, `dmarc@in.hello.autoshed.app` | action: Worker `outreach-replies` | Into the reply Worker |

A first `plan` shows **7 to add** (6 with `manage_email_routing_dns = false`). Nothing on the root domain
`autoshed.app` changes (its own Email Routing for `privacy@` and `support@` stays), and nothing should say **destroy**
or **replace**.

**Not managed here:** Google's domain-verification TXT record (`google-site-verification=…`) on `hello.autoshed.app`.
Zach adds it by hand in the Cloudflare dashboard when he signs up; it sits beside the SPF record without conflict, and
Terraform doesn't touch records it didn't create.

## How replies reach the reply Worker

`hello.autoshed.app`'s MX is Google's, so the Worker can't sit in front of the mailbox. Instead a Workspace
**routing rule** (Admin console > Gmail > Routing, "Add more recipients") delivers a copy of every inbound message to
`log@in.hello.autoshed.app`. Email Routing on that second subdomain hands it to the Worker, which logs it and forwards
nothing. DMARC reports go straight to `dmarc@in.hello.autoshed.app`.

Why a routing rule rather than the mailbox's own Gmail forwarding (the other option considered, 2026-12-15):

- **No confirmation loop.** Gmail forwarding first mails a confirmation code to the forwarding address. Here that
  address is a log-only Worker, so the code would only be readable from D1.
- **Spam can be included.** Gmail forwarding skips mail Gmail files as spam, so an opt-out or a bounce that lands in
  spam would never reach the suppression list. A routing rule acts on inbound mail as it arrives; the checklist's
  test (step 8) includes checking that a message filed as spam still reaches the Worker.
- **Admin-level.** It can't be undone by a filter or a settings change in the mailbox, and it copies the message
  unchanged, so the original sender's DKIM signature still verifies at the Worker.

Why a second subdomain: `hello.autoshed.app` can have only one set of MX records, and they are Google's. The root
domain keeps its own Email Routing and is left alone.

## Notes

- **Long DKIM value:** a 2048-bit key is longer than one 255-character TXT string. Cloudflare splits long TXT content
  into strings itself. If a second `plan` after the apply shows `google_dkim` changing, Cloudflare stored the value
  in split form: ask in the main session (the fix is to pass the value pre-split).
- **Provider:** `cloudflare/cloudflare` pinned exactly to `5.30.0`, with the lock file committed for Linux, Windows
  and macOS. v5 uses list attributes (`matchers = [{ … }]`), not blocks.
- **Email Routing for a subdomain** is documented as a dashboard step. `cloudflare_email_routing_dns` with
  `name = "in.hello.autoshed.app"` calls the same API. If the apply fails on that resource, set
  `manage_email_routing_dns = false`, add the subdomain in the dashboard instead (checklist step 5, fallback), and
  apply again.
- **DMARC policy:** `p=none` until the warm-up is over and two weeks of reports show only Google sending, all
  passing. Then Zach sets `dmarc_policy = "quarantine"` and applies. `rua` points at `dmarc@in.hello.autoshed.app`,
  which the reply Worker labels `report`, so no personal address goes in the repo; it is under the same
  organizational domain, so no authorization record is needed.
- **Token:** a Cloudflare API token scoped to the `autoshed.app` zone with **DNS: Edit**, **Email Routing Rules:
  Edit** and **Zone Settings: Edit**, with an expiry date. Typed at a hidden prompt into `CLOUDFLARE_API_TOKEN`; never
  in a file.
- **State:** the same private R2 bucket as `infra/anthropic`, key `outreach-dns/terraform.tfstate`. The existing
  bucket-scoped R2 token works for both.
- **History:** the first version (2026-12-10) wrote Resend's DKIM and return-path records and routed `zach@`,
  `hello@` and `dmarc@hello.autoshed.app` to the Worker. It was never applied; D2 replaced it.

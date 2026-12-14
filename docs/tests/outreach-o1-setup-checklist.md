# Outreach O1: setup checklist for Zach

> **On hold (2026-12-14) until Zach decides the outreach route** ([queue](../zach-queue.md) D2). The outreach review
> found that Resend's terms ban cold outreach, and steps 1, 6, 9 and 10 send through Resend. The only step that is safe
> to do now is step 8, the virtual postal mailbox (queue A1). This checklist is rewritten once after that decision.

Prepared 2026-12-10 by a build session for stage O1 of the [outreach autonomy plan](../outreach-autonomy.md). Every
step that creates an account, a key, a DNS record or a Worker, or costs money, is Zach's. Sessions wrote the code and
these steps and created nothing outside `gebs2180/autonomy`.

Keys are pasted only into hidden prompts or dashboards, never into a Claude session or a file in the repo.

## What is ready

- **DNS:** [infra/outreach-dns](../../infra/outreach-dns/README.md) (Terraform, `cloudflare/cloudflare` pinned at `5.30.0`):
  Resend's DKIM and return-path records, DMARC at `p=none`, Email Routing for `hello.autoshed.app` and three routing
  rules into the reply Worker. `fmt` and `validate` pass; it has never been planned or applied.
- **Reply Worker:** [workers/outreach-replies](../../workers/outreach-replies/README.md): logs replies to D1 with a
  triage label, keeps the suppression list, forwards to you, and emails a daily digest. Typecheck and tests pass in
  CI. Not deployed.
- **Envelope:** the [template](envelope-template.md) and the
  [pet-sitter draft](2026-12-petsitter-waitlist-envelope.md), awaiting you.
- **Not built, on purpose:** the sending Worker and `send_outreach`. They wait for O1's gate.

## Order, and why it differs slightly from the plan's list

The routing rules name the Worker, so the Worker is deployed before the Terraform apply. Resend's records are copied
first, because the Terraform needs them.

| # | Step | Time |
|---|---|---|
| 1 | Add the subdomain in Resend, copy its records, create two sending keys | 10 min |
| 2 | Create the D1 database, run migrations, set the secrets, deploy the Worker | 20 min |
| 3 | Create a Cloudflare token for the DNS config | 5 min |
| 4 | Apply the Terraform | 15 min |
| 5 | Check Email Routing for the subdomain, add and verify the destination address | 10 min |
| 6 | Verify the domain in Resend | 5 min |
| 7 | Test the inbound path | 5 min |
| 8 | Set up the virtual postal mailbox (you pick and pay) | 30 min plus the provider's wait |
| 9 | Add Gmail "Send mail as" through Resend's SMTP | 10 min |
| 10 | Send a test and check SPF, DKIM and DMARC in "Show original" | 10 min |
| 11 | Approve the envelope; follow the warm-up schedule from Jan 5 | ongoing |

About two hours in all, plus the mailbox provider's verification time. Do step 8 early: it has the longest wait.

## 1. Resend: add the subdomain and create keys

1. Sign in to [resend.com](https://resend.com) with the shared account. **Domains > Add domain**. Name
   `hello.autoshed.app`. Region: the one `autoshed.app` uses (North Virginia, `us-east-1`, unless you chose
   otherwise). Add.
2. Leave the page on **Records**. Do not add them in Cloudflare by hand: Terraform does it in step 4. Copy two values
   into a scratch note (they are public, not secrets):
   - the **TXT** record `resend._domainkey…`: its whole value, starting `p=`;
   - the **MX** record `send…`: its mail server, for example `feedback-smtp.us-east-1.amazonses.com`.
   - Check the **TXT** record `send…` reads `v=spf1 include:amazonses.com ~all`. If it differs, copy it too.
   - **If Resend shows CNAME records instead of these, stop** and ask in the main session.
3. **API Keys > Create API key**, twice. Both: Permission **Sending access**, Domain **hello.autoshed.app**.
   - `outreach-gmail-smtp-2026-12`: the password Gmail uses to send (step 9).
   - `outreach-digest-worker-2026-12`: the Worker's digest key (step 2).
   Each is shown once: save both in your password manager. Two keys, so either can be revoked without breaking the
   other. Note a rotation date (90 days: 2027-03-10).

## 2. The reply Worker: database, secrets, deploy

In a PowerShell window, in `~\projects\autonomy` on an up-to-date `main`:

```powershell
git switch main; git pull
```

```powershell
Set-Location workers\outreach-replies; npm.cmd ci
```

Sign in to the lab Cloudflare account, and check the account ID is `5e36ff3b0d724c5ae832f7c8b4886076`:

```powershell
npx.cmd wrangler login
```

```powershell
npx.cmd wrangler whoami
```

Create the database:

```powershell
npx.cmd wrangler d1 create outreach-replies
```

Copy the printed `database_id` into `wrangler.jsonc`, in `env.production`, replacing `REPLACE_WITH_DATABASE_ID`. It is
not a secret. Then tell the main session the ID: a session commits that one line by PR, so the repo matches what is
deployed.

```powershell
npm.cmd run db:migrate:production
```

Set the three secrets. Each command asks for the value at a prompt:

- `FORWARD_TO`: the inbox replies go to (your Gmail). It must not be on `hello.autoshed.app`; the Worker refuses that.
- `DIGEST_TO`: where the daily digest goes, usually the same inbox.
- `RESEND_API_KEY`: the `outreach-digest-worker` key from step 1.

```powershell
npx.cmd wrangler secret put FORWARD_TO --env production
```

```powershell
npx.cmd wrangler secret put DIGEST_TO --env production
```

```powershell
npx.cmd wrangler secret put RESEND_API_KEY --env production
```

Deploy:

```powershell
npm.cmd run deploy:production
```

The output should list the Worker `outreach-replies`, the `DB` binding, `OUTREACH_ENABLED ("false")` and the cron
`0 12 * * *`. No URL: the Worker has no web address.

## 3. A Cloudflare token for the DNS config

Cloudflare dashboard > **My Profile > API Tokens > Create Token > Custom token**:

- Name `terraform-outreach-dns`.
- Permissions: **Zone · DNS · Edit**, **Zone · Email Routing Rules · Edit**, **Zone · Zone Settings · Edit**.
- Zone Resources: **Include · Specific zone · autoshed.app**.
- TTL: an end date a year out; note it.

Save it in your password manager. If step 4's apply is refused for permissions on `cloudflare_email_routing_dns`, the
token is the first thing to check.

## 4. Apply the Terraform

In `~\projects\autonomy\infra\outreach-dns`:

```powershell
Copy-Item terraform.tfvars.example terraform.tfvars; Copy-Item backend.hcl.example backend.hcl
```

Edit `terraform.tfvars`: `zone_id` (dashboard > autoshed.app > Overview, "Zone ID") and the two Resend values from
step 1. Edit `backend.hcl`: the lab account ID, as for `infra/anthropic`. Both files are gitignored.

Credentials, typed at hidden prompts (the R2 keys are the same bucket token `infra/anthropic` uses):

```powershell
$env:CLOUDFLARE_API_TOKEN = [Net.NetworkCredential]::new('', (Read-Host -AsSecureString 'Cloudflare DNS token')).Password
```

```powershell
$env:AWS_ACCESS_KEY_ID = [Net.NetworkCredential]::new('', (Read-Host -AsSecureString 'R2 Access Key ID')).Password
```

```powershell
$env:AWS_SECRET_ACCESS_KEY = [Net.NetworkCredential]::new('', (Read-Host -AsSecureString 'R2 Secret Access Key')).Password
```

```powershell
terraform init "-backend-config=backend.hcl"
```

`init` must not change `.terraform.lock.hcl`. If `git status` shows it modified, stop and ask in the main session.

```powershell
terraform plan "-out=tfplan"
```

Read the plan before applying:

- `Plan: 8 to add, 0 to change, 0 to destroy.`
- 4 × `cloudflare_dns_record`: `resend._domainkey.hello.autoshed.app` (TXT, your `p=` value),
  `send.hello.autoshed.app` (MX 10 and TXT), `_dmarc.hello.autoshed.app` (TXT
  `v=DMARC1; p=none; rua=mailto:dmarc@hello.autoshed.app; fo=1`). Every name ends in `hello.autoshed.app`; nothing
  touches `autoshed.app` itself.
- 1 × `cloudflare_email_routing_dns.subdomain[0]` with `name = "hello.autoshed.app"`.
- 3 × `cloudflare_email_routing_rule.to_reply_worker[...]`: `zach@`, `hello@` and `dmarc@hello.autoshed.app`, each
  with `type = "worker"` and `value = ["outreach-replies"]`.

```powershell
terraform apply tfplan
```

**If the apply fails on `cloudflare_email_routing_dns`** (for example, Email Routing isn't on for the zone yet): the
records already made stay. Do step 5's fallback in the dashboard, then set `manage_email_routing_dns = false` in
`terraform.tfvars`, plan again (3 rules to add) and apply.

Then plan once more; it should say `No changes.` Clean up:

```powershell
Remove-Item tfplan; Remove-Item Env:CLOUDFLARE_API_TOKEN, Env:AWS_ACCESS_KEY_ID, Env:AWS_SECRET_ACCESS_KEY
```

## 5. Email Routing: check the subdomain, verify the destination

Cloudflare dashboard > **autoshed.app > Email > Email Routing** (in newer dashboards: **Compute > Email Service >
Email Routing**, then pick `autoshed.app`).

1. **Settings > Subdomains:** `hello.autoshed.app` is listed and its records show as configured.
   - **Fallback** (only if step 4 failed there): enter `hello.autoshed.app` in the Subdomains form and submit; Cloudflare
     adds the records. If the dashboard first asks to turn on Email Routing for `autoshed.app` itself, that adds MX and
     SPF records on the root. It is harmless here (no rules on the root, so its mail is refused), but **stop and ask**
     if it warns about existing MX records.
2. **Routing rules:** three custom addresses, each "Send to a Worker: outreach-replies". Catch-all stays off.
3. **Destination addresses > Add destination address:** the same inbox as `FORWARD_TO`. Cloudflare emails a link;
   click it. Until it is verified, the Worker logs each message but the forward fails, and the sender's server retries
   (normally for days), so nothing is lost.

## 6. Verify the domain in Resend

Resend > **Domains > hello.autoshed.app > Verify DNS records** (or "Restart verification"). It usually turns
**Verified** within 15 minutes; DNS can take up to 72 hours.

## 7. Test the inbound path

From your Gmail, write to `hello@hello.autoshed.app` with the subject `inbound test`. Within a minute it should arrive
back in your inbox (forwarded). Then:

```powershell
npx.cmd wrangler d1 execute DB --remote --env production --command "SELECT label, recipient, subject FROM inbound_message ORDER BY id DESC LIMIT 5"
```

It should show `reply`, `hello@hello.autoshed.app`, `inbound test`. This is also the only end-to-end check that the
Worker forwards after reading the message; if the row is there but the mail never arrives, say so in the main
session. The next morning's digest (12:00 UTC, 7:00 in Ohio) lists it; that checks the cron and the Resend key.

## 8. Virtual postal mailbox (you pick and pay)

CAN-SPAM needs a valid postal address in every email: a street address, a USPS PO box, or a private mailbox at a
commercial mail receiving agency. The plan budgets about $10 a month. An Ohio address fits the Columbus opener.
Options, with prices to check on each site (they change):

- **iPostal1** and **Anytime Mailbox**: virtual mailboxes with many Ohio locations, mail scanned to an app, from about
  $10 a month on the cheapest plans.
- **A USPS PO box** at a Columbus-area post office: often the cheapest, but you collect mail in person.
- **A UPS Store mailbox:** a street-style address, usually dearer.

Virtual and UPS Store mailboxes need USPS Form 1583 signed and notarized (most providers offer online notarization)
before the address is active, which can take a few days. Once it is, give the address to the main session; a session
writes it into the envelope's footer. Note the monthly cost in `docs/metrics.md` as a shared cost, outside per-idea
cost.

## 9. Gmail "Send mail as" through Resend

Needs steps 5 and 6 done: Gmail mails a confirmation code to `zach@hello.autoshed.app`, which the Worker forwards to
you.

Gmail > gear > **See all settings > Accounts and Import > Send mail as > Add another email address**:

1. Name `Zach`. Email `zach@hello.autoshed.app`. Leave **Treat as an alias** ticked. Next step.
2. SMTP Server `smtp.resend.com`. Port **465** (SSL). Username `resend`. Password: the `outreach-gmail-smtp` key
   from step 1. Choose **Secured connection using SSL**. Add account. (Port 587 with TLS also works.)
3. The confirmation email arrives forwarded; enter its code, or click its link.
4. Back in **Accounts and Import**, under "When replying to a message", choose **Reply from the same address the
   message was sent to**, so replies to sitters go from the subdomain.

The confirmation email is logged by the Worker too (labelled `auto_reply`); ignore it in the first digest.

## 10. Send a test and read the headers

From Gmail, compose with **From: Zach <zach@hello.autoshed.app>** to an address of yours outside this Gmail account
(another mailbox), subject `header test`, one line of text. In that mailbox, open the message > **Show original**
(Gmail) or "View source" elsewhere. Check:

- **SPF: PASS**, with the domain `send.hello.autoshed.app`.
- **DKIM: PASS**, with `d=hello.autoshed.app`.
- **DMARC: PASS**.

If any says FAIL or NEUTRAL, don't send outreach yet; paste the three result lines (not the whole header) into the main
session.

## 11. Warm-up and sending

New subdomains are watched by inbox providers, so volume rises slowly:

| When | Most sends a day | Notes |
|---|---|---|
| Dec 14 to Jan 4 | 0 to 2 | Optional: a few real messages to people you know, from the subdomain, so it has some history. No outreach. |
| Week 1: Tue Jan 5 to Fri Jan 8 | 5 | The pet-sitter test's first notes. |
| From Mon Jan 11 | 10 | The envelope's cap, follow-ups included. |
| Throughout | — | Stop a test at 2 complaints or a 5% bounce rate. Read the digest each morning, and the Resend dashboard's bounced and complained emails before each batch: most bounces only show there. |

Before each batch, check the suppression list and the digest, as the
[envelope template](envelope-template.md#before-each-batch-o1-zach) says. After each batch, add the rows to your
private send log (a CSV outside the repo, columns
`test_id,contact_email,business,template,sent_at,edited,notes`) and record them:

```powershell
node scripts\record-sends.mjs C:\path\to\sends.csv > sends-2027-01-05.sql
```

```powershell
npx.cmd wrangler d1 execute DB --remote --env production --file sends-2027-01-05.sql
```

Both run in `workers\outreach-replies`; `*.csv` and `sends-*.sql` are gitignored there.

**DMARC:** reports arrive forwarded as zipped XML attachments (the digest only counts them). After two weeks of
reports showing only Resend sending and passing, decide whether to move
to `p=quarantine`: set `dmarc_policy = "quarantine"` in `terraform.tfvars`, plan (1 to change) and apply. Your call,
recorded in `decisions.md`.

## Rotation

- Resend keys: every 90 days (next 2027-03-10). Create the new key, update the Gmail password or
  `wrangler secret put RESEND_API_KEY --env production`, send a test, then delete the old key.
- The Cloudflare DNS token: at the date set in step 3.

# Outreach O1: setup checklist for Zach

Rewritten 2026-12-15 for D2 (`decisions.md`, Zach, 2026-12-15): outreach goes from a Google Workspace mailbox on the
outreach subdomain, not through Resend, whose acceptable-use policy bans cold outreach
([outreach review](../reviews/2026-12-14-outreach-effectiveness.md), section 6). First written 2026-12-10 by a build
session for stage O1 of the [outreach autonomy plan](../outreach-autonomy.md).

Every step that creates an account, a key, a DNS record or a Worker, or costs money, is Zach's. Sessions write the code
and these steps, and create nothing outside `gebs2180/autonomy`. Keys and passwords are typed only into hidden prompts,
dashboards or the password manager, never into a Claude session or a file in the repo.

## Before you start

- **Step 9, the postal mailbox, is bought** (2026-12-18): iPostal1, Columbus. Form 1583 is still open (queue A1),
  and no send goes out until it is approved. The footer address is in
  `autoshed-private/outreach-postal-address.md`, outside this public repo; sessions drafting notes read it from there.
- **Steps 1 and 2 can be done now.** They create the mailbox, add Google's verification record by hand and copy the
  DKIM value; nothing is sent. The Workspace account is the lab's own, not part of Rawmark's or Combpatible's.
- **Steps 3 to 8** use the DNS Terraform in [infra/outreach-dns](../../infra/outreach-dns/README.md) and the reply
  Worker in [workers/outreach-replies](../../workers/outreach-replies/README.md), both written for this mail flow
  (2026-12-15). Do them on an up-to-date `main`.

## How mail flows after D2

| Mail | Path |
|---|---|
| **Outreach** (first notes, follow-ups) | Written and sent by hand in the Workspace mailbox `zach@hello.autoshed.app`, From your full name. Google signs it with DKIM as `hello.autoshed.app`; SPF passes for Google's servers. |
| **Replies, bounces, auto-replies** | Land in the Workspace inbox (`hello.autoshed.app`'s MX points at Google). You read and answer them there. Delivery failures come back here as Google's bounce messages, not to a dashboard. |
| **The reply Worker's copy** | A Workspace routing rule also delivers a copy of every inbound message to `log@in.hello.autoshed.app`. Cloudflare Email Routing on `in.hello.autoshed.app` hands it to the reply Worker, which logs it with a triage label (bounces included), keeps the suppression list and counts it in the digest. It no longer forwards anything: you already have the message. |
| **DMARC reports** | `rua=mailto:dmarc@in.hello.autoshed.app`, straight to the Worker (label `report`). |
| **The daily digest** | Still Resend, to you only (transactional mail, which Resend allows), from `digest@autoshed.app`, the root domain the apps already send from. Nothing about Resend remains on `hello.autoshed.app`. |

Why a copy instead of moving the Worker in front of the mailbox: with Google as the MX you read, reply and see
bounces in one place, and threads stay intact. The Worker only counts. Why an admin routing rule rather than the
mailbox's own Gmail forwarding: no confirmation code mailed to a log-only address, it can't be switched off from the
mailbox, and Gmail forwarding skips anything filed as spam, where an opt-out or a bounce might land
([infra/outreach-dns README](../../infra/outreach-dns/README.md#how-replies-reach-the-reply-worker)). A copy loses the
original SPF result, so the Worker's sender check (DMARC or an aligned DKIM pass, `decisions.md` 2026-12-13) relies on
the sender's DKIM signature, which survives an unchanged copy. Most business mail is DKIM-signed; the rest shows as
unverified in the digest, as today.

## Order

| # | Step | Time | Waits on |
|---|---|---|---|
| 1 | Sign up for Google Workspace on `hello.autoshed.app`; create the mailbox; add the verification record by hand | 25 min, about $7 a month | — |
| 2 | Copy Google's DKIM value | 5 min | 1 |
| 3 | Resend: one key for the digest | 5 min | — |
| 4 | The reply Worker: database, secrets, deploy | 20 min | — |
| 5 | Apply the Terraform (Cloudflare token first) | 20 min | 2, 4 |
| 6 | Verify the domain and turn on DKIM in Workspace | 10 min | 5 |
| 7 | Add the Workspace routing copy to the Worker | 10 min | 5 |
| 8 | Test the inbound path | 5 min | 6, 7 |
| 9 | Set up the virtual postal mailbox (you pick and pay) | 30 min plus the provider's wait | — |
| 10 | Seed test: four mailboxes, folders and headers | 15 min | 6, 9 |
| 11 | Warm-up, then sending under an approved envelope | ongoing | 10 |

About two and a half hours in all, plus the postal mailbox's verification time.

## 1. Google Workspace on the outreach subdomain

The outreach domain stays `hello.autoshed.app`, the subdomain every outreach doc already uses, so the root domain's
reputation stays apart from cold mail. Google allows a subdomain as the primary domain
([Google: choose your primary domain](https://support.google.com/a/answer/182080)), and it is hard to change later,
so confirm it before you start. If you'd rather use a different domain, say so in the main session first: the DNS
change and every outreach doc follow it.

1. Sign up for **Google Workspace Business Starter** (Flexible plan) as a new account of its own, not under
   Rawmark's. Domain: "I have a domain", `hello.autoshed.app`. Don't buy a domain through Google.
2. Create the user `zach@hello.autoshed.app` with your **first and last name** (D2: full name as sender). Turn on
   2-step verification for it, and keep its password in your password manager.
3. Gmail settings for that user: **Signature** off (the envelope's footer is pasted in each note); **Images** "Ask
   before displaying external images"; leave smart features at your preference. No mail-merge add-ons, ever.
4. Add the alias `hello@hello.autoshed.app` to the user (Admin console > **Directory > Users** > the user > **User
   information > Alternate email addresses**). The `autoshed.app` page gives it as the contact address.
5. **Domain verification, by hand:** the sign-up shows a TXT value starting `google-site-verification=`. Add it in the
   Cloudflare dashboard (**autoshed.app > DNS > Records > Add record**: type TXT, name `hello`, content the value,
   TTL Auto) and verify. Terraform doesn't manage this record.
6. **Stop there.** The sign-up also asks for MX records: skip that. Terraform adds MX, SPF, DKIM and DMARC in step 5,
   after the reply Worker is deployed.

## 2. Copy the DKIM value

A public DNS value, not a secret. Copy it into a scratch note:

- **DKIM:** Admin console > **Apps > Google Workspace > Gmail > Authenticate email**, domain `hello.autoshed.app` >
  **Generate new record**, key length 2048, prefix `google`. Copy the TXT value, starting `v=DKIM1;`. Don't press
  "Start authentication" yet (step 6).

## 3. Resend: one key for the digest

The shared Resend account now sends only the digest from this setup. In [resend.com](https://resend.com): **API
Keys > Create API key**, name `outreach-digest-worker-2026-12`, permission **Sending access**, domain
**autoshed.app** (already verified for the apps). Save it in your password manager; it is shown once. Rotation date:
2027-03-15.

No Resend domain for `hello.autoshed.app` and no SMTP key: outreach never touches Resend.

## 4. The reply Worker: database, secrets, deploy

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

Set the two secrets. Each command asks for the value at a prompt:

- `DIGEST_TO`: where the daily digest goes: your personal inbox, or the Workspace mailbox (the Worker skips its
  own digest when the routing copy brings it back).
- `RESEND_API_KEY`: the `outreach-digest-worker` key from step 3.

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

## 5. Apply the Terraform

**A Cloudflare token first.** Dashboard > **My Profile > API Tokens > Create Token > Custom token**: name
`terraform-outreach-dns`; permissions **Zone · DNS · Edit**, **Zone · Email Routing Rules · Edit**, **Zone · Zone
Settings · Edit**; zone resources **Include · Specific zone · autoshed.app**; an end date a year out. Save it in your
password manager.

In `~\projects\autonomy\infra\outreach-dns`:

```powershell
Copy-Item terraform.tfvars.example terraform.tfvars; Copy-Item backend.hcl.example backend.hcl
```

Edit `terraform.tfvars`: `zone_id` (dashboard > autoshed.app > Overview, "Zone ID") and `google_dkim_value` from
step 2. Edit `backend.hcl`: the lab account ID, as for `infra/anthropic`. Both files are
gitignored.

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

Read the plan before applying: `Plan: 7 to add, 0 to change, 0 to destroy.` Every name ends in
`hello.autoshed.app`; nothing touches `autoshed.app` itself (its Email Routing for `privacy@` and `support@` stays),
and nothing says **destroy** or **replace**. It should hold:

- On `hello.autoshed.app`: MX `smtp.google.com` (priority 1); TXT `v=spf1 include:_spf.google.com ~all`.
- TXT `google._domainkey.hello.autoshed.app`: your `v=DKIM1;` value.
- TXT `_dmarc.hello.autoshed.app`: `v=DMARC1; p=none; rua=mailto:dmarc@in.hello.autoshed.app; fo=1`.
- Email Routing for `in.hello.autoshed.app`, with two rules, `log@` and `dmarc@in.hello.autoshed.app`, each "Send to
  a Worker: outreach-replies".

If the plan differs from the list above, stop and ask in the main session.

**If the apply fails on `cloudflare_email_routing_dns`** (for example, Email Routing needs a dashboard step first): the
records already made stay. In the dashboard, **autoshed.app > Email > Email Routing > Settings > Subdomains**, add
`in.hello.autoshed.app`; then set `manage_email_routing_dns = false` in `terraform.tfvars`, plan again (2 rules to
add) and apply. If the dashboard warns about existing MX records, stop and ask.

```powershell
terraform apply tfplan
```

Then plan once more; it should say `No changes.` (If it shows the DKIM record changing, see the
[Terraform README](../../infra/outreach-dns/README.md#notes), "Long DKIM value".) Clean up:

```powershell
Remove-Item tfplan; Remove-Item Env:CLOUDFLARE_API_TOKEN, Env:AWS_ACCESS_KEY_ID, Env:AWS_SECRET_ACCESS_KEY
```

## 6. Verify the domain and turn on DKIM

1. Admin console > **Account > Domains > Manage domains**: `hello.autoshed.app` shows as verified (step 1) and, once
   the MX record has spread, Gmail as active. DNS can take up to an hour; Google says up to 72 hours.
2. Admin console > **Apps > Google Workspace > Gmail > Authenticate email** > **Start authentication**. It should
   read "Authenticating email with DKIM". If it says the record wasn't found, wait an hour and try again.
3. Cloudflare dashboard > **autoshed.app > Email > Email Routing > Settings > Subdomains**: `in.hello.autoshed.app`
   is listed and its records show as configured. Routing rules: the two addresses, each to the Worker. Catch-all
   stays off. No destination address is needed: the Worker doesn't forward.

## 7. The routing copy to the Worker

Admin console > **Apps > Google Workspace > Gmail > Routing > Routing > Configure**:

- Description `copy to reply worker`.
- Email messages to affect: **Inbound** only.
- For the above types of messages: **Modify message**; under Envelope recipient, **Add more recipients** >
  `log@in.hello.autoshed.app` (Basic).
- Leave every other option off; save.

Google's wording on this page changes from time to time. The aim is one thing: every message that reaches the
mailbox is also delivered, unchanged, to `log@in.hello.autoshed.app`. If the page doesn't offer that, stop and ask in
the main session rather than using a user-level forward (a forward can rewrite the message and break the Worker's
DKIM check).

## 8. Test the inbound path

From your personal Gmail, write to `zach@hello.autoshed.app` with the subject `inbound test`. It should land in the
Workspace inbox within a minute. Then, in `workers\outreach-replies`:

```powershell
npx.cmd wrangler d1 execute DB --remote --env production --command "SELECT label, sender_verified, subject FROM inbound_message ORDER BY id DESC LIMIT 5"
```

It should show `reply`, `1`, `inbound test`. A `0` means the Worker couldn't verify the copy: paste the row (not the
message) into the main session. The next morning's digest (12:00 UTC, 7:00 in Ohio) lists it; that checks the cron
and the Resend key. If a later message lands in the mailbox's Spam folder, run the same query to check it was logged
too; if it wasn't, say so in the main session.

## 9. Virtual postal mailbox (you pick and pay)

CAN-SPAM needs a valid postal address in every email: a street address, a USPS PO box, or a private mailbox at a
commercial mail receiving agency. The plan budgets about $10 a month. An Ohio address fits the Columbus opener.
Options, with prices to check on each site (they change):

- **iPostal1** and **Anytime Mailbox**: virtual mailboxes with many Ohio locations, mail scanned to an app, from about
  $10 a month on the cheapest plans.
- **A USPS PO box** at a Columbus-area post office: often the cheapest, but you collect mail in person.
- **A UPS Store mailbox:** a street-style address, usually dearer.

Virtual and UPS Store mailboxes need USPS Form 1583 signed and notarized (most providers offer online notarization)
before the address is active, which can take a few days. Once it is, give the address to the main session; a session
writes it into the envelope's footer. Note the monthly cost, and the Workspace subscription's, in `docs/metrics.md` as
shared costs, outside per-idea cost.

## 10. Seed test: four mailboxes

Send from the Workspace mailbox to four mailboxes of your own, one each at **Gmail, Outlook.com, Yahoo and iCloud**
(free accounts; creating any you don't have is yours to do). Subject `header test`, one plain-text line, the footer.
In each, check two things:

- **The folder:** inbox, not spam or junk (Outlook's "Other" tab is fine; note it).
- **The headers** ("Show original" in Gmail, "View message source" in Outlook.com, "View raw message" in Yahoo,
  "Show all headers" or View > Message > Raw Source in iCloud): **SPF pass** for `hello.autoshed.app`, **DKIM pass**
  with `d=hello.autoshed.app`, **DMARC pass**.

If any lands in spam or shows a fail, don't send outreach yet; paste the three result lines (not the whole header) and
the folder into the main session.

**Repeat before each test's first send** with that test's real first note (merge fields filled with a made-up
business), to the same four mailboxes. Record the folders in the test plan's log.

## 11. Warm-up and sending

The outreach review's changes to the warm-up are in: the December phase is real, not optional.

| When | Most first notes a day | Notes |
|---|---|---|
| From setup to the day before the [first sends](schedule.md#warm-up-week) | 0 | Two or three genuine conversations a day from the mailbox with people who will reply, across Gmail, Outlook, Yahoo and iCloud. Replies are what count. No outreach. |
| The first sending week | 5 | Tuesday to Thursday, 9 AM to noon recipient time (D2; noon since 2026-12-28). |
| After that | the envelope's cap | Follow-ups may go any business day, 9:00–16:00 recipient time. |
| Throughout | — | The envelope's stop rules: per contact, per test and per channel. |

**Bounces** now come back to the Workspace inbox as Google's delivery-failure messages, and the Worker's copy labels
them `bounce`. A verified bounce for a contact in `send` goes onto the suppression list automatically. Check the
digest's bounce count before each batch.

Before each batch, follow the [envelope template](envelope-template.md#before-each-batch-o1-zach). After each batch,
add the rows to your private send log (a CSV outside the repo; columns in the envelope template) and record them:

```powershell
cmd /c "node scripts\record-sends.mjs C:\Users\chief\projects\autoshed-private\sends.csv > sends-batch.sql"
```

```powershell
npx.cmd wrangler d1 execute DB --remote --env production --file sends-batch.sql
```

Both run in `workers\outreach-replies`; `*.csv` and `sends-*.sql` are gitignored there. The first command assumes the
send log is at `autoshed-private\sends.csv`; if you keep it elsewhere, tell the main session and this line is changed.

**DMARC:** reports reach the Worker, and the digest counts them. After two weeks of reports showing only Google
sending for `hello.autoshed.app`, all passing, decide whether to move to `p=quarantine`: set
`dmarc_policy = "quarantine"` in `terraform.tfvars`, plan (1 to change) and apply. Your call, recorded in
`decisions.md`.

**O2 is on hold:** Google's rules were read on 2026-12-24, and the Gmail API can't send or draft cold notes
([decisions](../decisions.md)). A `List-Unsubscribe` header can't be set from the Gmail screen and isn't required
at this volume; add it when an agent sends through an API.

## Rotation

- Resend digest key: every 90 days (next 2027-03-15). Create the new key, run
  `npx.cmd wrangler secret put RESEND_API_KEY --env production`, check the next digest arrives, then delete the old
  key.
- The Cloudflare DNS token: at the date set in step 5.
- The Workspace password and 2-step: your usual practice; no key of the mailbox is stored anywhere in the lab.

# Outreach reply Worker

Stage O1 of the [outreach autonomy plan](../../docs/outreach-autonomy.md). Cloudflare Email Routing hands this Worker
the mail for `zach@`, `hello@` and `dmarc@hello.autoshed.app` (rules in
[infra/outreach-dns](../../infra/outreach-dns/README.md)). It logs each message to D1 with a triage label and forwards
it to Zach. Once a day it emails him a digest through Resend.

It never sends outreach. `OUTREACH_ENABLED` is a stub for the stage-O2 sender, which waits for O1's gate.

Setup, deploy and secrets are in Zach's [O1 setup checklist](../../docs/tests/outreach-o1-setup-checklist.md).

## What it does

| Handler | What happens |
| --- | --- |
| `email` | Reads the first 64 KiB of the message, checks the sender (below), labels it, writes `inbound_message` (unique per Message-ID, so retries log once), adds verified opt-outs and bounces to `suppression`, then forwards to `FORWARD_TO`. After 300 messages in a UTC day it forwards without logging. A logging error never stops the forward. A forward error is thrown, so the sender's server retries. |
| `scheduled` (12:00 UTC daily) | Emails `DIGEST_TO`: new messages by label, the first 100 new messages' sender, subject and snippet ("and N more" past that), and per-test totals (contacts, sends in 24 hours, reply, opt-out and bounce counts and rates). Marks every counted message digested only after Resend accepts it. One digest a day, even if the cron retries. |

## Sender authentication

The From header is whatever the sender typed, so the Worker checks it before acting on it
([src/auth.ts](src/auth.ts)). Email Routing checks SPF, DKIM and DMARC and prepends an `Authentication-Results` field
with authserv-id `mx.cloudflare.net` before it calls the Worker
([Cloudflare docs](https://developers.cloudflare.com/email-routing/email-workers/runtime-api/)). The Worker reads only
the first such field in the raw message and calls the sender verified when DMARC passes for the From domain, or a DKIM
signature passes whose domain is the From domain or a parent of it.

Unverified mail is still logged (`sender_verified = 0`) and forwarded, but it is never matched to a test and never
adds to `suppression`. The digest marks it `[UNVERIFIED sender]`; if it's real, add the address by hand (command
below). A bounce suppresses its failed address only when the bounce itself is verified and the address is a contact
in `send`. That still lets anyone with their own authenticated domain fake a delivery report about a contact; the
worst it does is stop mail to that contact and raise the bounce rate (which pauses the test), both on the safe side.
Logging stops at 300 messages a UTC day, except for verified replies from contacts in `send`.

## Triage labels

Plain keyword rules in [src/triage.ts](src/triage.ts), first match wins. No LLM call.

| Label | Rule |
| --- | --- |
| `report` | Sent to `dmarc@` (aggregate DMARC reports). |
| `bounce` | (Few arrive here: see below.) From `mailer-daemon@` or `postmaster@`, a `multipart/report` delivery-status message, an `X-Failed-Recipients` header, or a failure subject with an empty return path. The failed address is read from the report; when it can't be, the digest says so. |
| `auto_reply` | `Auto-Submitted` (not `no`), `X-Autoreply`, `X-Autorespond`, `Precedence: bulk/junk/auto_reply`, an out-of-office subject, or a no-reply sender. |
| `opt_out` | The contact's own text (quoted history removed) says "no thanks", "unsubscribe", "remove", "opt out", "not interested", "stop emailing" or "don't email us". A fresh subject counts; a `Re:` subject doesn't. |
| `reply` | Everything else. |

**Bounces and complaints mostly don't reach this Worker.** Mail sent through Resend uses
`send.hello.autoshed.app` as its return path, so delivery failures go to Resend, which shows them in its dashboard
(Emails, status Bounced or Complained). Only servers that bounce to the From address reach the Worker. In O1, Zach
reads the Resend dashboard before each batch and adds bounced and complaining addresses to the suppression list by
hand (command below). The O2 sender will take them from Resend's webhooks.

Opt-out wording is matched only outside the quoted note, because every note's footer says "reply 'no thanks'". The
rules lean towards opt-out on purpose: a false opt-out only stops mail to someone.

## Tables

| Table | Written by | Read by |
| --- | --- | --- |
| `inbound_message` | this Worker | the digest |
| `send` | O1: Zach or a session with [scripts/record-sends.mjs](scripts/record-sends.mjs) (`source = 'manual'`). O2: the `send_outreach` tool (`source = 'tool'`). | the digest; reply-to-test matching |
| `suppression` | this Worker (opt-outs, bounces); Zach by hand (`manual`, `complaint`) | Zach before each O1 batch; the O2 sender before every send |
| `digest` | the digest, one row a day | the digest |

To check the suppression list before a batch:

```powershell
npx.cmd wrangler d1 execute DB --remote --env production --command "SELECT email, reason, datetime(created_at/1000,'unixepoch') FROM suppression ORDER BY created_at"
```

To add an address by hand (a complaint seen in Resend, or someone who asked by phone):

```powershell
npx.cmd wrangler d1 execute DB --remote --env production --command "INSERT OR IGNORE INTO suppression (email, reason, created_at) VALUES ('someone@example.com', 'manual', unixepoch()*1000)"
```

## Development

```powershell
npm.cmd ci
```

```powershell
npm.cmd run typecheck
```

```powershell
npm.cmd test
```

After a schema change: `npm.cmd run db:generate`, then commit the new file in `migrations/`. Tests use fake values
set in `vitest.config.ts`, never `.dev.vars`, and stub Resend.

Limits to keep in mind (Workers Free): 10 ms of CPU per message, which is why only the first 64 KiB is parsed, and 5
Cron Triggers per account.

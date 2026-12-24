# Outreach reply Worker

Stage O1 of the [outreach autonomy plan](../../docs/outreach-autonomy.md). Since D2 (2026-12-15) outreach mail is
sent and received in a Google Workspace mailbox, `zach@hello.autoshed.app`. A Workspace routing rule copies every
inbound message to `log@in.hello.autoshed.app`, and Cloudflare Email Routing hands that copy, and DMARC reports sent to
`dmarc@in.hello.autoshed.app`, to this Worker (rules in [infra/outreach-dns](../../infra/outreach-dns/README.md)). It
logs each message to D1 with a triage label and forwards nothing: Zach reads the original in the mailbox. Once a day
it emails him a digest through Resend, from `digest@autoshed.app`.

It never sends outreach. `OUTREACH_ENABLED` is a stub for the stage-O2 sender, which is on
hold ([decisions](../../docs/decisions.md), 2026-12-24).

Setup, deploy and secrets are in Zach's [O1 setup checklist](../../docs/tests/outreach-o1-setup-checklist.md).

## What it does

| Handler | What happens |
| --- | --- |
| `email` | Reads the first 64 KiB of the message, checks the sender (below), labels it, writes `inbound_message` (unique per Message-ID, so a redelivered copy logs once) and adds verified opt-outs and bounces to `suppression`. It never forwards and never throws: a rejected copy could make Google send a delivery failure naming this address to the original sender, a contact. A logging error goes to the Worker's logs. After 300 messages in a UTC day it stops logging (the originals are still in the mailbox) and the digest says so; DMARC reports have a limit of 300 of their own. Verified opt-outs are honoured past the limit. |
| `scheduled` (12:00 UTC daily) | Emails `DIGEST_TO`: new messages by label, the first 100 new messages' sender, subject and snippet ("and N more" past that), and per-test totals (contacts, sends in 24 hours, reply, opt-out and bounce counts and rates). Marks every counted message digested only after Resend accepts it. One digest a day, even if the cron retries. |

## Sender authentication

The From header is whatever the sender typed, so the Worker checks it before acting on it
([src/auth.ts](src/auth.ts)). Email Routing checks SPF, DKIM and DMARC and prepends an `Authentication-Results` field
with authserv-id `mx.cloudflare.net` before it calls the Worker
([Cloudflare docs](https://developers.cloudflare.com/email-routing/email-workers/runtime-api/)). The Worker reads only
the first such field in the raw message and calls the sender verified when DMARC passes for the From domain, or a DKIM
signature passes whose domain is the From domain or a parent of it. A DMARC failure is final, and a field that could be
read in more than one way (quotes, unpaired parentheses, two DMARC results) verifies nobody.

**On a copy**, Email Routing's SPF result is about Google's servers, not the original sender, so in practice a message
is verified by the original sender's DKIM signature, which survives an unchanged copy. Most business mail is
DKIM-signed; the rest shows as unverified. Google's own bounce messages are DKIM-signed by `googlemail.com`.

Unverified mail is still logged (`sender_verified = 0`), but it is never matched to a test and never
adds to `suppression`. The digest marks it `[UNVERIFIED sender]`; if it's real, add the address by hand (command
below). A bounce suppresses its failed address only when the bounce itself is verified and the address is a contact
in `send`. That still lets anyone with their own authenticated domain fake a delivery report about a contact; the
worst it does is stop mail to that contact and raise the bounce rate (which pauses the test), both on the safe side.
Logging stops at 300 messages a UTC day, except for verified replies from contacts in `send`. A verified opt-out past
that still goes on `suppression`.

## Triage labels

Plain keyword rules in [src/triage.ts](src/triage.ts), first match wins. No LLM call.

| Label | Rule |
| --- | --- |
| `report` | Sent to `dmarc@` (aggregate DMARC reports). |
| `bounce` | (Few arrive here: see below.) From `mailer-daemon@` or `postmaster@`, a `multipart/report` delivery-status message, an `X-Failed-Recipients` header, or a failure subject with an empty return path. The failed address is read from the report; when it can't be, the digest says so. |
| `auto_reply` | `Auto-Submitted` (not `no`), `X-Autoreply`, `X-Autorespond`, `Precedence: bulk/junk/auto_reply`, an out-of-office subject, or a no-reply sender. |
| `opt_out` | The contact's own text (quoted history and our footer removed) says "no thanks", "unsubscribe", "opt out", "not interested", "stop emailing", "don't email us", "take me off your list", "I don't want your emails" or a line that is only "Stop" or "No more emails", or "remove" with "me", "us" or "my" close after it, "be removed", a list in the same sentence ("remove this address from your list"), or a line that is only the request ("Please remove."). "We remove pet hair" is a reply. A fresh subject counts, decoded first; a `Re:` subject doesn't. |
| `reply` | Everything else. |

**Bounces reach this Worker.** Mail sent from the Workspace mailbox uses the mailbox as its return path, so delivery
failures come back there as Google's "Delivery Status Notification" messages, and the routing copy brings each one
here, labelled `bounce`. **Complaints don't:** a mailbox gets no spam-button reports at this volume. Zach adds a
complaint he sees (an angry reply, a provider's notice) to the suppression list by hand (command below).

Opt-out wording is matched only outside the quoted note, because every note's footer says "reply 'no thanks'". Before
matching, the Worker also drops lines starting with `>`, our footer's `Autoshed ·` line and our footer's opt-out
sentence wherever it appears, since some clients quote with no markers or fold the quote into one line (N5,
[outreach comparison](../../docs/research/2026-12-outreach-comparison.md#what-to-adopt)). The rules still lean towards
opt-out, but a false one suppresses a real answer for every test, so "remove" alone no longer counts.

## Tables

| Table | Written by | Read by |
| --- | --- | --- |
| `inbound_message` | this Worker | the digest |
| `send` | O1: Zach or a session with [scripts/record-sends.mjs](scripts/record-sends.mjs) (`source = 'manual'`). `source = 'tool'` is for the O2 sender, not built. | the digest; reply-to-test matching |
| `suppression` | this Worker (opt-outs, bounces); Zach by hand (`manual`, `complaint`) | the [evening checker](../../docs/tests/evening-batch.md), from an export Zach makes before each batch |
| `digest` | the digest, one row a day | the digest |

`send.template` is `first`, `follow_up` or `follow_up_2`. The send log calls both follow-ups `follow_up`;
`record-sends.mjs` numbers a contact's sent ones by `sent_at` within a test (two at most), so give it the whole log each
time. The digest counts both as follow-ups.

To check the suppression list before a batch:

```powershell
npx.cmd wrangler d1 execute DB --remote --env production --command "SELECT email, reason, datetime(created_at/1000,'unixepoch') FROM suppression ORDER BY created_at"
```

To add an address by hand (a complaint, or someone who asked by phone):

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

# Outreach autonomy plan

**Status: approved (Zach, 2026-12-10), without paid ads.** O1 setup is done: the Workspace mailbox, the
reply Worker and the DNS are live (2026-12-15), and the postal address is approved (Form 1583, 2026-12-31). No note
has been sent. Written 2026-12-10 by the main session, at Zach's request ("continue moving more
towards full autonomy, especially with outreach"). Nothing here is set up until Zach approves it; the decisions are at
the end.

## Why

Outreach is the lab's bottleneck. As of 2026-12-10:

- Research and building are fast. Three ideas are test-ready (Counterlot, Bowerkeep, pet sitters), and an app goes
  live within a day of the build decision.
- One outreach has gone out: 10 emails for Counterlot on 2026-12-07, with no replies yet. Bowerkeep's 6 drafts have
  waited a day on a postal address.
- Every send needs Zach's hands: the list, each email, the address and the sending account. Samples are 6–10
  contacts, too few for a pass or fail to mean much.

Agents can't send on Zach's behalf today, and shouldn't from his personal Gmail. This plan gives outreach its own
mailbox and a staged path, gated like the rest of `plan.md`, from "agents draft, Zach sends" to "agents send within
limits Zach sets".

## Principles

1. **Limits live in code, not in the prompt.** (For now the code is a checker and Zach sends:
   [O2 is on hold](#stages).) The agent never holds a sending key. It calls a `send_outreach` tool,
   and the tool checks the envelope (below) and refuses anything outside it. Same pattern as `run_status` in
   `archive/phase1-readiness-2026-12.md`.
2. **Zach approves the envelope, not each email.** Per test he approves the template, the list rules and the caps.
   Inside that, the agent acts, and the main session approves the list and openers (Zach, 2026-12-21).
3. **Each stage is earned.** A stage starts only after the previous one's gate passes, with a `decisions.md` entry.
4. **Stopping is instant and default-safe.** One switch stops all sending. Any reply, opt-out, bounce or complaint
   stops further mail to that contact.
5. **Lab mail stays out of Zach's personal inbox.** Separate domain, separate reputation.

## Stages

| Stage | Who sends | What Zach does | Gate to the next stage |
|---|---|---|---|
| **O0 · now** | Zach, from personal Gmail | Picks the list, edits and sends every email | Outreach mailbox and postal address set up |
| **O1 · shadow** | Zach, from the outreach mailbox | Approves the envelope (the main session approves the list and openers); sends the agent's final drafts, editing only where needed | Two tests in a row with 10% or fewer of drafts edited beyond the address and greeting, and no wrong-recipient or wrong-fact errors |
| **O2 · capped sending** | Agent, through `send_outreach` | Approves each test's envelope; reads the daily digest; approves reply drafts | Two tests in a row with no envelope breach, bounce rate under 3% and no spam complaint |
| **O3 · channels and budget** | Agent, across email plus approved channels (association posts; no paid ads) | Sets a monthly outreach budget and the allowed channels | None planned beyond this; reviewed at each phase gate |

**O2 is on hold for cold email** (2026-12-24, [decisions](decisions.md)). The Gmail API's policy bars apps that send
unsolicited commercial mail, so `send_outreach` isn't built. Until Zach picks another route, he schedules each day's
notes in Gmail from a sheet the [evening checker](tests/evening-batch.md) lays out.

Replies stay human-answered until O2's gate passes. From O2 the agent triages replies and drafts answers, and Zach
approves each answer. Letting the agent answer on its own is a separate later decision, not part of this plan.

## The send envelope (one per test)

A short file in the repo, `docs/tests/<date>-<test>-envelope.md`, approved by Zach in a PR. The tool reads a copy the
workflow loads; the agent can't edit it.

| Field | Example |
|---|---|
| Test | `2026-12-petsitter-waitlist` |
| From | `zach@hello.autoshed.app`, display name Zach's first and last name |
| Templates | First note and two follow-ups, word for word, plain text, with only `{first_name}`, `{business}`, `{city}` and `{opener}` filled in (D2) |
| List rules | Business addresses published on the business's own site; the niche and cities in the brief; no personal webmail unless it is the business's listed contact; no one already contacted for any test |
| Caps | 100 to 120 contacts per test (D2); send days, times and daily caps as in the [template](tests/envelope-template.md#fields) |
| Follow-ups | Two, only if no reply, with the [template's](tests/envelope-template.md#fields) gaps |
| Stop rules | Per contact, per test and per channel, set before sending ([template](tests/envelope-template.md#stop-rules)) |
| Window | Start and end dates, e.g. Jan 5–Jan 23 |
| Kill switch | Zach stops scheduling and deletes what is in Gmail's Scheduled folder. With a sending Worker it would be `OUTREACH_ENABLED`; none is built |

Every send writes a log row: contact, template, time, message id and result. The daily digest goes to Zach: sends,
replies (with the triage label), bounces and opt-outs.

## Setup (all Zach's: accounts, domain, money)

1. **Sending subdomain:** `hello.autoshed.app`. The root domain's reputation stays clean for the apps. SPF, DKIM and
   DMARC records go on the subdomain (Terraform prepared by a session, applied by Zach).
2. **Sending:** a Google Workspace mailbox on the subdomain, about $7 a month (D2, Zach, 2026-12-15). Not Resend:
   its acceptable-use policy bans cold outreach, and the account is shared with Rawmark and Combpatible. Resend keeps
   the digest and the apps' own mail. The mailbox's API is ruled out
   for cold notes, drafts included (2026-12-24, [decisions](decisions.md)).
3. **Replies:** land in the mailbox. A Workspace routing rule delivers a copy to a small Worker (through Cloudflare
   Email Routing on `in.hello.autoshed.app`) that logs each message to D1 for the digest. Details in the
   [setup checklist](tests/outreach-o1-setup-checklist.md).
4. **Postal address:** a virtual mailbox (about $10 a month) for the CAN-SPAM footer, so no email waits on an address
   again.
5. **Warm-up:** genuine conversations from the mailbox until the first test, then the envelope's daily cap (Zach,
   2027-01-01; it was 5 a day in the first sending week).

Sessions write the Worker, the tool and the Terraform; Zach creates the accounts, pastes the keys and applies.

## Compliance (Zach's, as legal)

Every outreach email carries:

- A truthful From and subject line.
- Zach's name and the postal address.
- A plain opt-out line ("Reply 'no thanks' and I won't write again"), honoured at once; the law allows 10 business
  days.

Lists come only from addresses businesses publish themselves, with no bought lists and no scraped personal email.
This is the bar for US business email under CAN-SPAM. Sending outside the US, or to consumers, needs a fresh legal
check. Zach confirms the footer wording before O1.

## Better signal per test

These are independent of the stages and can start in O1:

- **Larger samples:** 100 to 120 contacts per test not yet started, with pass marks as counts at that size and two
  counts: interest (replied yes or asked for the page) and page sign-ups (D2, 2026-12-15).
- **Associations and groups:** chapter directories and member boards (organizer and pet-sitter associations). One
  approved post reaches more people than 40 emails. Each post is Zach-approved until O3.
- **Paid ads: left out** to keep costs down (Zach, 2026-12-10). Revisit only with a new decision.
- **Give before asking:** a small free tool or template (a holiday slot planner for sitters, a returns-tracker sheet
  for organizers). Use counts as signal, and the follow-up ask gets warmer.

## New metrics (added to `metrics.md` at O1)

- Draft edit rate (O1 gate).
- Per test: contacts, reply rate, sign-up rate, opt-outs, bounces, complaints.
- Zach's minutes per test, logged as a count.

## Decisions (Zach, 2026-12-10)

Zach said "proceed, but leave out paid ads for now to keep costs lower". The main session's recommendations stand for
the rest:

1. The plan is approved.
2. Sending subdomain: `hello.autoshed.app`.
3. Replies: Cloudflare Email Routing into a Worker. (Changed by D2, 2026-12-15: replies land in a Workspace mailbox,
   and the Worker gets a copy.)
4. Postal address: a virtual mailbox (about $10 a month), set up by Zach.
5. First test under O1: pet sitters, from Jan 5. (Changed by Zach, 2026-12-23: Bowerkeep first, then pet sitters;
   [schedule](tests/schedule.md).)
6. Paid ads: none.
7. Footer wording as written above; Zach can still change it before the first O1 send.

Build order:
- **Now, for O1:** the reply Worker and digest, the Terraform for the DNS records, the envelope template and Zach's
  setup checklist. In O1, Zach sends by hand from the Workspace mailbox on the subdomain (D2; the December plan's
  Gmail "Send mail as" through Resend's SMTP is dropped).
- **Built for O1, 2026-12-24:** the [evening checker](tests/evening-batch.md), which lays out notes and sends nothing.
- **On hold:** the sending Worker and the `send_outreach` tool ([Stages](#stages)).

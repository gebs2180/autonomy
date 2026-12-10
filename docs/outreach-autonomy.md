# Outreach autonomy plan

**Status: proposed, awaiting Zach.** Written 2026-12-10 by the main session, at Zach's request ("continue moving more
towards full autonomy, especially with outreach"). Nothing here is set up until Zach approves it; the decisions are at
the end.

## Why

Outreach is the lab's bottleneck. As of 2026-12-10:

- Research and building are fast. Three ideas are test-ready (Counterlot, Tallybin, pet sitters), and an app goes
  live within a day of the build decision.
- One outreach has gone out: 10 emails for Counterlot on 2026-12-07, with no replies yet. Tallybin's 6 drafts have
  waited a day on a postal address.
- Every send needs Zach's hands: the list, each email, the address and the sending account. Samples are 6–10
  contacts, too few for a pass or fail to mean much.

Agents can't send on Zach's behalf today, and shouldn't from his personal Gmail. This plan gives outreach its own
mailbox and a staged path, gated like the rest of `plan.md`, from "agents draft, Zach sends" to "agents send within
limits Zach sets".

## Principles

1. **Limits live in code, not in the prompt.** The agent never holds a sending key. It calls a `send_outreach` tool,
   and the tool checks the envelope (below) and refuses anything outside it. Same pattern as `run_status` in
   `phase1-readiness-2026-12.md`.
2. **Zach approves the envelope, not each email.** Per test he approves the template, the list rules and the caps.
   Inside that, the agent acts.
3. **Each stage is earned.** A stage starts only after the previous one's gate passes, with a `decisions.md` entry.
4. **Stopping is instant and default-safe.** One switch stops all sending. Any reply, opt-out, bounce or complaint
   stops further mail to that contact.
5. **Lab mail stays out of Zach's personal inbox.** Separate domain, separate reputation.

## Stages

| Stage | Who sends | What Zach does | Gate to the next stage |
|---|---|---|---|
| **O0 · now** | Zach, from personal Gmail | Picks the list, edits and sends every email | Outreach mailbox and postal address set up |
| **O1 · shadow** | Zach, from the outreach mailbox | Approves the list; sends the agent's final drafts, editing only where needed | Two tests in a row with 10% or fewer of drafts edited beyond the address and greeting, and no wrong-recipient or wrong-fact errors |
| **O2 · capped sending** | Agent, through `send_outreach` | Approves each test's envelope; reads the daily digest; approves reply drafts | Two tests in a row with no envelope breach, bounce rate under 3% and no spam complaint |
| **O3 · channels and budget** | Agent, across email plus approved channels (ads, association posts) | Sets a monthly outreach budget and the allowed channels | None planned beyond this; reviewed at each phase gate |

Replies stay human-answered until O2's gate passes. From O2 the agent triages replies and drafts answers, and Zach
approves each answer. Letting the agent answer on its own is a separate later decision, not part of this plan.

## The send envelope (one per test)

A short file in the repo, `docs/tests/<date>-<test>-envelope.md`, approved by Zach in a PR. The tool reads a copy the
workflow loads; the agent can't edit it.

| Field | Example |
|---|---|
| Test | `2026-12-petsitter-waitlist` |
| From | `zach@hello.autoshed.app`, display name "Zach" |
| Templates | First note and one follow-up, word for word, with only `{first_name}`, `{business}` and `{city}` filled in |
| List rules | Business addresses published on the business's own site; the niche and cities in the brief; no personal webmail unless it is the business's listed contact; no one already contacted for any test |
| Caps | 40 contacts per test, 10 sends a day, weekdays 9:00–16:00 recipient time |
| Follow-up | One, 5 business days after the first note, only if no reply |
| Stop rules | Stop for a contact on any reply, opt-out, bounce or complaint. Stop the test at 2 complaints or a 5% bounce rate |
| Window | Start and end dates, e.g. Jan 5–Jan 23 |
| Kill switch | `OUTREACH_ENABLED` in the sending Worker; Zach sets it to `false` to stop everything at once |

Every send writes a log row: contact, template, time, message id and result. The daily digest goes to Zach: sends,
replies (with the triage label), bounces and opt-outs.

## Setup (all Zach's: accounts, domain, money)

1. **Sending subdomain:** `hello.autoshed.app`. The root domain's reputation stays clean for the apps. SPF, DKIM and
   DMARC records go on the subdomain (Terraform prepared by a session, applied by Zach).
2. **Sending:** Resend, already a shared account. One API key scoped to sending from the subdomain, stored as a
   Worker secret by Zach. The agent never sees it.
3. **Replies:** Cloudflare Email Routing on the subdomain, into a small Worker that logs each reply to D1 for the
   digest and forwards it to Zach. Nothing new to pay for. (Alternative: a Google Workspace mailbox at about $7 a
   month, read through the Gmail API. Simpler to read by hand, but it's one more account and one more key.)
4. **Postal address:** a virtual mailbox (about $10 a month) for the CAN-SPAM footer, so no email waits on an address
   again.
5. **Warm-up:** O1 sends start at 5 a day for the first week from the new subdomain, so it isn't flagged as a new bulk
   sender.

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

- **Larger samples:** 40 contacts per test across two or three cities, instead of 6–10, so a pass or fail means
  something. Pass marks get restated as rates.
- **Associations and groups:** chapter directories and member boards (organizer and pet-sitter associations). One
  approved post reaches more people than 40 emails. Each post is Zach-approved until O3.
- **Small paid ads (O3, or earlier as a one-off):** $50–100 per test on Meta or Google, pointed at the landing page.
  The waitlist sign-up rate needs no replies, and the spend cap is enforced by the ad platform itself. Needs a money
  decision.
- **Give before asking:** a small free tool or template (a holiday slot planner for sitters, a returns-tracker sheet
  for organizers). Use counts as signal, and the follow-up ask gets warmer.

## New metrics (added to `metrics.md` at O1)

- Draft edit rate (O1 gate).
- Per test: contacts, reply rate, sign-up rate, opt-outs, bounces, complaints.
- Zach's minutes per test, logged as a count.

## Decisions for Zach

1. Approve this plan, or change it.
2. Sending subdomain: `hello.autoshed.app`, or another name.
3. Replies: Cloudflare Email Routing into a Worker (recommended), or a Google Workspace mailbox.
4. Postal address: set up a virtual mailbox, or use an address you already have.
5. First test under O1: pet sitters (January), or Tallybin's follow-ups.
6. Paid ads: allow one $50–100 trial now, or wait for O3.
7. Footer wording, as above, or changed.

Once approved: a build session writes the sending Worker, the `send_outreach` tool, the reply Worker, the Terraform
for the DNS records and the envelope template, with `/code-review high` (it touches a sending key). Zach then creates
the accounts and applies.

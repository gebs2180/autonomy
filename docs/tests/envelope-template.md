# Send envelope: template

Copy to `docs/tests/<date>-<test>-envelope.md`, fill in every field, and open a PR. Zach approves the envelope in that
PR, not each email. From the [outreach autonomy plan](../outreach-autonomy.md), "The send envelope".

In O1 Zach sends every email by hand from `zach@hello.autoshed.app`, so the envelope is the rulebook he and the
drafting agent follow. From O2 the `send_outreach` tool reads an approved copy and refuses anything outside it; the
agent can't edit that copy.

**Status:** draft, awaiting Zach | approved (Zach, YYYY-MM-DD, PR link)

## Fields

| Field | Value |
| --- | --- |
| Test | `<yyyy-mm>-<slug>`, the same id used in the `send` table and the digest |
| Brief and test plan | links |
| From | `zach@hello.autoshed.app`, display name "Zach" |
| Reply-to | the From address (replies reach the reply Worker, then Zach) |
| Templates | First note and one follow-up, below, word for word. Only `{first_name}`, `{business}` and `{city}` are filled in. Anything else changed counts as an edit. |
| Attachments | Pictures embedded in the first note, by file name, or none |
| List rules | Business addresses published on the business's own site; the niche and cities in the brief; no personal webmail unless it is the business's listed contact; no one already contacted for any test; no one on the suppression list |
| List | link to the list file (business names, areas and sites only; addresses stay out of the public repo) |
| Caps | contacts per test; sends a day; weekdays only, 9:00–16:00 recipient time |
| Warm-up | the lower daily cap for the subdomain's first sending week, if this test is in it |
| Follow-up | One, 5 business days after the first note, only if no reply |
| Stop rules | Stop for a contact on any reply, opt-out, bounce or complaint. Stop the test at 2 complaints or a 5% bounce rate |
| Window | first and last send dates |
| Kill switch | O1: Zach stops sending. O2: `OUTREACH_ENABLED` in the sending Worker, set to `false` by Zach |
| Footer | The CAN-SPAM footer below, under every email |

## Footer (CAN-SPAM)

From the plan's Compliance section. Every email carries a truthful From and subject line, Zach's name, the postal
address and a plain opt-out line, honoured at once.

```text
Zach
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

The postal address is the virtual mailbox Zach sets up (checklist step 8). It is written into each test's envelope
before approval, so no email waits on it.

## Templates

### First note

Subject: `…`

```text
(word for word from the test plan, with only {first_name}, {business} and {city} as placeholders, then the footer)
```

### Follow-up

Subject: `Re: <first note's subject>`, sent in the same thread.

```text
(word for word, then the footer)
```

## Before each batch (O1, Zach)

1. Check today's sends against the daily cap and the window.
2. Check the batch's addresses against the suppression list (command in
   [the Worker's README](../../workers/outreach-replies/README.md#tables)) and against the `send` table for earlier
   tests.
3. Read the digest, and the Resend dashboard (Emails, filtered to Bounced and Complained): most bounces and every
   complaint show only there, because Resend's return path receives them. Add those addresses to the suppression
   list. Stop rules met? Stop the test, or the contact.
4. Send; then add the rows to the private send log and record them with `scripts/record-sends.mjs`.

## Draft log (O1 gate)

O1's gate is two tests in a row with 10% or fewer of drafts edited beyond the address and greeting, and no
wrong-recipient or wrong-fact errors. Zach marks each draft in the private send log's `edited` column:

- `none`: sent as drafted.
- `greeting`: only the address or greeting changed.
- `beyond`: any other change. Note what changed in `notes`.
- `error`: wrong recipient or a wrong fact. One of these fails the gate for this test.

`scripts/record-sends.mjs` ignores the extra columns, so one CSV serves both.

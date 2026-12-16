# Send envelope: template

Copy to `docs/tests/<date>-<test>-envelope.md`, fill in every field, and open a PR. Zach approves the envelope in that
PR, not each email. From the [outreach autonomy plan](../outreach-autonomy.md), "The send envelope", as changed by D2
(`decisions.md`, Zach, 2026-12-15).

In O1 Zach sends every email by hand from the Google Workspace mailbox `zach@hello.autoshed.app` (D2: not through
Resend), so the envelope is the rulebook he and the drafting agent follow. From O2 the sending tool reads an approved
copy and refuses anything outside it; the agent can't edit that copy. How O2 sends is decided at O1's gate.

**Status:** draft, awaiting Zach | approved (Zach, YYYY-MM-DD, PR link)

## Fields

| Field | Value |
| --- | --- |
| Test | `<yyyy-mm>-<slug>`, the same id used in the `send` table and the digest |
| Brief and test plan | links |
| From | `zach@hello.autoshed.app`, display name Zach's first and last name (D2) |
| Reply-to | the From address (replies land in the mailbox; a copy reaches the reply Worker) |
| Templates | First note, follow-up 1 and follow-up 2, below, word for word, plain text. Only the four merge fields are filled in; anything else changed counts as an edit. |
| Merge fields | `{business}`, `{city}`, `{opener}`, and `{first_name}` only where the business's own site gives the owner's first name in plain view as the contact (otherwise the greeting is "Hi {business} team"). First names stay in the private send log, never in the repo. |
| Openers | One `{opener}` line per contact, drafted from that business's own site and approved by Zach with the list (D2). No opener states something the site doesn't say. Rows with no usable signal get the plain opener named in the test plan, or are sent last. Stored with the private list, not in the repo. |
| Attachments | None. No pictures in any note; the mockup is on the page the follow-up links to. |
| Link | None in the first note. Follow-up 1 carries the page link, on the `autoshed.app` family, with the channel recorded (the test plan gives the exact link). No shorteners. No open or click tracking. |
| Channels | Each channel this envelope covers (cold email, contact form, and any social route) with its own stop rules below. Warm channels (a host, a group admin, intros) are Zach's own messages from his own accounts and are listed in the test plan, not sent under the envelope. |
| List rules | Business addresses published on the business's own site; the niche and cities in the brief; no personal webmail unless it is the business's listed contact; no one already contacted for any test; no one on the suppression list. Social routes (a shop's own Facebook page, Instagram or Discord) only for card shops, messaged by hand (D2). |
| List | link to the list file (business names, areas and sites only; addresses, first names and openers stay in the private folder) |
| Size | 100 to 120 contacts for a test not yet started (D2), unless the test plan says why not |
| Caps | sends a day (first notes and follow-ups); first notes Tuesday to Thursday, 9 to 11 AM recipient time; follow-ups any weekday, 9:00–16:00 recipient time |
| Warm-up | the lower daily cap for the mailbox's first sending week, if this test is in it |
| Follow-ups | Two, in the same thread, only if there's no reply: follow-up 1 three business days after the first note, with the link; follow-up 2 five business days after that, the last touch. Then never again for this test. A form contact gets at most one follow-up, by email, and only if the site publishes an address. A follow-up that would push a day over its cap waits for the next weekday. |
| Stop rules | Per contact, per test and per channel: the table below, filled in before the first send |
| Window | first and last send dates |
| Kill switch | O1: Zach stops sending. O2: `OUTREACH_ENABLED` in the sending Worker, set to `false` by Zach |
| Footer | The CAN-SPAM footer below, under every email |

### Stop rules

Set in the envelope before the first send, never loosened after it (AutopilotKit pointer P2, adopted with D2 as G10;
[review](../reviews/2026-12-15-autopilotkit.md)). Theirs run for 28 and 56 days; a test here runs about three weeks,
so the rules are counts and checkpoints inside the window. The defaults below were proposed on 2026-12-15 by the
session that rewrote this template and accepted by Zach on 2026-12-15 as the defaults; an envelope may tighten them in
its PR, never loosen them.

| Level | Stop when | Then |
|---|---|---|
| **Contact** | Any reply, opt-out, bounce or complaint | No further touch to that contact for this test. An opt-out or complaint goes on the suppression list for every test. |
| **Test** | 2 complaints, or bounces over 5% of first notes sent | Stop all sending for the test; the main session drafts a note for Zach. |
| **Test** | 2 angry or confused replies ("who are you, how did you get this address?") | Pause new first notes until Zach has read them and changed the note or the list. |
| **Test** | More than 5 replies waiting for Zach's answer, or any reply unanswered for 2 business days | Pause new first notes until the queue is clear. A slow answer wastes the reply. |
| **Channel: cold email** | Checkpoint after the first 30 first notes have had follow-up 1: no reply of any kind | Pause the channel. Zach decides: rewrite the note, change the list, or end the channel for this test. |
| **Channel: cold email** | End of window with no interest count (no "yes" or request for the page) | The channel is stopped for this niche; the result says so. |
| **Channel: contact form** | 15 forms sent with no reply of any kind | Stop using forms for this test. |
| **Channel: social route** (card shops only) | 10 messages with no reply, or one complaint | Stop the route for this test. |

A test plan may add rules. Dropping or loosening one is Zach's call, made in the envelope's PR before the first send.

## Footer (CAN-SPAM)

From the plan's Compliance section. Every email carries a truthful From and subject line, Zach's full name, the postal
address and a plain opt-out line, honoured at once. The follow-ups use the first name above the footer's lower lines,
as the rewritten notes show.

```text
{sender's first and last name}
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

The postal address is the virtual mailbox Zach sets up ([checklist](outreach-o1-setup-checklist.md) step 9). It is
written into each test's envelope before approval, so no email waits on it.

## Templates

From the test plan, word for word. Plain text, under 80 words before the footer, one question in the first note.

### First note

Subjects, rotated across contacts in list order and recorded per send: `…` · `…` · `…` (lowercase, two to five words,
about their work; no "free", "offer", "early access", exclamation marks or capitals).

```text
(word for word from the test plan, with only {first_name}, {business}, {city} and {opener} as placeholders, then
the footer)
```

### Follow-up 1

Three business days after the first note, in the same thread (`Re:` the first note's subject). Carries the link.

```text
(word for word, then the footer)
```

### Follow-up 2

Five business days after follow-up 1, in the same thread. The last touch: answerable with one letter.

```text
(word for word, then the footer)
```

## Before each batch (O1, Zach)

1. Check today's sends against the daily cap, the send slot and the window.
2. Check the batch's addresses against the suppression list (command in
   [the Worker's README](../../workers/outreach-replies/README.md#tables)) and against the `send` table for earlier
   tests.
3. Read the digest: bounces now come back to the mailbox and the Worker labels them, so the digest's bounce and
   opt-out counts are the ones to check. Add any complaint (a reply saying it's spam, or a provider's report) to the
   suppression list by hand. Then go through the stop-rules table: any rule met? Stop the contact, the channel or
   the test as it says.
4. Check each opener in the batch against the approved list; an opener changed now counts as an edit.
5. Send; then add the rows to the private send log and record them with `scripts/record-sends.mjs`.

## Send log (private)

Kept outside the repo. Required by `scripts/record-sends.mjs`:
`test_id,contact_email,business,template,sent_at,edited,notes`. Added for D2 and the review's measurement section (the
script ignores extra columns, so one CSV serves both):

| Column | Values |
|---|---|
| `channel` | cold email, form, social, intro, host, group |
| `route` | named, role, free-mail, form |
| `subject` | A, B, C |
| `opener` | signal, plain |
| `send_slot` | weekday and hour |
| `touch` | which touch drew the reply: 1, 2, 3 |
| `reply_class` | none, auto, opt-out, no, answer, yes |
| `interest` | yes when the contact replied yes or asked for the page |
| `answer_letter` | A to D, from follow-up 2 |
| `signed_up` | date of a page sign-up |

Report each test as a funnel with counts and ranges, never bare percentages: contacted, delivered, replied by touch,
useful answers, **interest**, **signed up**, with bounces and opt-outs beside it.

## Draft log (O1 gate)

O1's gate is two tests in a row with 10% or fewer of drafts edited beyond the address and greeting, and no
wrong-recipient or wrong-fact errors. Zach marks each draft in the private send log's `edited` column:

- `none`: sent as drafted.
- `greeting`: only the address or greeting changed.
- `beyond`: any other change, **including an opener Zach rewrites** (D2). Note what changed in `notes`.
- `error`: wrong recipient, a wrong fact, or **an opener that states something the business's site doesn't say**.
  One of these fails the gate for this test.

`scripts/record-sends.mjs` ignores the extra columns, so one CSV serves both.

# Tallybin demand test: pre-send check

Checked 2026-12-08 and 2026-12-09 by a session, before Zach sends the first notes. Read for this: the
[test plan](2026-12-organizer-ledger-test-plan.md), the [outreach list](2026-12-organizer-outreach-list-ohio.md),
the [brief](../../briefs/2026-12-08-organizer-client-purchase-ledger.md), the niche research file, the
[mockup source](assets/2026-12-tallybin-app-mockup.html), the six Columbus drafts in Zach's Gmail (read only), and
the live page at <https://tallybin.autoshed.app/>. Nothing was sent, submitted or signed up, and the page, the
Tallybin repo and Cloudflare were not changed.

> **Notes superseded (2026-12-15, D2).** The six drafts checked here follow the December note, which D2 replaced with
> the outreach review's rewritten notes and two follow-ups ([test plan](2026-12-organizer-ledger-test-plan.md), "The
> notes"). The drafts are redrafted before sending. The page and mockup checks below still hold.

## Verdict

Safe to send once Zach adds his postal address to each draft. No claim on the page or in the mockup goes beyond the
brief in a way that matters. The fixes below are small and are Zach's call; none blocks the first batch except the
postal address.

## For Zach to decide before sending

Tracked in [Zach's queue](../zach-queue.md): the postal address is A1; items 2–5 are C8, superseded if the notes are
rewritten (D1, D2).

1. **Postal address.** None of the six drafts has one yet. The plan requires it (CAN-SPAM). Add it under the
   signature.
2. **"in Columbus" in the sender line.** The drafts say "building a small tool for professional organizers in
   Columbus"; the template doesn't. Keep it only if it's true for Zach: it reads as a local claim.
3. **NEAT Method Columbus (#11).** Its "Contact Us" now opens a national support-ticket form, so a note would land in
   a franchise help desk. Drop it, or write to the person-named franchise address in the page source. The Cleveland
   and Cincinnati NEAT rows are marked drop for the same reason.
4. **Copy fixes on the page and mockup** (C1 and C2 below). Optional.
5. **Form text** for form-only organizers, now in the plan under the note. Approve or edit it.

## 1. Claims check

### Page and mockup against the brief

| # | Where | What it says | Against the brief and a first version | Proposed fix (Zach's call) |
|---|---|---|---|---|
| C1 | Mockup | Returns show a deadline: "Return by Dec 20" | The brief and page promise a returns list, not return deadlines. A first version can hold a typed date, so it's deliverable, but it's an extra promise. | Either add "and by when" to the page's step 2, or drop the dates from the mockup. Low risk either way. |
| C2 | Page subheading | Receipts, returns "and refunds" stop living in your notes app | The ledger tracks what goes back and on which card. Nothing in the brief or the steps checks that a refund landed. | Say "receipts and returns", or add "mark the refund when it lands" to step 2. |
| C3 | Page step 1 | "Snap the receipt" | In the brief. Deliverable, but it means storing receipt photos, which can show card digits and the client's address (the brief's personal-data flag). | None for the page. Note for the build brief: photo storage and its privacy note. |
| C4 | Page step 1 | "Log it at the store" | Implies a phone in the aisle. A first version must work well on a phone. | None. Note for the build brief. |
| C5 | Page step 3, mockup | "ready to copy into your invoice"; "Copy for invoice" | Matches the brief's "see what each client owes". Copy, not an invoicing integration. | None. |
| C6 | Page | "$12 a month for your business" | Matches the brief's price guess. | None. |
| C7 | Mockup | Banner "Mockup of the planned app: not built yet. Sample data." | Matches the plan. Totals check out: kept items $89.94 + $31.98 + $18.99 = $140.91. | None. |
| C8 | Mockup | Real store names (The Container Store, Target, HomeGoods, Amazon, IKEA) | Sample data naming where product is bought, with no logos and no claimed link to the stores. | None. |

### Note against the plan's rules

Checked against the six Gmail drafts (read only).

| Rule | Result |
|---|---|
| No link in the first note | Pass: no link in any draft. |
| Says it isn't built | Pass: "It isn't built yet", and the mockup carries the banner. |
| Price only as the page shows it | Pass: the text names no price; the page screenshot shows $12 a month. |
| The question comes first | Pass. |
| Real sender, honest subject, a way to say no | Pass: "If it's not for you, no worries." |
| Postal address | **Missing in all six.** Zach adds it before sending, as the plan says. |
| One note to one organizer | Pass: one recipient each, no Cc or Bcc. |

The six drafts go to list rows #3, #4, #6, #8, #9 and #10, each to the address the organizer's own site shows.
Row #8 was listed as booking form only; its site now shows an email, so the list was updated. Row #4's address is on
a different domain ending from its website, but it is the one the site itself publishes.

### Prediction and pass mark

- **Recorded as fixed and unedited:** yes. Both sections in the plan carry "set by Zach, 2026-12-07"; git history
  shows the lines last changed in the commit that recorded his answers on 2026-12-07 (`1fff1cc`). The brief's
  Prediction section is unchanged since the same commit.
- **Consistent with the brief:** yes. The brief says about 20% reply and 10% sign up; the plan says 6 and 3 of 30.
  The brief doesn't repeat the pass mark or the "at least 2 replies describe the problem" part; the plan holds them.
- **Against `docs/metrics.md`:** no conflict. Metrics has no prediction column; the Tallybin row says the prediction
  and pass mark were set on 2026-12-07. Its stage note ("landing page and list in preparation") is stale; the page is
  live. It should move to `testing` when the first note is sent, as the plan says. Not edited here.

### Risks to the reading, not mismatches

- **Sign-ups need a reply first.** With no link in the note, every sign-up must come from a replier who then gets
  the page. Passing needs at least 3 of the predicted 6 repliers to sign up. That's the design Zach chose; it just
  makes the pass mark tighter than it looks.
- **Counting sign-ups from notes.** The page records `utm_source`, and only `direct-note` counts as a note. Send
  repliers `https://tallybin.autoshed.app/?utm_source=direct-note`. Now in the plan.
- **Form routes can't confirm delivery.** A form submission counts as contacted, per the plan, unless it errors.

## 2. Page check

Live page, 2026-12-09, in the in-app browser at 1024 px and at 375 px (mobile emulation). The form was not
submitted.

| Check | Result |
|---|---|
| `npm run smoke -- https://tallybin.autoshed.app` | All 4 checks passed: `/healthz` ok (environment preview, commit `96effac`), home page with security headers, `/dashboard` redirects to sign-in, the Stripe webhook refuses a GET. |
| Environment | The live site runs the preview environment, as the setup checklist intends; so the page carries `noindex`. |
| Headings | One h1, then h2 for How it will work, Planned price, Join the early-access list, Privacy; h3 for the three steps. In order. |
| Labels | Every field has a visible label: Business email (required), Business name, City, and the question (all marked optional). The question's hint is tied to it with `aria-describedby`. The honeypot is hidden from screen readers and the tab order. |
| Contrast | Body text 16.96:1, muted text 7.12:1 and 7.44:1, links 8.35:1, badge 13.46:1. All pass WCAG AA. Dark mode not checked. |
| Keyboard order | Skip link, Tallybin, the early-access button, email, business name, city, the question, the Turnstile check, Join the list, "what we store and why", the privacy email, the footer link. Logical. Fields and buttons have focus-ring styles. |
| Mobile, 375 px | No sideways scroll; h1 at 36 px; inputs at 16 px, so iOS won't zoom on focus. The only targets under 24 px tall are links inside sentences, which WCAG exempts. |
| Other routes | `/sign-up` is 404; `/sign-in` loads, the template's owner log-in, unlinked from the page. `/admin` redirects. |

**Problems found:** none that block sending. Two small notes for the Tallybin repo, not fixed here:

- The email field has no "required" marker, only the absence of "(optional)". Fine as is; adding "(required)" would
  make it plain.
- Dark-mode contrast wasn't measured.

## 3. List re-check

All 37 sites loaded on 2026-12-09. Three (#6, #34, #35) refuse scripted fetches and were read in a browser. Results
per row are in the list's new "Re-check, 2026-12-09" section.

- **Dropped:** #12 and #13, NEAT Method Cleveland and Cincinnati: the shared "Contact Us" route now opens a national
  support-ticket form, and both are duplicates of one franchise.
- **Held for Zach:** #11, NEAT Method Columbus, for the same reason.
- **May be inactive, write last:** #32 (© 2022) and #33 (© 2020). #7 and #16 show no date at all.
- **Route changes:** #8 now shows an email. #17's contact page form is a site log-in, not a contact form, so it is
  email only. #28's address is written out in words on its contact page; its forms are newsletter sign-ups.
- **Booking forms:** several routes are client intake forms. The list now says to answer only fields that fit and
  never to invent client details.

## 4. Form text

In the plan, under the note, as "Form text":
[2026-12-organizer-ledger-test-plan.md](2026-12-organizer-ledger-test-plan.md).

Form-only organizers on the list as of 2026-12-09: #2, #21 and #11 (held) in Columbus, then rows 16, 26, 33, 34,
35, 36 and 37.

## 5. Page check (headline and blind test)

Run 2026-12-09 by the main session, per [page-check.md](page-check.md), after the drafts were written and before
sending.

**Headline:** "Every bin you buy for a client, tracked: what, where, which card, and what goes back." It names the
brief's problem in the organizer's nouns (bins, which card, what goes back), and fails the swap test: with a pet
sitter's or a landscaper's nouns it stops being true. **Pass.**

**Blind test:** a fresh subagent saw only `tallybin-preview.jpg`, the landing-page crop the drafts embed.

| Question | Answer, summarised | Match |
|---|---|---|
| What is it | Software to track product bought for clients: kept, returns list, what each client owes. Not built yet. | Yes |
| Who for | Professional organizers who buy bins for clients and then return and bill. | Yes |
| Cost | $12 a month per business, nothing today. | Yes |
| What it'd remember | The headline, especially "which card" and "what goes back". | Yes, the problem |
| Generic | Standard starter-template layout: off-white page, text-only logo, pill badge, three equal step cards, greys only, no mark or colour. The copy "saves it". | Template, not page |
| Would type an email | "Probably yes": the "isn't built yet" box and specific steps feel real, but nothing in the crop says who runs it. | Yes, with a gap |

**Result: pass.** No change before sending. Notes:

- "Who runs it" is answered by the note itself, which is signed by Zach. The privacy section is on the live page,
  below the crop.
- The early-access button is a small outlined grey button the agent called hard to see. That's the template's
  styling, so it's a note for `gebs2180/app-template`, not a Tallybin fix. Same for the all-grey look: brand work
  waits until an app passes its demand test.

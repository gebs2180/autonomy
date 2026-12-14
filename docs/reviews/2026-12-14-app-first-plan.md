# App-first plan: a usable first version before each test's outreach

Written 2026-12-14 by a review session, at Zach's request (Zach, 2026-12-14: initial working versions of apps, not
just landing pages and mockups, ready by the time outreach goes out). **A proposal, not a decision.** Nothing here is
built, deployed or sent, no existing doc is changed, and every choice below is Zach's.

Read for this: `docs/factory.md`, `docs/plan.md`, `docs/decisions.md`, `docs/metrics.md`, `docs/outreach-autonomy.md`,
the Tallybin and pet-sitter test plans, briefs, mockups and envelope, and the `counterlot`, `tallybin` and
`app-template` repos at `origin/main`.

## Recommendation

1. **Yes to first versions, by a rule, not for every test.** Build first when one person at the business can use the
   app alone on day one, it fits three build sessions plus a review, it stores nothing on a short "never" list, and it
   can be used inside the test window. Otherwise keep the landing page. Building costs the lab almost no cash and
   one to three session-days; what it really costs is Zach's hours (about 7–9 per test against 3–4) and a live app
   holding real customer data.
2. **It won't fix the reply problem, so a build must never delay a send.** Counterlot is the lab's one app-first test:
   a working app, 10 emails, no replies in a week. A working app improves what a reply is worth (use instead of a
   sign-up); it does little for whether anyone replies. Outreach volume is still the bottleneck.
3. **Tallybin: build it now. It is the best fit the lab has.** A single-user ledger, about two build sessions and a
   review, live by Thu Dec 17. Hold the six "not built yet" drafts, rewrite the note, and send the first six on
   Fri Dec 18 if the app is live and checked; otherwise all from Jan 5. Cut receipt photos from the first version.
4. **Pet sitters: buildable by Jan 5, but the weakest fit.** The holiday is over when the notes go out, the app needs
   the sitter's clients to take part, and it holds dates when homes are empty. Build a cut-down version (the sitter
   clicks to send each offer, no automatic cascade, no addresses), and make the pass mark "set it up and got a real
   request", not holiday use. If Zach's holiday hours are short, this is the test to leave as a landing page.
5. **No change to the gate rule is needed, as long as sessions build and Zach deploys.** `plan.md` already allows "a
   landing page or a small first version" in Phase 1. What Gate 1 holds back is builder agents and automatic deploys,
   and those should stay behind it. What does need replacing is the 2026-12-06 line "most ideas are still tested with
   a page first", plus each test's pass mark.

## 1. Should first versions come before outreach?

### What the lab's own record says

| Test | What existed at send | Sent | Result so far |
|---|---|---|---|
| Counterlot | Working app (built before outreach, Zach, 2026-12-06) | 10 emails, 2026-12-07 | No replies in 7 days; follow-ups due Dec 14 |
| Tallybin | Landing page and mockup | Nothing: 6 drafts have waited since Dec 9 on a postal address | — |
| Pet sitters | Page copy and mockup drafted | Nothing: starts Jan 5 | — |

Two things follow.

- **The one app-first test got no better reply rate than a page would have.** Ten contacts is too few to conclude
  much, but it's the only evidence, and it fits the mechanics: the first note carries no link, so the buyer sees a
  sentence and a picture either way. The app only matters after someone replies.
- **Neither waiting test is waiting on a build.** Tallybin waits on an address; pet sitters wait on the calendar. A
  first version doesn't shorten either wait. It can lengthen one if a build slips.

### What a first version buys

- **A better measure.** A sign-up on a "not built yet" page is cheap talk. "Logged a real client's purchases and came
  back a second day" is behavior. Counterlot's pass mark (one shop runs a real drawing) is already the stronger kind.
- **No cooling-off.** A replier who says yes gets the tool that day, not a promise.
- **The real objection surfaces.** For pet sitters the open question is double entry beside Time To Pet. A page can
  only ask about it; a working app shows whether a sitter puts up with it.
- **A truer note.** "I built a small tool, here's a real screen" reads better than "it isn't built yet", and the
  screenshot is no longer a mockup to keep in step with a page.

### What it costs

| Cost | Landing page | First version | Notes |
|---|---|---|---|
| Cash | ≈ $0 | ≈ $0 | Workers Free, D1, Resend's free tier. Check Resend's daily cap now that several apps share it, and the Workers Free limit on Cron Triggers per account (Counterlot uses two per environment). |
| Session time | About half a day | 1–3 build sessions plus a review session | Counterlot: build decision Dec 6 21:45, first version committed 22:21, three more features by 23:22, review fixes through Dec 7 14:39; about 10,800 lines added, 10 migrations, 24 routes, 25 test files. Roughly a day to build and a day to harden. |
| Zach's hours | 3–4 over the test (the test plans' own estimate) | About 7–9 (estimate) | Extra: review the build (45 min), first deploy with secrets (45–60 min), use it himself before sending (30 min), 3–5 redeploys for fixes (10 min each; Counterlot needed at least three in its first three days), support during the test (1–2 hours). |
| Standing duties | Delete the list if not built | Real customer data, uptime, bug fixes, export and deletion, and notice before teardown | This is the cost that doesn't show up in sessions or dollars. |
| Cost of a wrong idea | A page to delete | An app to tear down, users to tell, data to delete | Also the pull to keep a built thing alive past a failed test. |

At 8 hours a week, an app-first test takes roughly a whole week of Zach's time. The plan's "1 test every 1–2 weeks"
still holds, but only just, and only if nothing else needs him.

### Where I think this is the wrong call

- **If it's meant to fix "no replies", it won't.** The lab's weak point is how few people are asked and how few
  answer (10 sent in ten days). Hours spent deploying and supporting first versions are hours not spent sending. The
  rule in the next section is written so that a build never holds a send window.
- **It removes the cheap kill.** The plan expects Zach to approve about 1 idea in 20 for building. App-first makes the
  test go-ahead a build decision, so every tested idea leaves a live app. That's fine at three tests; at twenty it's a
  fleet of half-used apps holding strangers' data. The 30-day teardown has to be real before the count grows.
- **It suits some ideas badly:** seasonal ones, two-sided ones, and ones whose first version needs sensitive data.
  The pet-sitter test is all three in part.
- **It blurs Gate 1.** Gate 1 compares the critic's picks with each test's agreed measure. Three tests with three
  different instruments (drawing run, sign-ups, app use) were never going to compare cleanly, and none of the two
  new tests can be read by Jan 15 anyway (Tallybin reads about Jan 23–30, pet sitters about Feb 2). That is a
  problem with or without this change; it's noted for the weak-points review, not solved here.

### The rule I'd use

Build a first version before outreach only when all four hold. Otherwise test with a page, or send the question
first and build during the two-week wait.

1. **Alone on day one.** One person at the buyer's business gets value the first time they use it, with no import,
   integration or second party needed. A link they hand to their own customers is the limit.
2. **Three sessions.** It fits at most three build sessions and one review session from the template.
3. **Nothing on the never list.** No card or bank numbers, government IDs, health or children's data, home access
   details (addresses, keys, door or alarm codes), and nothing that needs a lawyer (Zach, 2026-12-05).
4. **Usable in the window.** A buyer contacted this month could use it this month.

| | Alone on day one | Three sessions | Never list | Usable in window | Verdict |
|---|---|---|---|---|---|
| Counterlot | No: needs the shop's customers | Yes (done) | Clear | Only at a release | Built anyway (Zach's exception, 2026-12-06) |
| Tallybin | **Yes** | **Yes** (two) | Clear if receipt photos are cut | **Yes** | **Build** |
| Pet sitters | Partly: the sitter can keep the list alone, but the point is clients asking | Yes (three, tight) | Borderline: dates homes are empty | Weak: next peak is Easter, 2027-03-28 | Build cut down, or stay a page |

**A landing page is still the better test when:** the idea fails any of the four; the evidence is so thin that the
only question is "is this a problem at all" and the build is more than a couple of sessions; the first version would
need someone else's API; or Zach's hours that fortnight are already spoken for. Tallybin's evidence is thin (the
deep check said hold, sum 7), but its build is the cheapest the lab will see, so cost decides it, not the score.

## 2. What counts as a first version

The smallest thing a buyer can use for a real job on the day they get it. For every lab app that means:

**Always in:**

- The one job from the brief's headline, end to end, on a phone.
- Accounts: sign-up by invite link, email verification, sign-in, password reset (all in the template).
- Each business sees only its own rows, proven by a test.
- Export my data (CSV) and delete my account, both self-serve.
- A plain privacy page that lists exactly what is stored, and short terms. Free during early access.
- A feedback box that reaches Zach, and an admin page that shows **counts only** (accounts, active days, rows per
  table), never customers' rows.
- Sample data on first sign-in that the user can delete, and an "early access" banner.

**Always out:** payments (Stripe stays in test mode and the checkout stays hidden), teams and roles, imports and
integrations, native apps, text messages, branding beyond the template, anything on the never list.

Scoped against the template: the template already gives auth, the waitlist stack (`WAITLIST_ENABLED`), Turnstile,
rate limits, CSV export with formula defusing, the owner-only admin, security headers, `/healthz`, CI with the
banned-terms check, and the deploy runbook. A first version adds its own tables, 6–12 routes, and the "always in"
items the template lacks (see section 5).

## 3. Tallybin and the pet-sitter app

### Tallybin

**Day-one use:** an organizer signs in on her phone at the store, adds a client, logs each purchase, and after the
session ticks what the client kept. She sees what still has to go back and what the client owes.

**In:**

- Clients: a label (a nickname is fine) and a project line ("Pantry + mudroom").
- Purchases: item, store, cost, which card, date bought, status (undecided, kept, to return, returned), and an
  optional return-by date. Add, edit, delete.
- Cards: a label she types, such as "Visa ··4821". The field refuses anything with more than four digits in a row.
- Per client: the purchase table from the mockup, "Still to return", and "Client owes you for product" (kept items
  not yet invoiced), with "Copy for invoice" and "Mark as invoiced".
- One list of everything to return across clients, soonest first.
- The "always in" items from section 2.

**Cut, and why:**

| Cut | Why |
|---|---|
| Receipt photos | Needs R2, an upload path and private serving: a third build session. Photos can show card digits and loyalty names, which is the brief's personal-data flag. The landing page says "Snap the receipt", so its copy changes in the same build ("receipt photos are next"). If Zach wants photos in, add a session and two days. |
| Refund tracking ("did the refund land") | The validation's C2: the page says "and refunds". Change the copy to "receipts and returns". |
| Return reminders by email | Good first addition after a pass: it brings users back. Needs a cron job. |
| Markup, hourly fees, sales tax splits, invoicing integrations | The ledger gives a total to copy, as the page says. |
| Card or bank import | Not needed, and close to hard filter F. |
| Teams | One account per business. |

**Data model** (D1 through Drizzle; every table carries `owner_id → user.id`, cascade on delete):

| Table | Columns |
|---|---|
| `client` | `id`, `owner_id`, `label`, `project`, `archived_at`, timestamps |
| `card` | `id`, `owner_id`, `label` |
| `purchase` | `id`, `owner_id`, `client_id`, `item`, `store`, `cost_cents`, `card_id`, `bought_on`, `status`, `return_by`, `returned_on`, `invoiced_on`, timestamps |
| `feedback` | `id`, `user_id`, `body`, `created_at` |

No trip or project tables: purchases group by `bought_on` in the page. The existing `waitlist` table stays, so
anyone who already has the page link still lands somewhere.

**Build estimate:**

| Session | Work | Review level |
|---|---|---|
| A | Tables, migrations, client and purchase pages, the two lists, totals, tests including the isolation test | High (auth and customer data) |
| B | Invite sign-up, sample data, export and delete, privacy and terms pages, feedback box, admin counts, landing page copy for "it's built" | High |
| Review | A fresh session reads the app as a buyer and as an attacker, like Counterlot's 2026-12-07 review | — |

Shared files: `app/db/schema.ts`, `app/routes.ts`, the auth-guards test. A merges first. **Two build days and one
review day.** With Zach's deploy and a round of fixes: live on day four.

**What Zach must do:**

1. Decide: build, the cut list (photos in or out), and hold the six drafts.
2. Set a new prediction and pass mark (section 4) before any note goes out.
3. Repo, database and Turnstile widget already exist. Apply the new migrations to the preview database, set the
   Resend secrets if the landing-page short path skipped them, deploy, create his admin account, run the smoke test.
4. Use it himself on his phone for 20 minutes as an organizer would, and list what's wrong.
5. Redeploy after fixes; approve the rewritten note; add the postal address; send.

About 3 hours before the first send.

### Pet-sitter app (name not chosen)

**Day-one use:** a sitter sets how many visits she can take each day for a coming busy stretch, shares one request
page with her clients, and sees requests lined up regulars first. When a day frees, she taps once to offer it to the
next client.

**In:**

- A period ("Spring break 2027"): dates and a daily limit, with per-day overrides and a "taken" count she can set by
  hand (her real bookings stay in her own tool).
- A public request page per sitter: open and full days, and a form (name, email, dates, a short note about the pet).
  Turnstile, rate limits and an email confirmation step, as Counterlot's entry page does.
- The waitlist: regulars first, then time of request; she can move anyone by hand and mark a client as a regular.
- **Offer by one tap:** the app emails the next client an offer with accept and decline links. She sees the answer
  and marks it booked. Nothing is booked until she says yes.
- Email to the sitter on a new request and on an answer.
- The "always in" items from section 2.

**Cut, and why:**

| Cut | Why |
|---|---|
| Automatic cascade when an offer goes unanswered | Unattended email to third parties is the riskiest part to get wrong in a first version. The app shows "no answer by 8 PM: offer the next?" and she taps. The page headline says "automatically", so the copy changes to match. |
| Addresses, keys, door and alarm codes | Never list. The note field says so, and the privacy page says so. |
| Sync or import with Time To Pet, Precise Petcare | Someone else's API; the brief's legal flag. Double entry is what the test measures. |
| Text messages, payments, deposits, staff accounts, per-staff limits, client accounts | Not needed for the one job. Clients use emailed links only. |

**If the build runs late, the cut line is the public request page:** the sitter types requests in herself and copies
an offer message to send from her own phone. That version stores almost no third-party data and sends no email to
clients, but it also saves her much less time, so it is a fallback, not the plan.

**Data model** (every table carries `business_id`, and a business belongs to one user):

| Table | Columns |
|---|---|
| `business` | `id`, `owner_id` (unique), `name`, `slug` (unique), `timezone` |
| `period` | `id`, `business_id`, `name`, `starts_on`, `ends_on`, `daily_limit`, `open` |
| `day` | `period_id`, `date`, `limit`, `taken` |
| `client` | `id`, `business_id`, `name`, `email`, `is_regular` |
| `request` | `id`, `period_id`, `client_id`, `starts_on`, `ends_on`, `note`, `status` (unconfirmed, waiting, offered, accepted, declined, booked, withdrawn), `manual_rank`, `confirmed_at`, timestamps |
| `offer` | `id`, `request_id`, `token_hash`, `sent_at`, `respond_by`, `responded_at`, `response` |
| `feedback` | `id`, `user_id`, `body`, `created_at` |

Requests and clients are deleted 30 days after a period ends, by default, and the privacy page says so.

**Build estimate:**

| Session | Work | Review level |
|---|---|---|
| P1 | Tables, periods and day limits, the sitter's waitlist page, ordering, manual moves, tests | High |
| P2 | Public request page, confirmation, offers and their links, emails, rate limits | High (public input, sends email) |
| P3 | The "always in" items (from the template kit if it has landed), landing page copy, retention | High |
| Review | As for Tallybin | — |

Shared files as for Tallybin; P1 merges first, then P2, then P3. **Three to four build days and one review day** at
full speed; over the holidays, plan on two weeks.

**What Zach must do:**

1. Decide: build this cut-down version, or keep the landing page.
2. Pick a name after his USPTO search; set the prediction and pass mark; approve the rewritten envelope.
3. Create the repo from the template; create the preview database and Turnstile widget; set the secrets; add the
   `main` ruleset and run the repo settings check; deploy; create his admin account; smoke test.
4. Use it himself: set a period, submit a request as a client from another address, send himself an offer.
5. Redeploy after fixes.

About 4 hours before the first send.

### Can both be ready before outreach?

- **Tallybin: yes.** Live Thu Dec 17, first six notes Fri Dec 18, if Zach decides on Dec 14 and the postal address
  exists. If either slips, send nothing in the Dec 19 – Jan 2 dead zone and start on Jan 5.
- **Pet sitters: yes for Jan 5, with slack.** Three weeks for about a week of work, at half speed. The holiday itself
  is missed either way: the Dec 10–18 window in the test plan is gone, and the plan already falls back to Jan 5 with
  the look-back question. A first version adds a second reason to write in January: PSI's survey says sitters start
  taking holiday requests months ahead, so spring-break and summer requests are arriving.
- **Both at once is the squeeze.** From Jan 5 Zach would be sending about 31 Tallybin notes and 40 pet-sitter notes,
  and supporting two live apps. Section 6 staggers them.

## 4. How outreach changes

### The ask

| | Landing page | Working app |
|---|---|---|
| First note | The question, "it isn't built yet", a mockup, a page screenshot, no link | The question, "I built a small tool for this", **one real screenshot**, no link |
| The yes | "Reply and I'll send you the page" | "Reply and I'll send you a link to try it. It's free while it's new." |
| What a replier gets | A page with a form | An invite link, a two-minute start, sample data to poke at |

- **Keep "no link in the first note"** and the question first. Both are lessons the lab already paid for, and an
  answer to the question is still evidence from people who never try the app.
- **Stay plain about what it is:** new, small, built by one person, free during early access. Drop "it isn't built
  yet"; don't swap it for anything grander.
- **Price:** say "free while it's new" in the note. Whether the page still shows the planned price is Zach's call;
  Counterlot removed its price for early access (2026-12-07).
- **The pet-sitter envelope must be rewritten and approved again.** Its templates are word for word and say "It
  isn't built yet"; its attachment is the mockup. The six Tallybin drafts in Gmail need the same rewrite.

### Onboarding

- **Invite link, self-serve.** Counterlot's way (Zach runs `shop:create` for each shop) costs him a server command per
  replier. A sign-up link that carries an invite code lets a replier start in two minutes with no action from Zach.
  Public sign-up without the code stays off.
- **The 15-character password minimum is real friction on a phone in a store aisle.** A one-time sign-in link by
  email would remove it. That is an auth change to the template and Zach's decision; not needed for the first two.
- **First screen has sample data** and one obvious action. The mockups become the seed data.

### Real customer data

The moment a replier signs in, the lab holds a stranger's business records. Before any note links to a working app:

- **Collect less.** Tallybin: client nicknames, no receipt photos, card labels capped at four digits. Pet sitters:
  client name and email only, no addresses or codes, deleted 30 days after the period ends.
- **The privacy page lists exactly what is stored and why,** as Counterlot's does, and the promise is kept in code:
  export and delete are buttons, not emails to Zach.
- **Nobody reads customers' rows.** The admin page shows counts. Sessions don't query a live database for content;
  a bug that needs a row looked at is Zach's call each time.
- **Teardown has notice.** If a test fails: 30 days' notice by email, the export still works, then deletion. The
  planned 30-day teardown of dead apps needs this written into it.
- **Email sent for a customer** (pet sitters): only on the sitter's tap, naming her business, to someone who asked her
  for a booking. No marketing, nothing from the lab in it.
- **Environment:** the apps run as the preview environment with `noindex`. I'd keep that for early access and move to
  production only at a build decision, but giving real people accounts is a launch of a kind, and launch approval is
  Zach's: he should say so explicitly per app.
- The security review running beside this one covers the controls; this plan only says which of them must exist
  before the first invite.

### Support load

- Bug reports and "how do I" replies come to Zach; replies stay human-answered until O2's gate. Estimate 10–20
  minutes a day while a test is live.
- A session can fix a bug in an hour, but each fix is a deploy by Zach. Batch fixes: one redeploy a day at most.
- The feedback box and the error alerts (Counterlot has both patterns) should tell him before a user does.

### What "pass" means, and each test's pass mark

A pass moves from "said yes" to "used it". Predictions already set are never edited: Tallybin's stays in its plan,
recorded as the landing-page prediction that wasn't run, as Counterlot's ad prediction was. Zach sets new ones before
any note goes out. Proposals:

| Test | Pass mark today | Proposed with a working app |
|---|---|---|
| Counterlot | At least 1 shop runs a real drawing | No change: it is already a use measure. |
| Tallybin | At least 3 sign-ups **and** at least 2 replies describe the problem as their own | **Pass:** at least 2 organizers start an account, at least 1 logs purchases for a client on two different days, **and** at least 2 replies describe the problem as their own. **Drop:** no account and no reply calls it a problem. Between: read the replies, Zach decides. |
| Pet sitters | Proposed, not set: same shape as Tallybin's | **Pass:** at least 2 sitters set up a period and a request page, at least 1 receives a request from a real client, **and** at least 2 replies describe the problem as their own. **Drop:** no account and no reply calls it a problem. Read separately: how many say they'd only want it inside their main tool. |

- **Counted from the admin page's numbers,** not by reading rows: accounts started, days active, purchases or
  requests per account. Sample data is flagged so it doesn't count.
- **Expect small numbers.** Of 30 contacted, the plans predict about 6 replies. If half try the app, that's 3
  accounts and perhaps 1 real user. A pass mark above that is a wish.
- **The reading window is longer.** Use needs a shopping session or a booking season to happen. Tallybin: read 21
  days after the last first note, not 14. Pet sitters: the first read (about Feb 2) can show setup and a first
  request; whether it survives a real rush can't be known before Easter. Say that in the result.
- **`metrics.md`** would need "accounts started" and "used it" beside sign-up rate, and "days from idea to live"
  would start at the test go-ahead, since that is now the build decision.

## 5. How the factory changes

### Stage order and gates

| # | Today | Proposed |
|---|---|---|
| 5 | Test prep: plan, list, mockup | Test prep: plan, list, **first-version scope against the four-part rule** (or "page" with the reason) |
| 6 | Landing page | **First version or landing page.** Zach's go-ahead here is a build decision for a first version. |
| 6a | Page check | Page check, plus an **early-access check**: Zach has used it; the privacy page matches the tables; export and delete work; admin shows counts only; the isolation test passes; alerts reach him |
| 7 | Outreach | Outreach, with the rewritten note and invite links to repliers |
| 8 | Read the result: build, hold or drop | Read the result on use: **keep and grow, hold, or drop with notice and teardown** |
| 9 | Build (Phase 2): MVP from the template | **Grow:** payments, production environment, brand, the cut list |
| 10 | Live and retire | Unchanged, with the teardown notice rule |

"Which ideas get built" stays Zach's, but it now happens at stage 6, for more ideas, with less evidence. The filter
that used to sit after the test has to sit before it: the four-part rule, and the critic's test bar.

### Does this pull Phase 2 before Gate 1?

Partly, and less than it looks.

- **What it doesn't pull forward:** builder agents, the builders workspace, automatic deploys, agents pressing go.
  Sessions build from a brief; Zach reviews and deploys. That is how Counterlot and both landing pages were made.
- **What `plan.md` already says:** Phase 1 is "1 test every 1–2 weeks (a landing page or a small first version)".
- **What it does contradict:** the 2026-12-06 decision that Counterlot was "an exception … not a new lab rule: most
  ideas are still tested with a page first", and Phase 2's "MVPs from the template; I approve ~1 in 20 ideas".

Options for Zach:

| Option | What changes | For | Against |
|---|---|---|---|
| **A. Keep the gate rule; first versions are Phase 1 test builds** (my recommendation) | Replace the 2026-12-06 "page first" line with the four-part rule. Gate 1 still holds back builder agents and automatic deploys. Phase 2 becomes "agents build what sessions build now, and winners grow". | Smallest change. No automation arrives early. Matches what the lab has done three times. | Phase 2's meaning shifts, and "1 in 20" no longer describes what Zach approves. |
| **B. Change the gate rule: start Phase 2 building now, in parallel with Phase 1** | Phase 2 work (builder agent drafts, deploy pipeline) may begin before Gate 1. | Builder agents could learn from these two builds. | Breaks "don't build automation for a later phase early" while Gate 1's question (can the critic pick?) is unanswered and the scout and critic haven't run. Spends Zach's hours on agents instead of outreach. |
| **C. Keep page-first as the rule; allow first versions case by case** | Nothing in the plan changes; Tallybin becomes a second exception. | No doc churn. | Two exceptions in three tests is a rule nobody wrote down. |

Whichever he picks, the change goes through `factory.md`'s own process: a PR to that file, a `decisions.md` entry,
and the number it should move. I'd name two: **share of repliers who use the app** (new) and **Zach's hours per
test** (expected to rise; watch that it stays under 9).

### What the template should add

Ordered by what the pet-sitter build would reuse. The first six are worth doing before P3; the rest wait for an app
that needs them.

| # | Addition | Source | Saves |
|---|---|---|---|
| 1 | Owner-scoped table helper and a generic isolation test (user B can't read or change user A's rows), alongside the auth-guards test | New | The riskiest bug in every first version, checked without judgment |
| 2 | Access mode: closed, invite or open, with an invite-code sign-up and a welcome email | Counterlot's shop welcome; `WAITLIST_ENABLED` pattern | Zach's command per replier |
| 3 | Account page: export my data, delete my account | CSV export exists | Makes the privacy promise true by default |
| 4 | Privacy and terms pages generated from one "what we store" list | Counterlot's terms and privacy wording | Copy drift between page and tables |
| 5 | Admin usage counts (accounts, active days, rows per table; no content) | Template admin page | The pass mark's instrument |
| 6 | Feedback box, early-access banner, sample data on first sign-in | New | Support minutes; a dead first screen |
| 7 | Cron job scaffold with failure alerts and a retention job | Counterlot `jobs`, `alerts`, `retention` | Reminders, expiry, deletion |
| 8 | Public page by slug with Turnstile, rate limit and email confirmation | Counterlot `d.$slug` | Any app whose buyer shares a link |
| 9 | Private file upload to R2 | Stubbed in `wrangler.jsonc` | Receipt photos, when wanted |
| 10 | A first-version brief checklist in the template's docs: the "always in" list and the never list | Section 2 | Briefs that forget export or delete |

Each is its own PR in `app-template`, through the template's orchestrator, with the drift report telling existing
apps what they lack.

## 6. A dated plan to Jan 5

Assumes Zach decides on Mon Dec 14, half speed from Dec 19, and at most two build sessions from this plan at once so
the three reviews and the Phase 1 pilots keep their room under the five-session limit. Every date slips a day for
each day a decision waits.

| Date | Sessions | Zach |
|---|---|---|
| **Mon Dec 14** | Main session writes the Tallybin briefs A and B | Decides: the rule (option A, B or C), Tallybin's cut list, hold the six drafts, new Tallybin prediction and pass mark. Postal address. (1 hour) |
| **Mon–Tue Dec 14–15** | Tallybin A, then B starts once A's tables merge | — |
| **Wed Dec 16** | B merges; review session; fixes. Note and form text rewritten for approval | Reviews the PRs and the new note (45 min) |
| **Thu Dec 17** | Fixes from Zach's list | Migrates, sets secrets, deploys, creates admin, uses the app on his phone (1.5 hours) |
| **Fri Dec 18** | Page check and pre-send check against the live app | Redeploys; sends the first six Columbus notes **only if** the app is live and checked. Otherwise all Tallybin sends move to Jan 5. Decides on the pet-sitter build; picks its name. (1.5 hours) |
| **Dec 19–20** | — | Creates the pet-sitter repo, database and Turnstile widget (45 min) |
| **Mon–Wed Dec 21–23** | Pet-sitter P1. In `app-template`: kit items 1–6 | Answers any Tallybin replies |
| **Dec 24–27** | Nothing scheduled | — |
| **Mon–Wed Dec 28–30** | Pet-sitter P2, then P3 on the kit | Sets the pet-sitter prediction and pass mark (20 min) |
| **Thu Dec 31** | Review session; fixes. Envelope and note rewritten for approval | — |
| **Sat–Sun Jan 2–3** | Fixes from Zach's list | Deploys, uses it as sitter and as client, approves the envelope (2 hours) |
| **Mon Jan 4** | Page check, early-access check, pre-send check | Redeploys |
| **Tue Jan 5** | — | Pet-sitter sends start: 5 a day in the warm-up week. Tallybin follow-ups for the Dec 18 six. |
| **Mon Jan 11 on** | — | Remaining Tallybin notes (about 31), a week behind the pet-sitter start, so the two don't land on the same days |

**Zach's hours:** about 5 in the week of Dec 14, about 1 a week over the holidays, about 3 on Jan 2–4, then sending.

**If something has to give:**

1. Pet-sitter P2 runs late → ship the fallback (sitter-typed requests, no public page) or send the landing-page
   version on Jan 5 as already planned, and invite repliers to the app when it's ready.
2. Tallybin isn't live by Dec 18 → no December sends; nothing is lost but a week of replies.
3. Zach has no holiday hours → Tallybin only; pet sitters stay a landing-page test under the existing envelope.

## Decisions for Zach

1. First versions by the four-part rule, for every test, or not at all?
2. Gate rule: option A, B or C.
3. Tallybin: build now; receipt photos in or out; hold the six drafts or send them as they are.
4. Pet sitters: build the cut-down version, or keep the landing page for Jan 5.
5. New predictions and pass marks for each test that gets a first version.
6. Whether giving repliers accounts counts as a launch that needs his approval per app, and whether early access
   stays on the preview environment.
7. Which template additions to build before the pet-sitter app.

## What this review didn't check

- Whether Resend's free tier and the Workers Free Cron Trigger limit hold for three or four live apps: both are from
  memory of the plans' pages, not read for this review.
- Which secrets Tallybin's preview already has (sessions don't read them).
- Counterlot's follow-up results, due Dec 14.
- The other three reviews' findings (security, outreach, weak points): none had left notes when this was written.

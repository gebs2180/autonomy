# Zach's queue

Everything that waits on Zach, on one page: each live ask, what it unblocks and where its detail lives. The main
session keeps it. When Zach answers, the answer goes in `decisions.md` (or the doc that holds the detail) and the row
moves to [Closed](#closed). Other docs point here instead of keeping their own "waiting on Zach" lists.

Last updated 2026-12-28, after the [state review](reviews/2026-12-28-state-review.md); last full pass 2026-12-21. Row
letters follow the [cleanup review](reviews/2026-12-14-cleanup.md).

**Zach's time:** one 30-minute sitting a week (Sunday), with only what the rules keep his. Everything reversible that
involves no money, accounts, domains, legal, which ideas get built or launch is the main session's call ([Delegated](#delegated-to-the-main-session)).

The private security report lives in `~/projects/autoshed-private`, outside the repo; rows that point there have no
link.

## This sitting

What has a date, soonest first. Everything else below can wait.

| By | Ask | Time | Row |
|---|---|---|---|
| **Now** | Form 1583: **approved** by Mon Dec 28, not just sent in, for the Dec 29 sends | as A1 says | A1 |
| **Daily to Dec 28** | Two or three real email conversations from the new mailbox, to warm it up | 5 min a day | A5 |
| **Mon Dec 28** | Say whether the Gmail-only inbox test is enough for the first sends; the envelope asks for four mailboxes | 1 min | A5 |
| **Mon Dec 28** | A trial of the evening checker | 20 min | A5 |
| **Tue Dec 29** | Deploy the reply Worker from `main`, before replies arrive | 5 min | A9 |
| **Before the first reply** | Approve the sales kit's reply wordings | 10 min | A10 |
| **Sun Jan 3** | Sentry and an uptime alert, the restore drill, the first database export | as the rows say | G2, G5, G6 |
| **Once A1 is approved** | Stripe live mode and Managed Payments | 60 min | D13 |
| **Mon Jan 4** | Choose how many first notes go out a day: 15 with sending until noon, or about 10 | 5 min | A11 |
| **Mon Jan 4** | The private security items, before the first invite link goes out | 17 min | B16 |
| **Tue Jan 5** | Bowerkeep: say whether notes after the first 30 go out from Wed Jan 6, given the Gmail policy risk (`decisions.md`, 2026-12-24) | 5 min | A2 |
| **Fri Jan 8** | If Stripe hasn't approved Managed Payments: choose whether to [switch to an ordinary link](revenue/managed-payments-refused.md) | 10 min | D13 |
| **Fri Jan 8** | Bowerkeep: approve the new privacy wording. Recording a payment and showing the $99 offer in the app both need it | 10 min | D13 |
| **Sun Jan 10** | Bowerkeep: confirm the launch and whether the app shows the offer, make the $99 Payment Link, and update your copy of the code ([runbook](revenue/january-runbook.md#the-steps), steps 8–10) | 30 min | D13 |
| **Sun Jan 10** | Approve the kit's founding-year messages, and say what happens if nobody has paid by Feb 1 | 15 min | A10, D17 |
| **Tue Jan 26** | Pet sitters: approve the envelope, with its first note's Christmas line reworded | 20 min | C4 |
| **Sun Jan 31, night** | Deactivate the $99 Payment Link | 2 min | D13 |

## A. Sends to buyers

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| A1 | Finish USPS Form 1583 for the postal mailbox (bought 2026-12-18; iPostal1, Columbus, $9.99 a month; address in `autoshed-private/outreach-postal-address.md`). Needs a second ID with the home address: vehicle registration, car insurance policy, voter registration card, or lease. The online notary is done (2026-12-27); iPostal1 is reviewing the form and had not approved it as of 2026-12-28. **If it's late, the first sends wait** (N7, Zach, 2026-12-21): no note goes without the address, and each test's seed test (checklist step 10, with its real first note) follows A1 before its first batch; the later dates are in the [send schedule](tests/schedule.md#if-the-start-is-later). | The first send by any test: the footer address isn't valid until the form is approved | [USPS ID list](https://faq.usps.com/articles/FAQ/Acceptable-Form-of-Identification) |
| A2 | Bowerkeep (was Tallybin): the evening before each sending day, lay out the notes with the [evening checker](tests/evening-batch.md) and schedule them in Gmail. Waits on A1. Don't send the six old Columbus drafts in Gmail: they carry the December note. | Bowerkeep's result; Gate 1 | [Test plan](tests/2026-12-organizer-ledger-test-plan.md), [pre-send check](tests/2026-12-tallybin-validation.md) |
| A5 | Before the first send: warm up the Workspace mailbox, run the [seed test](tests/outreach-o1-setup-checklist.md#10-seed-test-four-mailboxes), then [try the evening checker](tests/evening-batch.md#trial-before-the-first-real-batch) on his own addresses. Nothing is connected to the mailbox: Google bars cold notes through the Gmail API, drafts included (`decisions.md`, 2026-12-24). The inbox test passed on 2026-12-27 in Gmail only; Outlook, Yahoo and iCloud weren't tried. | The first send | [Evening checker](tests/evening-batch.md) |
| A9 | Deploy the reply Worker: its code on `main` is newer than the live version (Dec 22). The main session sends the commands. | New opt-out wordings, and answers typed under the quoted note, are read | [State review](reviews/2026-12-28-state-review.md), O1 |
| A10 | Approve the private sales kit's wordings: the replies before the first one is answered, the founding-year messages by Jan 10 | Replies and offers go out in words you've approved | `autoshed-private`, sales kit; [state review](reviews/2026-12-28-state-review.md), M1 |
| A11 | The evening checker fits 10 or 11 first notes between 9 and 11 AM, but the [schedule](tests/schedule.md) counts on 15. Either send first notes until noon at the same spacing (recommended), or keep the hours and re-lay the dates | About 23 more organizers reached by Jan 14; the first read stays Jan 29 | [State review](reviews/2026-12-28-state-review.md), P1 |

## B. Accounts, servers and settings

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| B4 | Fence session permissions, and the rest of the security report's top five | Safe agent runs | Security report (its own list, not repeated here) |
| B15 | Create a YouTube brand channel named Autoshed (a brand account, not the personal channel), for one demo video per app. Not needed before the first sends; Bowerkeep's video goes up in January, and the Autoshed video is ready. | The per-app demo videos on YouTube | `decisions.md`, 2026-12-21, "Standalone app brands" |
| B14 | Remove the unused `app-template` federation rule (Terraform apply). Low. | Smaller blast radius | [`infra/anthropic/README.md`](../infra/anthropic/README.md); [design review](reviews/2026-12-07-design-review.md) A2 |
| B16 | Security items for Zach, about 17 minutes, before the first invite link; the main session prepares the PRs and settings lines | Safer merges and tokens | `autoshed-private`, state review private report, 2026-12-28 (replaces 2026-12-21's) |

## C. The live tests

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| C4 | Pet sitters: **Sitslot** (Zach, 2026-12-21) is live at `sitslot.autoshed.app` and its USPTO search is clear. **Next:** approve the envelope before its [start](tests/schedule.md#windows-and-read-dates), after all of Bowerkeep's first notes (Zach, 2026-12-23). It is the only scheduled test the critic marked "test", which Gate 1 needs. | The pet-sitter test; Gate 1 | [Test plan](tests/2026-12-petsitter-waitlist-test-plan.md#before-anything-is-sent) |
| C10 | Counterlot: a release in the test window; which entity signs shop terms; was the design gate checked. **Parked** until a shop says yes. Before Counterlot's sign-up or checkout is turned on, a session re-bases its shared files on the template: it lacks the template's owner-scoped queries, refund matching and account-deletion check (state review 2026-12-19, A1; main session's work, no ask). | Reading Counterlot's result | [Design review](reviews/2026-12-07-design-review.md), open questions 2, 3 and 11 |
| C13 | Tallybin: show a credit when an invoiced purchase is later marked returned (today it shows nothing owed and no credit). Do it once a real user hits it; a session's work, no ask. | Correct balances for returns after invoicing | `decisions.md`, 2026-12-20, "Tallybin ledger edge cases" |
| C19 | Cleaners' condition record: the USPTO trademark search on **Beforecard** (Classes 9 and 42), plus the App Store and Google Play by name; send back the result to record in the test plan | Launch of `beforecard.autoshed.app` (the legal gate) | [Test plan, Name ideas](tests/2026-12-cleaners-condition-record-test-plan.md#name-ideas) |

## D. How the lab works

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| D13 | First revenue: all eight answered 2026-12-19 (`decisions.md`; the accountant hour is skipped for now). Next for Zach: follow the [January runbook](revenue/january-runbook.md). The terms were approved 2026-12-23; next is Stripe live mode and Managed Payments as soon as A1 is approved, and the Payment Link. | A first paying customer before Mon Feb 1 (Zach's goal, 2026-12-23) | [Runbook](revenue/january-runbook.md); [first-revenue plan](research/2027-01-first-revenue-plan.md) |
| D14 | Founding members: the command that records a payment exists (tallybin PR 45), and you run it for each payment ([runbook](revenue/january-runbook.md#when-someone-pays)). Still to build before the paywall, by a session: the access check, each year's start and end, and the emails the terms promise. | Founding members keep access once a paywall arrives | [Payment Link settings, "The gap"](revenue/payment-link-settings.md#the-gap) |
| D15 | **Parked** (Zach, 2026-12-20): sell `app-template` as an agent-ready starter for developers (rules files, deny rules, tests agents keep green, deploy checks). Raised after comparing Autoshed with Shipper, a hosted AI app builder. Revisit after Gate 1: a research pass on starter-kit prices, agent-ready competitors and what a stranger would need, then a demand test only if it earns one. | A second revenue line that reuses the template | Main session notes, 2026-12-20 |
| D16 | After Gate 1: give the critic a revenue floor from the 2x-cost aim (an app's likely revenue at least double its build and running cost) and calibrate it. The scout and critic stay as they are until Gate 1. A session's work; Zach approves the rubric change | Ideas that can't pay for themselves dropped before a test | `plan.md`, "Aim"; weak points 9 |
| D17 | One entry, drafted by the main session: what happens if nobody has paid by Feb 1, and whether the hold on new apps covers the cleaners' page | Feb 1 isn't decided on the day; Gate 1 needs that page | [State review](reviews/2026-12-28-state-review.md), M2 and P3 |
| D10 | Correct the weekly hours figure the main session drafts from session times (Zach, 2026-12-21) | Knowing whether 8 hours a week holds | Design review S5; weak points 5 and 8 |

## E. Phase 1 agents

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| E4 | Hand-score five more briefs (30 minutes) | A calibration set with more than one non-drop | Weak points 6 |
| E6 | Apply the agent Terraform after each merged prompt or model change. Nothing is waiting now. | Agents that match the repo | [`infra/anthropic/README.md`](../infra/anthropic/README.md), "Later prompt changes" |

## G. Live-app operations

| # | Ask | Unblocks | Detail |
|---|---|---|---|
| G2 | Sentry: shared or separate account; a project and DSN per app (`wrangler secret put SENTRY_DSN --env preview`); an alert to his phone; name Sentry as a processor in each app's privacy note first (his legal call). The wiring is merged and off until a DSN is set. | Knowing an app is down | Each app's `docs/ops/monitoring.md` |
| G5 | Restore drill on the template's database (30 minutes), from app-template `docs/ops/runbook.md`, "Restore drill"; send back the date and minutes | Holding a stranger's records | App-template runbook |
| G6 | Run the first database export, once the main session has set where exports live and for how long (Zach, 2026-12-21) | The deletion promise | Operations review |
| G9 | Smaller operations calls: the teardown notice rule, which the landing pages will now state up front (`decisions.md`, 2026-12-21, "Standalone app brands"). The main session recommends at least 30 days' notice and a full data export before any app with users is retired; Bowerkeep's approved terms already promise 30 days (2026-12-23). (The cap of two apps and the health check were decided by the main session, 2026-12-18; the CI deploy token is done, see G13 in Closed.) | The operations kit's scope | Operations review 3, 7 and 9 |

The operations review's 12 dashboard checks and its runbook are steps inside G2–G6, not separate asks.

## Delegated to the main session

Zach, 2026-12-18 (`decisions.md`): the main session decides these itself, records each call in `decisions.md`, and lists
them in the weekly summary; Zach can overturn any of them.

| # | Item | Main session's call |
|---|---|---|
| C5, C11 (part) | The edge rows in both lists (out-of-area, likely-dead, `not taking clients`, rows 11 and 33, the paused one), applied by the lists' own rules. Since 2026-12-21 each list as a whole and its openers too (Zach). | Before each test's first sends ([schedule](tests/schedule.md)) |
| G6 (part) | Where database exports live and how long they're kept (Zach, 2026-12-21). Running them, and any promise to users, stays Zach's. | To decide before the first export |
| D10 (part) | Drafting the weekly hours from session times (Zach, 2026-12-21) | From the next weekly summary |

## Closed

Closed and dropped rows, and delegated items already decided, are in
[the archive](archive/zach-queue-closed-2026-12.md), so nobody asks again. New ones go there too.

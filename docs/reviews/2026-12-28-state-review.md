# State review, 2026-12-28

Run by following the `/state-review` skill file on Claude Fable (`claude-fable-5-2`, as the session reports it), no
focus. It was started from the Autonomy main session at Zach's request, not typed as a command, so the skill's tool
limits were kept by hand. The session began on Opus 5.6, read only the skill, the last review and file listings there,
and was switched to Fable before step 1. The five reviewers were subagents started with `model: fable`. Read-only: the
only files written are this report and a private one outside the repo. Previous state review:
[2026-12-21](2026-12-21-state-review.md).

**Read:** `autonomy` at `f627a84`, `app-template` at `ddabd49`, `tallybin` at `a67013e`, `counterlot` at `825a143`,
`sitslot` at `98c43c6` (fresh clones of the apps; all five unchanged between 05:48 and 18:21 UTC); docs, workflows,
rulesets, repo settings, open and merged PRs and Actions runs of all five; `live-health` runs since Dec 16; the live
hosts' health check (24 of 24 PASS at 05:47 and again at 18:21 UTC); the drift report; the last private security report
and private state review. **Not read:** Zach's mailbox and calendar; whether Form 1583 is approved; whether the Monday
steps were done; the Anthropic, Cloudflare, Stripe, Resend and Sentry dashboards, billing, and anything behind a
sign-in; which version of each hand-deployed Worker is live; Terraform state. No test suite was run. One combined
gather command was refused by the permission check and rerun as smaller read-only ones. Two read-only git commands
were run in the private folder before the skill's "don't run git there" line was reread; nothing there changed.

## Summary

| Dimension | Score (1–5) | Last time | Why, in one line |
|---|---|---|---|
| Architecture | 3 | 3 | Sound and nothing built ahead of its gate, but the shared mail Worker carries no app with users, and grouped dependency updates fail in all four app repos |
| Security | 4 | 4 | No secret or path to another owner's data found, and the worst Dec 22 items are fixed and live; includes 4 private findings, 3 of them unmoved for a week |
| Operations | 3 | 3 | Everything live is up and matches `main`, but the reply Worker is behind `main` the day before first sends, and outage alerts and backups still have no dates |
| Progress | 2 | 2 | No contact since Dec 7; tomorrow's start rests on two unrecorded facts, and the checker can't send the 15 notes a day the dates assume |
| Process overhead | 3 | 3 | The queue's top is dated now, but the weekly row and summary were skipped and docs grew another 45% |
| Monetization readiness | 3 | 3 | Every step from note to recorded payment exists; one payment by Feb 1 is about even odds on the plan's own rates |
| Improvements | — | — | 2 suggestions |

**Top 5 actions, by value per Zach-minute**

| # | Action | Owner | Zach's minutes | Unlocks |
|---|---|---|---|---|
| 1 | Before tonight's batch: confirm Form 1583 is approved and that a Gmail-only inbox test is accepted, and have both recorded (P2) | Zach; main session records | about 2 (15 if he tests the other three mailboxes) | Tomorrow's notes go out lawful and tested, or are moved on purpose |
| 2 | Deploy the reply Worker from `main` before the first replies, by Tue Dec 29 evening (O1) | Zach | about 5 | Opt-outs and typed answers are read by the code that was fixed for them |
| 3 | Move Bowerkeep to the shared mail Worker before the Jan 4 invite links (A1, and private finding S1) | main session | 0 (about 2 later, to delete the old key) | A refused email key can't go unseen when invitees confirm their address |
| 4 | Choose how the first notes reach 15 a day, or re-lay the dates at about 10, before Mon Jan 4 (P1) | Zach; main session prepares both | about 5 | About 23 more organizers reached before the $99 cutoff; the first-30 read stays Jan 29 |
| 5 | Approve the sales kit's reply wordings before the first reply is answered, and its offer messages by Sun Jan 10 (M1) | Zach | about 15 | Replies get an approved answer; the day-7 offer can be sent, not only shown |

One more ask of Zach sits outside the top 5: one entry, about 10 minutes at the Jan 10 sitting, saying what happens if
no payment comes by Feb 1 and whether the hold on new apps covers the cleaners' page (M2, P3). That makes five asks in
all. Existing rows gain dates only: B16 with private findings S2 to S4 (before the first invite code), Sentry and an
uptime monitor (G2), the restore drill (G5) and the first export (G6), all by Sun Jan 3. Three main-session actions end
in a small step of his that isn't counted above: deleting Bowerkeep's old key (2 minutes, A1), four labels (4, A3) and
Sitslot's token (10, A2).

**Since the last state review:**

- Done from its top 5: the queue opens with a dated "This sitting"; the reply Worker was deployed on Dec 21 and 22 (it
  is behind again, O1); the name search was done, then the app was renamed Bowerkeep and searched again; all four rule
  changes were approved on Dec 21.
- Not done: its three private findings (queue B16), untouched for seven days.
- Better: one home for send dates (`docs/tests/schedule.md`); Sitslot is live; the terms are approved and live; the
  founding offer, the payment command and a fallback if Stripe refuses all exist; an incident log has started.
- Unchanged: 0 contacts since Dec 7, 0 replies, 0 tests read, against 172 PRs merged in the five repos since Dec 21
  (`autonomy` 126, `tallybin` 18, `app-template` 13, `sitslot` 11, `counterlot` 4).
- Worse: docs outside the niche folder grew from 182,615 to 264,012 words (X3); no weekly row or summary was written
  for the week ending Dec 27 (X1).
- Moved by Zach: first sends to Tue Dec 29, a first payment before Mon Feb 1, the pet-sitter start to Jan 27.

## Findings

Ids are A (architecture), S (security), O (operations), P (progress), X (process), M (monetization) and I
(improvements). Paths are at the commits above; app paths are written `repo:path:line`.

### Architecture

**A1. Bowerkeep still sends email with its own Resend key, which nothing watches, six days after the shared mail
Worker went live.**

- **Evidence:** `tallybin:wrangler.jsonc:60,131,185` list `RESEND_API_KEY` and the file has no `services` block;
  `tallybin:app/lib/email.server.ts:38` posts straight to Resend. Only `app-template:wrangler.jsonc:147-150` binds
  `MAIL`; Sitslot and Counterlot hold their own keys too. The health check's "Resend accepts the apps' email key" line
  tests the shared Worker only (`docs/incidents.md:34-36`). Closed row B17 says "the main session moves the apps to it
  one at a time" (`docs/archive/zach-queue-closed-2026-12.md:15`); no row or decision carries the move.
- **Why it matters:** This is the Dec 21 incident, still possible. From Mon Jan 4 invitees must confirm their address
  by email. A refused key would mean no confirmation and no alert, with every check green, and a prospect would find
  it first.
- **Fix:** port [app-template#61](https://github.com/gebs2180/app-template/pull/61) to `tallybin` before Jan 4, with
  one checked sign-up, and lower `EMAIL_DAILY_ALERT_AT` from 80 to the template's 40 (the Worker caps each app at 50).
  Not on the morning of the first sends. Until then, rename the check so it doesn't read as covering the apps.
- **Owner and cost:** main session, 0 Zach-minutes; Zach about 2 afterwards to delete the old key

**A2. Sitslot's deploy job ends green with every step skipped, and the Terraform module meant to set up an app is
unused and out of date.**

- **Evidence:** Sitslot's latest `main` run ([52035464651](https://github.com/gebs2180/sitslot/actions/runs/52035464651)):
  `deploy preview` succeeded with checkout, migrations, deploy and smoke test all skipped, because its `preview`
  environment has no token. `infra/apps/` holds no app file. `infra/apps/modules/lab-app/variables.tf:48-51` and
  `scripts/check-repo.mjs:13` still list five required checks; the template, `tallybin` and `sitslot` require six.
  `docs/proposals/2026-12-22-one-command-app-setup.md` proposes a script in the module's place and has no decision.
- **Why it matters:** Sitslot's next code merge would leave live behind `main` under a green run; its health check only
  warns. Two unfinished ways to create an app sit side by side, and the cleaners' page is the next one.
- **Fix:** a queue row for Sitslot's token before its envelope is approved (Jan 26). Put the proposal to Zach as one
  choice, script or module, and delete or fix the other. One more detail is in the private report (S4).
- **Owner and cost:** main session; Zach about 10 Zach-minutes when the token is made

**A3. Grouped dependency updates fail in all four app repos on one Stripe line, every week.**

- **Evidence:** [app-template#66](https://github.com/gebs2180/app-template/pull/66),
  [tallybin#48](https://github.com/gebs2180/tallybin/pull/48),
  [counterlot#36](https://github.com/gebs2180/counterlot/pull/36) and
  [sitslot#16](https://github.com/gebs2180/sitslot/pull/16) are each blocked with auto-merge on, failing only
  `typecheck` (read 18:25 UTC). The logs of #66 and of the three PRs the others replaced today show
  `'"2026-11-18.endive"' is not assignable to type '"2026-12-16.endive"'`; the pin is
  `stripe.server.ts:12` and `dependabot.yml` has no entry for `stripe`. The Dec 21
  finding was worked around once by hand on Dec 22.
- **Why it matters:** The auto-merge built on Dec 21 has never merged a grouped PR. Twelve to sixteen updates a week,
  security ones included, wait for a session in four repos.
- **Fix:** give `stripe` its own Dependabot group in the template and the three apps, so the big group goes green and
  Stripe arrives alone. `.github/**` is an owner path, so each PR needs Zach's label.
- **Owner and cost:** main session; Zach about 4 Zach-minutes for four labels

### Security

Four private findings, S1 to S4, are in the private report with the status of every item from the last two private
reports. S2 to S4 are queue row B16 plus two small additions; S1 is closed by A1's fix and one more change. None is a
leaked secret. They are why the score isn't 5.

**S5. Twenty-four of the 26 open Dependabot alerts in each of `tallybin` and `autonomy` come from a local video tool.**

- **Evidence:** the alert lists read at 05:48 UTC: in `tallybin`, 22 `tar` and 3 `sharp` in `video/package-lock.json`;
  in `autonomy`, the same in `video-sketch/package-lock.json`; one `esbuild` alert each in shipped code, open since
  Dec 19. Neither `dependabot.yml` lists those folders. The tools run only on Zach's computer.
- **Why it matters:** A real alert on a deployed app would be one line among 26.
- **Fix:** bump both packages with an `overrides` block, or dismiss the 24 as not used in production, and add the
  folders to `dependabot.yml`.
- **Owner and cost:** main session, 0 Zach-minutes

Checked and fine: no secret in any tracked file or the history read; every action is pinned to a SHA; the Dec 22
sign-up and confirmation fixes are in all four apps and live; Bowerkeep's new payment command and offer card read only
the owner's rows; no prospect email, address or person's name was found in the five public repos.

### Operations

**O1. Two fixes to the reply Worker are merged with no recorded deploy and no ask, and first sends are tomorrow.**

- **Evidence:** the last deploy on record is A8, "Done 2026-12-22 (Zach), version `3220e612`"
  (`docs/archive/zach-queue-closed-2026-12.md:18`). Since then [autonomy#292](https://github.com/gebs2180/autonomy/pull/292)
  (Dec 24, the digest counts `follow_up_2`) and [autonomy#315](https://github.com/gebs2180/autonomy/pull/315) (Dec 28,
  whose commit message says "Reply Worker (needs a deploy)": more opt-out wordings, and an answer typed under the
  quoted note is read) changed `workers/outreach-replies/src`. No queue row or test doc asks for a deploy. The Worker
  has no address and reports no commit.
- **Why it matters:** An opt-out in a newly covered wording would be filed as a reply, missing the suppression list
  and the opt-out rate, which is a stop rule. The harm is bounded: the evening checker holds anyone who replied at all.
- **Fix:** a dated row: from `workers/outreach-replies` run `npm.cmd run deploy:production`, by Tue Dec 29 evening,
  after asking whether it is already done. Record the commit beside the version id.
- **Owner and cost:** Zach, about 5 Zach-minutes; the main session writes the row

**O2. An outage would still wait a median 5.6 hours, and up to 10, for an email, and Sentry has no date.**

- **Evidence:** 52 scheduled `live-health` runs since Dec 16: gaps of 2.7 h at least, 5.6 h in the middle, 10.0 h at
  most. `docs/guards.md:21` now says "about every 5 hours", but `docs/ops/runbook.md:22` in all four app repos and
  `.github/workflows/live-health.yml:11` still say every 30 minutes. Queue G2 has no date and isn't in "This sitting".
  `tallybin:docs/ops/monitoring.md:107-108` lists the uptime monitor and pager as not set up.
- **Why it matters:** From Jan 4 invited organizers use Bowerkeep, and from about Jan 11 they are asked for $99. A dead
  Worker in the evening could go unseen until morning.
- **Fix:** date G2 by Sun Jan 3, including one free uptime monitor on `https://bowerkeep.autoshed.app/healthz` with a
  phone alert. Correct the five stale lines.
- **Owner and cost:** Zach, about 15 Zach-minutes inside the existing row; main session the lines

**O3. Invitees' records arrive from Jan 4, but the restore drill may wait until Jan 10, the first export has no date
or place, and the data-request runbook is still wrong.**

- **Evidence:** `docs/revenue/january-runbook.md:19` allows the drill "any day before step 8" (Sun Jan 10);
  `docs/tests/schedule.md:30` sends invite links from Mon Jan 4. Queue G5 and G6 are undated, and where exports live,
  delegated on Dec 21, isn't decided. `tallybin:docs/ops/runbook.md:236` exports five tables and omits `client`, `card`,
  `client_purchase`, `feedback`, `user_activity` and `invite`; `:207-208,231` still say the app has no export button
  and that sign-up is off. Time Travel reaches back 7 days.
- **Why it matters:** The first loss of an organizer's client list would be the first restore anyone has tried, and a
  data request answered from the runbook would leave out the ledger.
- **Fix:** put G5 and the first export in "This sitting" by Sun Jan 3; record where exports live; fix the runbook to
  point at the in-app export and cover the six tables. This was O2 and O3 of the last review.
- **Owner and cost:** Zach, 30 and 5 Zach-minutes (existing rows); main session the rest

### Progress

Phase 1. Gate 1 needs three tests read; the earliest date is about Mon Apr 19 (`docs/tests/schedule.md:29`).

**P1. The evening checker lays out about 10 first notes a day, not the 15 the schedule counts on.**

- **Evidence:** `scripts/evening-batch.mjs:39-43,86-93` spaces first notes at least 10 minutes apart between 9 and
  11 AM, so 13 is the most that could fit. Calling its own `slots()` 100,000 times for 15 notes gave 10 or 11 in 98%
  of runs and never more than 12. `docs/tests/evening-batch.md:95-96` says "About 9 to 11 first notes fit".
  `docs/tests/schedule.md:97-99,103-104` plans 15 on Jan 5, 6, 7, 13 and 14, with "first 30 by Tue Jan 5" and "about
  100 organizers" by Jan 14. Line 37 of the script allows no first note from Jan 6 without a new yes. The real batch
  wasn't run.
- **Why it matters:** After 15 notes this week, Jan 5 yields 10 or 11, so the pass-mark 30 isn't complete until Jan 6,
  a day the checker blocks, and the first read moves from Jan 29 to about Feb 2. By Jan 14 about 77 organizers are
  reached, not 100; Jan 14 is the last first-note day whose invite lands before the Jan 24 cutoff for the $99 offer.
- **Fix:** choose one and put it in `schedule.md`: widen the first-note hours or tighten the gap so 15 fit, or re-lay
  the dates at about 10 a day. Either way, make the checker's first-30 guard a count, not a date, and word the Jan 5
  ask (queue A2) to cover it.
- **Owner and cost:** Zach, about 5 Zach-minutes for one yes before Mon Jan 4; the main session prepares both

**P2. Tomorrow's sends rest on two things nobody has recorded.**

- **Evidence:** queue A1's latest status is "Zach plans to finish it within days (2026-12-23)"; nothing in the repo or
  the private folder records Form 1583 as approved. The checker tests only that the address is well formed
  (`scripts/evening-batch.mjs:146-147`). Its other gate, `seed_test_passed`, is set to 2026-12-27 in the private
  settings, and the private folder's history records that test as Gmail only. The envelope asks for four mailboxes,
  with the approved address in the footer, "or no batch goes" (`docs/tests/2026-12-organizer-ledger-envelope.md:78-88`).
  No decision accepts a one-mailbox test. Queue A5 still lists the seed test as due Dec 28.
- **Why it matters:** The seed test exists to catch spam-foldering at Outlook, Yahoo and iCloud before 117 organizers
  hear from a new mailbox. The address rule (N7) is the legal guard on every note. Both now rest on memory.
- **Fix:** before the Monday-evening batch, the main session asks Zach both questions and records the answers: A1's
  approval date in the queue, and in `decisions.md` either "Gmail-only accepted" or the other three results.
- **Owner and cost:** Zach, about 2 Zach-minutes (15 if he runs the other three mailboxes); the main session records

**P3. `plan.md` no longer describes what the lab is doing, and the hold on new apps was never recorded as a decision.**

- **Evidence:** `docs/plan.md:7,13,20` is still "a 12-week plan, starting Fri 2026-12-04" with "1 test every 1–2
  weeks" and "expand to new niches quickly", and doesn't mention Feb 1. `docs/decisions.md:23-26` says "The hold on new
  Autoshed apps stays until someone pays or Zach lifts it"; no earlier entry creates that hold. The third Gate 1 test
  needs a new repo, a deploy and a name search before Feb 24 (queue C19, no date).
- **Why it matters:** Sessions plan from `plan.md`. Nobody can tell whether the hold covers the cleaners' page, and
  without that page Gate 1 can't be reached.
- **Fix:** one decisions entry stating the hold and its scope, then a short edit to `plan.md`: the Feb 1 goal, Gate 1
  "about Apr 19 at the earliest", the 12-week line removed.
- **Owner and cost:** Zach, about 5 Zach-minutes (shared with M2's entry); the main session drafts

### Process overhead

**X1. The weekly row and summary were skipped for the week ending Dec 27, and the cost log is as the last review left
it.**

- **Evidence:** `docs/metrics.md:47-49` has one weekly row, for Dec 20; the file last changed on Dec 23. No weekly
  summary exists, though the delegation rule has the main session list its calls in one so Zach can overturn them.
  `decisions.md` holds 16 main-session calls dated Dec 21 to 28. The last review's X3 isn't fixed: no row for critic
  run 50348321861, none for `cal3`, no time zone named. Zach's hours (queue D10) have never been logged.
- **Why it matters:** The delegation works because Zach sees the calls each week. From tomorrow this row is also where
  contacts and replies are counted.
- **Fix:** write the Dec 27 row now with a short list of that week's main-session calls, and add the missing runs.
- **Owner and cost:** main session; Zach about 2 Zach-minutes to correct the hours

**X2. "This sitting" misses dated asks, and one is due tomorrow by a doc the schedule contradicts.**

- **Evidence:** `docs/tests/2026-12-petsitter-waitlist-test-plan.md:131-132,336-337` still dates Zach's two
  warm-channel notes "Dec 29 to 30" and "same week", with drafts unapproved; the cold notes they were to precede now
  start Jan 27, and `schedule.md` ("the only home for the outreach dates") doesn't mention them. Also missing from
  `docs/zach-queue.md:20-32`: the organizer podcast host's note on Jan 4, the restore drill, and any line for the
  sending evenings. Six rows ask nothing of Zach now (C10, C13, D14, D15, D16, E6). The page still says "one
  30-minute sitting a week" and carries about 2.5 hours by Jan 10.
- **Why it matters:** Zach works from the top of this page. Tomorrow he either sends two unapproved notes four weeks
  early or skips them, and nobody decided which.
- **Fix:** move the warm-channel dates into `schedule.md` (the week of Jan 25 fits); add the missing lines and one
  "each sending eve, about N minutes" line; move the six rows under "Not now"; correct the 30-minute line.
- **Owner and cost:** main session, 0 Zach-minutes

**X3. Docs outside the niche folder grew 45% in a week, mostly research and reviews nothing can act on while new apps
are on hold.**

- **Evidence:** `.md` words under `docs/`, niche folder excluded, counted the same way as last time: 182,615 on Dec 21,
  264,012 now. Research went from 43,237 to 89,093 and reviews from 43,064 to 64,069; the live top-level docs and
  `tests/` got slightly smaller. By title, 35 of the 126 `autonomy` PRs (28%) served the Dec 29 sends or the Feb 1
  goal, and about half on a generous reading; 9 were video and about 20 were niche and revenue research.
  `docs/decisions.md:26-27` records the hold and "no idea passed". The four comparison docs the last review asked to
  archive are still in `docs/research/`.
- **Why it matters:** Session quota and the main session's reading time go to work with no consumer until someone pays.
- **Fix:** until the first-30 read, start no research or video session that doesn't serve Bowerkeep's sends, replies
  or payment. Archive the four comparison docs.
- **Owner and cost:** main session, 0 Zach-minutes

**X4. The reviews index is stale, and five questions for Zach exist only inside a review.**

- **Evidence:** `docs/reviews/README.md:7` says "as of 2026-12-20". Its "not decided yet" rows: the Jan 5 rehearsal was
  answered on Dec 22 (`docs/decisions.md:123-131`); the Bowerkeep first-use changes shipped in
  [tallybin#47](https://github.com/gebs2180/tallybin/pull/47) with no decisions entry; the slop review was partly
  applied with no record of which PRs were taken. The prompt audit's five questions
  (`docs/reviews/2026-12-22-prompt-audit.md:262-270`) are in neither the queue nor its archive.
- **Why it matters:** The index is the only place that says what is open from each review; a session reading it would
  redo decided work.
- **Fix:** one PR updating the date and the rows, with the audit's questions in one queue row marked "after Gate 1" or
  declined on record.
- **Owner and cost:** main session, 0 Zach-minutes

### Monetization readiness

**M1. The day-7 offer is passive, and the messages that would carry it, and the reply wordings needed from tomorrow,
have no approval date.**

- **Evidence:** `docs/revenue/january-runbook.md:35-37`: "The offer reaches organizers through the app", as a card
  shown when the organizer opens the client list after day 7 (`tallybin:app/lib/founding-offer.server.ts:17-29`), and
  off while `FOUNDING_OFFER_URL` is empty (`tallybin:wrangler.jsonc:118`). The private sales kit lists seven items
  under "Zach approves before first use": the reply wordings and all the founding-year messages. No queue row mentions
  the kit. `/admin` shows which invites were used, so Zach can tell who has an account.
- **Why it matters:** The plan expects about 2 real users per 30 contacts. One who doesn't reopen the app between day 7
  and Jan 31 never sees the offer. Replies can start tomorrow, with no approved wording for them.
- **Fix:** one queue row: approve the reply wordings before the first reply is answered, and the offer messages at the
  Jan 10 sitting. Change the runbook to say each used-invite account gets the kit's check-in on day 7, then the offer.
- **Owner and cost:** Zach, about 15 Zach-minutes; the main session adds the row and edits the runbook

**M2. One payment by Jan 31 is about even odds on the plan's own rates, only 30 notes have a yes, and nothing says
what happens if none comes.**

- **Evidence:** `docs/research/2027-01-first-revenue-plan.md:266-268`: "0.4 to 1.2 payers from the first 30, and
  roughly 1.5 to 4 from the full list … One paying customer by the end of February is a fair target".
  `docs/research/2026-12-24-lab-revenue-models.md:251` calls that forecast "really a best case". The Gmail yes "covers
  the first 30 only" (`docs/decisions.md:41-44`). An organizer who joins after Jan 24 is too late for the offer (`:76-77`),
  so 17 of the 117 can't get it, and P1 removes about 23 more. Six founding members are needed for double Bowerkeep's
  cost (`docs/tests/2026-12-organizer-ledger-envelope.md:65`), from at most ten free places. The only line about
  February is "From Feb 1 a year costs $120. No link for that exists".
- **Why it matters:** Without a rule written beforehand, Feb 1 becomes an ad hoc call on extending $99, the late
  organizers and the hold on new apps. Each $99 taken also starts a promise with no paywall, year dates or production
  database behind it yet (queue D14, no date).
- **Fix:** the main session drafts a three-line "if no payment by Feb 1" entry for the Jan 10 sitting: whether later
  accounts get a founding price, whether the goal moves to the plan's end of February, and what the Jan 29 read
  changes. Say beside queue A2 that without the Jan 5 yes, 30 contacts is the whole January funnel. Date D14 when the
  first payment is recorded.
- **Owner and cost:** Zach, about 5 Zach-minutes (one entry with P3's); the main session drafts

**M3. The text Zach is told to type at Stripe activation says "delivered instantly", but the thing sold is a prepaid
year that starts on a later, unknown day.**

- **Evidence:** `docs/revenue/stripe-live-checklist.md:57`: "Sold as a yearly subscription to the software, paid once
  online, delivered instantly". `docs/revenue/payment-link-settings.md:33`: "12 months at the founding price, starting
  the day Bowerkeep becomes a paid app". `docs/revenue/managed-payments-refused.md:14-16,126` notes that another
  provider may refuse pre-orders and that Stripe's pre-order guidance "was read as a search summary only".
- **Why it matters:** Zach activates Stripe in the sitting after A1 clears. A reviewer comparing the two descriptions
  could refuse or pause Managed Payments in the three weeks that matter. Whether Stripe would object is inferred.
- **Fix:** before he activates, read Stripe's pre-order page in full and reword the checklist's description to what is
  true: access is immediate and free today, and the paid 12 months start when the app becomes paid.
- **Owner and cost:** main session, 0 Zach-minutes

### Improvements

**I1. Have the health check say when a hand-deployed Worker is behind `main`.** Three times in eight days a Worker
fix waited on a deploy that only a PR body asked for (closed rows A6 and A8, now O1), and none of the reply, mail or
site Workers reports the commit it runs. The apps already do this through `/healthz` and the drift check. The smallest
version: each Worker's daily digest or status route prints its commit, and `scripts/health-check.mjs` warns when `src/`
on `main` is newer. Owner: main session, 0; Zach's next deploy of each picks it up.

**I2. Stop routine upkeep on Counterlot, as the last review's I2 proposed.** It is still parked, yet it took four
session PRs since Dec 21 (#30, #32, #34, #35) and has two open Dependabot PRs
([#23](https://github.com/gebs2180/counterlot/pull/23) since Dec 14, #36 failing as in A3). Queue C10 requires a
re-base on the template before it returns, which redoes that work. Pause its version updates, keep security alerts,
and send it no shared-change PRs. Owner: main session, 0.

## Other actions for the main session

Ten in all, counting its parts of the top 5.

1. P2: ask Zach both questions tonight and record the answers.
2. O1, I1: the deploy row; the Workers report their commit.
3. A1: port the mail binding to `tallybin` before Jan 4; rename the check.
4. P1: prepare both pacing options and the count-based guard.
5. M1, M3: the kit row and runbook wording; the Stripe description, before Zach activates.
6. X1: the Dec 27 row, the week's calls, the missing critic runs.
7. X2, O2, O3: "This sitting" gains the missing lines and dates for B16, G2, G5 and G6; the warm-channel dates move.
8. O3, O2: the data-request runbook and export location; the five "every 30 minutes" lines.
9. A2, A3, S5: Sitslot's token row and the script-or-module choice; the Stripe group; the video alerts.
10. P3, M2, X3, X4, I2: draft the Jan 10 entry and the `plan.md` edit; hold research and video sessions; update the
    reviews index; pause Counterlot's updates.

## Considered and dropped

- "The reply Worker's bounce-stop change was never deployed": closed rows A7 and A8 record it; only later commits wait.
- "An unlabelled opt-out gets a follow-up": the evening checker holds anyone who replied, so O1 is narrower.
- "Bowerkeep meets real users on Dec 29": the first notes carry no link; invites go from Jan 4, or sooner to a reply.
- "The Tallybin and Bowerkeep names cause errors": no broken config, check or runbook command was found.
- "Queue C4's Jan 26 contradicts the Jan 27 start": it is the day before, as intended.
- "The free-places rule is undefined" and "nothing covers a Stripe refusal": both are now written down.
- The margin at each January step (a day or two): true, but its only new ask is the restore drill's date, in O3.
- `docs/guards.md:206` still says `agent-run-scripts` isn't required, and 20 template files have no drift class: both
  left from the last review's A4, small, and past the point of a slot.

# Weak points review, 2026-12-14

Asked for by the Autoshed main session on 2026-12-13, ten days after the lab started. Written by a review session as
a skeptical outside adviser. Everything here is a proposal for Zach; nothing was changed and no decision is recorded.

**Read for this:** `docs/factory.md`, `plan.md`, `decisions.md`, `metrics.md`, `guards.md`,
`phase1-readiness-2026-12.md`, `outreach-autonomy.md`, `docs/research/` (shortlist, harness review, Reddit
experiment), `docs/tests/`, `agents/`, `briefs/`, the 2026-12-07 design review, the PR history of all four repos and
the log of the first critic run (Actions run 49200162797, 2026-12-13 evening).

**Not read:** Zach's mailbox, the Anthropic Console, any invoice, or the main session's transcript. Zach's hours and
the lab's cash spend are therefore not measured here, and that gap is itself finding 8. Security, building before
outreach and outreach technique have their own reviews and appear here only where they feed a larger weakness.

## The short version

In ten days the lab opened 143 pull requests across four repos and sent 10 emails to buyers. The emails went out on
Dec 7 and nothing has gone to a buyer since. Research, rules and agent wiring are far ahead of the one thing that
produces a result, which is a buyer answering. Gate 1 as written will be "passed" or "failed" on two tests the critic
did not pick, so its outcome will say nothing about the critic. The fix for most of what follows is the same: send
more, to more people, before building or writing anything else.

## Top 10 weak points, by impact

### 1. Nothing has reached a buyer in six days, and the lab's output is documents

- **Evidence.** This repo: 95 PRs, 80 of them docs, briefs or prompts only (27,751 of 41,343 added lines).
  `docs/research/niches/` holds 76 files and about 199,000 words; the other docs add about 72,000. Against that:
  10 Counterlot emails on Dec 7 and no replies. Tallybin's six drafts have waited since Dec 9 on a postal address
  (`docs/tests/2026-12-tallybin-validation.md`). Counterlot's other 6 shops are uncontacted, and its follow-ups are
  due Dec 14. The pet-sitter plan needed a go-ahead by Dec 11 to send while sitters were full
  (`2026-12-petsitter-waitlist-test-plan.md`, "Decisions for Zach" item 4); the date passed with no decision.
- **Why it matters.** Every question the lab has (is the critic right, does outreach work, is any idea wanted) is
  answered only by replies. A week with no sends is a week with no information, however many PRs merged. The main
  session keeps choosing work it can finish alone over work that needs Zach for twenty minutes.
- **Fix.** This week, before anything else: buy the virtual mailbox (step 8 of the O1 checklist, on its own), send the
  six Tallybin drafts and the rest of the list, send Counterlot's follow-ups and its last 6 shops. Then a standing
  rule for the main session: no new research or tooling session starts in a week until that week's sends are out.
- **Effort.** Zach: about 3 hours this week. Main session: none.

### 2. Gate 1 cannot tell a good critic from one that says no to everything

- **Evidence.** The first critic run (cal1, Dec 13) gave **hold** to both live tests: Counterlot 5 / 4 / 7 / 6 and
  Tallybin 4 / 3 / 6 / 6. Tallybin was already Zach's override of a hold (`decisions.md`, 2026-12-08). So no test now
  running is a critic "test" pick. The only such pick, pet sitters, was scored by a research session, not the critic
  agent, and under the Jan 5 start, 5 sends a day in week one, a follow-up after 5 business days and a 14-day wait, it
  reads in early February. If Counterlot and Tallybin both miss their pass marks, the critic "matches" 2 of 2 without
  ever having picked a winner. A critic that always answers hold scores the same.
- **Why it matters.** Gate 1 unlocks Phase 2 and scheduled scout runs. The 2026-12-07 design review ranked this
  second ("Gate 1 can't be passed or failed as written", S2) and asked for a countable measure. A week later the
  wording is unchanged and a 2,000-line workflow has been built to feed it.
- **Fix.** Zach restates Gate 1 now, in one decision. Suggested: "Gate 1 passes when three tests have been read
  against pass marks set beforehand, at least one of them a critic test pick, and the critic's rank order agrees with
  the outcomes in at least two. It is dated by that event, not by Jan 15." Say today that Jan 15 becomes a progress
  check. Passing a gate by default would be worse than moving it.
- **Effort.** Zach: 20 minutes. Main session: one docs PR.

### 3. The funnel's evidence bar measures what the web shows, not what buyers want

- **Evidence.** 249 niches listed, 199 quick-scored, 76 researched with sources, 13 deep-checked, 1 test verdict
  (pet sitters). The shortlist says why: "without buyers' own forums, gaps that are practices top out at evidence 3"
  (`third-test-shortlist-2026-12.md`), and evidence 3 or lower is a drop with no exception, enforced by a script
  (`decisions.md`, 2026-12-08). Reddit, Capterra and G2 can't be read. The design review flagged this on Dec 7 (P1)
  and proposed conversations as evidence; it was not adopted. The one idea that passed is in a niche whose vendor has
  a public feature-request board.
- **Why it matters.** The funnel selects for niches that complain in public, which are the niches with the most
  software already. It reports "drop" where the truth is "couldn't read". More scouting, by sessions or by the scout
  agent, produces more drops at the same rate. Zach's Tallybin override was the right instinct: ask the buyers.
- **Fix.** Stop baseline niche research; 76 files is years of supply at one test a fortnight. Make "ask ten buyers
  one question" a stage of its own, before any page or name: for a hold with a named buyer list (tent rentals,
  landscapers, organizers), send ten question-only notes. Count replies that describe the problem as evidence the
  critic may score. This turns the deep check's holds into cheap tests and gives the critic something no web search
  can.
- **Effort.** Zach: a decision, then about 45 minutes per niche to send. Main session: one hour per niche to prepare
  the list and the question; one prompt change to the evidence anchors (with a calibration run).

### 4. Tests are too small to produce a reading, so every result will look like a drop

- **Evidence.** Counterlot predicted 5 replies from 16 shops (31%) and got 0 from 10. Tallybin and the pet-sitter
  plan each need 3 sign-ups from 30 contacts, and Tallybin's notes carry no link, so a sign-up needs a reply first
  (the validation doc says the pass mark "is tighter than it looks"). Cold email to small businesses usually draws
  replies in the low single digits per hundred. At that rate 30 contacts give 0 or 1 replies whether or not the
  problem is real. `outreach-autonomy.md` itself says the samples are "too few for a pass or fail to mean much".
- **Why it matters.** Zero of ten cannot separate "no demand" from "not delivered", "not read" or "wrong note". The
  lab will record drops that are really failed deliveries, and Gate 1 will then score the critic against noise.
- **Fix.** The outreach review owns the technique. The structural part: no test is read on fewer than 40 contacts;
  every test page logs visits so "read and ignored" differs from "never seen"; and before Counterlot is called a
  drop, Zach phones five of the ten shops and asks the brief's question. Half an hour on the phone says more than
  the ten emails did. (The no-in-person rule doesn't cover phone calls; if Zach means it to, say so.)
- **Effort.** Zach: 30–45 minutes of calls. Main session: restate the three pass marks as rates, one docs PR.

### 5. Zach is the only way anything moves, and his queue grows faster than he clears it

- **Evidence.** Open on him today, from the docs: Tallybin's address and sends; Counterlot's follow-ups and 6 shops;
  seven pet-sitter decisions including a name and a USPTO search; the 11-step O1 setup ("about two hours");
  the scout pilot dispatch, CI approval and review; budget numbers on Dec 17; the cal1 reading; the Reddit API
  application; a GoodEvent account check for tent rentals; a Reddit hand skim before each niche pick; three git
  guard steps; and 8 open Dependabot pull requests across three repos. By my rough sum of the checklists' own
  time estimates that is about 15 to 20 hours of work, against 8 a week,
  with half speed from Dec 21 to Jan 3. `decisions.md` carries 37 dated sign-offs by Zach in ten days. The "My hours"
  column in `metrics.md` is empty in every row, which the design review also flagged (S5).
- **Why it matters.** Sessions can add to this queue in minutes and he clears it in hours. Unranked, the items that
  matter (sends) wait behind the items that are merely next. The pet-sitter window was lost this way.
- **Fix.** One ranked list of what waits on Zach, kept by the main session, capped at five open items; a session
  whose output would add a sixth doesn't start. Drop: the Reddit API application, the GoodEvent check, the Reddit
  hand skim rule, the git ceiling steps. Delegate by approving rules instead of rows: outreach lists by their list
  rules, Dependabot minors by auto-merge on green, test names as working names with the USPTO search only when an idea
  passes. Zach reports his hours each Sunday in one line.
- **Effort.** Main session: 30 minutes to build the list. Zach: 15 minutes to rank it, 2 minutes a week after.

### 6. The critic's one independent check doesn't work, and its calibration set can only test "drop"

- **Evidence.** In cal1 the critic's fetch tool refused all 16 cited URLs (`url_not_in_prior_context`): "every
  score below rests on what the briefs say their sources show". So the critic re-read the scouts' claims and scored
  them. Verdicts matched Zach on 3 of 4; the miss was the only test verdict in the set. The other three are drops
  from one niche, written by sessions the same day, and the rubric was tightened after seeing them
  (`agents/critic.md`, "Blind run"). Risk differed from Zach by 2.5 points on average. Spend was $0.87 in 3.3
  minutes, against the readiness memo's $1–4 guess.
- **Why it matters.** Scout and critic share a model and now share the scout's reading of the sources, so the critic
  adds arithmetic and a second opinion on prose, not verification. "3 of 4" on three easy drops is not calibration.
  And the monthly limits and the budget ceremony were sized for costs four times the real one.
- **Fix.** Have the workflow list every URL from the batch in the task message so the fetch tool will open them, and
  rerun cal1 before reading anything into it. Grow the set to at least ten briefs with a spread of verdicts by having
  Zach hand-score the pet-sitter brief and four of the deep-check holds (5 minutes each). Don't touch the rubric on
  cal1's numbers. Record the measured cost and drop the Dec 17 budget-setting step: a flat $3 cap is enough.
- **Effort.** Build session: 1–2 hours. Zach: 30 minutes of scoring, one rerun.

### 7. Process and automation are sized for a bigger, later lab

- **Evidence.** Six emails to organizers have a test plan (2,501 words), a list with a re-check, a setup checklist,
  and a validation doc (1,915 words) that measured contrast ratios and keyboard order on the page, while the one
  blocker, a postal address, stayed open. Every prompt change needs a calibration run before and after. Every
  factory change needs a number it should move and a review at the next gate. The readiness memo is 4,539 words.
  `decisions.md` now records build sessions' implementation choices. On the build side: a reply Worker with triage
  and a daily digest for a channel that has had no replies; four outreach autonomy stages designed; `builders` and
  `ops` workspaces applied; a scout agent wired up to automate the one stage that is oversupplied. Gate 0 "passed"
  in three days because its boxes measured setup.
- **Why it matters.** Each rule costs Zach reading time and each tool costs him a setup checklist. The project rule
  "don't build automation for a later phase early" is kept in letter, through gates that setup alone can pass.
- **Fix.** Cut: the pre-send validation doc (keep the short page check); the before-and-after calibration rule
  until there are ten briefs (one run after a change is enough); build-session choices in `decisions.md` (the PR body
  holds them); the scout pilot until fewer than two tests are waiting to send. For O1, do DNS, the mailbox and Gmail
  send-as; leave the Worker undeployed and let Email Routing forward replies straight to Zach until there are enough
  replies to need triage. Don't start `send_outreach`.
- **Effort.** Zach: one 20-minute decision. It removes about 2 hours from his O1 setup.

### 8. The numbers tracked can't show whether the lab works

- **Evidence.** `docs/metrics.md`: the summary was last updated Dec 4; Tallybin's row says "landing page and list in
  preparation" though the page went live Dec 9; pet sitters has no idea row; hours are blank; cost is 0 for every
  idea, with no row for agent runs, the mailbox, the domain or the prepaid credits. Three of the four day-one numbers
  (days to live, share with revenue, manual fixes per deploy) can't move before February.
- **Why it matters.** Nobody can answer "what did the lab learn this week, and what did it cost" from the repo. The
  metric that does exist, PRs merged, rewards the wrong work.
- **Fix.** One weekly row, written by the main session each Sunday: buyers contacted, replies, conversations, tests
  read, Zach's hours, cash out. Six numbers. Fix the stale rows in the same PR. Review the week against that row,
  not against the PR list.
- **Effort.** Main session: 30 minutes once, 10 minutes a week. Zach: his hours and any cash figure.

### 9. The best idea in the funnel is worth about $10,000 a year if it works

- **Evidence.** High-case yearly revenue at a 5% paying share: pet sitters $10,176, tent rentals $10,080, Tallybin
  about $12,500 (87 customers at $12 a month), Counterlot about $18,000 by the design review's sum. The critic is told
  not to score revenue. Stripe Managed Payments takes a further 3.5%.
- **Why it matters.** A passed test leads to an app that at best pays a few hundred dollars a month and adds
  support, privacy requests and a legal surface for one person. If the lab's aim is to prove autonomous building,
  that is acceptable and should be said. If the aim is income, the filters (single-feature gaps in niches of a few
  thousand buyers) rule it out before any test runs.
- **Fix.** Zach writes one sentence in `plan.md` saying which it is. If income matters, add a floor (for example a
  medium case of $25,000 a year) as a hard filter before the deep check, and let the critic drop below it.
- **Effort.** Zach: 15 minutes. Main session: one prompt line and its calibration run.

### 10. The lab's working state lives outside the repo

- **Evidence.** The main session holds the queue and the context of every relay. Eleven files of build-session
  reports sit in
  a notes folder under `AppData`. Send records are in Zach's Gmail and a "private send log". Counterlot's test plan
  and results are in another repo. The launch plan also lives on a whiteboard that `plan.md` must be kept "in step"
  with. `CLAUDE.md` and `plan.md` still say the niche is Pokémon collecting while both new tests are elsewhere.
  Everything runs on one Windows machine and every credential is Zach's.
- **Why it matters.** A lost or compacted main session, or two weeks away over the holidays, and nobody, Zach
  included, can say what is waiting without re-reading a dozen docs. The stale niche line shows drift has started.
- **Fix.** The ranked queue from finding 5 lives in the repo as one short page, with a "state of each test" table
  (contacted, replied, next action, date), updated by the main session at the end of each working day. Retire the
  whiteboard or stop promising to sync it. Correct the niche line.
- **Effort.** Main session: 1 hour once, 5 minutes a day.

## Stop doing

- Baseline niche research and deep checks, until two tests have been read.
- Writing a plan, a checklist and a validation doc per test. One page per test.
- Building for O2 and later, and deploying the reply Worker before there are replies.
- Running the scout agent while tests wait to be sent.
- Commissioning reviews. This is the fourth in a week (design review, harness review, prompt audit), with three more
  in parallel. The Dec 7 review's first two findings are this review's first two. Act on one before ordering another.
- Recording build-session implementation choices as decisions.
- Counting a gate as passed because its date arrived or its setup boxes are ticked.
- Naming, trademark-searching and page-polishing ideas that no buyer has answered yet.

## Keep doing

- Predictions and pass marks written before a send and never edited.
- Prepaid credits with auto-reload off, keyless CI, and agents with no GitHub credential.
- The "always Zach's" list, and sessions preparing but never applying.
- Overriding the critic when a cheap test can settle the question, recorded as an override.
- "Problems with this run" in agent output: it surfaced the broken fetch on the first run.
- One-to-one notes to published business addresses, with an honest "it isn't built yet".
- Saying which number a process change should move; apply it to the cuts above too.

## Verdict on Gate 1

The lab is not on track to pass Gate 1 in any way that means something. By Jan 15 it can have at most two results
read, Counterlot and Tallybin, each on 16 to 40 cold contacts, and the critic agent held both, so they can only
confirm a "no". The one idea the pipeline rated a test will not read until early February. The critic's own
verification step failed on its first run, and its calibration set has one non-drop in four. None of this is a reason
to stop: the foundation is sound and cheap, and the critic costs under a dollar a run. It is a reason to re-date
Gate 1 to the day three tests have been read, one of them a critic pick, and to spend the next four weeks on sends
and phone calls, not on research, rules or wiring. If Zach's hours over the holidays allow only one thing, it
should be the Tallybin and Counterlot sends this week.

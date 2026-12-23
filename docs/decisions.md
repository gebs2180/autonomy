# Decisions

Newest first. Each entry says who decided and when.

- **Sends start Tue Dec 29, with Bowerkeep's first 30 first notes before any pet-sitter note** (Zach, 2026-12-23). He
  finds the lab's timelines too cautious rather than too fast. This replaces the Jan 5 start for both tests and their
  alternating first rows (Zach, 2026-12-21). Caps, follow-up gaps, stop rules and pass marks are unchanged.
  - **New dates:** Bowerkeep's first 30 go out by Tue Jan 5 and are read Fri Jan 29 (was Feb 10), its whole list Wed
    Mar 10. Pet sitters start Wed Jan 6, read Mon Mar 22 (unchanged). Cleaners go Feb 24 to Mar 24, read Mon Apr 19.
    Every sending day is in [Bowerkeep's envelope](tests/2026-12-organizer-ledger-envelope.md#combined-daily-sends).
  - **It depends on the postal address** being approved by Mon Dec 28. The dates for a later start are in the envelope.
  - **Tradeoff he accepted:** 15 of the 30 deciding notes go out in the holiday week.
  - **Stripe live mode** is set up as soon as the address is approved, not the week of Jan 4. The first paid offers can
    go out about Jan 18 (was about Jan 22).
  - **Not decided:** a second mailbox, which would read the last test about Mar 10 instead of Apr 19.

- **The name Sitslot stays** (Zach, 2026-12-23), after the main session questioned it.

- **Niche research starts over with the new model** (Zach, 2026-12-22). One session on Opus 5.6 screens the whole long
  list and new ideas without seeing the old scores, then recommends up to three niches. The three tests carry on
  unchanged, and other niches still aren't scouted before Gate 1 unless Zach says so.
  - **Set by the main session** (Zach can overturn): proof that small operators already pay comes first, then at least
    100 businesses that can be contacted by hand. The older ranking counted payment as one of five equal factors.
  - **Reddit stays unread.** A new model doesn't change its block on our browsers or its terms, which allow automated
    access only through its approved API. The session gives Zach a few searches per pick to skim by hand.

- **Autoshed gets its own explainer video, and Sitslot gets a demo video** (Zach, 2026-12-22). The first reverses "No
  factory explainer video for now" (Zach, 2026-12-21). It explains how the lab works, for anyone curious.
  - **Set by the main session** (Zach can overturn): app pages and outreach don't link the Autoshed video, because each
    app stands on its own. Sitslot's video says everything as planned and labels its screens as a mockup. Counterlot
    (parked) and Beforecard (no page yet) get no video now.
  - Neither is published before the YouTube channel exists (queue B15).
  - **The Autoshed video shows the final state** (Zach, 2026-12-22), with agents opening their own fixes, and leaves out
    his last name. Agents don't do all of it yet, so the YouTube description says it shows the lab as it is designed to
    work and that some of it comes later (set by the main session; Zach can overturn).
  - **The ink sketch and flat versions are kept, the toy shed and pixel art ones dropped** (Zach, 2026-12-22), out of
    four styles. `video/`, the first toy shed version, is removed.
  - **The ink sketch is the Autoshed video** (Zach, 2026-12-22), with the looping synth track he picked from six. Its
    source is `video-sketch/`. The flat version's PR is closed without merging; its branch and film are kept.
- **Sign-up and account confirmation are tightened in every app** (Zach, 2026-12-22): the template, Bowerkeep, Sitslot
  and Counterlot, all live since the same day. The template's preview also stops open sign-up. The admin account is
  only ever made with `npm run admin:create`.
- **Four outreach changes before the first send** (Zach, 2026-12-22), from the
  [January 5 rehearsal](reviews/2026-12-22-jan5-rehearsal.md):
  - Bowerkeep's follow-up 1 offers the free place to the first ten, as the first note does, and has a second version
    for when ten are taken. The offer no longer says "Ohio", because 51 of the 117 rows are outside it.
  - The 23 sitters outside Ohio stay on the list and are sent last.
  - The 5% bounce stop starts at 20 first notes. Before that, 2 bounces stop the test. This loosens the rule he
    accepted on 2026-12-15: one bounce in the first week would have stopped a test. The due list and the reply
    Worker's digest both follow it; the digest changes when Zach next deploys that Worker.
  - Not settled by this: the pet-sitter envelope itself, which he still has to approve.
- **Clearing Bowerkeep's sample data keeps what the organizer has made their own** (Zach, 2026-12-22): a sample
  purchase moved to a real client stays.
- **Sitslot's page copy says what is planned, not what works** (Zach, 2026-12-22). The page
  read as if the waitlist already ran. The new wording is in the
  [test plan](tests/2026-12-petsitter-waitlist-test-plan.md#landing-page-copy), and the first note drops
  "automatically", because the sitter still approves each booking.
- **The home-folder pre-commit hook is removed** (main session, 2026-12-21; Zach can overturn). This reverses one part
  of "Guards for hand checks" (Zach, 2026-12-08). The stray home-folder repo is gone, and the hook only ran where the
  mistake couldn't happen. `GIT_CEILING_DIRECTORIES` stays.
- **The Cron Trigger limit is settled when the next app needs a slot** (Zach, 2026-12-21). All 5 of Workers Free's slots
  are used. The main session recommends Workers Paid then: $5 a month for the whole account, 1,000 slots, with a
  spending limit set the same day. The free alternative is merging Counterlot's two schedules into one.
- **One shared mail Worker sends every app's email** (Zach, 2026-12-21). `autoshed-mail` holds the only app Resend key,
  and apps call it through a Cloudflare service binding, so a new app needs no key of its own. It came from Bowerkeep
  sending no email because Resend refused its key, which the health check didn't notice.
  - **Set by the main session** (Zach can overturn): at most 50 emails a day for each app and 90 for all of them, under
    the free plan's 100; the health check fails when Resend refuses the key; the Worker has no public address.
  - **Cost of it:** if the Worker or its key breaks, email stops for every app.
  - **Order:** the Worker and the template first. Bowerkeep, Sitslot, Counterlot and the reply Worker keep their own
    keys until each is moved.
  - **Rejected:** a script that creates a key per app (it needs a full-access key to an account other projects use),
    Cloudflare's Secrets Store (beta, no per-app limit) and Cloudflare's email sending (beta, needs Workers Paid).
- **Sitslot takes the free plan's last Cron Trigger slot** (main session, 2026-12-21; Zach can overturn). Its first
  deploy hit Cloudflare's limit of 5, because the template's preview was still using the one we gave up on 2026-12-18
  (G12); its config now turns that off. The next app needs a slot freed or Workers Paid ($5 a month, Zach's call).
- **The critic stays on Opus 5.6** (main session, 2026-12-21; Zach can overturn). Calibration run cal3 matched 3 of
  Zach's 4 verdicts with no pair out of order, inside the bar set before the run. Notes are in
  [`agents/critic.md`](../agents/critic.md#calibration-runs).
- **Fable's four briefs are not scored again** (main session, 2026-12-21; Zach can overturn). The critic skips a brief
  that already has scores, and clearing them would erase the ones Gate 1 uses for the cleaners' test. So only the five
  Opus briefs are scored, and the comparison with Fable crosses two critic models.
- **Bowerkeep keeps Tallybin's internal names** (main session, 2026-12-21; Zach can overturn). Everything a person sees
  says Bowerkeep, at `bowerkeep.autoshed.app`, and the old address redirects there. The GitHub repo, the Workers and the
  databases stay `tallybin`: renaming them means moving data, secrets or access, and nobody outside sees them.
- **Tallybin's new name is Bowerkeep** (Zach, 2026-12-21). His USPTO search the same day had no hits, and he confirmed
  the name.
  - **Found after he picked it:** an early-stage iPhone app for tracking Magic cards uses the same name, and
    `bowerkeep.com` and `.app` were registered together on 2026-08-23. Several BOWER marks are filed for software. All
    are in the [test plan](tests/2026-12-organizer-ledger-test-plan.md#name-ideas).
- **Tallybin gets a new name** (Zach, 2026-12-21). Spoken aloud it is heard as "Taliban": in a test with three voices,
  speech recognition wrote "Taliban" all six times. No note has gone out under the name. Candidates are in the
  [test plan](tests/2026-12-organizer-ledger-test-plan.md#name-ideas); Zach picks and runs the USPTO search (queue C21).
  The app, page, notes, terms and video change once he has.
- **Every future name is checked spoken aloud** (Zach, 2026-12-21), before it is proposed. The rule is in `AGENTS.md`.
  Sitslot, Beforecard and Counterlot had the same test that day and were heard correctly.
- **A test stops when bounces pass 5%, not at exactly 5%** (main session, 2026-12-21; Zach can overturn). The reply
  Worker's digest said to pause at 5%, while the envelope, `guards.md` and `scripts/due-today.mjs` say over 5%. The
  digest now matches them. With 20 notes sent, one bounce is exactly 5%. Zach deploys the Worker (A7).
- **Three scouts run on Opus 5.6 at max effort, to compare with Fable** (Zach, 2026-12-21). One each for carpet and
  upholstery cleaners, florists and window cleaners, the niches Fable scouted the same day. Scout runs stay pinned to
  Fable unless Zach changes that after the comparison.
  - **Set up by the main session** (Zach can overturn). They start from commit `78d3a14`, as Fable's runs did, so
    Fable's briefs aren't in their checkout. Bounds and evidence rules are unchanged. They are also told to list gaps
    widely first, and at least half the gaps they screen must be ones the niche file doesn't name.
  - **What it can't show:** model, effort and the creative instruction all change at once, and these run on Zach's
    computer, not in the cloud. A better result says the whole setup is better, not the model alone.
  - **How they're judged, set before the runs:** first, briefs that clear the evidence filter on a gap neither the
    niche file nor Fable named; then critic scores (evidence + willingness to pay) from one critic run after cal3 is
    read, against Fable's best in the same niche; then claims that fail a check against the source. More briefs isn't
    better. The new briefs' PRs stay unmerged until compared.
  - **Provisional result:** Opus filed four new gaps to Fable's one, with slightly more loose claims. The critic's
    scores wait for `cal3` ([comparison](reviews/2026-12-21-scout-comparison.md)).
- **Four jobs move from Zach to the main session** (Zach, 2026-12-21, "Agree with handing over the above 4 to you").
  1. **Outreach lists and openers:** the main session approves each list and its opening lines under the existing
     rules. Zach keeps each test's envelope, and sending.
  2. **Reply marking:** the main session settles reader disagreements that can't change the result, and logs each
     one with a word of why. Any that could change it is Zach's ([reading replies](templates/reading-replies.md)).
  3. **Backups and exports:** the main session decides where database exports live and how long they're kept. Zach runs
     the commands and keeps any promise made to users.
  4. **Weekly hours:** the main session drafts the number from session times, and Zach corrects it.
- **Four working rules from Anthropic's Opus 5.6 guide** (Zach, 2026-12-21, "Yes"), from
  [the guide](https://claude.dev/blog/getting-the-most-out-of-opus-5-6/). In the
  [brief template](templates/session-brief.md) unless noted.
  1. **Testing is capped:** the affected tests while working, the full suite once before the PR. Money, auth,
     security and migrations are exempt, and new tests are still seen to fail first. `app-template`'s `AGENTS.md`
     changes to match.
  2. **Reports list contradictions** between the brief, docs, code and sources, and a brief gives the goal and how
     it's checked, not the method.
  3. **Public pages get a critique round**, two rounds at most, before the blind test
     ([page check](tests/page-check.md#3-critique-round)).
  4. **Another agent's objection is checked, not obeyed.** Zach's decisions and the main session's answers stand.
  - The critic's and scouts' prompts and effort don't change before cal3 is read, so the model stays its only change.
- **Two changes to Sitslot's page copy** (main session, 2026-12-21; Zach can overturn), both from the build session
  ([test plan](tests/2026-12-petsitter-waitlist-test-plan.md#landing-page-copy)).
  - The subheading starts "For pet sitters:". In the blind test, neither reader could tell from the first screen who
    the page is for.
  - The privacy note no longer says "Nothing else": the page also stores the date, the link's source, page-view counts
    and a hashed network address, so the note now says so.
- **Tallybin and Sitslot are clear in the USPTO search** (Zach, 2026-12-21; he ran both). That closes the name part of
  the legal gate for each (queue C9, and the search in C4). His launch approval for each app is separate and still to
  come.
- **Sitslot's page may be indexed by search engines** (main session, 2026-12-21; Zach can overturn). A careful sitter's
  next move after a note from a stranger is to search the name, and a `noindex` page leaves nothing to find
  ([outreach review](reviews/2026-12-14-outreach-effectiveness.md)). Tallybin's page is unchanged.
- **The pet-sitter app is called Sitslot** (Zach, 2026-12-21), at `sitslot.autoshed.app`. His USPTO search comes before
  the page goes live (queue C4). The page shows the planned price as text, with no price click: the approved pass mark
  has no click target (main session, 2026-12-21).
- **Pet sitters keep the Jan 5 start** (Zach, 2026-12-21). He picks a working name by Sun Dec 27 and does the repo,
  deploy and envelope by Mon Jan 4 (queue C4).
- **Four rule changes from the 2026-12-21 state review** (Zach, 2026-12-21, "Yes, all four"). From the
  [review](reviews/2026-12-21-state-review.md), P2, P3, M2 and M3; all set before the first send.
  1. **Tallybin's result is read on the first 30 contacts**, about Wed 2027-02-10, not after the whole list (about
     Mar 23). The prediction and pass mark don't change: they were always about the first 30. The rest of the list
     keeps going and is reported separately ([test plan](tests/2026-12-organizer-ledger-test-plan.md#when-to-read-the-result)).
  2. **When a free place opens.** One of Tallybin's ten free places reopens when an organizer buys, or has been
     inactive for 30 days. An inactive organizer keeps the account and the data. Six founding members at $99 a year is
     the number that brings in double Tallybin's cost.
  3. **The paid year starts when the paywall ships**, and access stays free until then. This replaces the free-access
     end date of 2027-03-31 in the 2026-12-19 entry, call 4: buyers would have paid for a year starting on a date when
     buyers and non-buyers might still get the same app.
  4. **How Gate 1 compares rankings is written down before Jan 5.** He approved the wording
     the same day, as drafted: the briefs' existing scores count, and at least two of the three pairs of tests must come
     out in the critic's order ([plan](plan.md#gate-1-how-the-ranking-is-compared); queue D18).
- **After the 2026-12-21 state review** (main session, 2026-12-21; Zach can overturn).
  - **The terms read moves from Jan 10 to the Sun Jan 3 sitting**, so the first users, invited from about Jan 8, don't
    join on terms that change within days (M4). The payment-field check stays with the test-mode dry run, since Stripe
    isn't set up by Jan 3.
  - **`/state-review` stays on Fable.** One run each, on different days with different access, doesn't settle it
    against Opus 5.6. Both run before Gate 1, on the same commit and computer.
  - **The reply Worker's false-opt-out fix (#215) is due live before the Jan 5 sends**, not Jan 26 as the main session
    first said (queue A6).

- **The critic is tested on Opus 5.6** (Zach, 2026-12-21). The critic moves from `claude-opus-5-5` to
  `claude-opus-5-6`, released the same day at the same price. The prompt and effort `high` stay as they are, so the
  model is the only change. The scout agent in Terraform stays on Opus 5.5, and scout runs stay on Fable.
  - Calibration run cal2 (2026-12-14) is the "before", since the critic's prompt hasn't changed since; one run, cal3,
    is the "after".
  - No real briefs are scored until cal3 is read.
  - The bar, set before the run (main session, 2026-12-21; Zach can overturn it): keep Opus 5.6 if at least 3 of 4
    verdicts match Zach's and at most one pair of briefs is out of order, which is what cal2 scored. Otherwise revert
    the model and apply again. With four briefs this only catches a clear drop; it can't show that 5.6 is better.

- **Tallybin's first-ten wording** (Zach, 2026-12-21). Tallybin's first note now ends its offer "free for the first
  ten Ohio organizers who'll tell me what's wrong with it; if those places are gone, I'll put you on the list for the
  next ones", so the note itself says what the eleventh is told (entry below). The rest of the note is unchanged.
  Changed in the [envelope](tests/2026-12-organizer-ledger-envelope.md) and the
  [test plan](tests/2026-12-organizer-ledger-test-plan.md); the contact-form text is the first note, so it follows.
  Tallybin's landing page doesn't make the first-ten promise and is unchanged.

- **Tallybin's envelope and the three send windows** (Zach, 2026-12-21; queue C20). Zach approved
  [Tallybin's envelope](tests/2026-12-organizer-ledger-envelope.md) with Tallybin sending from Jan 5 beside the
  pet-sitter test, as the January runbook plans, over Tallybin last. The windows, at the per-mailbox cap with
  follow-ups first: pet sitters' first notes Tue 2027-01-05 to Wed 2027-02-24 (last follow-up 2 Mon Mar 8, read
  about Mon Mar 22); Tallybin's Tue 2027-01-05 to Thu 2027-02-25 (Tue Mar 9, Tue Mar 23); the cleaners' Thu
  2027-02-25 to Thu 2027-03-25 (Tue Apr 6, Tue Apr 20). This replaces the pet-sitter dates he accepted on 2026-12-15
  (Jan 5 to 21) and the cleaners' window of C18 (Jan 26 to Feb 11). Also, as recommended: **the first ten** are ten
  free accounts; the eleventh and later organizers who want in are told the ten free places are taken and go on the
  waitlist, invited as places open. **All of N1** is confirmed, including that a referral ends that contact and a
  real reply from anyone at a business stops the emails to everyone else there. **A new stop rule:** an organizer
  who creates an account from their invite gets no follow-up 2.

- **Standalone app brands, an honest studio footer, a demo video per app** (Zach, 2026-12-21).
  - **Each app stands on its own** in its name, landing page and outreach, and talks about the trade's problem, not
    how it was made. Outreach makes no "software factory" pitch. Nothing claims an app was hand-built or built from
    scratch: the repos are public, and a claim that is found to be false costs more trust than the truth.
  - **An honest footer or About line** on every app and landing page: made by Autoshed, a small software studio in
    Ohio, with a real reply address. The page also states what happens if an app is retired (notice and a data
    export); the wording waits on the teardown notice rule (queue G9).
  - **A 60 to 90 second demo video per app**, recorded automatically from a scripted Playwright walkthrough with seed
    data and generated captions, with Zach's voiceover (changed the same day: a custom generated voice may be used
    instead, and the first video, Tallybin's, is animated). It goes at the top of the landing page and on a YouTube brand
    channel (queue B15), titled for the trade's problem so it can be found by search.
  - **Tallybin's generated voice is approved** (Zach, 2026-12-21), made with Kokoro. The video isn't published; it waits
    for the channel (B15).
  - **Tallybin's background music is approved** (Zach, 2026-12-21): a light, upbeat synth track we generate in code, about
    21 dB under the voice. No samples or stock music, so it needs no license, and other apps' videos can reuse it.
  - **The email still links the landing page, not YouTube**, since the page is what each test measures (visits and
    the price click) and follow-up 1 carries one link. Linking the video instead can be tried in one trade once the
    basic numbers are known.
  - **No factory explainer video for now** (reversed 2026-12-22, above). A build-in-public channel about the lab sells
    to builders, not the trades; it can be revisited once one app has paying customers.

- **Outreach rules before the first send** (Zach and the main session, 2026-12-21). From the "Before the first send"
  rows of the [outreach comparison](research/2026-12-outreach-comparison.md#what-to-adopt) (PR #213):
  - **Zach said yes** (Zach, 2026-12-21) to **N1**: a reply written by a person stops the contact, and a reply from
    anyone at the business stops every contact there; an auto-reply or out-of-office notice doesn't, and the next
    touch moves to the stated return date (or keeps its date); a referral stops the contact, and the new address is
    written to only if Zach adds it to the list. This loosens the template's "any reply" rule, which is why it was
    his. To **N6**: skip a form on a site that says no solicitations, never solve a captcha for an agent, and Zach
    submits every form by hand. To **N7**: a seed test with each test's real first note before its first batch once
    A1 (the postal address) lands; if A1 isn't done by Jan 4, the Jan 5 sends wait.
  - **The main session adopted** (main session, 2026-12-21; Zach can overturn) **N2**, a domain check before each
    batch; **N3's wording**, that the warm-up week's 5 first notes a day (Jan 5–7) are a mailbox limit across tests;
    **N4**, follow-ups first when the cap binds, with Martin Luther King Jr. Day (Mon Jan 18) not a business day,
    like Presidents' Day; **N5**, fewer false opt-outs in the reply Worker; and **L2**, a daily due list. N2, N5 and
    L2 are being built in a separate PR.
  - **Written into** the [envelope template](tests/envelope-template.md) (N1 in the stop rules and `reply_class`,
    N4, N6, N7) and the pet-sitter and cleaners' envelopes. **N3**, Tallybin's own
    [envelope](tests/2026-12-organizer-ledger-envelope.md), is drafted and waits on Zach (queue C20; approved the
    same day, "Tallybin's envelope and the three send windows").
  - **What N4 and MLK Day move:** with follow-ups first, a Tuesday after two full Thursdays holds 30 follow-ups and no
    first notes, so the mailbox sends about 30 first notes a week, not 45. Without Tallybin the pet-sitter test's 105
    first notes end Thu Jan 28 (was Jan 21) and the cleaners' run Jan 27 to Feb 25 (was Jan 26 to Feb 11). Tallybin's
    draft proposes sending from Jan 5 beside the pet-sitter test, as the January runbook plans, which moves the
    pet-sitter test to Feb 24 and the cleaners' to Feb 25–Mar 25, last send Apr 6. Zach chose this
    ("Tallybin's envelope and the three send windows").

- **One mailbox cap across tests** (main session, 2026-12-21). The outreach mailbox is shared and its reputation
  carries every test, so its daily cap is per mailbox, not per test: at most 15 first notes and 30 sends a day in
  all, across every test sending from it (Tallybin, the pet-sitter test, the cleaners' test). The caps Zach set on
  2026-12-15 keep their numbers; only what they count changes. A follow-up that would push a day over the cap waits
  for the next weekday. The pet-sitter test's first notes fill Jan 19–21, so the cleaners' condition-record test's
  first notes move to Tue 2027-01-26 to Thu 2027-02-11; with Presidents' Day (Mon Feb 15) skipped, its last
  follow-up 2 goes Wed 2027-02-24 and the result is read about Wed 2027-03-10. Both envelopes' Caps rows say so.

- **The two-app cap allows a third waitlist test** (main session, 2026-12-21, at Zach's yes; queue C18). G9's cap
  of two apps with an open test window (main session, 2026-12-18) now lets a third test run when it is a waitlist
  preview page with no live app, so the cleaners' condition-record test can send in January alongside the pet-sitter
  test. The cap still holds for tests with a live app: at most two of those at once. Daily sends are capped per
  mailbox ("One mailbox cap across tests", above).

- **Test a shared condition-record app for carpet and window cleaners** (Zach, 2026-12-21). The critic held both
  briefs for a record of the home's condition before the job (run critic-niches1, PR #206):
  [carpet pre-clean condition record](../briefs/2026-12-21-carpet-preclean-condition-record.md), 5/2/6/5, and
  [window glass condition record](../briefs/2026-12-21-window-cleaner-glass-condition-record.md), 5/3/6/6
  (evidence, willingness to pay, ease, risk). Its reason in both: the problem is well shown, but no buyer is shown
  asking for software or paying for it, so willingness to pay is 2 and 3. Zach chose to test anyway: the idea scored
  hold in two trades on separate evidence, and a waitlist page answers the open question, whether cleaners will
  pay, more cheaply than more research does. One waitlist demand test covers both trades with one accurate preview
  page, not a working app (as D1 for the pet-sitter test), with counts kept per trade. The
  [test plan](tests/2026-12-cleaners-condition-record-test-plan.md) is approved (below); the
  [envelope](tests/2026-12-cleaners-condition-record-envelope.md) still waits on his approval.
  **Demand B1: yes for this page** (Zach, 2026-12-21; queue C16). The page shows one plan and price and a "Choose
  plan" button whose dialog says nothing is for sale yet and nothing was charged. Price-click targets go into the
  prediction and pass mark per trade. The mechanism is the price click a separate build session is adding to
  `app-template`, with its results script (demand B2).
  **Zach's answers, same day** (queue C14, C15, C17, C18): the plan is approved as written (60 carpet and 60 window
  cleaners, the prediction, the pass and drop marks, and the price-click target of 4 at $12 a month); the test page
  uses version B of the sign-off step, an emailed copy of the photos and notes with no customer tap, follow-up 1
  asks cleaners whether they want a customer sign-off, and version A stays open for a pass; the name is
  **Beforecard**, with Zach's USPTO search still due before launch (queue C19); first notes go from Tue 2027-01-26
  to Thu 2027-02-11, with the result read about 2027-03-10 (moved from Jan 19 by the per-mailbox cap, same day).

- **Scout the three new niches now** (Zach, 2026-12-20). Lifts the "no scout runs while tests wait" cut (2026-12-18)
  for carpet and upholstery cleaners, independent florists and residential window cleaners, so expansion doesn't
  wait for Gate 1. Each runs once as its own Max-plan scheduled task, copied from `scout-max-pilot` with the same
  bounds (screen 12, research 5, write up 3, 120 minutes): `scout-carpet-cleaners`, `scout-florists` and
  `scout-window-cleaners`. They are off, have no connectors, and Zach starts each with Run now. The critic scores
  the briefs; Zach picks what gets tested. Other niches stay unscouted until Gate 1.

- **Scout runs use Fable, pinned** (Zach, 2026-12-20). Every scout task names `claude-fable-5-2` (or a later Fable
  Zach picks) explicitly instead of inheriting the account default, so briefs from different runs stay comparable.
  The critic stays on the model it was calibrated on; changing it means re-scoring the hand-scored set, like a
  prompt change.

- **Three more active niches** (Zach, 2026-12-20; queue D17). From the
  [ranking of the 76 sourced niches](research/2026-12-next-niches.md): carpet and upholstery cleaners, independent
  florists and residential window cleaners join organizers and pet sitters. Farmers-market vendors are avoided.

- **Workers and Resend stay on their free plans** (Zach, 2026-12-20; queue G8 and G4). Workers moves to the $5 paid
  plan once the lab has income and Zach is confident each app will earn. Resend is on the free plan: on 2026-12-20,
  15 of 3,000 monthly emails and 1 of 100 daily were used, and 2 of 3 sending domains. All apps share those limits;
  outreach goes from the Workspace mailbox, not Resend. Watch points the main session raises with Zach, not acts on:
  a CPU-limit error (`exceededCpu`) on sign-in in Workers Logs, a day above 50 app emails, or a new app needing a
  fourth sending domain.

- **Older niche scores marked superseded** (main session, 2026-12-20, under Zach's delegation rule). The 2026-12-07
  table in `niches.md` and `niches-quickscore.md` now say they are superseded by the sourced files in
  `research/niches/` and the ranking in [`research/2026-12-next-niches.md`](research/2026-12-next-niches.md) (#197).

- **The legal gate, defined** (Zach, 2026-12-20; queue D7, open since Dec 7). Any app name, logo or image passes it
  when: it uses no other company's names, marks, logos or art (naming a rival tool in plain words on a page is fine,
  without logos); a free USPTO trademark search on the name is done before launch and recorded in the test plan; and
  Zach signs off. Pokémon names, logos and card art stay out. A test page may use a working name before the search.

- **Stale-docs sweep: three calls** (main session, 2026-12-20, under Zach's delegation rule; Zach can overturn):
  1. **The pet-sitter test gets an accurate preview page**, the waitlist page, not a working app (queue D1 for this
     test). It is a waitlist test by design, and building an app is held for a pass.
  2. **The health check's cadence is written "about every 5 hours"** in `README.md`, `factory.md` and `guards.md`.
  3. **Cleanup review items 7 and 9 are declined.** Briefs keep their standing rules, because Zach's global rules ask
     briefs to carry them. One file per test applies from the next test on; the January plans stay as they are, since
     parts of them are frozen.

- **The lab's aim, active niches, rival names, Dependabot** (Zach, 2026-12-20; queue D4, D8, C6, B3):
  1. **Each app must bring in at least double its own cost.** Main session's reading of "cost", which Zach can
     overturn: hosting, email, payment fees, monitoring and the agent tokens spent building and running the app, not
     Zach's hours. Recorded in `plan.md` as the lab's aim. The critic gets a matching floor after Gate 1 (queue D16).
  2. **Active niches: professional organizers and pet sitters**, for now. Pokémon collecting is parked. Zach wants to
     expand to more niches quickly, so the main session starts a sourced scoring batch of the long list.
  3. **The pet-sitter page names Time To Pet and Precise Petcare**, as plain description, no logos.
  4. **Dependabot minor and patch updates merge on their own** once every required check passes; majors still wait.
     Alerts are Zach's to turn on (queue B3).

- **No friend-and-family intros as a channel** (Zach, 2026-12-20). Warm intros from friends and family are dropped
  from both January tests and from the lab's channels: they can't be repeated across the number of apps the lab
  plans to test, so a result that leans on them says little about the next app. Amends the C12 entry below.

- **Warm-channel sends, and the January beliefs** (Zach, 2026-12-20; queue C12). The warm-channel drafts in
  `autoshed-private` go as recommended: the two podcast emails from the Workspace mailbox; the free spreadsheets
  attached; no tracked link on pet-sitter drafts until the page is named (C4); the group post the week of Jan 4,
  only with the admin's yes; the guest pitch stays a closing offer. Zach also approved both test plans' beliefs and
  pre-mortems (#186) as written; they are now frozen.

- **January lists approved; widest net for pet sitters** (Zach, 2026-12-20; queue C11 and C5). The organizer list and
  openers as drafted. The pet-sitter list with every optional row in: outside Ohio, Ohio cities beyond the big four,
  and sitters "not taking clients". The main session's call on top (Zach can overturn): the eight likely-dead rows
  are sent only if their address passes the pre-send check, since bounces from a new mailbox hurt delivery of the
  rest.

- **The two blind readers of test replies** (main session, 2026-12-20, under Zach's delegation rule; Zach can
  overturn). As proposed in [`templates/reading-replies.md`](templates/reading-replies.md) (#186): two fresh
  sessions in `autoshed-private`, one on Opus and one on Sonnet, each seeing only the replies, the beliefs, the kinds
  of buyer and the rules, never the prediction, the pass mark or the other sheet. The main session merges the two
  sheets and lists where they differ; Zach settles those rows. Replies are marked once, at the read date.

- **Reply-reading rules written; who the two readers are is proposed** (research session, 2026-12-20; carries out
  Zach's demand N1 and N3 adoption below). The rules are in
  [`templates/reading-replies.md`](templates/reading-replies.md), and both January plans have their beliefs, kinds
  of buyer and "how a pass could be false" lines. Three details the adoption left open, each the main session's
  call: the two readers are two fresh sessions in `autoshed-private` on different models, with the main session
  merging and Zach settling (proposed, to be confirmed before January 5); replies are marked once, at the read date;
  each contact's kind of buyer is recorded in the send log when the list is approved.

- **Adopted from the demand-side and build-review comparisons** (Zach, 2026-12-20). From
  [the demand-side comparison](research/2026-12-demand-side-comparison.md) and
  [the build-review comparison](research/2026-12-build-review-comparison.md):
  - **Reply-reading rules before the January 5 sends** (demand N1, with N3): each test plan states its beliefs
    first, defines "describes the problem as their own", marks each reply supports, contradicts or neither with its
    quote, counts breadth by kind of buyer, and has two blind readers, with Zach settling differences. Each plan also
    gets a three-line note on how a pass could be false. The pass marks don't change.
  - **Four additions to `REVIEW.md`** (build N4): test and CI edits are reported, not settled by the same session;
    reviewers read the consumers of a changed status or value outside the diff; every kind of record against every
    action; three security lines.
  - **Security details stay out of public PR bodies and commit messages until the fix is deployed** (build N6). They
    go to `autoshed-private`; the public text says only "security fix, details recorded privately".
  - **Copy gstack's MIT-licensed worst-case values file** into `app-template` with its licence notice, and add one
    worst-case journey per app (build N7).
  - **An Actions policy that lets `owner-paths` run on `pull_request_target`**, for that one workflow only, in
    `app-template` and `tallybin`. Zach applies it.

  Still open: the demand-test price click (demand B1), before the third test; the critic's reach score (A1) waits
  until after Gate 1.

- **Quote checker and brief and report template** (main session, 2026-12-20, under Zach's delegation rule; Zach can
  overturn). Demand N2: `scripts/check-quotes.mjs` checks each quoted source in a scout brief, report-only at first.
  Build N5: briefs get numbered done-criteria, non-goals and a "Do not touch" line; reports open with
  `Failed or skipped`, `Also changed` and `Unverified` and answer each criterion by number; a blocked session asks
  one question with options.

- **Two more calls that are always Zach's, and an owner-only files gate** (Zach, 2026-12-20). From the
  [factory comparison](research/2026-12-factory-comparison.md), items N2 and N3. Changing who can sign in or act as
  whom (the auth model, roles, owner scoping) and any destructive change to a database that holds real users' data
  join "Always Zach's": a session that needs one stops and asks the main session. The app repos get an owner-only
  files check (`owner-paths`), with a PR label as Zach's mark for now; a separate GitHub identity for build agents
  with CODEOWNERS review comes before the first builder pilot (item B3). Item N1 (the preview deploy waits for
  `e2e`) carries out the 2026-12-19 testing decision and reverses the main session's earlier no on that wait.

- **Founding-year Payment Link settings** (main session, 2026-12-20, under Zach's delegation rule; Zach can
  overturn). From [`revenue/payment-link-settings.md`](revenue/payment-link-settings.md) and the
  [Stripe checklist](revenue/stripe-live-checklist.md), #176:
  1. **Shortened descriptor `AUTOSHED`**, so card statements don't cut the descriptor to `AUTOSHED T`.
  2. **Refund auto-approve stays on** in Managed Payments settings, matching the 30-day, no-questions refund rule.
  3. **A required custom field, "Email you use for Tallybin"**, on the Payment Link, to match payers to accounts.
     Skipped if the Dashboard refuses it with Managed Payments on.
  4. **A confirmation page, not a redirect**, after payment: Tallybin's `/checkout/success` can't show a Payment
     Link purchase.
  5. **Founding-member records live in `autoshed-private`**, kept by the main session, until the grant script in
     queue D14 is built.

- **Tallybin ledger edge cases** (main session, 2026-12-20, under Zach's delegation rule; Zach can overturn). Three
  questions the property tests raised about Tallybin's ledger:
  1. **No partial returns.** A purchase is all kept or all returned; a partial return is entered as two purchases.
     Fine for launch: the landing copy is per item.
  2. **A purchase invoiced and later marked returned** shows nothing owed and no credit. Accepted while accounts are
     invite-only; queue C13 shows a credit once a real user hits it.
  3. **Clients with more than 500 purchases:** the client page, the client list's total and "Mark as invoiced" can
     disagree past 500. Accepted: no test user is near it.

- **Outreach lists live in a private repo** (Zach, 2026-12-20; queue D6 and B6). Zach created the private
  `autoshed-private` repo, which also holds private reports and drafts. The three prospect lists (organizers, pet
  sitters, Counterlot's shops) moved there, and the public files are now stubs pointing to it. New lists go straight
  there. The repos themselves stay public.

- **Testing for agents** (main session, 2026-12-19, under Zach's delegation rule; Zach asked for items 1 and 2 as Fable
  sessions). After reading an article on agent verification loops: build briefs now give exact expected values, and
  sessions write tests first, reproduce a bug before fixing it, and never weaken a test to get green (session-brief
  template). Two app-template sessions follow, each ported to Tallybin: browser end-to-end tests for the critical
  journeys, required in CI; and property tests for money and permissions (Stripe webhook idempotence, ledger totals,
  owner scoping) before live Stripe the week of Jan 4. A hook guarding the end-to-end tests waits for the Phase 2
  builder agent. TLA+ skipped: nothing has concurrent workers on shared state.

- **Gate 1 is an event, not a date** (Zach, 2026-12-19). It passes when three tests have been read, each against a pass
  mark set before its first send, at least one a critic *test* pick, and the critic's rank order agrees with the outcomes
  in at least two. Jan 15 becomes a progress check: the main session reports where each test stands, and nothing passes
  or fails that day. Gate 2's date moves with Gate 1. From the 2026-12-19 state review (P1, queue D3).

- **State review follow-ups** (main session, via review-followups, 2026-12-19; Zach can overturn). From the
  [2026-12-19 state review](https://github.com/gebs2180/autonomy/pull/167), "Other actions for the main session",
  items 4, 5, 6 and 10:
  - **The accepted process cuts are written into the docs (X2).** Zach accepted D5's cuts on 2026-12-18. Applied
    now: one calibration run after each scout or critic prompt change until the set has ten hand-scored briefs, then
    before and after again (`factory.md`, `guards.md`); the drift report runs before a port, not weekly; "Changing
    the factory" steps 2 and 3 wait until a gate passes on a real result; `metrics.md`'s summary no longer promises
    an update at each gate; the brief template drops Rawmark's `.\gradlew.bat` and Docker pitfalls, and sends
    implementation choices to the PR body instead of here. `agents/critic.md` still says "before and after": it is
    the critic's prompt, so its wording changes with the next real prompt change, which also needs Zach's apply
    (queue E6). The cuts already done (no scout runs while tests wait, the reply Worker, no per-test validation doc)
    needed no edit.
  - **`factory.md` carries the delegation rule (X3)**, the main session's part in it, and a current "Running now":
    the scheduled `live-health` check and the CI preview deploys in Tallybin and `app-template`.
  - **The health check's real cadence is written down (O3)**: about every 5 hours, not every 30 minutes, in
    `guards.md`, `factory.md` and queue G11. The cron line is unchanged.
  - **Tallybin goes ahead despite the critic's "drop" as Zach's override (M1).** The rule "evidence 3 or lower means
    drop" (2026-12-08) binds the critic's verdict, not which ideas Zach tests. He overrode the deep check's hold on
    2026-12-08 and decided the build on 2026-12-18 after reading `critic-api2`'s drop (evidence 3). The brief's
    verdict stays "drop"; the outreach result settles it.
  - **The queue is tidied.** Header date; B13 and G13 to Closed (G13 done: CI deploys Tallybin on merge); the CI
    token leaves G9; H3 no longer waits on B2; G11 states the real cadence; C10 gets the Counterlot re-base line (A1).
  - **`metrics.md` (P4, O4):** Tallybin's row is `testing`, build decided 2026-12-18, first version live on preview
    2026-12-19 (1 day); the pet-sitter row's pass mark is marked answered; per-idea cost counts the API agent runs
    that worked on each brief; the weekly row starts, for the week ending 2026-12-20.
  - **Gate 1 as an event (P1)** is drafted under queue D3 for Zach's yes. `plan.md` is unchanged until he answers.
  - **`/state-review` runs on Zach's computer (I4).** The skill now says so, names fallbacks for the private folder,
    the live hosts, Actions secret names and the `gh api` merge deny rule, and forbids writing the private report
    into any repo.
  - Also fixed: the first-revenue entry below had lost its dollar amounts ("a $99 year counts as $8.25 a month").

- **Tallybin's first version: open items from its buyer-and-attacker read** (main session, 2026-12-19, under Zach's
  delegation rule; Zach can overturn). tallybin#14, #15 and #16 built the ledger, and CI deployed it to preview with
  Zach's new token.
  - **No separate demo.** Follow-up 1 now carries a per-organizer invite link, and the account opens with sample
    data, in place of the promised "no sign-up" demo. Changed in the test plan's follow-up 1.
  - **The pass-mark count leaves out Zach's own accounts** and anything in `ADMIN_EMAILS`.
  - **Accepted for now, while accounts are invite-only:** card numbers typed into fields other than the card label,
    and no rate limit on ledger writes. Both are revisited before `production`.
  - **Zach's:** the `/privacy` and `/terms` wording (legal), including the promise of 30 days' notice by email
    before Tallybin stops; and whether the 15-character password minimum stays.
- **First revenue: seven of the eight calls approved; production gets its own Cloudflare account** (Zach, 2026-12-19;
  relayed by the main session). From [the first-revenue plan](research/2027-01-first-revenue-plan.md), "Decisions for
  Zach", each as recommended:
  1. Sell as a sole proprietor now. Revisit an Ohio LLC at $200 a month, a second paid app or a contract to sign.
  2. Activate the lab's own Stripe account in live mode, with Managed Payments, the week of Jan 4. Zach does this
     himself.
  3. List price $12 a month or $120 a year. Founding members pay $99 for a year, once, with no auto-renewal, and
     keep that price at renewal.
  4. Offer the founding year on day 14 to each account with a real purchase. Early access stays free until
     2027-03-31.
  5. Charging through a Payment Link while Tallybin stays on `preview`, capped at 20 payments, is approved as a
     launch from Jan 17 once the terms page is live. Production follows in February.
  6. A short terms page and a 30-day full refund, drafted for his read on Jan 10.
  7. A yearly payment counts as one-twelfth a month toward the $200-a-month switch back to the API.
  - Call 8, an hour with an accountant before the first sale, is skipped for now (Zach, 2026-12-19). At most 20
    payments of $99 are at stake, and the vendor's license and trade-name questions are cheap to fix later. Revisit at
    tax time, at $200 a month, or by using Ohio's free Small Business Development Center advising.
  - **Cloudflare preview-deploy tokens:** the risk that a preview token can reach production is accepted until the
    first app charges money from `production`. Before that, production moves to its own Cloudflare account.
- **First-revenue plan: the main session's calls** (main session, 2026-12-19, under Zach's delegation rule; Zach can
  overturn). From the "Decided here" section of
  [the first-revenue plan](research/2027-01-first-revenue-plan.md):
  - First revenue means the first real payment from a business that isn't the lab, as section 1 of the plan
    defines it.
  - The founding-year offer goes on day 14 only to accounts with a real entry; inactive accounts get no offer.
  - The Payment Link is limited to 20 payments, and the suggested card descriptor is `AUTOSHED BOWERKEEP`
    (`AUTOSHED TALLYBIN` before the 2026-12-21 rename).
  - The main session matches payers to accounts by email, from Zach's weekly line.
  - The `metrics.md` additions in section 5 are adopted. A $99 year counts as $8.25 a month, shown beside the cash.
  - One plan, one user, no tiers.
  - Added by the main session: before the first app goes to `production` and charges money, production moves to its
    own Cloudflare account. Cloudflare can't limit a token to one Worker or database, so each app repo's preview-deploy
    token can edit every Worker and database on the lab account, production included. The 2026-12-18 exception
    assumed a preview-only token. Until production holds paying customers, the risk is accepted, pending Zach's
    answer in the morning summary.
  - Zach's eight decisions in that plan's "Decisions for Zach" section are his and still open (queue D13).
- **Delegated calls: H1, D9, G9 in part** (main session, via the delegated-calls session, 2026-12-18; Zach can
  overturn). From the [queue](zach-queue.md)'s "Delegated to the main session" table:
  - **H1, the three 2026-12-14 entries marked "wording to confirm":** checked against the session transcripts. The
    pilot runs entry matches what Zach asked for (he started the critic runs and named the scout's niche), so the
    marker is gone. The docs cleanup entry already matched his request and had lost its marker. The first-versions
    entry quoted the app-first review's restatement as his words; it now quotes what he wrote, with the same meaning.
  - **D9, the whiteboard: retired.** `plan.md` is the only launch plan. The board (a claude.ai artifact) hasn't been
    kept in step since 2026-12-04, and syncing it would cost Zach time for no reader; `plan.md`'s "keep the two in
    step" line is gone and the README link is marked as a Dec 4 snapshot. The artifact itself is left as it is:
    deleting it is Zach's, and nothing needs it gone.
  - **G9, a cap of two apps in test at once.** At most two apps have an open test window (outreach sent, result not
    yet read) at the same time. A third test's outreach waits until one of the two passes, is killed or is parked.
    A parked app (Counterlot today) doesn't count, but stays on the health check until it is torn down. Why: the
    [operations review](reviews/2026-12-14-live-app-ops.md) puts an app in active test at 2.5 to 4 hours of Zach's
    week, so two already take most of his 8 hours. Today that is Tallybin and, from Jan 5, the pet-sitter test.
  - **G9, a scheduled health check before Gate 1: already done.** The `live-health` workflow
    ([guards](guards.md), "Live health check") has run on a schedule since 2026-12-15, and every scheduled run so far
    passed. GitHub starts it every four to six hours rather than every 30 minutes as the cron asks, which is within
    the "floor, not a pager" limit `guards.md` already states. The teardown notice rule (a promise to users) and a
    stored deploy token for CI stay with Zach (queue G9).

- **`/state-review`, a repeatable whole-lab review on Claude Fable** (asked for by Zach, 2026-12-18; how it is built
  decided by the build session the same day; Zach or the main session can overturn). The skill is in
  `.claude/skills/state-review/`; when to run it is in [`factory.md`](factory.md#state-review).
  - **Model:** frontmatter `model: fable`, the alias Claude Code's docs list (the exact id `claude-fable-5-2` isn't
    in them). The docs say a skill's `model` applies only to the turn that runs it, so Zach also starts the session
    with Fable picked.
  - **Runs in the main conversation, not `context: fork`**, so Zach can watch it and it starts its own dimension
    subagents. `disable-model-invocation: true`: only Zach starts it.
  - **Tools:** `allowed-tools` only pre-approves read-only `git`, `gh` and the two guard scripts (the docs say it
    doesn't restrict); `disallowed-tools` blocks workflow dispatches, reruns, PR and issue comments, rulesets and
    `terraform plan` while it runs. The repo's deny rules still apply. `.claude/settings.json` is unchanged.
  - **Caps:** at most 5 actions for Zach and 10 for the main session per report, and a findings cap per dimension
    (weak points 7: reviews that produce dozens of asks).
  - **Writes two files only:** the public report by PR, the private one in `autoshed-private`. The main session
    moves its asks into the queue.

- **Early access is not a launch; Tallybin's use-based pass mark set** (Zach, 2026-12-18; relayed by the main
  session). Answers queue G7 and the rest of D1.
  - Early access means free, invite-only accounts for people who reply to outreach, on the `preview` environment,
    with an early-access banner. Giving those accounts is not a launch. Zach's launch approval applies when an app
    goes to `production` or charges money. Tallybin's access mode is `invite`. The invite code reaches organizers
    in a reply or in follow-up 1's link, so nobody has to write back to get in.
  - Tallybin's first-version prediction and pass mark, drafted by the main session, are approved as written
    ([test plan](tests/2026-12-organizer-ledger-test-plan.md)). Pass: at least 2 organizers enter a real client
    purchase within 14 days of their account, and at least 2 replies describe the problem as their own.
- **Tallybin's first version and the template work before it** (main session, 2026-12-18, under Zach's delegation
  rule; Zach can overturn). Calls from [queue](zach-queue.md) D1's delegated part:
  - **Cut list:** receipt photos are out of Tallybin's first version (the app-first review's recommendation: storage,
    and photos that can show card digits). They come back if the test passes.
  - **The six old Columbus drafts** stay held. They are rewritten from D2's openers when Tallybin's sends are near,
    with the link to the app in follow-up 1, not the first note.
  - **Template additions first**, from the review's list (section 5): 1, the owner-scoped table helper and isolation
    test; 2, access mode (closed, invite or open) with an invite-code sign-up; 3, the account page with export and
    delete; 5, admin usage counts. Built in `app-template` through its orchestrator, after the CI preview deploy,
    then ported to Tallybin before its build. The other six wait for an app that needs them.
  - **G12:** the template preview's daily Cron Trigger isn't deployed, which keeps Workers Free's slots for the apps.
  - **Tallybin's new prediction and pass mark** are drafted in its test plan for Zach's yes; the 2026-12-07 ones stay
    as written until he answers.
- **New-app Terraform: how it is built** (build session, 2026-12-18; Zach can overturn any in review). Item 3 of
  the entry below, in [`infra/apps`](../infra/apps/README.md):
  - **One config, one file per app.** `infra/apps` holds a module (`modules/lab-app`) and one `app-<slug>.tf` per
    app, added by a session's PR; one state key, `apps/terraform.tfstate`, in the existing R2 bucket. Rejected: a
    folder and state per app, which repeats the backend and providers for every app.
  - **The new IDs reach `wrangler.jsonc` through Actions variables.** Terraform sets `PREVIEW_D1_DATABASE_ID`,
    `PREVIEW_TURNSTILE_SITE_KEY`, `PREVIEW_D1_DATABASE_NAME` and `PREVIEW_HOST` on the new repository; the session
    that runs `new-app` reads them with `gh variable list` and commits them in its rename PR. Zach copies nothing.
    Rejected: Terraform committing to `wrangler.jsonc` (the ruleset blocks direct pushes, and it would rewrite a file
    the template owns).
  - **The Turnstile secret key stays in the Terraform state**, because the provider reads it back. Zach can pipe it
    from `terraform output` into `wrangler secret put` without seeing it. This state, unlike the other two, holds
    secrets; it is in the same private bucket.
  - **Tokens:** a new Cloudflare token, `terraform-apps`, with only Account D1 Edit and Turnstile Edit on the lab
    account; for GitHub, Zach's own `gh auth token`, in the shell for the apply only. A fine-grained GitHub token
    would be narrower but is one more token to create and renew.
  - **Safety:** the D1 database has `prevent_destroy`; the repository is archived, not deleted, if an app is removed,
    and ignores changes to `template`, so nothing replaces it.
  - **The lab account ID is a default in `variables.tf`**, not a tfvars file: it is already public in every app's
    `wrangler.jsonc`, and this saves Zach a file.
  - **Provider versions are pinned once**, in `infra/apps/versions.tf` (Cloudflare `5.30.0`, GitHub `6.13.0`); the
    module names sources only, so a Dependabot bump is one change.
- **Fewer manual steps for Zach until the builder agent runs** (Zach, 2026-12-18; relayed by the main session). He
  has less time for the lab than planned, so four changes:
  1. **The main session decides the small things.** Anything reversible that involves no money, accounts, domains,
     legal, which ideas get built or launch approval is the main session's call. It records each call here and
     lists them in a weekly summary (the weekly row from weak points 8: buyers contacted, replies, conversations,
     tests read, Zach's hours, cash out). Zach can overturn any call, and keeps one 30-minute sitting a week for what
     the rules keep his. In the same answer he accepted the queue's "proposed to drop" items (C9, E2, E5, F1–F3)
     and D5's process cuts. Moved items are in the queue's [Delegated](zach-queue.md#delegated-to-the-main-session)
     section.
  2. **CI deploys each app to preview on merge** (Hosting autonomy step 1, preview only): migrations, deploy, smoke
     test. Production stays Zach's button. Cloudflare offers no workload identity for GitHub Actions, so this is an
     exception to "no long-lived keys for CI": one Cloudflare API token per app repo, as a GitHub secret, scoped to
     that account's Workers and D1 and nothing else, created and pasted by Zach, with an expiry date in his calendar.
  3. **A new app's setup becomes one `terraform apply`**: the repo, the preview database, the Turnstile widget and
     the non-secret settings, written by a session and applied by Zach. Secrets are still pasted by Zach.
  4. **Outreach drafts wait in the Workspace mailbox** for Zach to read and send; the send stays his. Set up in early
     January, before the first send, since it needs a connector to that mailbox.
  - Should move: Zach's hours per week (the weekly row), and his minutes per redeploy and per new app.
- **First versions test by test, with an accurate preview as the fallback** (Zach, 2026-12-18; relayed by the main
  session). Answers [queue](zach-queue.md) D1 questions 1 and 2. This settles how the 2026-12-14 "working first
  versions" direction applies:
  - A test gets a working first version before outreach when the app passes the four-part rule (one person can use
    it alone on day one; at most three build sessions and a review; nothing on the never list; usable in the test
    window) **and** the build doesn't delay a send. Otherwise the test gets an accurate preview: a clickable mockup
    and a short video of the screens, labelled as a preview, on the landing page.
  - Gate option A: first versions are Phase 1 test builds. Sessions build from a brief and Zach deploys; builder
    agents and automatic deploys stay behind Gate 1.
  - Outreach is unchanged: the first note is plain text with no link, and asks a question. The link to the app or the
    preview goes in a reply or in follow-up 1.
  - **Tallybin gets a build now.** It passes the rule, and no send can go out before Jan 5 anyway (Form 1583, the
    warm-up), so the build delays nothing.
  - Zach's reasoning: a working app lets a reader start using it from the link without writing back, but it costs
    more of his hours and live customer data from day one. Running both kinds gives the lab its own numbers.
  - Should move, compared between build tests and preview tests: after the link, the share of clicks that become an
    account or sign-up and, for builds, a first real entry; and Zach's hours per test (builds expected near 7–9,
    previews 3–4). Looked at again at Gate 1.
  - Still open from D1: Tallybin's cut list and the six old drafts, whether early access is a launch (with G7), G1's
    operations gaps, the template additions, and Tallybin's new prediction and pass mark.
- **Counterlot parked; it comes back with a wider net** (Zach, 2026-12-18; relayed by the main session). No
  follow-ups to the ten card shops emailed on 2026-12-07, and no separate sends to the six never contacted. When
  Counterlot returns, it gets a larger outreach list run through the same envelope process as the other tests, rather
  than more touches on a small subset. The app stays live as it is; its redeploy (queue G13) and its open questions
  (C10) wait until then. Should move: shops reached per test, toward a list big enough to read a result from.

- **The support promise: an answer within 2 business days, later from the ops agent** (Zach, 2026-12-18; relayed by
  the main session). Mail to `support@autoshed.app` (routed to Zach's inbox since today, queue G3) gets an answer
  within 2 business days. Zach answers it until the ops agent exists; at Hosting autonomy step 3 ([plan](plan.md))
  the ops agent answers it on its own inside that promise, handing Zach anything about money, accounts, data
  deletion or legal, and any bug it can't reproduce. Nothing is built for it now: the ops agent is a later phase.
  Should move: support mail answered inside 2 business days, toward all of it.

- **The critic stays on the API; the scout stays on the Max plan** (Zach, 2026-12-18; relayed by the main session).
  The critic pilot scored the same two briefs both ways ([metrics](metrics.md#agent-runs-on-the-max-plan)). The Max
  run cost nothing visible, opened its own PR and got CI, but cloud sessions are refused by more sites (Pet Sitters
  International, Rover, Capterra returned 403) than the API agents' server-side fetch. The API critic read all 20
  cited URLs and found a quote `hcpetsit.com` doesn't carry, which drops the pet-sitter brief's evidence to 2; the Max
  critic never checked that page and scored 5. A critic has to verify the sources a brief cites, so it stays on
  `agent-run.yml` (about $1 a run); the scout, which can route around a refused site, stays on the Max plan.
  `critic-max-pilot` stays switched off. Should move: critic runs whose spot-checks miss a failing source, toward
  zero.

- **Max-plan pilot passed; the scout moves to the Max plan, on demand** (Zach, 2026-12-18; relayed by the main
  session). `pilot4` (scheduled task) against `pilot3` (API), both from `f44f180`, read out in
  [metrics](metrics.md#agent-runs-on-the-max-plan). The Max run used almost none of Zach's windows, took 7.5 minutes
  against 12.3, hit no permission prompts and stayed in bounds. Both runs found the same solo-sitter backup lead; the
  API run filed it and the Max run dropped it as covered, and Zach judged dropping it the better call. From now on,
  scout runs are the `scout-max-pilot` task (renamed or copied per niche) started with Run now; `agent-run.yml` stays
  for calibration and as the fallback. Found in the pilot: the pause check can't read `AGENT_RUNS_PAUSED` through
  the cloud proxy (403), so the task's on/off switch is the only kill switch. Whether a scheduled run can open its
  own PR is still untested. Next: the same pilot for the critic on a real batch. Should move: API dollars per scout
  run to zero, with brief quality and Zach's minutes no worse.

- **Max-plan pilot approved; back to the API at $200 a month** (Zach, 2026-12-18; relayed by the main session). The
  [proposal](proposals/2026-12-max-subscription-agents.md)'s pilot is approved as written: scheduled scout `pilot4`
  against API scout `pilot3` on pet sitters, same commit, scored blind by the API critic, with the proposal's pass
  marks. Runs stay on demand (Run now) until Gate 1. A run may take at most 10% of the weekly limit and half of one
  5-hour window, to be reset after the pilot shows the real share. No `gh pr merge` deny rule yet: it would block
  `--auto`, and the pilot shows whether the cloud proxy allows a merge at all. The agents move back to the API when
  the apps take **$200 of real revenue in one calendar month**. Should move: API dollars per scout run toward zero,
  with brief quality and Zach's minutes per run no worse.

- **Scout and critic on the Max plan until the apps earn** (Zach, 2026-12-17; relayed by the main session). Until the
  apps bring in real revenue, the scout and critic run on Zach's Claude Max subscription instead of the API, then
  move back. How, in the [proposal](proposals/2026-12-max-subscription-agents.md): Claude Code cloud scheduled tasks,
  first-party features only, no subscription token in our own harness, the Agent SDK or GitHub secrets. **Pilot
  pending Zach's approval:** one scout run as a scheduled task against one API run on the same niche, with pass marks
  set in the proposal. Until it passes, runs stay on `agent-run.yml`, and the factory's gate stands: no scheduled
  scout runs before Gate 1 unless Zach says so. Should move: API dollars per scout run toward zero, with brief quality
  and Zach's minutes per run no worse.

- **Deny rules and a review guide** (Zach, 2026-12-17), from Anthropic's "Rethinking Claude Code best practices"
  (claude.dev, 2026-12-16, <https://claude.dev/blog/rethinking-claude-code-best-practices/>):
  - **Deny rules:** a "never" written in `AGENTS.md` is still the model's call. A mistake that can't be undone is
    enforced as a permission deny rule in `.claude/settings.json`, which Claude Code checks before the auto-mode
    classifier sees the call. This turns two prose rules into guards: "I run every command that changes a server"
    and "secrets never pass through a session". This computer is native Windows, so the Claude Code sandbox isn't
    available and the deny rules are the only deterministic guard. Only Zach edits the rules; what they cover is in
    [guards](guards.md#claude-code-deny-rules).
  - **`REVIEW.md`:** a short guide `/code-review` reads from the default branch: what failure means here, a file and
    line for every behavior claim, skip what CI checks, at most five nits (uncapped nits caused 50+ review rounds in
    the article).

- **Ops kit items B and E in the apps: how they are built** (build session, 2026-12-16, items B and E of the
  [live-app ops review](reviews/2026-12-14-live-app-ops.md); Zach can overrule in review. Which Sentry account and
  the support promise stay his, queue G2 and G3). Built in `app-template`, `tallybin` and `counterlot`, one PR per
  repo for B and E together, since both touch the same files. Each app's `docs/ops/monitoring.md` has the commands.
  - **Sentry:** `@sentry/cloudflare`, pinned exactly. It runs only when the Worker has a `SENTRY_DSN` secret;
    without one the handlers run unwrapped and nothing is sent. All data collection is off, with no breadcrumbs or
    tracing, and every string is scrubbed of addresses and tokens before it leaves. Sentry must be named on each
    app's privacy note before its DSN is set.
  - **Two optional secrets outside `secrets.required`:** `SENTRY_DSN` and `MAINTENANCE_BANNER`. Wrangler refuses to
    deploy while a required secret is unset, and these must be able to stay unset. An exception to the
    2026-12-04 rule that every secret is listed.
  - **The banner is a secret, not a var:** `wrangler secret put` / `delete` changes it in seconds with no code deploy.
    A var would need a merged PR and a deploy. Text past 300 characters is cut, never a config error, so a banner set
    in an incident can't take the pages down.
  - **Support address:** the `SUPPORT_EMAIL` var, default `support@autoshed.app`, is Reply-To on all app mail and the
    footer's Help link. It needs an Email Routing rule before the first deploy that carries it.
  - **Alerts on Resend, to `ADMIN_EMAILS`:** a request 5xx (per route), a failed send and a failed cron run, at most
    once an hour per kind and 10 an hour in all. Each is claimed atomically and recorded in `ops_failure`. A cap,
    because Resend's free 100 a day are shared by every app on the account. In Counterlot, the existing draw and
    email job alerts stay outside the cap, so request noise never hides a failed draw.
  - **Email counter:** sends per UTC day in `email_send_count`, one warning a day at `EMAIL_DAILY_ALERT_AT` (80).
  - **Daily summary on a Cron Trigger at 08:00 UTC:** new in the template and Tallybin; Counterlot already had one.
    That brings the account to 5 of the 5 Cron Triggers Workers Free allows, once both deploy (queue: Zach to check).
  - **Migration guard in CI:** fails on a drop, a rename, or a `NOT NULL` column without a default, unless the
    migration has a `-- migration-guard: <reason>` line. Counterlot's `0003_drop_last_release.sql`, already applied,
    was given that line.
  - Not built, because each needs a paid plan or a new account: Cloudflare usage notifications, Resend usage alerts,
    Sentry's uptime monitor, a pager.
- **The two free warm-channel tools: what they are and where they live** (build session, 2026-12-15, carrying out D2
  and the outreach review's "give before asking"; Zach can overrule in review). An organizer returns tracker and a
  sitter holiday slot planner, as `.xlsx` in [`outreach/free-tools`](outreach/free-tools/README.md), built by a
  script and saved with values after an Excel recalculation so viewers that don't calculate still show results. The
  planner's default rule is regulars first (100 points), then 10 points per year as a client up to 5 years, then
  whoever asked first; each sitter changes the numbers. Until the test pages host them, Zach attaches them by hand.
  The drafts that use them are in the private folder.
- **What stays off the public organizer list** (build session, 2026-12-15; Zach can overrule). A business whose trade
  name or web address is a person's full name is left off the public
  [list](tests/2026-12-organizer-outreach-list-ohio.md) and noted in the private folder; a first name in a trade name
  is fine, as before. A business whose site says sessions are paused is listed as held.
- **The live health check: what it checks and when it fails** (build session, 2026-12-15, ops kit item A of the
  [live-app ops review](reviews/2026-12-14-live-app-ops.md); Zach can overrule in review, and whether a schedule
  that runs on its own is OK before Gate 1 is still his, queue G9). A GitHub Actions workflow every 30 minutes, in
  `autonomy`, reading the hosts in `scripts/live-hosts.json`: the apps' smoke checks, the `autoshed.app` pages, and
  deploy drift through GitHub's public compare API (no token). Drift fails only 72 hours after the first undeployed
  merge, so a merge doesn't page Zach before he could deploy it; the template's preview only warns. The checks are a
  copy of the smoke script's, not a run of it, so a check added to an app's `main` doesn't fail before it is deployed.
  Failed runs reach Zach by GitHub's failed-workflow email. Details: [guards](guards.md#live-health-check).
- **How D2 is carried into the outreach docs** (build session, 2026-12-15, within D2 and G10; Zach can overrule in
  review). Three choices D2 left open:
  - **Mail flow:** the Workspace mailbox is `zach@hello.autoshed.app`, with `hello.autoshed.app` as the Workspace
    primary domain and its MX at Google. Replies, bounces and auto-replies land in the mailbox; a Workspace routing
    rule copies each inbound message to `log@in.hello.autoshed.app`, which Email Routing hands to the reply Worker,
    now log-only. DMARC reports go straight to `dmarc@in.hello.autoshed.app`. The digest stays on Resend, from the
    root domain. Chosen so Zach reads, answers and sees bounces in one place while the Worker still counts. A routing
    rule rather than Gmail forwarding: no confirmation code mailed to a log-only address, it can't be switched off
    from the mailbox, and Gmail forwarding skips spam, where an opt-out or a bounce might land. Zach confirmed
    `hello.autoshed.app` as the Workspace domain, in a separate Workspace account, the same day (relayed by the main
    session); the Terraform and Worker were changed to match the same day
    ([infra/outreach-dns](../infra/outreach-dns/README.md)).
  - **Stop rules per channel:** default counts and checkpoints for a three-week test in the
    [envelope template](tests/envelope-template.md#stop-rules), approved or changed by Zach in each envelope.
  - **Pause switch:** `AGENT_RUNS_PAUSED` (`agents/README.md`, "Pausing every run" and "Build choices").
- **The `autoshed.app` site Worker: page, tracked links and how they count** (build session, 2026-12-15, carrying
  out D2 and G10 P1; Zach can overrule in review). Links are `autoshed.app/go/<channel>/<campaign>`, one campaign per
  test page, from an allow-list in code. Clicks are counted per day in D1 with no IP, user agent or cookie, bots
  apart; no first-touch cookie, since `utm_source` and `utm_campaign` reach the page. DNS comes from the Worker's
  custom domains, not Terraform. Contact address on the page: `hello@hello.autoshed.app` unless Zach picks another.
  Details: [workers/autoshed-site](../workers/autoshed-site/README.md).
- **Outreach (D2) and the AutopilotKit pointers (G10), as recommended** (Zach, 2026-12-15). From the
  [outreach review](reviews/2026-12-14-outreach-effectiveness.md), decisions 1 and 3–8 (2, Counterlot's follow-ups,
  was settled the day before):
  - **No cold outreach through Resend.** Its terms ban it, and the account is shared with Rawmark and Combpatible.
    Outreach goes from a Google Workspace mailbox on the outreach domain, about $7 a month; Zach sets it up. Resend
    stays for the digest and the apps' own mail. How O2 sends (mailbox API or one-click drafts) is decided at O1's
    gate.
  - **Notes and rhythm:** the review's rewritten notes. First note Tuesday to Thursday, 9 to 11 AM local; follow-up 1
    three business days later, with the link; follow-up 2 five business days after that, the last touch.
  - **`{opener}`** becomes a fourth merge field: one line per business, drafted from its own site, approved with the
    list. No opener states something the site doesn't say. An opener Zach rewrites counts as an edit toward O1's gate.
  - **Test size:** 100 to 120 contacts for tests not yet started, pass marks set as counts at that size. Two counts:
    "replied yes or asked for the page" (interest) and page sign-ups (stricter). Tallybin's prediction and pass mark
    (2026-12-07) stay as written.
  - **First warm channels:** organizers, the host of the podcast that voiced the problem; pet sitters, that
    podcast's guest form, then the admin of the large dog-walker Facebook group. Zach sends from his own accounts.
    Backed by the [creator-channels research](research/2026-12-creator-channels.md).
  - **Who runs this:** a plain page at `autoshed.app`, one line on each test page, and Zach's full name as sender.
  - **Social routes:** a card shop's own social page or Discord may be recorded as a contact route, messaged by hand.
    Not for the other niches.
  - **G10, adopt now:** a tracked link per channel and the stop rules, with the outreach work; one pause switch for
    agent runs. **With E2:** daily caps with an 80% alert. **Later phase:** the error-triggered fix run and merge by
    risk. Details: [AutopilotKit review](reviews/2026-12-15-autopilotkit.md).
- **One rules file for every coding tool: `AGENTS.md`** (Zach, 2026-12-15). Project rules move from `CLAUDE.md` to
  `AGENTS.md`, which Codex reads directly; `CLAUDE.md` becomes `@AGENTS.md` plus anything only Claude Code needs.
  Global rules: `~/.codex/AGENTS.md`, imported by `~/.claude/CLAUDE.md`. The app repos follow in their own PRs.

- **Packaging the lab as a product: an open question, not now** (Zach, 2026-12-15). Revisit after Gate 1 passes once
  and each stage has run more than once without rescue. Until then, keep settings in config and the template and
  prompts apart from his own data. Details: `plan.md`, "Later: packaging the lab".

- **Working first versions, not only landing pages, ready when outreach goes out** (Zach, 2026-12-14). In his words,
  asking for a Fable review of it: "plans to build out initial versions of apps instead of dashboards by the time we
  do outreach". The [app-first review](reviews/2026-12-14-app-first-plan.md) restates this as "initial working
  versions of apps, not just landing pages and mockups"; that line is the review's wording, not his. (Corrected
  2026-12-18 against the session transcript by the delegated-calls session; the meaning is unchanged.) This replaces
  the 2026-12-06 line that most ideas are still tested with a page first. How it applies was settled on 2026-12-18
  (queue D1 and G7, entries above).

- **Phase 1 pilots run: critic `cal1` and `cal2`, scout `pilot1` and `pilot2`** (Zach dispatched them,
  2026-12-14; recorded by the docs cleanup session; checked against the session transcript 2026-12-18). A record of
  results, not a new rule:
  - `cal1`, the critic pilot and calibration run 1: 3 of 4 verdicts matched Zach's, 5 of 5 pairs in order, $0.87 of
    the $5 cap in 3.3 minutes. Every web fetch was refused, so no source was spot-checked; the fix is in
    `agents/README.md`, "Critic spot-checks". Details: `agents/critic.md`, "Calibration runs".
  - `cal2`, the "after" run for the agent output change (#103), the same day: 3 of 4 verdicts, the critic
    spot-checked sources this time, $1.44 in 4.9 minutes (`agents/critic.md`, "cal2 notes").
  - Scout `pilot1` (PR #98, closed: it was dispatched with the placeholder niche) and `pilot2` (PR #101, still open):
    `pilot1` filed 0 briefs ($0.22); `pilot2` (professional organizers) filed 1 brief ($3.14 of $8, 7.7 minutes).
    #101 is read and closed with the main session ([queue](zach-queue.md) B13).
  - The run workflow, the OIDC sign-in and `run_status` worked in a real run. The Dec 17 budget step is proposed for
    dropping ([queue](zach-queue.md) E2).

- **Docs cleanup: one queue page, an archive folder, build choices beside the code** (docs cleanup session,
  2026-12-14, acting on Zach's request for a full documentation cleanup the same day; Zach can overrule in review).
  What waits on Zach is on one page, `docs/zach-queue.md`, kept by the main session; other docs point there. Finished
  docs move to `docs/archive/` with a one-line header saying why and when. Build sessions' implementation choices go in
  the README beside their code; `decisions.md` keeps a one-line pointer. Reviews are indexed in
  `docs/reviews/README.md` and never edited after they merge.

- **Agent output: briefs refused, PR body shown as plain text; critic gets cited URLs in its task message** (build
  session, 2026-12-14): moved on 2026-12-14 to `agents/README.md`, "Build choices", beside the code it describes.

- **Reply Worker trusts a sender only after Email Routing authenticates it** (security-fix session, 2026-12-13; from
  the 2026-12-14 security review, M6; Zach can overrule in review). A message counts towards a test or suppresses an
  address only when the first `Authentication-Results` field (authserv-id `mx.cloudflare.net`) shows DMARC passing
  for the From domain, or a DKIM pass signed by the From domain or a parent of it. Everything else is logged as
  unverified, forwarded and flagged in the digest, with no automatic effect. A bounce suppresses only a contact in
  `send`. Logging stops at 300 messages a UTC day (mail is still forwarded), and the digest lists at most 100
  messages and counts the rest. Kept the triage label as is and added a `sender_verified` column rather than a new
  `unverified` label, so a real opt-out from an unauthenticated domain still reads as an opt-out to Zach.

- **Agent run workflow build choices** (build session A, 2026-12-10): moved on 2026-12-14 to `agents/README.md`,
  "Build choices".

- **Phase 1 agent Terraform choices** (build session B, 2026-12-10): moved on 2026-12-14 to
  `infra/anthropic/README.md`, "Build choices".

- **Phase 1 runtime decisions: the memo's recommendations, all three** (Zach, 2026-12-10). From
  `docs/archive/phase1-readiness-2026-12.md`:
  1. **GitHub access, option A:** agents get no GitHub credential. They clone the public repo, write files and a PR
     body to the session's output folder, and the run workflow pushes and opens the PR with its own short-lived
     `GITHUB_TOKEN`. Zach turned on "Allow GitHub Actions to create and approve pull requests" the same day.
  2. **Runtime:** Claude Managed Agents in the `scouts` and `critic` workspaces, started by a manual
     `workflow_dispatch`, each session with a hard budget in dollars and a `run_status` custom tool the workflow
     answers from the session's own usage.
  3. **Models and pilot caps:** both agents on Claude Opus 5.5. The critic pilot is calibration run 1, with a $5
     session budget. The scout pilot has an $8 session budget.
  - Riding along, on the main session's recommendation, which Zach accepted with the three: the monthly workspace limits
    stay at $20 scouts and $10 critic through the pilots and are set again on Dec 17 from measured spend; the
    Tallybin brief joins the calibration batch as a blind, scored-but-not-calibration brief, its "No critic run" note
    reset, so Gate 1 has the critic's blind score for both live tests.

- **The factory is written down in one place** (Zach, 2026-12-10). `docs/factory.md` maps every stage, gate, approver,
  check and metric, using the five headings of Warp's Open Factory Spec (agents, workflows, automations, governance,
  evaluation) without its format or runtime. Session briefs start from `docs/templates/session-brief.md`, so the
  standing rules and known pitfalls travel with every session. Should move: fewer briefs that go out missing a rule
  or pitfall (the first app-template tests brief did). Changes to the factory now say which number they should move,
  and are looked at again at the next gate.

- **O1 build choices** (build session, 2026-12-10; Zach can overrule any in review). Within the approved outreach
  plan, for `infra/outreach-dns`, `workers/outreach-replies` and the O1 docs:
  - DNS in its own Terraform root, `infra/outreach-dns`, with `cloudflare/cloudflare` pinned exactly at `5.30.0` and
    state in the existing R2 bucket under its own key. Resend's DKIM is a TXT record (`resend._domainkey`), not the
    CNAMEs the brief expected; its return path is `send.hello.autoshed.app`, so it never clashes with Email Routing's
    MX on `hello.autoshed.app`.
  - DMARC `rua` goes to `dmarc@hello.autoshed.app`, routed through the reply Worker, so no personal address is in the
    repo.
  - The Worker logs before it forwards and never lets a logging error block a forward; a forward error is thrown so
    the sender retries. Rows are unique per Message-ID. Only the first 64 KiB of a message is parsed (Workers Free
    CPU limit).
  - `FORWARD_TO` and `DIGEST_TO` are Worker secrets, not vars, to keep Zach's address out of the repo.
  - Opt-out keywords, beyond the brief's "no thanks", "unsubscribe" and "remove": "opt out", "not interested", "stop
    emailing", "don't email us". Matched only outside quoted text, because every note's footer says "no thanks".
  - Two Resend keys, both sending-only and limited to the subdomain: one for Gmail's SMTP, one for the digest.
  - The Worker is deployed before the Terraform apply, because the routing rules name it.
  - Bounces and complaints in O1 are read from the Resend dashboard and added to the suppression list by hand: Resend's
    return path receives most bounces, so the Worker sees few. Resend webhooks are left for the O2 sender.

- **Outreach autonomy plan approved, without paid ads** (Zach, 2026-12-10). `docs/outreach-autonomy.md`: stages O0–O3,
  each with a gate; a per-test send envelope enforced in code; the `hello.autoshed.app` subdomain; replies through
  Cloudflare Email Routing; a virtual postal address; pet sitters as the first O1 test from Jan 5. Paid ads are left
  out to keep costs down. The O1 setup is built now; the sending tool waits for O1's gate.

- **Every test page gets a page check before outreach** (Zach, 2026-12-09). Two steps, in
  `docs/tests/page-check.md`: the headline must state the brief's problem in the buyer's words, and a fresh agent
  that sees only a screenshot must say what the page is, who it's for and what looks generic. Taken from a design
  article (Tobi, "How to Make Claude Brand Like a Real Designer", X, 2026-12-08). Its full `/brand` skill (brand
  book, custom logo, colour engine) was not adopted: branding waits until an app has passed its demand test.

- **Evidence 3 or lower means drop, with no exception** (Zach, 2026-12-08, relayed by the main session). The critic's
  drop bar stands as written, and `scripts/check-briefs.mjs --role critic` enforces it. Zach's earlier hold on the
  collection-buying appointments brief (evidence 3, willingness to pay 3, from the 2026-12-06 blind run) is
  superseded by this bar: the brief's verdict and the calibration note in `agents/critic.md` now say drop, so
  calibration runs count a critic drop there as agreement.

- **Prompt audit findings applied** (Zach, 2026-12-08, relayed by the main session). From
  `docs/archive/prompt-audit-2026-12-08.md`:
  - Hard filter F (financial services) added to the scout's hard filters and the critic's drop list.
  - Critic scores are whole numbers; between two anchor rows, the nearer row's boundary number.
  - **Rubric process change:** `scripts/check-briefs.mjs --role critic` now checks each critic run's ranks and
    verdict bars against its scores. The rubric's anchors, ranking order and verdict bars are unchanged; only who
    checks the arithmetic changes. The judgment parts (the cheaper-to-test tie-break, the "one more search" note,
    the other drop reasons) stay with the critic.
  - The scout screens to its budget instead of fixed counts (12 screened, 5 researched), keeping the cap of 3
    write-ups and the full screened list in the PR.
  - Removed the stale "today: pokemon-collecting" line and the 2026-12-06 incident sentence from the scout prompt.
  - Run signals prefer the platform's session or task budget over a hand-built countdown (`agents/README.md`).
  - Not applied: finding 7 (an agent run token that can merge) stays a flag for `agents/README.md` item 4. Findings
    9 and 10 are not part of this decision.

- **Harness review changes 1–5 approved** (Zach, 2026-12-08, relayed by the main session). From
  `docs/archive/harness-review-2026-12.md`: (1) the scout and critic see real spend and time, and the `$TBD` budgets
  are set from a measured pilot run, with the numbers still Zach's; (2) a "Problems with this run" section in every
  scout and critic PR, and no working around a broken tool; (3) `scripts/check-briefs.mjs` as the one completion check
  for briefs, replacing the critic's arithmetic check; (4) `scripts/critic-calibration.mjs`, and every change to
  `agents/scout.md` or `agents/critic.md` comes with a calibration run before and after; (5) a read-only prompt audit,
  a report only. Changes 6–10 of the review are not part of this decision.

- **Guards for hand checks** (Zach, 2026-12-08): a read-only template drift report, a read-only repo settings check
  that Zach runs after creating each app repo, a pre-commit hook against commits in the home folder, and a banned
  trademark terms check in the template's CI. Report first; codemods later, if the report shows they're needed. See
  [guards](guards.md).

- **Organizer test: prediction, pass mark, name and outreach set** (Zach, 2026-12-07, relayed by the main session).
  - Prediction and pass mark kept exactly as proposed in `docs/tests/2026-12-organizer-ledger-test-plan.md`: pass is
    at least 3 sign-ups and at least 2 replies describing the problem as their own; drop is no sign-ups and no reply
    calling it a problem.
  - Name: **Tallybin**. Checked by web search and RDAP only, not in USPTO's own database.
  - Outreach: 30–40 organizers from their own websites, Columbus first, then Cleveland and Cincinnati. No NAPO
    directories. Zach sends from his Gmail and adds the postal address and screenshot himself.
  - Phase 2 (landing page from `gebs2180/app-template` and the outreach list) approved. Zach creates the repo,
    the Cloudflare resources and any mailbox.

- **Second test: professional organizers' client purchase ledger** (Zach, 2026-12-08).
  - The deep check said hold: evidence about 4 and willingness to pay 3, a sum of 7, under the critic's test bar of 8
    (`docs/research/niches/professional-organizers.md`, `## Deep check (2026-12-08)`). Zach overruled it.
  - Why: no one has built this for organizers (0 new entrants since 2024-12), and a landing page with one-to-one notes
    is a cheap way to get the missing evidence: whether organizers call it a pain and would sign up.
  - Brief: `briefs/2026-12-08-organizer-client-purchase-ledger.md`. Plan:
    `docs/tests/2026-12-organizer-ledger-test-plan.md`. The prediction and pass mark are proposed there and Zach fixes
    them before any note is sent. No repo, app, subdomain or mailbox exists yet; Phase 2 waits for his go-ahead and a
    name.
  - For Gate 1 this test is an override, not a critic pick: record it as such when comparing picks with results.

- **Counterlot test: pass mark set, review leftovers accepted** (Zach, 2026-12-07).
  - Pass: at least 1 shop runs a real drawing. Drop: no shop signs up. In between: read the reasons, then decide.
    Recorded in counterlot's `docs/demand-test-plan.md`. This closes review item S3 for Counterlot.
  - Accepted: the 7-day release limit applies to drawings made under the old rules, and `TERMS_VERSION` stays
    unchanged (counterlot #13).
  - Counterlot #13 and #14 deployed with `PICKUP_CODE_SECRET` set; smoke test passed.

- **Briefs show revenue at minimal, medium and high interest, for the app, not the niche** (Zach, 2026-12-07). Niche
  buyers × share with the app's problem × paying share × the app's monthly price. Niche research gives each candidate
  gap its own table. The shares, 0.5%, 2% and 5%, were proposed by the main session and are fixed so briefs compare. The
  critic checks the arithmetic but doesn't score revenue.

- **Reddit: apply for the API; scouts measure new entrants meanwhile** (Zach, 2026-12-07).
  - The Reddit experiment was cut short at 1 of 4 niches. Zach judged Reddit valuable on the screen-printer evidence:
    owners building their own tools with AI builders, which the web-only baseline missed. Record in
    `docs/archive/reddit-experiment-2026-12.md`.
  - A hand-run step can't be part of an autonomous lab, and Claude's browsers block reddit.com. Nobody works around
    that block.
  - Zach applies for Reddit's Data API (draft in `docs/archive/reddit-api-application.md`). That's his account and
    terms decision.
  - Every brief now has a required New entrants block: tools for the job from the last 24 months, who built them, and
    where the scout searched. Builder density counts buyers building their own.
  - Until API access, Zach skims Reddit by hand only for the niche he is about to pick.

- **Monetization needs no pre-clearance; no apps for the financial services industry** (Zach, 2026-12-07).
  - Zach checked the outside-interests rules that apply to him: only a conflict of interest needs clearing, and the
    lab's work would only conflict if it built for financial services. Monetization follows the lab's normal gates.
  - New hard filter **F**: no apps or niches serving the financial services industry (banks, lenders, brokers,
    advisers, insurers, bookkeeping, tax or payroll firms). Marked in `docs/niches-longlist.md`; the quick score
    drops those rows.
  - This replaces the entry below. Counterlot stays "free during early access" for now; showing a price again is a
    separate call.
- ~~**No monetization before Zach pre-clears it, and not before February 2027**~~ (Zach, 2026-12-07; replaced the
  same day by the entry above).

- **Niche choice weighs builder density** (Zach, 2026-12-07).
  - Niches full of technical hobbyists, like collecting, tend to have free tools for the obvious gaps. Niches with
    fewer developers, such as beauty, trades and studios, may have more open gaps, usually beside funded industry
    software.
  - Niches are scored in `docs/niches.md` on builder density, funded software, buyers paying, reach and risk. Zach
    picks which niches are active.
  - Every brief now has a required "Who already builds here" line.
  - Beauty, hair included, is in scope; overlap with Combpatible isn't a concern for the lab.
- **Critic rubric tightened after the first blind calibration run** (Zach, 2026-12-07):
  - Risk means legal, trademark, personal-data and platform exposure. Competition is scored under willingness to pay.
  - Evidence caps at 3 when sources only show a practice that nobody calls a pain. Vendor marketing and search
    snippets don't count as sources.
  - Free tools built for the job put willingness to pay at 1–2. Paying for a general tool counts as 3 at most.
  - Test needs evidence + willingness to pay of at least 8 and no open "one more search" note.
  - Scouts must read every page they cite, never quote a snippet, and search for existing tools before writing up.
  - None of the 2026-12-06 batch is tested: appointments is on hold, and prerelease seats and card-show tables are
    dropped.
- **Gate 1 measures each test against its own success measure**, not signups alone. The measure is written down
  before a test starts: signups per visitor for a landing page, shops that ran a real drawing for Counterlot. Gate 1
  passes when the critic's picks match those results. Phase 1 started early, on 2026-12-06, after Gate 0 passed
  (Zach, 2026-12-06).
- **Counterlot outreach prediction, fixed before the first note:** of 16 Columbus shops, about 5 reply, 3 sign up and
  1–2 run a real drawing, at low confidence. The result is read after every shop has been contacted, one follow-up
  has been sent, 14 days have passed, and each signed-up shop's release date has passed (Zach, 2026-12-06).
- **Ohio "conducts" question accepted without a lawyer.** Ohio's ban on schemes of chance needs something of value
  paid to enter. Counterlot's code makes paid, deposit and purchase-linked entry impossible, so a free drawing is at
  most a lawful sweepstakes under R.C. 2915.01. If paid or purchase-linked entry is ever proposed, this must be
  decided again (Zach, 2026-12-06).
- **Counterlot: build first, outreach instead of ads.** An exception for Counterlot, not a new lab rule: most ideas are
  still tested with a page first (Zach, 2026-12-06). **Superseded in part (2026-12-14):** "most ideas are still
  tested with a page first" is replaced by Zach's 2026-12-14 direction on working first versions (above).
  - Build a first working version before any demand result. Shops are unlikely to join a waitlist for a product that
    doesn't exist, and the build costs about $0–10 in cash against $400 or more for the cheapest ad budget.
  - No paid ads. The buyers are a few thousand independent shops, which direct outreach reaches more cheaply. Paid ads
    come back only for ideas aimed at individual buyers.
  - Outreach starts in Columbus, Ohio, offering each shop its next release drawing free.
  - The result is shops contacted → shops signed up → shops that ran a real drawing, recorded in the brief's Results
    and in `metrics.md`. The brief's ad-based prediction is recorded as not run, never edited.
- **Lab Anthropic organization applied:** the separate Autoshed organization, funded by prepaid credits with
  auto-reload off. Monthly workspace spend limits, set in the Console: scouts $20, critic $10, builders $25, ops $5 ($60
  in total). The R2 state token `terraform-state-anthropic` expires 2027-12-06 (Zach, 2026-12-06).
- **Phase 1 prep before Gate 0:** sessions may draft Phase 1 material (agent prompts, rubrics, hand-researched briefs)
  before Gate 0 passes, as long as nothing runs on its own and no Terraform is applied (Zach, 2026-12-05).
- **Avoid anything that needs a lawyer.** Legal fees would likely cost more than any setup or API spend in the lab, so
  ideas and features are designed to stay inside patterns that are clearly lawful without counsel. A feature that would
  need a lawyer is dropped or redesigned, not built. The critic scores an idea that can't launch without one as high
  risk. For Counterlot, the product enforces the free model in code: no entry fees, deposits, card holds, purchase-linked
  or bonus entries. It also builds in the guardrails from `docs/research/counterlot-drawing-law.md`: official rules
  naming the shop as sponsor, an 18+ default, NY, FL and RI excluded by default, and "drawing" wording, never "raffle"
  (Zach, 2026-12-05).
- **Counterlot demand test** (`gebs2180/counterlot`, preview at `counterlot.autoshed.app`), from
  `briefs/2026-12-04-card-shop-release-drawings.md`. Approved as the build session built it, with two changes (Zach,
  2026-12-05):
  1. **Name: Counterlot.** It names the difference (pickup at the counter) and isn't tied to Pokémon. counterlot.com was
     unregistered and a web trademark screen found no conflict on 2026-12-05. Zach's USPTO search found no
     conflict (2026-12-05). Rejected: Drawstub, Fairstraw.
  2. **Price shown: $9.99 a month**, first drawing free, customers never pay to enter. Changed from the brief's $19
     guess, which was its weakest number.
  3. **Privacy wording** states exactly what is stored and why, and promises: "If we decide not to build it, we delete
     the list." That promise must be kept. Deletion requests go to `privacy@autoshed.app`, which has no mail routing
     yet: it must receive mail before launch. **Update 2026-12-14:** the routing rule is on (live-app operations
     review); only the destination inbox is left for Zach to confirm ([queue](zach-queue.md) B5).
  4. **Only the shop email is required**; shop name and city are optional. The "How did you sell your last hot
     release?" question is removed, since a signup already gives what the test needs. This drops the brief's one
     question.
  5. **Sources are bucketed** as `ads`, `direct-note`, none or `other`, so visitors can't create rows. The search ad uses
     `utm_source=ads` and Zach's notes to shops use `utm_source=direct-note`, exactly.
  6. **Page views, not unique visitors**: home-page loads per UTC day and source, with no cookies; bots, prefetches and
     signed-in visits are excluded. For the brief's "3% of visitors" prediction, visitors are the ad platform's click
     count, with page views as a cross-check.
  7. **Spam protection**: Cloudflare Turnstile, a hidden honeypot field, 10 tries per hour per network (keyed hash, IPv6
     by /64) and 100 per hour in total.
  8. **Admin access**: owner-only `/admin`, for a confirmed account listed in the `ADMIN_EMAILS` Worker secret, created
     with `npm run admin:create`. Public sign-up and checkout are off for the test.
  9. **Page claims**, stated as plans: "one entry per verified person" and winners drawn at random in a way shops and
     customers can check. The brief's legal flags (raffle or sweepstakes law, ad-platform rules on drawings) are not
     settled by this and come before any ads.
- **Stripe Managed Payments for every digital app that takes real payments**, from the first paid MVPs (about February
  2027). The template sets `managed_payments[enabled]` explicitly on each Checkout session, on by default, with
  product tax code `txcd_10103000` (personal) or `txcd_10103001` (business). We accept the extra 3.5% (about $35 per
  $1,000) instead of registering for and filing US sales tax and EU/UK VAT. Apps that don't qualify (physical goods,
  services, marketplaces) don't launch without a separate tax decision. Before the first live sale: confirm the
  account's eligibility and refund settings, pass a test-mode checkout with it on, and have the template revoke
  access on refund. Revisit at $3,000 monthly revenue (Zach, 2026-12-05).
- **Metrics** live in `docs/metrics.md`, one row per idea, updated by PR. Cost per idea is cash spent on that idea
  only, with my hours logged separately. Days to live run from my build decision to the first passing smoke test.
  Any human change during an agent deploy counts as a manual fix (Zach, 2026-12-04).
- **Agent infrastructure Terraform** (`infra/anthropic/`, provider `anthropics/anthropic` 0.1.0 pinned exactly), as the
  build session proposed (Zach, 2026-12-04):
  - Apply after `ant auth login --profile admin --scope org:admin`, not with an Admin API key (Admin keys are refused
    for service accounts and federation). Sign out after each apply.
  - Workspace spend limits are set in the Console until Anthropic enables the spend-limit API preview, then handed to
    Terraform (`manage_workspace_spend_limits = true`), after checking that plan's diff.
  - One service account and GitHub OIDC federation rule per repository, `main` only, for push, schedule and manual
    runs; pull requests get no token. Each new app repo needs its own account and rule.
  - CI runs `fmt` and `validate` only. No CI `plan` until Phase 2 needs one, since it would need an org-admin identity.
  - Hard cap on spend: prepaid credits with auto-reload off, so the lab can't spend more than was loaded.
- **Separate Anthropic organization for the lab**, so the Terraform Admin API key, spend limits and bills can't
  touch Rawmark's or other projects' API use (Zach, 2026-12-04).
- **Brand and parent domain: Autoshed, `autoshed.app`**, bought at Cloudflare's registrar. Apps live at
  `<app>.autoshed.app`. A web trademark screen found no AUTOSHED mark; the nearest sound-alike is Autodesk, judged low
  risk. Rejected: pilotkiln and the other kiln names (KILN is used in software), batchloft, ovenlab (Zach, 2026-12-04).
- **Template decisions approved**, as the build sessions proposed them, except the password minimum. The full list is
  in `gebs2180/app-template`'s `CLAUDE.md` (Zach, 2026-12-04):
  - Auth guards in every loader and action, enforced by a route-listing test; Better Auth called from the browser; rate
    limits stored in D1.
  - **Minimum password length 15**, not the proposed 12 (NIST SP 800-63B rev. 4, passwords as the only factor).
  - Config validated on every request; live Stripe keys need both `APP_ENV=production` and `STRIPE_ALLOW_LIVE_KEYS`.
  - Webhook idempotency through `stripe_event`, no downgrading a paid purchase, other apps' checkouts ignored through
    `metadata.appUrl`.
  - Look: shadcn `radix-vega`, Atkinson Hyperlegible Next, dark mode following the system.
  - `@cloudflare/vitest-plugin`; exact pins; Dependabot with a 3-day cooldown; `secrets.required` in all environments.
  - Held majors: TypeScript 7 (until typescript-eslint supports it), ESLint 10 (until eslint-plugin-jsx-a11y does);
    `@types/node` follows the Node runtime major (24).
- **`main` rulesets** on both repos: PRs required, no force pushes or deletions; `app-template` also requires
  `typecheck`, `lint`, `test` and `build`. `autonomy` adds required checks once it has CI (Zach, 2026-12-04).
- **React Router v8** (the successor to v7, and what Cloudflare's official template installs) instead of v7 (Zach,
  2026-12-04).
- **Stack:** React Router on Cloudflare Workers; React + shadcn/ui + Tailwind; D1 through Drizzle; Better Auth inside
  each app; R2, Queues and Cron Triggers for files and jobs; Stripe test mode. Apps that outgrow D1 move to Postgres
  through Hyperdrive (Neon or the existing Hetzner Postgres); apps that need heavy backend work can graduate to the
  Spring Boot setup on Hetzner. Rejected: Next.js through OpenNext (the adapter adds a deploy failure point, and Gate 2
  needs clean auto-deploys), Next.js on Vercel (a second host), Spring Boot per app (too heavy for short-lived apps)
  (Zach, 2026-12-04).
- **Host:** Cloudflare (Zach, 2026-12-04).
- **Repos:** `gebs2180/autonomy` is the lab repo (Terraform, agent definitions, scout brief format, decisions). The
  golden template gets its own GitHub template repo (Zach, 2026-12-04).
- **Time:** 8 hours per week (Zach, 2026-12-04).
- **First niche:** Pokémon collecting. It overlaps Rawmark, so lab apps share no database, tenant or server with it.
  Pokémon names and art are trademarked, so scouts flag any idea that leans on them, and naming and imagery go
  through the legal gate (Zach, 2026-12-04). **Superseded in part (2026-12-14):** Pokémon collecting was the first
  niche; professional organizers (2026-12-08) and pet sitters (2026-12-10) are being tested since, and which niches
  are active is open ([queue](zach-queue.md) D8). The Rawmark separation and the trademark care still apply.
- Project lives in `~/projects/autonomy`, repo `gebs2180/autonomy` (Zach, 2026-12-04).

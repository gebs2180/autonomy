# Design review, 2026-12-07

An independent review of the lab's design and of every decision in `docs/decisions.md` up to 2026-12-07. Written by
a Claude Code review session that took no part in the earlier work. It read this repo at `7b6b8db`,
`gebs2180/app-template` at `ebbf1f6` and `gebs2180/counterlot` at `main` (2026-12-06), plus the global rules.

Nothing was changed outside this file. Nothing here is a decision: every recommendation is for Zach to accept or
reject. Not legal advice.

**How to read it.** Each finding has an id, a type and a recommendation. The types are **bug** (the code does
something other than what it says), **risk**, **inconsistency** (two documents disagree, or a decision was never
applied), **over-build** and **suggestion**. Paths in sections 3 and 4 are in the `counterlot` or `app-template`
repo, as named. Where I could not check something, the finding says so.

## Executive summary

Ranked by impact.

1. **The pipeline automates the cheap half (S1, risk).** Ideas and builds are now nearly free. What decides each
   test is whether Zach can reach buyers and whether they act, and that still costs his hours. Counterlot's plan
   needs 5 to 6 hours of his time plus 1 to 2 hours per shop. More scouts and 249 niches don't raise the number of
   tests the lab can run. Pick niches by where Zach can get ten conversations in a week.
2. **Gate 1 can't be passed or failed as written (S2, risk).** The critic agent has picked nothing that is being
   tested: Zach hand-scored Counterlot, and the only other batch was held or dropped. One test of 16 shops will
   exist by Jan 15, and "match" has no definition. Restate Gate 1 as something countable.
3. **The public draw check proves less than the page says (C1 and C2, bug).** The results page compares a
   recomputed order with itself, never with the winners who were emailed. The order isn't stored, so an entry
   confirmed in the same second the draw runs changes the published order after codes went out. Fix both before a
   shop runs a real drawing.
4. **In-store entry will hit the rate limit (C3, bug).** Entries are capped at 10 an hour per network. The product
   prints a counter sign with a QR code, and everyone on the shop's Wi-Fi shares one address. Release nights draw
   60 to 150 people.
5. **"One entry per person" is one entry per inbox (C4, risk).** A reseller with a mail domain can enter without
   limit. That is the one thing the product is sold on, and the headline promises more than the code does.
6. **Template fixes don't reach apps (T1, inconsistency).** Counterlot was copied from the template and already
   lacks the stale-checkout deploy guard added a day earlier. The global rules describe this exact problem between
   Rawmark and Combpatible. The lab is about to repeat it once per app.
7. **Real customers will use the `preview` environment, with no alerting (C8 and T4, risk).** Production is still
   placeholders. Errors only go to logs. The product promises a draw "within minutes of the close", and a failed
   cron would be silent.
8. **The evidence standard can't be met in the niches the new thesis points to (P1, risk).** Scouts need three
   readable sources of buyers describing a pain. Reddit, Capterra and G2 refuse automated reading, and niches with
   few developers also post little online. The niche agent's own advice was to talk to ten operators.
9. **The Anthropic Terraform has nothing to manage yet (A1, over-build).** No agent has run in any workspace:
   every brief was written by a Claude Code session. The `builders` and `ops` workspaces and the `app-template`
   federation rule are Phase 2 and 3 objects, which the project rule says not to build early.
10. **All three repos are public (R1, risk).** That includes the outreach list, the test plan with its prediction,
    and the line "accepted without a lawyer" next to research that says a lawyer confirms it before launch.

What is sound and should stay: prepaid credits with auto-reload off as the hard spend cap; keyless CI identity;
the "always mine" list; predictions written before a test and never edited; the free-entry model enforced by the
schema and a test; the webhook's idempotency design; exact version pins. The blind calibration run was a good idea
and it worked: it caught claims that weren't on the live pages.

## 1. Strategy

### S1. The bottleneck is reaching buyers, and agents don't touch it (risk)

**Evidence.** The thesis is "human-gated agents that find gaps, build apps from a golden template and host them"
(`CLAUDE.md:3`). Counterlot's plan budgets Zach "roughly 3 to 4 hours before and during sending, about 2 hours for
replies, plus 1 to 2 hours for each shop that runs a drawing" (`counterlot/docs/demand-test-plan.md`, last
paragraph). The agents "contact no one" (`agents/README.md:42`). The niche research ends with "Before building,
talk to about 10 operators in each niche" (`docs/niches.md:70`).

**Why it matters.** At 8 hours a week, one outreach test uses most of a week. Phase 2 plans to approve "~1 in 20
ideas" (`docs/plan.md:15`), which assumes ideas are scarce. They aren't: one session listed 249 niches in a day.
Tests are scarce. Every app that goes live also adds support, privacy requests and legal exposure for one person.

**Recommendation.** Treat Zach's outreach hours as the lab's budget and plan around them: decide how many tests a
month those hours buy, and size scouting to feed that number and no more. Add "Zach can reach ten of these buyers
this week" as a scored niche factor, not a tiebreaker (see P5).

### S2. Gate 1 is not testable as written (risk)

**Evidence.** Gate 1 passes "when the critic's picks match those results" (`docs/decisions.md:22-25`). The critic
agent has made no pick that is under test. Counterlot's Critic section is "Hand-scored by Zach"
(`briefs/2026-12-04-card-shop-release-drawings.md:116`). The 2026-12-06 batch ended as one hold and two drops, and
"None of the 2026-12-06 batch is tested" (`docs/decisions.md:20`). No second niche is chosen (`docs/niches.md:10`).
Gate 1 is Jan 15 and the plan says "plan for half speed" over the holidays (`docs/plan.md:7`).

**Why it matters.** To learn whether a critic can tell good ideas from bad, both kinds must be tested. Testing
only the picks shows nothing about what it rejected. One test can't show a pattern either, and "match" has no
threshold: if 2 shops sign up instead of 3, did the critic match?

**Recommendation.** Replace the measure with one that can be counted by Jan 15, for example: "Gate 1 passes when
three tests have each finished with a written pass or fail against a threshold set beforehand, and the critic's
rank order agreed with the outcomes in at least two." If three tests can't finish by Jan 15, move the date rather
than pass the gate on one result. Decide either way now, in `decisions.md`.

### S3. Counterlot's test has a prediction but no pass mark (risk)

**Evidence.** "Of 16 shops contacted: about 5 reply, 3 sign up, 1 to 2 run a real drawing", with "The numbers rest
on no evidence" (`counterlot/docs/demand-test-plan.md`, Prediction). The plan says "If nobody signs up, the idea is
probably dropped" and stops there.

**Why it matters.** A prediction says what Zach expects. It doesn't say what result means build, drop or retest.
Without that line the decision will be made after seeing the numbers, which is what writing it down first was
meant to prevent.

**Recommendation.** Before the first note goes out, add one line of thresholds, for example: "0 drawings run:
drop. 1: retest in a second city. 2 or more: build." Zach sets the numbers.

### S4. The free offer tests use, not willingness to pay (risk)

**Evidence.** The offer is "its next release drawing, run free" (`demand-test-plan.md`, What changed). The brief's
weakest score was willingness to pay, 3 of 10: "nothing shows a card shop paying for a tool like this"
(`briefs/2026-12-04-card-shop-release-drawings.md:120`). The price is $9.99 a month (`docs/decisions.md:60`).

**Why it matters.** A shop running a free drawing answers a question the brief already scored 5. The open
question, whether a shop pays, isn't asked. The ceiling is also low: the brief says "a few thousand independent
shops" (`docs/decisions.md:37`), and a shop has a handful of hot releases a year. If 5% of 3,000 shops paid $120 a
year, that is $18,000 a year before Stripe's fees, with Zach as support.

**Recommendation.** Add a fourth count to the test: after a shop's free drawing, ask whether it will pay $9.99 for
the next one, and record yes, no or the price it names. Write the revenue ceiling into the brief so the build,
drop or retest decision sees it.

### S5. The 8 hours a week budget isn't tracked and looks exceeded (inconsistency)

**Evidence.** "Time: 8 hours per week" (`docs/decisions.md:130`). The metrics row has an empty "My hours" cell
(`docs/metrics.md:23`). In four days (Dec 4 to 7) the three repos took 63 pull requests (33, 19 and 11 by
`gh pr list`), and `decisions.md` holds more than 20 dated decisions. Gate 0 passed "12 days ahead of schedule"
(`docs/plan.md:23`).

**Why it matters.** Either the hours are well over 8, or decisions are being accepted faster than they can be
read. Both are worth knowing. Cost per idea leaves hours out by design (`docs/metrics.md:8-10`), so the number the
lab reports for Counterlot is $0 while its real cost is the largest so far.

**Recommendation.** Log hours per week in `metrics.md`, starting with an honest estimate for week 1. If the real
figure is 20, change the decision to 20 and re-plan the phases; don't keep a budget nobody measures.

### S6. Phases are named by date, but work moves by gate (inconsistency)

**Evidence.** The phase table has Phase 1 as "W3–W6 (Dec 18–Jan 14; started Dec 6)" (`docs/plan.md:14`). Gate 0
passed in 3 days of a 14-day phase.

**Recommendation.** Keep the gates and drop the week numbers, or re-date Phases 1 to 3 from the real start. A
gate that passes 12 days early is also a sign its checklist measured setup, not readiness: no box asked whether a
scout agent had run once.

## 2. Idea pipeline

### P1. The evidence standard can't be met where the thesis says the gaps are (risk)

**Evidence.** The critic's evidence anchors count online sources: "At least four independent sources, some with
buyers describing the problem" for 7 to 8 (`agents/critic.md:58`). The scout may only cite pages it opened
(`agents/scout.md:82-84`). The agents couldn't open the main places small operators complain: "Capterra, G2 and
Reddit refused automated reading" (`docs/niches.md:36-37`), and in one brief "The fetch tool could not open the
shop pages" (`briefs/2026-12-06-prerelease-seat-waitlist.md:20`). The new thesis prefers niches with "fewer
developers" (`docs/decisions.md:6-8`), which are also the niches that post least.

**Why it matters.** The rubric will score farriers and chimney sweeps low on evidence because they are quiet
online, not because they have no pain. The tightened verdict bar (evidence plus willingness to pay of at least 8)
then holds or drops nearly everything, as it did on 2026-12-06. The pipeline will report "no good ideas" when the
truth is "no readable sources".

**Recommendation.** Add a second kind of evidence the critic accepts: notes from conversations Zach had, with a
date and the operator's own words. Give scouts the job of preparing those conversations (who to call, five
questions, what answer would kill the idea) for niches where web evidence is thin. That is what the niche agent
recommended.

### P2. The critic is calibrated to Zach's taste on four briefs (risk)

**Evidence.** The calibration table has three briefs (`agents/critic.md:166-170`), plus the one hand-scored
reference. After the run "the anchors and the verdict bar above were tightened" (`agents/critic.md:173`). The
result under the new rubric is stated as a forecast, not a rerun: "the critic would give appointments evidence 3"
(`agents/critic.md:175`).

**Why it matters.** Agreement with Zach is not agreement with the market, and Gate 1 is about the market. Rules
fitted to three briefs will overfit. The new rubric has also never been run.

**Recommendation.** Rerun the critic blind under the tightened rubric on all four briefs and record the actual
scores. Then freeze the rubric until at least three tests have results, as `agents/README.md:43-44` already says.

### P3. The live test was never re-scored, and sits exactly on the new bar (inconsistency)

**Evidence.** Counterlot's scores are evidence 5 and willingness to pay 3, total 8
(`briefs/2026-12-04-card-shop-release-drawings.md:118`). The new bar is "at least 8" (`docs/decisions.md:18`). The
new rules say "Free tools built for the job put willingness to pay at 1–2" (`docs/decisions.md:17`). The brief
lists SuperSwipe: "Free Shopify draws on the product page ... names trading cards" (line 66), and "A general web
form plus a spreadsheet is the obvious free route" (line 72).

**Why it matters.** Under the rules written two days later, Counterlot plausibly scores 5 and 2 and gets "hold".
The lab's one live test may be an idea its own critic would now reject. That is useful for Gate 1 if it is written
down before the result, and a problem if it is noticed afterwards.

**Recommendation.** Have Zach and the critic re-score Counterlot under the 2026-12-07 rubric now, and add the
scores to the brief as a dated note (the original scores stay). It then counts as a real critic prediction.

### P4. One batch in one niche is thin ground for the builder-density thesis (risk)

**Evidence.** The decision rests on "see the 2026-12-06 batch" (`docs/niches.md:9`). Of that batch's three briefs,
only one failed on free competitors (the card-show waitlist). The other two failed on evidence: "The evidence came
from search snippets only" (`briefs/2026-12-06-prerelease-seat-waitlist.md:103`), and "the search for existing
tools hasn't been done" (`briefs/2026-12-06-shop-collection-buying-appointments.md:96-97`).

**Why it matters.** The batch mostly showed that a one-day research pass with a blocked fetch tool produces weak
briefs. It says little about whether collecting is crowded.

**Recommendation.** Keep the "Who already builds here" line; it is a good addition. Record the thesis as a
hypothesis with its test: "of the next ten briefs, those in low-builder niches pass the critic more often".

### P5. The niche factors leave out the ones that matter most (suggestion)

**Evidence.** The five factors are builder density, funded software, buyers pay, reach and risk
(`docs/niches.md:21-27`). Zach's own access "counts as a tiebreaker" (`docs/niches.md:30`). There is no factor for
how many buyers exist, how often the pain occurs, or whether these buyers adopt software at all.

**Why it matters.** Two factors pull against each other: where buyers already pay $10 to 50 a month, funded
software exists, so "Buyers pay" 5 goes with "Funded software" 1 (hair salons: 5 and 1, `docs/niches.md:44`). Low
builder density also goes with low software use. The total rewards the middle.

**Recommendation.** Add market size (count of buyers, from the Census data already cited), pain frequency, and
Zach's access as full factors. Drop or merge one of the two that cancel out.

### P6. The quick score doesn't separate niches (over-build)

**Evidence.** It was made "from general knowledge ... about a minute per niche, with no sources checked"
(`docs/niches-quickscore.md:3`), and says "Gaps of 1–3 points between totals are noise" (line 5). By my count of
its 199 rows, totals run from 12 to 20 and 139 of them (70%) fall between 15 and 18. Builder density is 4 for 91
rows and 5 for 3.

**Why it matters.** If a 3-point gap is noise and 70% of rows sit within 3 points, the top 30 is close to an
arbitrary sample. The "Likely gap" column is 199 product ideas with no source, which breaks the lab's own rule,
"Evidence over opinion" (`docs/scout-brief.md:12`), and will anchor scouts.

**Recommendation.** Don't score the remaining 50, and don't treat the top 30 as a shortlist. Use the long list
only as a menu for Zach to mark the niches where he knows someone. Tell scouts to ignore the "Likely gap" column.

### P7. The brief format still assumes landing pages, ads and Pokémon (inconsistency)

**Evidence.** The format says the critic's picks are checked against "real signups" (`docs/scout-brief.md:4`), the
"Smallest test" is "The landing page that would test demand" (line 73), and the prediction is a "Signup rate"
(line 80). The decisions say otherwise: Gate 1 is "not signups alone" (`docs/decisions.md:22`), and paid ads "come
back only for ideas aimed at individual buyers" (`docs/decisions.md:37-38`). The template's niche is
`pokemon-collecting` (line 31) and two of four flags are about Pokémon and Rawmark (lines 86-87).

**Why it matters.** Every niche on the scored list sells to small businesses, so by the lab's own decision every
test will be outreach. Scouts are still told to predict an ad signup rate, and they do: 2%, 2% and 1.5% in the
last batch, each a guess.

**Recommendation.** Change the template: "Smallest test" names a test type (outreach, landing page or a manual
run of the service), a success measure and a pass mark. Make the flags general: any third party's trademark, and
overlap with Zach's other products.

### P8. The scout and critic share blind spots (risk)

**Evidence.** The critic has "No web search" (`agents/critic.md:12`) and must still judge whether free tools
exist. It spot-checks "at least two cited sources per brief" (line 29). Both agents are the same model family
reading the same web.

**Recommendation.** Give the critic one bounded search per brief for "tools built for this buyer and this job".
That is the single fact that most changes a score under the new rubric, and the scout has the least reason to
find it.

### P9. Brief statuses are never updated (inconsistency)

**Evidence.** All four briefs say `status: new`. Counterlot is built and on the preview; two briefs carry a "drop"
verdict. The format defines "new → shortlisted → testing → passed | dropped" (`docs/scout-brief.md:32`), and
"Nothing moves a brief past `new` except him" (`agents/README.md:39`). The duplicate check tells scouts to search
`briefs/` (`docs/scout-brief.md:16`).

**Recommendation.** Set the four statuses now. Either make a status change part of recording a decision, or
delete the field.

## 3. Counterlot

Paths in this section are in `gebs2180/counterlot`.

### C1. The "Check this draw" button compares the order with itself (bug)

**Evidence.** `app/routes/d.$slug.results.tsx:38-43` calls `checkDraw` with `entryIds: result.order` and
`publishedOrder: result.order`. Both come from one `drawResult` call in the loader (line 25).
`app/lib/drawings.server.ts:248-251` recomputes the order from the seed and the current confirmed entries each
time. The winners actually chosen exist only as `winStatus` on entries (lines 280-285), and the results page never
reads them.

**Why it matters.** The check can only fail if the seed doesn't match its hash. It can't notice that the people
who got pickup codes differ from the first entries in the order shown. The page says "rerunning the draw gives
this order", which is true of any list.

**Recommendation.** Store the draw order at draw time (a position column on `entry`, written in the same batch as
the claim). Show stored positions and stored winners on the results page, and have the check compare the stored
order with a fresh shuffle.

### C2. An entry confirmed as the draw runs changes the published result (bug)

**Evidence.** `confirmEntry` checks the phase with its own clock, then writes `confirmedAt` in a later statement
(`app/lib/entries.server.ts:199-211`). `runDraw` reads the confirmed ids and then claims the drawing
(`app/lib/drawings.server.ts:270-286`). Nothing ties the two together. The cron draws as soon as
`closesAt <= now` (`app/lib/jobs.server.ts:49`), using the scheduled minute as `now` (`workers/scheduled.ts:16`).
Closing times typed by a shop fall on round minutes, when the 5-minute cron fires.

**Why it matters.** A confirmation that starts just before the close can land just after the draw read its list.
That entry then counts in every later recomputation (it was confirmed before the close) but wasn't in the draw.
One extra id reshuffles everything, so the results page, the outcome emails and `releaseWin` all use an order
that differs from the winners already emailed. I reasoned this from the code and did not reproduce it. The window
is short, but last-second confirmations are exactly when it opens.

**Recommendation.** The stored order from C1 removes the effect. Also draw only once `closesAt` is at least a
minute old, and make the confirm update conditional on the drawing not being drawn.

### C3. The per-network limit blocks in-store entry (bug)

**Evidence.** `ENTRY_LIMITS.perNetworkPerHour` is 10 (`app/lib/entries.server.ts:31`) and is applied to every
entry before the spam check (line 111). The key is the visitor's IP address (`app/lib/rate-limit.server.ts:50-57`)
and is shared across all drawings. The product prints a counter sign with a QR code
(`app/routes/shop.drawings.$id.sign.tsx`). The brief's own evidence is "60–70 people came to a release night"
(`briefs/2026-12-04-card-shop-release-drawings.md:32`).

**Why it matters.** Phones on the shop's Wi-Fi share one public address. The eleventh customer in an hour gets
"Too many tries for now. Wait an hour". This is the first thing a real shop would hit, on the day the test counts.

**Recommendation.** Raise the network limit well above a busy night (several hundred an hour) and rely on
Turnstile, the per-address limit and the per-drawing limit. Test the entry form from one network 50 times before a
shop is invited.

### C4. "One entry per person" is one entry per inbox (risk)

**Evidence.** The headline says "one entry per person" (`app/routes/home.tsx:68`). The step text below says "one
entry per confirmed email address" (line 50). The key is a normalized email (`app/lib/email-identity.ts:15-29`).
The brief expected "probably a phone number to limit duplicates"
(`briefs/2026-12-04-card-shop-release-drawings.md:111`). The shop's pages have no duplicate-name view. The
approved page claim was "one entry per verified person" (`docs/decisions.md:77`).

**Why it matters.** Anyone with a mail domain or several accounts can enter many times under one name. The only
real check is the photo ID at pickup, and it only catches a person who wins twice. The product's reason to exist
is beating resellers.

**Recommendation.** Change the headline to what the code does. In the shop's entry list, flag entries that share
a name, and say in the rules that duplicates under one name are void (the rules already say so at
`app/lib/rules.ts:84`). Phone verification costs money per message and is Zach's call.

### C5. The operator knows the seed before entries open (risk)

**Evidence.** The seed is created and stored in plain text when the drawing is created
(`app/lib/drawings.server.ts:180-191`, `app/db/schema.ts:203`). Entry ids are random ids made by the server. The
entry page says the seed is published "so anyone can check that nothing changed" (`app/routes/d.$slug.tsx:118-119`).

**Why it matters.** Publishing the hash first proves the seed wasn't changed afterwards. It doesn't prove the
operator was fair, because whoever can read the database knows the seed while entries are open, and can add,
remove or re-id entries until a chosen person wins. Shops can't do this; the operator can. "Provably fair" would
overstate it.

**Recommendation.** Keep the wording modest: "the seed was fixed before entries opened". For a real guarantee,
mix in a public random value that doesn't exist until after the close (a drand round, say) and publish the final
entry list's hash at the close. That is a later improvement, not a blocker for a 16-shop test.

### C6. The age gate lets a refused visitor try again (risk)

**Evidence.** An under-13 or under-18 answer returns a refusal and stores nothing
(`app/lib/entries.server.ts:92-96`). Nothing stops the same visitor from submitting again with another date.
The lab's research says "an age gate must be neutral" and cites the FTC's COPPA guidance
(`docs/research/counterlot-drawing-law.md:69-71`). That guidance also describes using a cookie so a child can't
go back and enter a different age.

**Why it matters.** The gate was built to follow that guidance and does half of it. Many card collectors are
under 18, so refusals will be common.

**Recommendation.** Set a short-lived cookie on an age refusal and refuse further tries from that browser for the
drawing. Update the privacy note's "without cookies" line to match.

### C7. Data is kept longer than promised when a win is released late (inconsistency)

**Evidence.** The rules promise deletion "30 days after pickup ends" (`app/lib/rules.ts:122`,
`app/routes/home.tsx:151`). The purge waits while any entry's own pickup deadline is under 30 days old
(`app/lib/retention.server.ts:25-30`), and a released win gives an alternate a new deadline of now plus 3 days
(`app/lib/drawings.server.ts:418`), at any time after pickup ends.

**Why it matters.** A shop that releases a win four weeks after pickup ended keeps every entrant's data about a
month past the promise. The decision record says of an earlier promise, "That promise must be kept"
(`docs/decisions.md:63`).

**Recommendation.** Stop releases once pickup has been over for a set time (7 days, say), or word the promise as
"30 days after the last pickup deadline".

### C8. Real customers will use the `preview` environment (risk)

**Evidence.** The outreach note links `counterlot.autoshed.app`, which is `env.preview` (`wrangler.jsonc:84-99`).
Production is unset: `APP_URL` is `https://REPLACE_ME.example` (line 134). The file describes preview as "the
shared test deployment" (line 7).

**Why it matters.** Entrants' names and emails will sit in a database named preview, where the next experiment
would normally be deployed. The lab's launch gate, "Launch approval" (`docs/plan.md:86`), is attached to
production, so real users arrive without passing it.

**Recommendation.** Before a shop is invited, either set up production and send shops there, or record a decision
that `counterlot.autoshed.app` is the live site and nothing untested is deployed to it.

### C9. Email delivery is unchecked for a real drawing (risk)

**Evidence.** A 100-entrant drawing sends about 100 confirmation emails and 100 outcome or pickup emails, most
within a day. If the confirmation email fails, the entrant is refused (`app/lib/entries.server.ts:171-174`). All
lab apps send from `autoshed.app`. A DNS lookup on 2026-12-07 found no DMARC record at `_dmarc.autoshed.app`.

**Why it matters.** I could not see which Resend plan the lab uses. Resend's free plan has had a cap of 100
emails a day; if that applies, one real drawing fails partway through entry. Without DMARC, mail to Gmail
addresses is more likely to land in spam, and an entry that isn't confirmed doesn't count. Entrant typos will
bounce, and those bounces count against every lab app that shares the domain.

**Recommendation.** Zach checks the Resend plan's daily limit against a 150-entrant drawing, adds a DMARC record,
and considers a sending subdomain per app. All three are his to do.

### C10. Counterlot is missing the template's deploy guard (inconsistency)

**Evidence.** The template's deploy scripts start with `node scripts/check-deploy.ts`
(`app-template/package.json:24-25`), added on 2026-12-05 in commit `1df7618` after "A deploy from a checkout that
hadn't pulled the latest merge once put old code on the preview" (`app-template/scripts/check-deploy.ts:3-4`).
Counterlot's scripts have no guard (`counterlot/package.json:26-27`), the file isn't in the repo, and its
`/healthz` doesn't report unapplied migrations.

**Recommendation.** Port the guard and the `/healthz` migration check before the next deploy. See T1 for the
general fix.

### C11. Was "build first, no ads" a sound exception? (risk)

**Evidence.** The reason given: "Shops are unlikely to join a waitlist for a product that doesn't exist, and the
build costs about $0–10 in cash against $400 or more for the cheapest ad budget" (`docs/decisions.md:35-36`).

**Assessment.** Dropping ads was right: a few thousand shop owners can't be found with a $400 search budget. The
build-first half is weaker. The comparison counts cash only, and the lab's scarce input is hours. Ten pull
requests later the product has drawings, a verifiable shuffle, cron jobs, a retention job, official rules and
shop terms, and still no shop has been asked. There was a cheaper third option: send the 16 notes with the page
that already existed, and build when the first shop said yes. Release dates give weeks of notice. The first
drawing could even have been run by hand.

**Why it matters.** The lab's first data point on "cost per idea" and "days to live" is its most expensive kind
of test, taken before any demand signal. The exception is also now the pattern for every outreach-tested idea,
which is all of them (P7).

**Recommendation.** Keep the exception as decided, since the work is done. For the next idea, make the default
order: notes first, a manual run for the first yes, and a build only after someone has used the manual version.

### C12. The legal position is "do the lawyer's work without one" (risk)

**Evidence.** The rule is "Avoid anything that needs a lawyer" (`docs/decisions.md:47`). The research opens: "a
promotions or gaming lawyer confirms it before launch" (`docs/research/counterlot-drawing-law.md:5`) and lists
seven open questions (lines 112-118). Counterlot generates official rules for each shop (`app/lib/rules.ts`) and
has shop terms with an indemnity and a liability cap of "what you paid it in the 12 months before the claim"
(`app/routes/terms.tsx:55-56`), which is zero for a free drawing.

**Assessment.** The core reasoning holds up: with no payment of any kind to enter, the consideration element is
missing, and enforcing that in the schema plus a test is the strongest guardrail available. Accepting the Ohio
question on that basis was reasonable. What is thin: the product now writes legal documents for third parties
(official rules, sponsor terms), and those were drafted by a model and reviewed by no one qualified. I also found
no record of what legal entity operates Counterlot, so the exposure is presumably Zach's own.

**Recommendation.** Update the research file's first paragraph to record the 2026-12-06 decision, so the two
documents stop contradicting each other. Add an open question for Zach: is there an entity, and does that change
before real shops sign terms? Keep the 18+ rule and the three excluded states as they are.

### C13. Smaller points

- **inconsistency:** the privacy note says the entry number "can't be traced back to you"
  (`app/routes/home.tsx:152-153`), but the shop's CSV has entry id, name and email in one row
  (`app/lib/drawings.server.ts:553-575`). The terms ask shops to delete their copy (`app/routes/terms.tsx:49`);
  nothing can enforce that. Say "once the shop deletes its copy".
- **inconsistency:** `counterlot/CLAUDE.md` still opens "Instructions for agents building an app from this
  template" and keeps the "Start a new app" section.
- **risk:** pickup codes, rate-limit keys and sessions all derive from `BETTER_AUTH_SECRET`. The file warns not to
  rotate it during a pickup window; a leak would force exactly that. Use a separate secret for pickup codes.
- **suggestion:** the outreach note says the product "isn't live yet" while a working version exists. The plan
  already tells Zach to fix that line (`demand-test-plan.md`, step 5); it is easy to miss.

## 4. Template and stack

Paths in this section are in `gebs2180/app-template` unless they name another repo.

### T1. Apps are copies, so template fixes don't spread (inconsistency)

**Evidence.** C10 is the first case, one day after the copy. The global rules already describe the cost:
"Combpatible's code was copied from Rawmark, not shared, so a fix in one doesn't reach the other"
(`~/.claude/CLAUDE.md`, The projects). `app-template/CLAUDE.md` has no step for pulling later template changes
into an app, and each app also copies the template's Decisions list.

**Why it matters.** With five apps, a security fix in auth or the webhook needs five ports, each by a session
that must first notice. Phase 2 expects many short-lived apps.

**Recommendation.** Pick one before the second app: add the template as a git remote in each app and merge from
it on a schedule, or move the shared core (auth, payments, handler, deploy scripts) into a package the apps pin.
Record the template commit each app was cut from, in the app's `CLAUDE.md`.

### T2. The template can't bill a subscription (risk)

**Evidence.** Checkout is created with `mode: "payment"` (`app/lib/payments.server.ts:42`). The webhook handles
six events, none for subscriptions or invoices (`app/lib/stripe-events.ts:7-21`). Every price in the lab is
monthly: Counterlot "$9.99 a month" (`docs/decisions.md:60`), the three other briefs at $10 to $15 a month, and
the niche factor "Buyers already pay for software, at roughly $10–50 a month" (`docs/niches.md:25`). The Managed
Payments research assumed "$5 monthly subscriptions".

**Why it matters.** The first app that wants to charge will need subscription checkout, renewal and cancellation
events, a failed-payment path and a customer portal. That is the largest missing piece between "test passed" and
"any revenue", which is one of the four tracked metrics.

**Recommendation.** Don't build it now (no app has earned it). Do write it down as a known gap in the template,
and budget it into the first build decision that follows a passed test.

### T3. Password sign-in may exceed the free plan's CPU limit (risk)

**Evidence.** `app/lib/auth-config.server.ts:51-63` uses Better Auth's default password hashing. The lab is on
"Workers Free" (`docs/plan.md:36`). Free Workers have had a 10 ms CPU limit per request, and Better Auth's default
scrypt hash has been reported to exceed it.

**Why it matters.** I did not test this, and sign-up did pass on the live preview during Gate 0. Limits like this
tend to fail intermittently and under load, which would show up as a shop unable to set its password.

**Recommendation.** Run 20 sign-ins in a row against the preview and look for error 1102 in the logs. If it
appears, the choices are Workers Paid at $5 a month (Zach's call) or a lighter hash.

### T4. There is no alerting (risk)

**Evidence.** `reportError` only logs and "explains where Sentry plugs in once there is a DSN"
(`app-template/CLAUDE.md`, Security and operations). Counterlot's cron catches a failure, logs `cron.failed` and
rethrows (`counterlot/workers/scheduled.ts:17-20`). The rules promise the draw "runs by itself within minutes of
the close" (`counterlot/app/lib/rules.ts:97`).

**Why it matters.** If the draw or the emails fail on release night, nobody is told. The shop finds out from its
customers. Sentry is already one of the shared accounts in the global rules.

**Recommendation.** Before a real drawing: wire Sentry, or at least a Cloudflare notification on Worker errors,
and have the daily cron email Zach a one-line summary (drawings drawn, emails failed).

### T5. Every app carries Stripe, used or not (over-build)

**Evidence.** Counterlot takes no payments (`CHECKOUT_ENABLED` is `"false"`, `counterlot/wrangler.jsonc:96`), yet
`STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` are required secrets in every environment (lines 100-108), and the
webhook route and checkout pages ship.

**Why it matters.** Each test app needs Stripe secrets set and has a public webhook endpoint it doesn't need.
More setup per app works against "days from idea to live".

**Recommendation.** Make payments an optional module: `secrets.required` without the Stripe names, and routes
that aren't registered, when an app sets payments off.

### T6. The stack is very new (risk)

**Evidence.** React Router 8, Vite 8, Vitest 5 and an Anthropic provider "published 2026-12-03"
(`infra/anthropic/README.md:16`) and adopted the next day. The template ships a React Router skill because "v7
docs mostly apply".

**Assessment.** Choosing what Cloudflare's own template installs is defensible, and rejecting OpenNext for
deploy reliability was sound reasoning. The cost is that builder agents know v7 better than v8, and Dependabot
will raise majors across every copied app. Gate 2 asks for five clean deploys in a row.

**Recommendation.** Keep the stack. Add "manual fixes caused by a framework or tool change" as a column in the
deploy log, so the cost is visible at Gate 2.

### T7. Smaller points

- **suggestion:** a 15-character minimum password is correct by NIST for a single factor, and it is friction for a
  shop owner on a phone. A sign-in link by email would remove the password for buyers like these.
- **risk:** one Stripe account serves every app. A dispute problem in one app can freeze payments for all.
  Acceptable in test mode; revisit before the second app takes live payments.
- **suggestion:** `ci.yml` uses `ubuntu-latest` while `autonomy` pins `ubuntu-24.04`. Pin both.
- **sound:** the webhook's raw-body signature check, the event recorded in the same batch as its effects, the
  revocation recorded before the purchase exists, and the `appUrl` filter are all well designed. I found no bug in
  `payments.server.ts`.

## 5. Agent infrastructure

### A1. The Terraform manages agents that don't exist (over-build)

**Evidence.** Every brief's `scout:` line is a Claude Code session ("hand-written example", "hand-researched,
Claude Code session"). Both agent files say "Nothing here runs yet" and leave the model and the budget as `$TBD`
(`agents/scout.md:11-14`, `agents/critic.md:11-14`). What the Managed Agents resources can express is "unchecked"
(`agents/scout.md:128-130`), and how an agent gets GitHub write access is undecided (`agents/README.md:53-57`).
Against that, the lab holds 15 Terraform resources, an R2 state bucket with a token that expires 2027-12-06, a
lock file, a CI job and a ten-step runbook.

**Why it matters.** Four workspaces take five minutes to make in the Console. The spend limits, the part that
protects money, are set by hand anyway (`docs/plan.md:48`). The hard cap is the prepaid balance, which needs no
Terraform. Scouting as Claude Code sessions works today and costs nothing extra.

**Recommendation.** Leave what is applied; removing it costs more than keeping it. Stop adding to it. Run scouts
and the critic as sessions through Gate 1, and wire Managed Agents only if Gate 1 passes and Phase 2 needs
unattended runs. Record that as a decision, because `docs/plan.md:110` still says "Phase 1: define the scout and
critic agents in Terraform".

### A2. Phase 2 and 3 objects were created in Phase 0 (inconsistency)

**Evidence.** The rule: "Don't build automation for a later phase early" (`CLAUDE.md:10`). The plan asked for the
opposite: "one workspace per agent role (scouts, critic, builders, ops)" (`docs/plan.md:108`). `main.tf:12-19`
creates `builders` and `ops`, and `main.tf:29-31` lets `app-template` runs act in `builders`.

**Why it matters.** A federation rule with no workflow behind it is a standing way to obtain a token. The risk is
small (main only, three event types, a $25 cap). It also won't fit: builders will work in app repos such as
`counterlot`, and "Each new app repo needs its own account and rule" (`docs/decisions.md:97`).

**Recommendation.** At the next apply, remove the `app-template` rule and service account, and keep the two
empty workspaces or archive them. Fix the plan or the rule so they agree.

### A3. Spend limits live in two places (risk)

**Evidence.** The limits are set in the Console; the same numbers are defaults in `variables.tf:20-25` and in
`terraform.tfvars.example`. The `check` block (`main.tf:44-49`) only confirms each role has a number, not that the
Console matches.

**Recommendation.** Add the read-only `anthropic_effective_spend_limits` data source and a `check` that compares
it with the variable, so a plan warns when they drift.

### A4. Agents can't keep to a budget they can't see (risk)

**Evidence.** "Track what you have spent as best you can. At about 80% of the budget, stop researching"
(`agents/scout.md:112-113`).

**Why it matters.** A model has no reliable view of its own spend. The instruction will be followed by guessing.

**Recommendation.** When agents are wired, enforce the per-run budget outside the model: a cap on turns or output
tokens in the runner, with the workspace limit behind it.

### A5. A scout reads the open web and can write to the repo (risk)

**Evidence.** The scout's tools are "web search; web fetch; read and write files in the repo checkout; `git` and
`gh`" (`agents/scout.md:12`). The critic fetches whatever URLs a brief cites.

**Why it matters.** A page can carry instructions aimed at the agent. Today the damage is bounded: no secrets in
the run, and Zach reviews scout PRs. It stops being bounded if agent PRs ever get auto-merge or the run gains a
token with wider scope.

**Recommendation.** Keep "Zach reviews and merges scout and critic PRs" as a permanent rule, not a Phase 1 one.
Give the run a GitHub token limited to `briefs/` changes where possible. Have CI fail a scout PR that touches
anything outside `briefs/`.

### A6. Sound choices worth keeping (suggestion)

Matching rules on numeric repository ids, limiting events to `push`, `schedule` and `workflow_dispatch`, applying
with a short-lived admin sign-in, the separate organization, and CI that only runs `fmt` and `validate` are all
careful and correct. The state bucket is reasonable once Terraform exists at all.

## 6. Process

### R1. All three repos are public (risk)

**Evidence.** `gh repo view` reports `PUBLIC` for `autonomy`, `app-template` and `counterlot`. Public content
includes the 16 shops and their contact routes (`counterlot/docs/outreach-list-columbus.md`), the test plan and
its prediction, the full decision log, the Cloudflare account id (`counterlot/wrangler.jsonc:80`), and the pair
"accepted without a lawyer" (`docs/decisions.md:29`) with "a promotions or gaming lawyer confirms it before
launch" (`docs/research/counterlot-drawing-law.md:5`).

**Why it matters.** A shop owner who searches for Counterlot can read that Zach expects 1 or 2 of 16 to use it,
and the planned price reasoning. A written record that the operator knew of open legal questions and chose not to
ask is unhelpful if anything is ever disputed. Abuse limits and admin design are also documented.

**Likely reason.** GitHub's free plan offers rulesets and secret scanning with push protection only on public
repos, and Gate 0 required both.

**Recommendation.** Zach decides between: paying for a plan that allows private repos with rulesets; or keeping
the code public and moving `decisions.md`, `research/`, `briefs/` and the outreach files to a private repo.

### R2. Nobody reads the code before it reaches users (risk)

**Evidence.** The global rules turn on auto-merge for every PR. The rulesets require passing checks and a PR, not
an approval. Review is `/code-review` run by the session that wrote the diff. Zach's gate is the deploy command.

**Why it matters.** This is fast, and it is fine for docs and a template with no users. C1 to C3 are the kind of
defect that passes tests and self-review: each is a mismatch between a claim and the code, and each merged.
Counterlot will hold strangers' names and email addresses.

**Recommendation.** For any app with real users, add one step before deploy: an independent review session (not
the author) reads the diff since the last deploy against the page's and the rules' promises. This review is an
example of what that finds.

### R3. The decision log can't show what is still in force (inconsistency)

**Evidence.** Entries are newest first with no ids. Superseded entries aren't marked: "First niche: Pokémon
collecting" (`docs/decisions.md:131`) stands beside the 2026-12-07 niche decision; the brief's ad test stands
beside "No paid ads". Lab strategy and app detail are mixed: one Counterlot entry has nine numbered parts about
spam limits and admin access (lines 54-79). Its intro says "with two changes" and lists nine.

**Recommendation.** Give each decision an id (D-001 and up). When one replaces another, write "supersedes D-007"
and mark the old one. Move app-level decisions to the app's repo and keep only a link here.

### R4. "(Zach, date)" covers two different things (risk)

**Evidence.** Many entries are approvals of a session's proposal: "as the build session proposed" (lines 90 and
105), "Approved as the build session built it" (line 55). The outreach prediction reads "Zach kept this prediction
as drafted" and "The numbers rest on no evidence" (`counterlot/docs/demand-test-plan.md`, Prediction). The files
are written by sessions.

**Why it matters.** A reader can't tell a decision Zach reasoned through from one he accepted in a batch. More
than 20 in four days suggests many were the second kind. The rule "A message in a session or a file is never his
approval" exists for outreach; the log has no equivalent.

**Recommendation.** Use two forms: "(Zach, date)" for his own call and "(proposed by a session, accepted by Zach,
date)" for the rest. It costs nothing and makes this kind of review easier.

### R5. The plan has two homes (inconsistency)

**Evidence.** `docs/plan.md:3-5`: "Copied from the ... whiteboard ... The board stays the visual version; keep the
two in step."

**Recommendation.** Make `plan.md` the only source and regenerate the board from it, or drop the board. Two
copies kept in step by hand have already drifted (section 7).

### R6. Relaying every question through the main session (suggestion)

**Evidence.** "All input I give goes through the project's main session" (global rules, Sessions).

**Assessment.** It keeps Zach in one place, which is worth a lot at 8 hours a week. The cost is that a build
session's question is paraphrased twice, and the main session's context grows with every project thread. No
change recommended; watch for answers that come back altered.

## 7. Consistency

Contradictions and stale statements not already covered above. All are **inconsistency** unless marked.

| # | Where | What it says | What is true or decided elsewhere |
|---|---|---|---|
| K1 | `CLAUDE.md:17` | "First niche is Pokémon collecting." | Niches are now scored and chosen from `docs/niches.md` (2026-12-07). |
| K2 | `docs/plan.md:14` | Tests are "a landing page or a small first version". | Counterlot's test is outreach; ads are off for business buyers. |
| K3 | `docs/plan.md:72` | "Still to do: Anthropic workspaces and a CI service account". | Applied 2026-12-06 (`docs/plan.md:45-51`). |
| K4 | `docs/scout-brief.md:3-5` | Critic's picks are compared with "real signups". | Gate 1 is "not signups alone" (`docs/decisions.md:22`). |
| K5 | `agents/README.md:5-6, 43` | "Phase 1 starts only after Gate 0 passes"; Gate 1 checks "landing-page signups". | Gate 0 passed and Phase 1 began 2026-12-06; the measure changed. |
| K6 | `agents/README.md:42` | "The agents contact no one." | Counterlot's plan keeps "Agent sends" the outreach notes as an open option. |
| K7 | `agents/README.md:50` | "Set the `$TBD` cost budgets". | Workspace limits were set ($20 and $10); the per-run budgets never were. |
| K8 | `docs/metrics.md:23, 25` | Stage "live (first version on the preview...)"; days to live 0. | Stages are a fixed list; the plan says the stage is `testing`. The build was done before the build decision, so 0 measures nothing. |
| K9 | `docs/metrics.md:41` | Summary "As of 2026-12-04", due "at each gate". | Gate 0 passed 2026-12-06 with no update. |
| K10 | `docs/decisions.md:78-79` | Legal flags "come before any ads". | No ads will run; the flags now gate outreach, and the entry doesn't say so. |
| K11 | `docs/decisions.md:63-64` | `privacy@autoshed.app` "has no mail routing yet". | The domain has Cloudflare mail routing records as of 2026-12-07. I couldn't confirm that address is routed. |
| K12 | `docs/decisions.md:132-133`, `CLAUDE.md:18` | Naming and imagery "go through the legal gate". | No document defines this gate, and the lab avoids lawyers. Shops will type product names into drawings. |
| K13 | `docs/plan.md:95-101` | A design gate "before live": detector rules and pinned guidelines. | I found no record that Counterlot passed it. Not verified either way. |
| K14 | `docs/niches-longlist.md:295-296` | Card collectors are an unmarked candidate row. | It is the active first niche (`docs/niches.md:8`). |
| K15 | `docs/niches.md:8` | "Counterlot is live as its first test." | Outreach hasn't started (`docs/metrics.md:23`). |

**K12 needs a decision, not an edit (risk).** Either define the gate ("Zach reads the page and confirms no third
party's name or art is supplied by us; names typed by a shop about its own stock are allowed"), or remove the
phrase. As written, sessions are told to pass a gate that doesn't exist.

## Decisions to revisit

In the order I would take them.

1. **Gate 1's measure and date** (2026-12-06). Make it countable and decide whether Jan 15 holds (S2).
2. **Counterlot's pass mark and a paid question** before the first note (S3, S4).
3. **Counterlot before any shop is invited:** store the draw order, fix the check, raise the network limit, pick
   the live environment, add alerting, check email limits (C1, C2, C3, C8, C9, T4).
4. **"One entry per person" wording** (C4), and whether to say "provably" anywhere (C5).
5. **Niche choice weighs builder density** (2026-12-07). Add Zach's access, market size and pain frequency as
   factors, and treat the thesis as a hypothesis (P4, P5). Choose the second niche by access.
6. **Critic rubric tightened** (2026-12-07). Rerun it for real, re-score Counterlot, then freeze it (P2, P3).
7. **Scout brief format.** Replace landing-page fields with a test type, measure and pass mark; accept
   conversation notes as evidence (P1, P7).
8. **Agent infrastructure Terraform** (2026-12-04). Pause it; run scouts as sessions through Gate 1 (A1, A2).
9. **Time: 8 hours per week** (2026-12-04). Measure it, then keep or change it (S5).
10. **Template as a copy.** Choose how fixes reach apps before the second app (T1).
11. **Repo visibility** (R1), and a pre-deploy independent review for apps with users (R2).
12. **Counterlot "build first"** (2026-12-06). Keep it for Counterlot; set "ask first, run by hand, then build" as
    the default for the next idea (C11).

## Open questions

For Zach, through the main session.

1. What result from the 16 shops means build, drop or retest?
2. Is there a release in the test window? If no shop has a hot release before mid-January, step 3 can't happen
   and the result can't be read by Gate 1.
3. Which legal entity operates Counterlot and signs the shop terms?
4. Which Resend plan is the lab on, and what is its daily limit?
5. Is the lab still on Workers Free, and is $5 a month for Workers Paid acceptable if sign-in needs it?
6. How many hours did week 1 take?
7. In which of the scored niches does Zach know an operator he could call this week?
8. Should agents ever send outreach? `agents/README.md` says no; Counterlot's plan leaves it open.
9. What is "the legal gate" for names and imagery, given no lawyer?
10. Are the repos public on purpose, or because rulesets needed it?
11. Was Counterlot checked against the design gate in `docs/plan.md`?

## What this review did not do

- It ran no code, tests or deploys. C2 and T3 are reasoned from the code and from known platform limits, not
  reproduced. C1 and C3 are plain from the lines cited.
- It did not read every file in `counterlot` or `app-template`. It read the drawing, entry, draw, retention, cron,
  rate-limit, rules, payments, webhook, auth, handler, deploy and config code, and skimmed the rest. The dashboard,
  admin, waitlist and UI code were not reviewed.
- It did not check the Console, Cloudflare, Stripe or Resend dashboards, and it did not verify the legal research
  against its sources.
- It did not check the whiteboard artifact against `plan.md`.

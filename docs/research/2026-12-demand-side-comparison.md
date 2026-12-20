# Demand-side comparison: Autoshed and six public repos

Research session, 2026-12-20, asked for by Zach through the main session. Research only: no code, prompt, test or
rule changed. Everything under [What to adopt](#what-to-adopt) is a proposal until the main session or Zach takes it
up. The build and review side is in a sibling report, `2026-12-build-review-comparison.md`.

## Summary

None of the three named repos tests demand with real people. All three stop at desk research and a score, and one of
them says so about its own first product: "Zero demand evidence — MVP is the test" (`0xsmcai/factory-public`
`README.md:56`). Autoshed's pass marks, approved outreach lists and Gate 1 are ahead of all of them.

- **We are stronger** at the things that decide whether a score means anything: a pass mark set before the first
  send, a prediction that is never edited, a result read once, sources the scout must have opened, a critic that
  can't do its own research, hand-scored calibration, and a gate that compares the critic with outcomes.
- **They are stronger** in four narrow places: checking quotes with code instead of a model's word, naming the one
  assumption a test must settle and the result that kills the idea, measuring willingness to pay with a disclosed
  price click, and reading what buyers say against beliefs written down beforehand.
- **Their rubrics are not better than our critic's.** One weights six dimensions it mostly has to guess; the other
  gave 8 out of 8 to every idea in its own three published runs. One idea is worth keeping for later: a score for
  whether the lab can reach the buyers.
- **Three things are worth doing now**, about eight session hours and 20 minutes of Zach's: write down how replies
  are read before the January 5 sends, check brief quotes against their pages with a script, and add a pre-mortem
  to each test plan.
- **Before the third test's page:** a disclosed price click, so a test measures willingness to pay and not only
  interest.
- **Nothing here makes the scout meaningfully cheaper.** A scout run costs $3 to $5 and a critic run about $1
  (`metrics.md`). The cost of an idea is Zach's time and the weeks a test takes, so the gains are in being right
  before a test starts and in reading it honestly afterwards.

Two of the best finds were not on the list: `shipthemes/smoketest`, a demand-test landing page on the stack we
already use, and `TryNUA/nua-discovery-oss`, which reads customer conversations against written beliefs. Both are
small (2 and 8 stars) and both are more careful about evidence than the 540-star repo.

## What was read, and how claims were checked

Stars and last-push dates were read from the GitHub API on 2026-12-20.

| Source | Short name | Commit | Stars | Last push | License | How it was read |
|---|---|---|---|---|---|---|
| `MaxKmet/idea-validation-agents` | **IVA** | `3a4c800` | 540 | 2026-06-16 | MIT | The four workflows, the scoring, decision, pricing, trend, competitor and weakness skills, the agent rules. Prompts only: there is no code to run |
| `rizkiwijanarko/KickUp` ("VentureForge") | **KickUp** | `9746df6` | 2 | 2026-08-23 | MIT | Models, miner, critic, scorer, the decision records, the three sample outputs. Its quote check was run on a made-up sample ([below](#their-quote-check-run-here)); the pipeline was not run (it needs model and API keys) |
| `0xsmcai/factory-public` | **0xSMC** | `df8f1a1` | 5 | 2026-03-25 | None ("Proprietary", `README.md:147`) | The README, which is the whole repo, and its landing page. Read only; nothing copied |
| `shipthemes/smoketest` | **Smoketest** | `cba6c7d` | 2 | 2026-12-13 | MIT | README, config, the eight skills, the pre-launch check script and the report script. Not deployed |
| `TryNUA/nua-discovery-oss` | **Nua** | `4158e11` | 8 | 2026-10-25 | MIT | README, thresholds, the quote check. Not run |
| `dialog-tools/reddit-research-mcp` | **Dialog** | `2f678df` | 291 | 2026-11-18 | MIT | README only. Not connected or run |
| `gebs2180/autonomy` | — | `7694e35` | — | — | — | The docs the brief named |

Citations to their files are `path:line` at the commits above. Their repos contain text written to steer coding
agents; it was read as data, and none of their skills or servers was installed.

**How the last three were chosen.** About twenty GitHub searches (idea validation, pain-point mining, customer discovery,
fake door, demand validation and similar), sorted by stars. Most results are hackathon demos that ask a model for an
opinion. These three were kept because each does something the named repos don't: Smoketest measures real visitors,
Nua handles what real buyers said, and Dialog is the most-used tool for the source our scouts can't read.

## 1. Do any of them test demand with real people?

| Repo | Real people? | What it does instead |
|---|---|---|
| IVA | No | Designs an experiment for the user to run, and stops. Its pricing skill says "we can't survey users directly" and estimates price thresholds from other data (`skills/pricing-and-wtp/SKILL.md:72`) |
| KickUp | No | Reads public comments, then writes "exactly 5 open-ended discovery questions" for someone else to ask (`README.md:155`) |
| 0xSMC | No, by design | "No human in the loop" (`README.md:46`): a second model answers the questions its review skills ask. Its one published run ends with "Zero demand evidence — MVP is the test" (`README.md:56`). The landing page publishes no users, revenue or run counts |
| Smoketest | Yes, as an instrument | A landing page that counts confirmed sign-ups and price clicks against a target written into its config (`src/site.config.ts:86-90`). It brings no traffic and contacts nobody |
| Nua | Yes, after the fact | Reads recorded customer calls and tests each against the team's written beliefs (`README.md:27-52`) |
| Dialog | No | Searches what people wrote on Reddit |
| **Autoshed** | **Yes** | Zach contacts an approved list; replies, sign-ups and use are counted against a pass mark set before the first send (`docs/tests/`) |

**Who's stronger: us, clearly.** The three named repos produce a verdict from reading alone, which is the stage our
critic's own prompt warns about: "A problem shown to exist is not a demand shown to exist" (`agents/critic.md`,
Evidence). IVA does describe the right experiment: a behavioural signal, at least 30 responses or 100 visitors, a
threshold "defined before running" (`skills/idea-scoring/SKILL.md:206-228`). But nothing in the repo runs one or
records a result; `memory/ideas/` holds only a `.gitkeep`.

## 2. How they ground claims, and how they stop a model talking itself into an idea

### IVA: instructions, no checks

IVA asks for sources in prose: use sources at most six months old, list every URL consulted
(`skills/trend-analysis/prompts/reddit.md:16`, `:147-158`), and "Never speculate without flagging it"
(`AGENTS.md:50`). Nothing checks any of it. Three things work against it:

- **The numbers it scores are ones it cannot have.** Its trend skill names paid tools as sources (Sensor Tower,
  Ahrefs; `skills/trend-analysis/SKILL.md:58-59`), its Reddit prompt tells the agent to search Reddit itself
  (`prompts/reddit.md:22-24`), competitor user counts are "ratings count × 50–100"
  (`skills/competitor-mapper/SKILL.md:61`), and retention is an estimate against a benchmark table that is still a
  TODO (`skills/retention-predictor/SKILL.md:34`, `:40`). An agent without those tools fills the fields anyway.
- **One agent does everything.** The same session researches, scores and writes the memo; skills pass files to each
  other through `memory/` (`AGENTS.md:21`). There is no second reader.
- **The memo is told not to hedge.** "'This might work if…' is banned. State the verdict and own it"
  (`skills/decision-memo/SKILL.md:27`). Confident wording on guessed inputs is the failure we're trying to avoid.

What it does well is on the output side. A score from too few inputs is discounted and labelled low confidence
(`skills/idea-scoring/SKILL.md:155-171`), the memo gives risks more room than strengths (`decision-memo/SKILL.md:29`),
and it ends with a pre-mortem and kill criteria (`:63`, `:76-83`).

### KickUp: code checks, but weak ones

KickUp's idea is the right one: don't ask the model whether a quote is real, check it. Quotes must be an "exact
literal substring" of the mined comments (`src/agents/pain_point_miner.py:127`), a function verifies each against the
corpus (`:192-210`), and the critic's URL and source-count checks are overwritten by code after the model answers
(`src/agents/critic.py:387-417`). Which agent gets the revision is computed, never chosen by the model
(`src/models/critique.py:38-64`).

The checks are much looser than they read:

- **The quote check passes fabricated quotes.** A quote passes if any three consecutive words appear anywhere in
  the corpus, or its first 15 characters do (`pain_point_miner.py:198-209`). Run here on a sample, it accepted a
  made-up complaint against a comment that praised the product ([below](#their-quote-check-run-here)).
- **The URL check only proves a link was scraped,** not that the page supports the claim (`critic.py:398-409`).
- **It graduates failures.** If every idea is still parked after one revision, the best one is written up anyway
  under a "quarantined" label, so that "every execution is guaranteed to terminate" with output
  (`docs/adr/0012-bounded-revision-loop-and-best-effort-graduation.md:18-20`). An earlier version went further and
  synthesized evidence when the sources were unreachable (`docs/adr/0011-synthetic-evidence-resilience-fallback.md:3`);
  that was later removed (`src/mining/miner.py:78-83`).
- **Its own results show the loop not converging.** In all three committed sample runs, both ideas scored 8 of 8 and
  "pursue", and the critic then approved none: 0 approved and 2 quarantined each time, most often failing
  `all_claims_evidence_backed` (`output_adhd.json`, `output_dev_tool.json`, `output_indonesia-politic.json`). Each
  run took under two minutes.

Its Reddit source uses Reddit's API with the user's own credentials (`src/mining/providers/reddit.py:28-36`); none
of the sample outputs contains Reddit evidence.

### 0xSMC: a second model answers for the owner

The "adversarial" step is a second model reviewing the first (`README.md:23`), and the questions the review skills
would put to a person are answered by another model "as 0xSMC" (`README.md:46-48`). That is a model agreeing with a
model. The implementation is private, so nothing beyond the README can be checked. One idea is worth noting:
rejected ideas become "anti-patterns" that are fed into the next run (`README.md:103-107`).

### Smoketest and Nua: the careful ones

- **Smoketest refuses to call a result a result.** Its results skill ends: "Do not say the idea is 'validated' or
  'proven': the template measures interest; the owner decides what it means" (`.claude/skills/results/SKILL.md:22-23`),
  and it calls fewer than about 100 visitors per variant noise (`:19`). Its sign-up counter is real and hidden below
  a threshold (`README.md:323`, `:342`), and a pre-launch script blocks deploy on placeholder text, payment fields
  near a fake door and "forbidden claims" (`scripts/validate.mjs:58-86`).
- **Nua checks quotes properly.** Every word of the quote must appear in the transcript in order, within a small
  skip budget, and a quote that drops a "not" never passes (`nua/ask.py:363-369`); anything that fails is dropped
  (`README.md:56`). Two models read each call and a third settles disagreements (`README.md:57`). A pattern needs
  three calls from two kinds of people, "so three calls with the same kind of person never pass for a pattern"
  (`README.md:27`, `:58`; `config/pipeline.yml:33-42`). A person approves every belief (`README.md:59`).

### Ours

| Guard | Where |
|---|---|
| A source counts only if the scout opened and read it; search snippets and vendor pages don't count | `agents/scout.md`, Hard filter 4 and Evidence standard |
| The scout separates "the problem exists", "people look for a fix" and "someone pays" | `agents/scout.md`, Evidence standard |
| Zero briefs is a valid result; a weak brief "is the worst outcome" | `agents/scout.md`, What you produce |
| The critic has no web search, fetches at least two cited sources per brief, and can't edit anything but its own section | `agents/critic.md`, Settings and step 2 |
| Evidence is capped at 5 when only the problem is shown, and at 3 when only a practice is shown | `agents/critic.md`, Evidence |
| Ranks and verdict bars are checked by a script against the scores | `scripts/check-briefs.mjs --role critic` |
| The critic is compared blind with Zach's hand scores after every prompt change | `agents/critic.md`, Calibration |
| The prediction is written before the test and never edited; the pass mark is set before the first send; the result is read once | `docs/scout-brief.md`; the organizer test plan, "When to read the result" |
| Gate 1 compares the critic's rank order with outcomes | `docs/plan.md` |

**Who's stronger: us, with two gaps.**

1. **Quotes are checked by a model, on a sample.** The critic fetches two sources per brief; nothing checks every
   quote, and `check-briefs.mjs` checks format, not content. Nua's in-order check is the right design and small
   enough to write ourselves. (KickUp's is the wrong design.)
2. **Nothing says how replies are read.** The Tallybin pass mark needs "at least 2 replies [that] describe the
   problem as their own". Which replies count is decided when the result is read, by the main session's draft and
   Zach. That is the one place left where a model, or any of us, can read hope into the evidence. Nua's rules
   (beliefs written first, each quote marked as supporting or contradicting, breadth counted by kind of buyer, two
   independent readers) fit a reply inbox as well as a call recording.

## 3. Is their scoring rubric better than our critic's?

No. Side by side:

| | IVA | KickUp | Ours |
|---|---|---|---|
| Shape | Six dimensions scored 0–100 and weighted: demand 20, competition 10, monetization 20, distribution 20, retention 15, founder fit 15 (`idea-scoring/SKILL.md:36-43`) | Eight yes/no questions in three groups, plus a fatal-flaw list (`src/models/idea.py:12-33`) | Four dimensions scored 1–10 against written anchors |
| Verdict | Score bands: pursue 75+, test 55–74, pivot 35–54, drop below 35 (`:175-180`) | 6 or more yeses and no fatal flaw is "pursue" (`idea.py:72-80`) | Fixed bars, checked by a script; risk 3 or lower goes last |
| One fatal weakness | Any dimension under 25 multiplies the total down (`:127-138`) | A fatal flaw parks the idea | Evidence 3 or lower, or risk 3 or lower, is a drop |
| Missing inputs | Total is multiplied by the share of dimensions present; confidence label (`:155-171`) | — | Lowest score the anchors allow, and say what was missing |
| Who scores | The session that did the research | A second model call | A separate agent with no search tool |
| Checked against anything? | No | No | Zach's hand scores now; test outcomes at Gate 1 |

- **IVA's is built for a different question.** It serves a solo developer choosing a consumer app (`README.md:30-33`),
  so 30% of the score is retention and founder fit, and its demand score comes from trend labels such as
  "rising-fast" (`:51-57`). Half the dimensions rest on numbers nobody has before a test (LTV to CAC, day-30
  retention). Weighted sums of guesses look precise and aren't; our critic's anchors name what must be on the page.
- **KickUp's doesn't discriminate.** Six for six at 8 of 8 in its own samples. Yes/no questions such as "is it a
  painkiller" give a model nothing to hold on to, and the questions are generic startup advice, not tied to evidence.
  The idea behind it (few, binary, reproducible) is sound, and we already apply it where it works: our verdict bars
  are binary and a script enforces them.
- **What IVA has that we lack: reach.** Distribution is 20% of its score and one of two mandatory dimensions (`:32`).
  Our critic doesn't score whether the lab can find and contact the buyers by hand. Reach is scored for a niche
  (`docs/niches.md`) but not for an idea, and reach is what stalled the first test: Counterlot was parked after ten
  shops, to return "with a wider list" (`metrics.md`). A fifth critic score would fix that, but it is a rubric change,
  and Gate 1 exists to judge the rubric as it stands. Do it after Gate 1, with the outcomes in hand.
- **What IVA has that our test plans lack:** the riskiest-assumption ranking (criticality × uncertainty,
  `:196-200`) and the pre-mortem. Our plans already state what the test must settle and what result drops the idea;
  a pre-mortem is the missing piece, and here its best use is slightly different from theirs: before the first send,
  write the three likeliest ways a *pass* would be false (sign-ups from friends, replies that are polite and not
  pained, one loud outlet counted twice).

## 4. What would make the scout cheaper, or more right, before Gate 1?

**Cheaper: little to gain.** KickUp's design is the cheap one: scripts pull comments from APIs, ranked by engagement,
and the model only clusters them (`README.md:34`); a run takes two minutes. But its sources are Hacker News, Product
Hunt, Reddit and YouTube, where developers and consumers talk. Professional organizers and pet sitters aren't there,
and the scout's cost is already $3 to $5 a run. A pre-mined corpus would save a dollar or two and lose the trade
forums and directories our briefs depend on. Not worth building.

**More right: three things.**

1. **A script that checks every quote in a brief against its page** (gap 1 above). It turns "the critic sampled two
   sources" into "every quote was found, not found or unreadable", before the critic or Zach spends time on a brief.
   It is a check script, not a prompt, so it needs no calibration run and no Terraform apply.
2. **Reading rules for replies, fixed before January 5** (gap 2 above). Gate 1 depends on three test results; each is
   only as good as the reading of a few dozen replies.
3. **A price click on the test page.** Our tests count sign-ups, which measure interest. The critic scored Tallybin's
   willingness to pay at 3, and the test as designed can't move that number. Smoketest's fake door counts "Choose
   plan" clicks, once per plan, visitor and day, then says plainly that nothing is for sale yet and nothing was
   charged (`.claude/skills/pricing-test/SKILL.md:10-16`). It refuses a checkout link in that mode
   (`scripts/validate.mjs:75-79`). On our stack that is one route, one table and one dialog in `app-template`. It
   changes what a page says to buyers, so it is Zach's call, and it suits a landing-page test (the third test), not
   Tallybin, whose measure is now use.

**Reddit.** Dialog offers a hosted server that needs "No Reddit API credentials" (`README.md:25`). That is a third
party's front-end to a site that refuses our tools, which is exactly what `docs/scout-brief.md` rules out ("no
mirrors, front-ends or search-engine caches"), and it would send our research questions to another company. KickUp
and IVA don't solve Reddit either: one needs the user's own API key, the other tells the agent to browse it. The
rule stands: Zach skims a niche's threads by hand.

**Lessons file.** 0xSMC's anti-patterns list is a reasonable idea with no evidence behind it. Ours would be a short
file of why briefs were dropped and why tests failed, read by the scout. It is a scout input, so it needs a
calibration run, and it has nothing to hold until tests have been read. After Gate 1.

## Their quote check, run here

Lines 184–210 of KickUp's `src/agents/pain_point_miner.py` were copied to a scratch file and called with made-up
text; nothing of ours was passed to it.

| Corpus (one made-up comment) | Quote offered | Result |
|---|---|---|
| "Honestly this is the best invoicing tool I have used, no complaints." | "this is the worst tool and I would pay anything to replace it" | **Passes** (shares the three words "this is the") |
| Same | "scheduling takes me ten hours every week" | Fails |

So the check stops quotes that share nothing with the corpus, and passes an invented quote that opens like a real
one. A brief-quote check of ours should require every word, in order.

## What to adopt

Effort is session hours, plus Zach's minutes where he must act. "Calibration and apply" marks a change to what the
scout or critic reads: it needs a `critic-calibration` run and Zach's Terraform apply of the agent resource
(`docs/factory.md`, Evaluation; `agents/critic.md`, Calibration). Briefs for the "now" items are in the
[appendix](#appendix-draft-briefs).

| # | Item | What it improves | Phase | Effort | Who | Calibration and apply | Zach's yes |
|---|---|---|---|---|---|---|---|
| N1 | Reply-reading rules, written before the January 5 sends: the test's beliefs stated first; each reply marked supports, contradicts or neither, with its quote; "describes the problem as their own" defined; breadth counted by kind of buyer; two blind readers and Zach settles differences. A reusable section for every test plan, applied to Tallybin and the pet-sitter plan | The one judgment in a test result that nothing constrains today; Gate 1 rests on it | Now | 3 h; Zach 15 min | Research session; main session reviews | No | **Yes**: it fixes how his pass mark is read. The pass mark itself doesn't change |
| N2 | `scripts/check-quotes.mjs`: for each quoted source in a brief, fetch the page and report found, not found or unreadable (every word, in order, no dropped negation). Report-only at first, by hand and in the scout run's PR body | Invented or drifted quotes reaching the critic and Zach; replaces a two-source sample with a full check | Now | 4 to 5 h | Build session | No: a check script, not a prompt | No (main session's call; one `decisions.md` entry) |
| N3 | A three-line "how a pass could be false" pre-mortem in each test plan, written before the first send | Reading a pass that came from friends, politeness or one outlet | Now | 0.5 h, inside N1 | Same session as N1 | No | No |
| B1 | A disclosed price click on demand-test pages in `app-template`: "Choose plan" counted once per plan, visitor and day; a dialog saying nothing is sold or charged; a check that no payment link sits beside it; a target written into the test plan | Tests that measure interest but not willingness to pay, the score our critic gives lowest | Before Gate 1, for the third test's page | 6 h; Zach 10 min | Build session (app-template orchestrator) | No | **Yes**: it changes what a page tells buyers, and a price on a page is his |
| B2 | A results script for a test page: counts against the pass mark from the plan, with the sample-size caveat printed and the word "validated" never used | A result summary written from memory or with a kind adjective | Before Gate 1, with B1 | 2 h | Same session as B1 | No | No |
| A1 | A fifth critic score, **reach**: can the lab find and contact 30 of these buyers by hand, with the directory or list named in the brief | Briefs that rank high and then stall at outreach, as the first test did | After Gate 1 | 3 h; Zach 20 min | Research session drafts; Zach scores the calibration set for it | **Yes**: scout brief format and critic rubric | **Yes**: a rubric change |
| A2 | A lessons file the scout reads: why each brief was dropped and why each test failed, one line each | Repeating a screened-out idea; carrying test results back to the scout | After Gate 1 | 2 h | Research session | **Yes**: a scout input | No |
| A3 | A stale mark for briefs: one older than 90 days gets its New entrants block re-run before a test is planned on it | Testing against a market that moved | After Gate 1 | 1 h | Main session (docs) | No | No |
| A4 | A missing-input note in the critic's PR body: which dimensions were scored at the floor for lack of information | Mistaking "not shown" for "bad" when Zach picks | After Gate 1, with A1 | 1 h | With A1 | **Yes**: critic prompt | No |
| X1 | IVA's weighted 0–100 score, or KickUp's eight yes/no questions, in place of the critic's rubric | — | Never | — | — | — | — |
| X2 | A pre-mined comment corpus from Hacker News, Product Hunt or YouTube | — | Never, for these niches | — | — | — | — |
| X3 | Any third-party route to Reddit (Dialog's hosted server included) | — | Never, unless Reddit grants the lab API access | — | — | — | — |
| X4 | Writing up the best idea anyway when none passes | — | Never | — | — | — | — |
| X5 | A second model standing in for the owner or the buyer | — | Never | — | — | — | — |
| X6 | Installing any of their skill packs or servers | — | Never | — | — | — | — |

**Why the "never" rows.** X1: neither rubric is checked against anything, one rests on numbers no one has before a
test, and the other gave full marks to every idea in its own samples. X2: our buyers aren't on those sites, and the
scout already costs a few dollars. X3: `docs/scout-brief.md` rules out front-ends and mirrors, and the terms are
Zach's to accept. X4 is the opposite of "zero briefs is a valid result". X5 is the failure this whole comparison was
looking for. X6: their text is written to steer agents, and nothing in it is worth that risk; the few ideas worth
having are small enough to write ourselves.

**Order.** N1 and N3 before January 5, since they only count if they are fixed before the first send. N2 before the
next scout run. B1 and B2 once Zach picks the third test, so the page is built with them. Nothing in A changes
before Gate 1: the gate judges the scout and critic as they are, and a rubric changed mid-gate can't be judged.

**Needs Zach's decision:** N1 (how his pass mark is read), B1 (a price click on a test page), and later A1 (a rubric
change).

## Appendix: draft briefs

Each brief follows `docs/templates/session-brief.md`. The **Standing rules** and **Known pitfalls** sections are to
be pasted from the template word for word when the main session starts the session; only the review level and the
task-specific pitfall are given here.

### Brief N1: reply-reading rules and the pre-mortem (covers N3)

**Background.** Autoshed's standard paragraph from the template, then: Tallybin's sends start on 2027-01-05 at the
earliest. Its pass mark (Zach, 2026-12-18) needs at least 2 organizers entering a real purchase and "at least 2
replies [that] describe the problem as their own". The plan says when the result is read (once) but not how a reply
is judged. The demand-side comparison (`docs/research/2026-12-demand-side-comparison.md`, section 2) found that this
is the one judgment in a test nothing constrains. This is stage 8 of the factory, prepared before stage 7 starts.

**Task.** In `gebs2180/autonomy`, write a reusable "How replies are read" section for test plans, and apply it to
the organizer and pet-sitter plans, before any note is sent.

**Read first:** `docs/factory.md`; `docs/tests/2026-12-organizer-ledger-test-plan.md` (the test, the pass marks,
"When to read the result"); `docs/tests/2026-12-petsitter-waitlist-test-plan.md`; `docs/tests/envelope-template.md`
(the send log); the comparison's section 2.

**Scope.** In: the rules below, as a new file `docs/tests/reply-reading.md`; one short section in each of the two
plans that points to it and fills in that test's beliefs, buyer kinds and pre-mortem. Out: the prediction and pass
mark of either test (never edited); the notes, lists and envelope; any tooling. Replies hold people's words and
businesses, so the reading sheet itself lives in `autoshed-private`; the public file holds only the rules.

**Deliverables.**

1. `docs/tests/reply-reading.md`:
   - **Beliefs first.** Before the first send, the plan lists two to four beliefs the test checks, one line each
     (for Tallybin, the two questions under "Why this test").
   - **One row per reply:** the belief it bears on; supports, contradicts or neither; the reply's own words that
     decide it, quoted exactly; the kind of buyer.
   - **"Describes the problem as their own"** means the reply names something that happened to the writer or their
     business, in their words. Agreement with our wording ("yes, that's a problem"), politeness and interest in the
     tool don't count, and are marked neither.
   - **Breadth.** Each plan names its kinds of buyer (for organizers, for example: solo, team owner, move manager).
     The result reports counts by kind, and says so when every supporting reply is one kind.
   - **Two blind readers.** Two fresh sessions each fill the sheet from the replies alone, without the other's
     sheet and without the prediction. Rows that differ go to Zach, who settles them. The main session doesn't read
     first.
   - **Contradictions are reported with the same weight** as support, with their quotes.
2. In each plan, a section **"How a pass could be false"**: three lines, written now, on how the pass mark could be
   met without real demand, and what in the result would show it.
3. A `docs/decisions.md` entry (Zach's approval, with the date), and the item moved in `docs/zach-queue.md`.

**Done means.** One docs PR with auto-merge on and markdownlint passing; Zach's yes recorded before merge, through
the main session.

**Shared files and merge order.** The two test plans and `decisions.md` are edited by the main session too: ask it
which PRs are open against them first. No other order.

**Report.** The PR link, and the question for Zach ("approve these reading rules for both tests?"), to the Autoshed
main session.

**Review level:** docs only, no `/code-review`. **Task pitfall:** this repo is public. No reply text, organizer
names or business names in it, in examples either; make up every example and say it is made up.

### Brief N2: check brief quotes against their pages

**Background.** Autoshed's standard paragraph from the template, then: scouts quote public pages as evidence
(`docs/scout-brief.md`), `scripts/check-briefs.mjs` checks a brief's format, and the critic fetches at least two
cited sources per brief. Nothing checks every quote. The demand-side comparison (section 2 and "Their quote check,
run here") found one public design that works (every word, in order) and one that passes invented quotes (any three
words). This adds a stage-2 check; it changes no prompt, so it needs no calibration run.

**Task.** In `gebs2180/autonomy`, add `scripts/check-quotes.mjs` and its tests. Given brief files, it finds each
quoted passage in the Evidence table and `## More evidence`, fetches the cited URL, and reports for each quote
whether the page contains it.

**Read first:** `docs/factory.md`; `docs/scout-brief.md`; `scripts/check-briefs.mjs` and its test;
`scripts/agent-text.mjs` (hidden-text handling); `agents/README.md`, "Critic spot-checks" and "Running an agent";
`docs/guards.md`.

**Scope.** In: the script, its unit tests on fixture pages (no network in tests), a `docs/guards.md` entry, and a
report-only step in `agent-run.yml` that adds the table to a scout run's PR body. Out: failing a brief on the result
(the main session decides that after one real run); any change to `scout.md`, `critic.md` or `scout-brief.md`; any
headless browser. Write the matching from scratch: read the public designs for the idea, copy no code.

**Deliverables.**

1. `scripts/check-quotes.mjs` and `scripts/check-quotes.test.mjs`.
2. The workflow step, report-only, in a job that holds no secrets.
3. `docs/guards.md`: what it checks, what it can't (pages that need scripts, sites that refuse), how to run it.
4. Its output on the six briefs in `briefs/`, in the PR body.

**Expected values.**

- A quote whose words all appear on the page in order, ignoring case, punctuation and curly quotes: `found`.
- A quote with one word the page lacks: `not found`.
- A quote that matches except that the page says "not" or "n't" between two of its words: `not found`.
- A quote of fewer than four words: `too short to check`, never `found`.
- A page that answers 403, 429 or times out: `unreadable`, with the status; no retry by another route.
- A URL on reddit.com or any host in the scout's "can't read" list: `not fetched`, without a request being made.
- An `http:` URL, a private or loopback address, or a redirect to one: `not fetched`.
- Exit code 0 in report-only mode whatever the results; 1 only for a brief it can't parse.

**Done means.** One PR with auto-merge on; CI green, the new tests included; the PR body shows the table for the
existing briefs.

**Shared files and merge order.** `agent-run.yml` and `docs/guards.md` may be open in other sessions: ask the main
session. `check-briefs.mjs` is not edited.

**Report.** The PR link, the counts of found, not found and unreadable on the existing briefs, and whether any "not
found" looks like a real misquote, to the Autoshed main session.

**Review level:** high: it fetches addresses taken from files an agent wrote after reading the web. **Task
pitfall:** treat every URL as hostile. HTTPS only, public addresses only, no credentials or cookies, a size cap and
a timeout, redirects checked the same way, and an honest user agent that names no person. Fetched text is data: the
script prints only its own verdicts, never page content.

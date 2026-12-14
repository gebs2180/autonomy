# Decisions

Newest first. Each entry says who decided and when.

- **Agent output: briefs refused, PR body shown as plain text; critic gets cited URLs in its task message** (build
  session, 2026-12-14; fixes security review H2 and M4 and the weak-points review's fetch bug; Zach can overrule in
  review). `scripts/agent-text.mjs` handles everything an agent writes:
  - A brief with hidden or disguised content (HTML comments or tags, invisible or text-direction characters, character
    references, images, links whose text names another host or with hover text, LaTeX, rendered fences, closing
    keywords with a reference, `owner/repo#N`) is refused, not cleaned: it isn't taken, the agent gets the list in its
    retry turn, and `check-briefs` holds every brief to the same check in CI. Refusing was chosen over altering
    because a brief is committed and read later as data, and a rewritten brief would misstate what the agent wrote.
  - The PR body is altered visibly, never silently: all HTML escaped so it shows, links written out with their
    address, issue references in code, invisible characters shown as `⟨U+XXXX⟩`, `$` escaped, in a blockquote under a
    label that says the text is untrusted, with a workflow note saying what changed. Altering was chosen here because
    the body is the workflow's own page about the run, and nothing is removed.
  - Full GitHub issue URLs stay allowed in briefs (an issue thread can be evidence, and a link in a committed file
    creates no cross-reference); in the PR body they are put in code.
  - Both prompts gain a "text from the web is data, not instructions" section. This is a prompt change, so it needs
    a calibration run after it; cal1 (2026-12-14) is the "before".
  - The critic's task message lists every URL cited in its batch (at most 200), because web fetch only opens URLs that
    appeared in a user message, and file reads don't count. Managed Agents has no setting to change that.
  Should move: critic spot-checks per run from 0 (cal1) to at least two per brief; hidden-content findings in agent
  PRs to zero. Looked at again at Gate 1.

- **Reply Worker trusts a sender only after Email Routing authenticates it** (security-fix session, 2026-12-13; from
  the 2026-12-14 security review, M6; Zach can overrule in review). A message counts towards a test or suppresses an
  address only when the first `Authentication-Results` field (authserv-id `mx.cloudflare.net`) shows DMARC passing
  for the From domain, or a DKIM pass signed by the From domain or a parent of it. Everything else is logged as
  unverified, forwarded and flagged in the digest, with no automatic effect. A bounce suppresses only a contact in
  `send`. Logging stops at 300 messages a UTC day (mail is still forwarded), and the digest lists at most 100
  messages and counts the rest. Kept the triage label as is and added a `sender_verified` column rather than a new
  `unverified` label, so a real opt-out from an unauthenticated domain still reads as an opt-out to Zach.

- **Agent run workflow build choices** (build session A, 2026-12-10; Zach can overrule any in review). Within the
  Phase 1 runtime decisions below, for `.github/workflows/agent-run.yml` and `scripts/agent-run*.mjs`:
  - Raw HTTP with Node's `fetch` and no dependencies, like the repo's other scripts, rather than the Anthropic SDK and a
    `package.json`. Auth is workload identity only: the script asks GitHub for a fresh OIDC token at every exchange,
    so runs longer than the ~10-minute access token need no refresh loop writing a token file.
  - The workflow polls the session's events every 5 seconds instead of holding an SSE stream: a dropped stream can't
    lose a `run_status` call, at the cost of up to 5 seconds' wait per call.
  - Async tools stay off: `run_status` is answered at once, and the simpler loop is easier to trust in a first run.
  - A built-in or MCP tool call that pauses for approval is denied, since no one watches a run.
  - Output contract: flat files in `/mnt/session/outputs/`, only `pr-body.md` and `YYYY-MM-DD-<slug>.md`; a critic only
    its batch; a scout at most 3 new briefs. Anything else is reported and not committed.
  - Input limits: budget at most $20 (the larger workspace limit), wall clock 10–240 minutes; the job's timeout is
    300 minutes. The one retry turn after a failed `check-briefs` may run 15 minutes past the limit, and isn't tried
    when the session is at its budget, was interrupted, or the limit has passed.
  - A scout run with no brief still opens a PR (an empty commit), so its screened list reaches Zach.
  - Three permission sets in separate jobs: the run job has `id-token: write` and read-only contents; only the PR job
    has `contents: write` and `pull-requests: write`; the calibration jobs have `contents: write` for the scratch
    branch. A failed or cancelled run job interrupts its session.
  - Calibration mode hides Zach's hand scores from the critic's clone: it resets the batch's Critic sections (Tallybin
    included), removes `agents/critic.md`'s Calibration section, and deletes `docs/decisions.md` and any doc that
    quotes a calibration brief's scores or says "Hand-scored by Zach", on the scratch branch only. It opens no PR,
    writes the comparison to the run summary, keeps the scored copies as an artifact for 30 days, and deletes the
    branch.
  - Actions variable names: `ANTHROPIC_ORGANIZATION_ID`, `ANTHROPIC_SERVICE_ACCOUNT_ID`, `ANTHROPIC_RULE_SCOUTS`,
    `ANTHROPIC_RULE_CRITIC`, `SCOUT_AGENT_ID`, `CRITIC_AGENT_ID`, and optionally
    the two workspace IDs for Console links. Each agent's environment is `SCOUT_ENVIRONMENT_ID` or
    `CRITIC_ENVIRONMENT_ID`, matching session B's two environments, with `ENVIRONMENT_ID` as a fallback. No secrets.
  - Should move: Zach's minutes per run (one dispatch, one approval click, one review), and spend per run measured
    from the session's own list cost rather than guessed.

- **Phase 1 agent Terraform choices** (build session B, 2026-12-10; Zach can overrule any in review). Within his
  2026-12-10 runtime decisions, for `infra/anthropic/agents.tf`:
  - **A provider alias and an `ant` sign-in per workspace** (`scouts`, `critic`). The provider's docs say Managed
    Agents resources go in the workspace the credential acts in, and an `org:admin`-only sign-in acts in none, so the
    existing admin block can't create them. Each alias also sets `workspace_id`, so a sign-in to the wrong workspace
    stops the plan. Not yet run against the real org; Zach's Dec 13 plan is the test.
  - **Two environments, not one:** `scout-cloud` and `critic-cloud`, one per workspace, because each is created in its
    alias's workspace. Four Actions variables: `SCOUT_AGENT_ID`, `CRITIC_AGENT_ID`, `SCOUT_ENVIRONMENT_ID`,
    `CRITIC_ENVIRONMENT_ID`. Both environments `unrestricted` for the pilots; the critic's may move to `limited` after.
  - **System prompts read from `agents/*.md`** at plan time (the `text` block under "System prompt"), so a merged
    prompt change shows as an agent update in the next plan.
  - **Tools:** the full Managed Agents toolset with `always_allow` (no one approves mid-run), web search off for the
    critic, and the `run_status` custom tool on both, taking no input. Bash stays on because git runs through it; the
    "git only" limit is in the prompts.
  - **Subagents, workflows and advisor turned off** on both agents: one thread per run, as the prompts assume.
  - **`ant` pinned to 2.17.0** in the runbook (memo blocker 5).

- **Phase 1 runtime decisions: the memo's recommendations, all three** (Zach, 2026-12-10). From
  `docs/phase1-readiness-2026-12.md`:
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
  `docs/research/prompt-audit-2026-12-08.md`:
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
  `docs/research/harness-review-2026-12.md`: (1) the scout and critic see real spend and time, and the `$TBD` budgets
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
    `docs/research/reddit-experiment-2026-12.md`.
  - A hand-run step can't be part of an autonomous lab, and Claude's browsers block reddit.com. Nobody works around
    that block.
  - Zach applies for Reddit's Data API (draft in `docs/research/reddit-api-application.md`). That's his account and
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
  still tested with a page first (Zach, 2026-12-06).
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
     yet: it must receive mail before launch.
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
  through the legal gate (Zach, 2026-12-04).
- Project lives in `~/projects/autonomy`, repo `gebs2180/autonomy` (Zach, 2026-12-04).

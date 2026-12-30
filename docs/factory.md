# The factory

One page that defines how Autoshed turns a niche into a tested idea, and a tested idea into a live app: who does each
step, what moves work forward, who approves, what enforces it and what it's measured by. Other docs hold the detail;
this page is the map, and it's the source a session or an agent reads first.

Adopted 2026-12-10 (Zach), borrowing the five headings of Warp's Open Factory Spec (agents, workflows, automations,
governance, evaluation) without its file format or runtime. A change to how the lab works is a change to this file,
made by PR with an entry in `decisions.md` (see [Changing the factory](#changing-the-factory)).

**What waits on Zach** is on one page, [`zach-queue.md`](zach-queue.md), kept by the main session. Other docs point
there instead of keeping their own lists.

## Agents and sessions

| Who | Where defined | Job | Holds credentials? |
|---|---|---|---|
| **Zach** | — | The decisions [Governance](#governance) keeps his; sends all outreach ([O2 is on hold](outreach-autonomy.md#stages)) | Yes, the only one |
| **Main session** | `AGENTS.md` files | Talks with Zach, decides reversible calls under the delegation rule, writes briefs for sessions, relays input both ways, reviews reports, quick fixes | GitHub through Zach's `gh` |
| **Build sessions** | A brief from [the template](templates/session-brief.md) | Code, Terraform, docs; one PR each with auto-merge | Same; never secrets |
| **Research sessions** | Same template | Niche research, deep checks, test prep; docs PRs only | Same |
| **App-template orchestrator** | Its own session in `~/projects/app-template` | Template changes and their build sessions | Same |
| **Scout agent** | [`agents/scout.md`](../agents/scout.md) | Researches one niche, files 0–3 briefs | Real runs push their own branch through Claude Code's GitHub access; the API fallback has none |
| **Critic agent** | [`agents/critic.md`](../agents/critic.md) | Scores, ranks and gives verdicts on a batch of briefs | None |
| **Builder agent** | [`agents/builder.md`](../agents/builder.md) | Turns one written task into one pull request, which the main session reads and merges. Not run yet | Pushes through Claude Code's GitHub access; no secrets |
| **Ops agent** | [`agents/ops.md`](../agents/ops.md) | Says what is wrong with a live app, and why; fixes nothing. Takes a test first; not run yet | Same GitHub access, told to only read; no secrets |

The critic runs when Zach dispatches `.github/workflows/agent-run.yml` by hand. The scout runs as a Claude Code scheduled
task on the Max plan, one per niche, which Zach starts with Run now; the workflow's scout is the fallback (Zach,
2026-12-18). Both first ran on 2026-12-14: the critic's calibration run `cal1` and two scout pilots, `pilot1` and
`pilot2` (`decisions.md`). How to run them is in [`agents/README.md`](../agents/README.md); the wiring was
decided on 2026-12-10 from the [Phase 1 readiness memo](archive/phase1-readiness-2026-12.md), now archived. The
builder and ops prompts were written on 2026-12-29 and will run the same way as the scout, started by Zach
([plan](proposals/2026-12-29-builder-ops-agents.md)).

## Workflow

Each stage's output is the next stage's input. "Approves" is the gate to the next stage; "Enforced by" is what
checks the gate without anyone's judgment, where something does.

| # | Stage | Done by | Output | Approves | Enforced by | Moves |
|---|---|---|---|---|---|---|
| 1 | **Pick niches** | Zach | Active list in [`niches.md`](niches.md) | Zach | — | — |
| 2 | **Scout** | Scout agent / research session | `briefs/<date>-<slug>.md`, status `new`, in the [brief format](scout-brief.md) | — | `scripts/check-briefs.mjs` in CI | Briefs filed |
| 3 | **Critic** | Critic agent / session | Scores, rank, verdict in each brief's Critic section | — | `check-briefs --role critic` (evidence ≤3 is drop) | Critic picks vs. results (Gate 1) |
| 4 | **Deep check** | Research session | Sourced verdict test / hold / drop in `docs/research/` | Zach picks which to test | — | — |
| 5 | **Test prep** | Research session | Test plan, outreach list, mockup in `docs/tests/`; build or preview, by the four-part rule (`decisions.md`, 2026-12-18) | Zach: go-ahead, prediction, pass mark, name (after his USPTO search), list | — | — |
| 6 | **First version or preview page** | Build session from `gebs2180/app-template` | `<name>.autoshed.app` | Zach sets up the repo, ruleset, preview database, Turnstile widget and secrets, by hand so far; the Terraform for all but the secrets ([`infra/apps`](../infra/apps/README.md)) is built but not yet used. Once he sets the preview-deploy token, CI deploys preview on each merge. Email needs no key or other step: the app sends through the shared [mail Worker](../workers/autoshed-mail/README.md) | Template CI (typecheck, lint, test, build, e2e, banned terms); smoke test; [page check](tests/page-check.md) | Days from decision to live |
| 7 | **Outreach** | Zach; agent sending is [on hold](outreach-autonomy.md#stages) | Sends, replies, sign-ups | Zach approves each test's [envelope](tests/envelope-template.md) | The [evening checker](tests/evening-batch.md); reply Worker's suppression list | Reply and sign-up rates, Zach's minutes |
| 8 | **Read the result** | Main session drafts; Zach decides | Result against the pass mark, in the test plan and [`metrics.md`](metrics.md) | Zach: build, hold or drop | — | Critic agreement (Gate 1) |
| 9 | **Build** (Phase 2) | Build sessions, later builder agents | MVP from the template | Zach approves which ideas get built | Template CI, smoke test, design audit | Days to live, manual fixes per deploy |
| 10 | **Live and retire** | Zach launches; ops later | A live app, or a retired one | Zach: launch approval, graduating winners | Planned: 30-day teardown of dead apps | Share of apps with revenue |

Outreach has its own staged path, O0–O3, in [`outreach-autonomy.md`](outreach-autonomy.md).

**Reading replies (stage 8).** Replies are marked by the rules in
[`templates/reading-replies.md`](templates/reading-replies.md): beliefs and a "how a pass could be false" pre-mortem
written in the test plan before the first send, each reply marked against a belief with its quote, two blind readers,
differences settled by Zach where they could change the result and by the main session otherwise (Zach, 2026-12-21),
and the sheets kept in `autoshed-private` (Zach, 2026-12-20).

## Automations

**Running now:** CI on every PR (`.github/workflows/ci.yml`). The `live-health` check on a schedule since 2026-12-15:
the cron asks for every 30 minutes, but GitHub starts it about every 5 hours ([guards](guards.md), "Live health
check"). In Bowerkeep and `app-template`, CI deploys `main` to preview on every merge, with the smoke test, since
2026-12-19. The outreach reply Worker (deployed 2026-12-15) logs replies and sends a daily digest. Critic runs go
through `.github/workflows/agent-run.yml` (live since 2026-12-14) and scout runs through scheduled tasks on the Max
plan (since 2026-12-18), each started only by Zach. None of them creates work unasked: the health check and the
deploys only report.

**Planned, each only after its gate** (`plan.md`: don't build automation for a later phase early):

| Automation | Unlocked by |
|---|---|
| Scheduled scout runs | Zach says so, after Gate 1 |
| Agent-sent outreach (`send_outreach`) | On hold: the Gmail API's policy bars it for cold notes ([decisions](decisions.md), 2026-12-24) |
| Agents deploy and press go | Gate 2 (5 clean auto-deploys) |
| Builder and ops runs on a schedule | Zach says so, after the runs he starts by hand ([plan](proposals/2026-12-29-builder-ops-agents.md)) |
| Ops agent opens fixes as PRs by itself | Hosting autonomy step 3 |
| Ops agent answers support mail (within 2 business days) | Hosting autonomy step 3 |

## Governance

**Always Zach's** (`plan.md` "Always mine", `AGENTS.md`): money, accounts, domains, legal, which ideas get built, launch
approval and graduating winners, every command that changes a server, every secret, changing who can sign in or act
as whom, and any destructive change to a database that holds real users' data (Zach, 2026-12-20).

**Everything else that is reversible is the main session's call** (Zach, 2026-12-18): it decides, records the call
in `decisions.md`, lists it in the weekly summary, and Zach can overturn it. Build and research sessions ask the main
session, not Zach; the main session asks Zach only for what the line above keeps his. Delegated items are in the
queue's [Delegated](zach-queue.md#delegated-to-the-main-session) section.

**Rules every session follows** (global and project `AGENTS.md`):

- Secrets never pass through a session; `.env` files only with masked output; never a server's `.env`.
- Every PR: body from a file, auto-merge on, no polling; `main` takes no direct pushes. An agent's PR (branch
  `claude/agent-…`) is the exception: it opens as a draft, and the main session reads it, marks it ready, adds the label
  `agent-pr-read` and only then turns auto-merge on (Zach, 2026-12-29; the draft and label steps are the main
  session's, same day). The check that holds it isn't live yet.
- `/code-review` before committing: medium by default, high for money, auth, security and anything that sends email.
  Docs-only changes skip it.
- At most ten heavy writing sessions at once (Zach, 2026-12-21); check the 5-hour meter first.
- All of Zach's input goes through the main session.
- Lab apps share nothing with Rawmark or Combpatible. Names and imagery pass the legal gate (`AGENTS.md`): no other
  company's marks or art, a USPTO search on the name before launch, Zach's sign-off. Every name is also checked spoken
  aloud before it is proposed (`AGENTS.md`).
- No scripting around Reddit's block; no in-person outreach; no paid ads (Zach, 2026-12-10).
- People-named email addresses stay out of the public repo.
- Before pointing Zach at a doc, make sure it's on local `main` or send the file.

**Checks that replace judgment:** listed in [`guards.md`](guards.md): template drift, repository settings,
the brief check, critic calibration, and the template's banned-terms check.

## Evaluation

- **The four day-one numbers:** cost per idea tested, days from idea to live, share of apps with revenue, manual fixes
  per deploy ([`metrics.md`](metrics.md)).
- **Outreach (from O1):** draft edit rate, reply rate, sign-up rate, opt-outs, bounces, complaints, Zach's minutes per
  test.
- **Gate 1 (once three tests are read; [earliest date](tests/schedule.md#windows-and-read-dates)):** do the
  critic's picks match each test's agreed
  success measure?
- **Gate 2 (after Gate 1):** five clean auto-deploys in a row.
- **Prompt changes:** one `scripts/critic-calibration.mjs` run after each scout or critic prompt change, until the
  calibration set has ten hand-scored briefs; before and after from then on (process cuts, Zach, 2026-12-18).

### State review

`/state-review` (the project skill in [`.claude/skills/state-review/`](../.claude/skills/state-review/SKILL.md))
reviews the whole lab: architecture, security, operations, progress against the gates, process overhead,
monetization readiness and improvements. It reads only, verifies every finding, and ends in one public report in
[`reviews/`](reviews/README.md) (one PR, auto-merge), one private report in `~/projects/autoshed-private`, and five
actions ranked by value per Zach-minute, sent to the main session.

- **When:** monthly, and before each gate. Not more often: a review that lands
  before the last one's actions are done mostly repeats it.
- **On Zach's computer**, in a local Claude Code session in `~/projects/autonomy`, not a cloud session: a cloud
  session can't reach the private folder, the live hosts or Actions secret names. The skill names fallbacks for
  each, for a run that can't avoid them.
- **On Claude Fable.** The skill's frontmatter sets `model: fable`, but Claude Code applies that only to the turn
  that runs it, so Zach starts a new session in `~/projects/autonomy` with **Fable** picked in the model picker,
  then types `/state-review` (optionally with a focus, e.g. `/state-review monetization`).
- The main session moves its asks into the [queue](zach-queue.md); the skill itself edits nothing but its two reports.

## Changing the factory

Any change to a stage, a gate, an agent's prompt or a rule above is made by PR to this file (and the detailed doc it
touches), with an entry in `decisions.md`.

Two further steps are deferred until a gate has passed on a real result (process cuts, Zach, 2026-12-18): saying in
the entry which number under [Evaluation](#evaluation) the change should move, and checking at the next gate whether
it moved. An entry may still name its number; none owes a follow-up until then.

Briefs for build and research sessions start from [`templates/session-brief.md`](templates/session-brief.md), so the
standing rules travel with every session instead of being retyped. Its done-criteria (D1, D2...) and non-goals
(X1, X2...) are numbered, and a session's report opens with `Failed or skipped`, `Also changed` and `Unverified`, then
answers each by number (build and review comparison N5, 2026-12-20).

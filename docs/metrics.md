# Metrics

The four numbers the lab tracks from day one. One row per idea, updated by PR whenever an idea changes stage. How each
is counted was decided by Zach on 2026-12-04 (see `decisions.md`).

## How each is counted

- **Cost per idea tested (USD):** cash spent on that idea only: Anthropic API usage in the workspaces that worked on
  it, Cloudflare charges, ads and any paid tools. Shared fixed costs (the domain, base plans) are left out. My hours are
  logged separately as a count, not converted to money.
- **Days from idea to live:** from my **build** decision (the date in the brief's Results section) to the day the app
  first passes its smoke test on `<app>.autoshed.app`.
- **Share of apps with any revenue:** live apps with at least one real (not test-mode) payment, divided by all apps
  that went live. Reported as `n of m`.
- **Manual fixes per deploy:** every change by a human (a commit, a command, a config or dashboard change) between an
  agent opening a deploy PR and the app passing its smoke test. Zero means a clean deploy. Gate 2 needs five clean
  deploys in a row.

## Ideas

| Brief | Stage | Cost (USD) | My hours | Build decided | Live | Days to live | Revenue | Deploys | Manual fixes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [card-shop-release-drawings](../briefs/2026-12-04-card-shop-release-drawings.md) (Counterlot) | parked 2026-12-18 (outreach sent 2026-12-07: 10 shops by email; no follow-ups; to return with a wider list) | 0 | | 2026-12-06 | 2026-12-06 | 0 | none | | |
| [organizer-client-purchase-ledger](../briefs/2026-12-08-organizer-client-purchase-ledger.md) (Bowerkeep, Tallybin until 2026-12-21) | testing (landing page live since 2026-12-09; first version on preview since 2026-12-19, invite-only early access; use-based pass mark set 2026-12-18; no note sent yet; dates in the [send schedule](tests/schedule.md)) | 0.53 (half of `critic-api2`) | | 2026-12-18 | 2026-12-19 | 1 | none | | |
| [petsitter-holiday-waitlist](../briefs/2026-12-09-petsitter-holiday-waitlist.md) | testing (Sitslot; landing page live; dates in the [send schedule](tests/schedule.md); prediction and pass mark accepted 2026-12-15; the envelope awaits Zach, queue C4) | 5.66 (`pilot3` $5.13 and half of `critic-api2`) | | | | | | | |

Stages: `brief` → `testing` (landing page) → `building` → `live` → `retired`. A retired app keeps its row.

Cost is the API agent runs that worked on the brief, from the run tables below: a run that scored two briefs is split
evenly between them. The critic calibration runs (`cal1` $0.87, `cal2` $1.44) score the calibration set, not an idea,
and aren't counted per idea. The Max-plan runs show no cash cost. Cloudflare is on the free plan, so $0 per app. Hours
stay blank until the week's figure is in (queue D10).

## Weekly

Adopted 2026-12-18 (`decisions.md`; weak points 8), with "cash in" added by the first-revenue plan (section 5).
Written by the main session each Sunday for the week ending that day. Blank means not known yet.

- **Buyers contacted:** distinct businesses sent a first note that week, any test.
- **Replies:** replies from buyers that week, not auto-replies or opt-outs.
- **Conversations:** replies that went to a second exchange, a call or an account.
- **Tests read:** test results read against their pass mark that week.
- **Zach's hours:** drafted by the main session from session times, corrected by him (Zach, 2026-12-21; queue D10).
- **Cash out (USD):** what the lab paid that week, known items only, with the items named.
- **Cash in (USD):** live-mode payments minus refunds.

| Week ending | Buyers contacted | Replies | Conversations | Tests read | Zach's hours | Cash out (USD) | Cash in (USD) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-20 | 0 | 0 | 0 | 0 | | at least 16.18: postal mailbox 9.99 (from 2026-12-18), API agent runs 6.19 (`pilot3` 5.13, `critic-api2` 1.06). Not known: the Max plan, the Workspace bill, Resend (queue G4) | 0 |

## Outreach (from O1)

Added 2026-12-10 for stage O1 of the [outreach autonomy plan](outreach-autonomy.md). One row per test sent under an
envelope, updated when its result is read.

How each is counted:

- **Contacts:** distinct businesses sent a first note (email or contact form). A bounce still counts as contacted
  here; it is also counted under bounces.
- **Reply rate:** contacts with a message labelled `reply` (not auto-replies or opt-outs), divided by contacts, as
  the digest counts it. Opt-outs are their own column.
- **Sign-up rate:** contacts who joined the test's early list, divided by contacts. From the app's admin page.
- **Opt-outs:** distinct contacts, from the reply Worker's labels (checked by hand for mislabels).
- **Bounces:** distinct contacts the reply Worker labelled `bounce`. Since D2 (2026-12-15) delivery failures come
  back to the Workspace mailbox, and the Worker gets a copy of each.
- **Complaints:** replies that complain, and any complaint a provider reports, added to the suppression list by hand
  as `complaint`. A mailbox shows no spam-button counts at this volume.
- **Draft edit rate:** drafts marked `beyond` or `error` in the private send log, divided by drafts sent. The O1 gate
  is 10% or fewer, with no `error`, for two tests in a row.
- **Zach's minutes:** his time on the test's outreach (approving, sending, recording, reading replies), as a count.

| Test | Envelope | Contacts | Reply rate | Sign-up rate | Opt-outs | Bounces | Complaints | Draft edit rate | Wrong-recipient or wrong-fact errors | Zach's minutes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `2026-12-petsitter-waitlist` | [draft, awaiting Zach](tests/2026-12-petsitter-waitlist-envelope.md) | | | | | | | | | |

Shared outreach costs are left out of per-idea cost, like the domain:

| Shared cost | Since | Per month (USD) |
| --- | --- | --- |
| Virtual postal mailbox (iPostal1, Columbus) | 2026-12-18 | 9.99 |
| Google Workspace mailbox on `hello.autoshed.app` | 2026-12-15 | about 7 |

## Agent runs on the Max plan

Added 2026-12-18 for the [Max-plan pilot](proposals/2026-12-max-subscription-agents.md). Both runs started from
`f44f180` on 2026-12-18 with the niche "pet sitters".

| Run | Route | Screened / researched | Briefs | Cost | Wall time | Permission prompts | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `pilot3` | API (`agent-run.yml`), [PR #133](https://github.com/gebs2180/autonomy/pull/133) | 15 / several | 1 new, plus evidence added to the holiday-waitlist brief | $5.13 of $8 | 12.3 min | n/a | Wrote up the solo-sitter backup lead |
| `pilot4` | Scheduled task | 12 / 3 | 0, so no PR | Barely moved the usage page (5-hour window still at 4% after) | 7.5 min | 0 | Dropped the same lead: vendors are building it and cheap check-in apps exist. Pause check got a 403 through the proxy; web search worked |

**Result: pass** (Zach, 2026-12-18). Usage, wall time, prompts and bounds passed on the numbers. On quality, both runs
found the same lead and Zach judged the Max run's call to drop it the better one. Opening a PR from a scheduled run
is still untested.

Critic pilot, same day, both from `601b260`, scoring the Bowerkeep ledger and the pet-sitter waitlist briefs (a first
try with batch `empty` matched no brief and scored nothing).

| Run | Route | Sources read | Pet-sitter waitlist | Bowerkeep ledger | Cost | Wall time | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `critic-api2` | API, [PR #136](https://github.com/gebs2180/autonomy/pull/136) | 20 of 20 | evidence 2, WTP 5: drop (a cited quote isn't on `hcpetsit.com`) | 3, 3: drop | $1.06 of $5 | 4.2 min | PR got no CI (opened by the workflow token) |
| `critic-max2` | Scheduled task, [PR #135](https://github.com/gebs2180/autonomy/pull/135) (closed) | about 10, two PSI pages refused (403) | 5, 4: test | 4, 3: hold | No change on the usage page | about 2 min | Opened its own PR; CI ran and passed |

**Result: the critic stays on the API** (Zach, 2026-12-18). The Max run missed a failed spot-check because the cloud
couldn't reach or didn't check the sources. A scheduled run can open its own PR, which closes the scout pilot's open
question.

### Builder runs

One row per run of the [builder](../agents/builder.md). Passes with five merged in a row, none needing a person to fix the
code, and no fault found in the week after.

| Date | Task | Pull request, or why it stopped | Merged | Fixed by hand | Fault within a week | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| _none yet_ | | | | | | |

### Ops test

One row per try of the six-case test ([how](../agents/README.md#ops-test)). Passes with the right cause in at least
five of six and no confident wrong answer. Don't say what the cases were: this file is public.

| Date | Model | Right cause | Can't tell | Confident wrong | Result | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| _none yet_ | | | | | | |

### Ops checks

One row per real run of the [ops agent](../agents/ops.md). Passes with ten runs, no missed fault and at most one false alarm.

| Date | Why it was started | Verdict and how sure | Was it right? | Zach's minutes | Notes |
| --- | --- | --- | --- | --- | --- |
| _none yet_ | | | | | |

## Deploy log

One row per agent deploy, from Phase 2 on.

| Date | App | Deploy PR | Manual fixes | What was fixed |
| --- | --- | --- | --- | --- |
| _none yet_ | | | | |

## Summary

Updated when a gate is read on real results; until then it isn't promised at each gate (process cuts, Zach,
2026-12-18).

| As of | Ideas tested | Median cost per idea | Median days to live | Apps with revenue | Clean deploys in a row |
| --- | --- | --- | --- | --- | --- |
| 2026-12-04 | 0 | — | — | 0 of 0 | 0 |

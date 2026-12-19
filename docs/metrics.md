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
| [organizer-client-purchase-ledger](../briefs/2026-12-08-organizer-client-purchase-ledger.md) (Tallybin) | brief (prediction and pass mark set 2026-12-07; landing page live at `tallybin.autoshed.app` since 2026-12-09; no note sent yet) | 0 | | | | | | | |
| [petsitter-holiday-waitlist](../briefs/2026-12-09-petsitter-holiday-waitlist.md) | brief (first O1 test, sends from 2027-01-05 at the earliest; prediction, pass mark and name awaiting Zach) | 0 | | | | | | | |

Stages: `brief` → `testing` (landing page) → `building` → `live` → `retired`. A retired app keeps its row.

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

Critic pilot, same day, both from `601b260`, scoring the Tallybin ledger and the pet-sitter waitlist briefs (a first
try with batch `empty` matched no brief and scored nothing).

| Run | Route | Sources read | Pet-sitter waitlist | Tallybin ledger | Cost | Wall time | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `critic-api2` | API, [PR #136](https://github.com/gebs2180/autonomy/pull/136) | 20 of 20 | evidence 2, WTP 5: drop (a cited quote isn't on `hcpetsit.com`) | 3, 3: drop | $1.06 of $5 | 4.2 min | PR got no CI (opened by the workflow token) |
| `critic-max2` | Scheduled task, [PR #135](https://github.com/gebs2180/autonomy/pull/135) (closed) | about 10, two PSI pages refused (403) | 5, 4: test | 4, 3: hold | No change on the usage page | about 2 min | Opened its own PR; CI ran and passed |

**Result: the critic stays on the API** (Zach, 2026-12-18). The Max run missed a failed spot-check because the cloud
couldn't reach or didn't check the sources. A scheduled run can open its own PR, which closes the scout pilot's open
question.

## Deploy log

One row per agent deploy, from Phase 2 on.

| Date | App | Deploy PR | Manual fixes | What was fixed |
| --- | --- | --- | --- | --- |
| _none yet_ | | | | |

## Summary

Updated at each gate.

| As of | Ideas tested | Median cost per idea | Median days to live | Apps with revenue | Clean deploys in a row |
| --- | --- | --- | --- | --- | --- |
| 2026-12-04 | 0 | — | — | 0 of 0 | 0 |

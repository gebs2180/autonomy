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
| [card-shop-release-drawings](../briefs/2026-12-04-card-shop-release-drawings.md) (Counterlot) | testing (outreach sent 2026-12-07: 10 shops by email; follow-ups due 2026-12-14) | 0 | | 2026-12-06 | 2026-12-06 | 0 | none | | |
| [organizer-client-purchase-ledger](../briefs/2026-12-08-organizer-client-purchase-ledger.md) (name not chosen) | brief (test chosen by Zach 2026-12-08; prediction and pass mark awaiting Zach) | 0 | | | | | | | |

Stages: `brief` → `testing` (landing page) → `building` → `live` → `retired`. A retired app keeps its row.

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

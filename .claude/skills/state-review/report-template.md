# State review report template

The shape of `docs/reviews/<date>-state-review.md`, used in step 4 of [`SKILL.md`](SKILL.md). The private report
uses the same shape with private findings only. Replace every `<...>`; delete any section that would be empty except
the summary. Wrap prose at 120 columns (the repo's markdownlint config); tables may run longer.

```markdown
# State review, <date>

Run with `/state-review` on Claude Fable (<model id as reported by the session>), <focus, or "no focus">. Read-only:
the only files written are this report and a private one outside the repo. Previous state review:
[<date>](<date>-state-review.md), or "first state review; baseline: the 2026-12-14 reviews".

**Read:** <repos at which commits, docs, workflows, live checks>. **Not read:** <dashboards, mailbox, anything
blocked>.

## Summary

| Dimension | Score (1–5) | Last time | Why, in one line |
|---|---|---|---|
| Architecture | <n> | <n or —> | <…> |
| Security | <n> | <n or —> | <…; "includes N private findings" if any> |
| Operations | <n> | <n or —> | <…> |
| Progress | <n> | <n or —> | <…> |
| Process overhead | <n> | <n or —> | <…> |
| Monetization readiness | <n> | <n or —> | <…> |
| Improvements | — | — | <how many suggestions> |

**Top 5 actions, by value per Zach-minute**

| # | Action | Owner | Zach's minutes | Unlocks |
|---|---|---|---|---|
| 1 | <…, with its finding id, e.g. S2> | Zach / main session | <n> | <…> |
| 2 | … | | | |
| 3 | … | | | |
| 4 | … | | | |
| 5 | … | | | |

**Since the last state review:** <3–6 bullets: what got better, what got worse, which of last time's top 5 were
done (by evidence), which weren't and why if known>.

## Findings

Grouped by dimension, ids A1…, S1…, O1…, P1…, X1… (process), M1…, I1… Private findings are counted here, not
described.

### Architecture

**A1. <one-sentence finding>**

- **Evidence:** <link, or command and its output lines>
- **Why it matters:** <…>
- **Fix:** <…>
- **Owner and cost:** <Zach / main session>, <n> Zach-minutes

<…repeat per finding, per dimension, within the caps…>

## Other actions for the main session

<Up to 10 in all, counting any in the top 5. One line each: finding id, action, why. These are the main session's
calls under the 2026-12-18 delegation rule; it records each in `decisions.md`.>

## Considered and dropped

<One line each, at most 8: a claim checked in step 3 that didn't hold, or a finding past a cap, so the next review
doesn't redo the work.>
```

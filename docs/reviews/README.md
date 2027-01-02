# Reviews

Independent reviews of the lab, each written by a session that took no part in the work it reviews. A review is a
proposal: nothing in it is adopted until Zach decides, and the decision goes in [`decisions.md`](../decisions.md).
Reviews aren't edited after they merge; what is still open from each is in [Zach's queue](../zach-queue.md).

| Review | Covers | Its asks, as of 2026-12-20 |
|---|---|---|
| [Design review](2026-12-07-design-review.md), 2026-12-07 | The lab's design and every decision up to Dec 7 | Not tracked finding by finding. Still open: the legal gate (D7), Zach's hours (D10), Resend plan (G4), Workers Paid (G8), the federation rule (B14), Counterlot questions (C10, parked). Answered: Gate 1 restated (D3, 2026-12-19), repos and lists (D6, 2026-12-20), the whiteboard (D9, retired), early access (G7), agent outreach (D11), Counterlot's pass mark (D12). |
| [Weak points](2026-12-14-weak-points.md), 2026-12-14 | A skeptical outside read of the lab ten days in | Mostly decided: D3, D4 (2026-12-20), D5 and the proposed drops (2026-12-18), B3 (2026-12-20). Still open: D10 and E4. |
| [App-first plan](2026-12-14-app-first-plan.md), 2026-12-14 | Working first versions before each test's outreach, at Zach's request | Decided 2026-12-18: D1 and G7 (test by test, preview fallback). Still open: G1. Zach's request itself is recorded in `decisions.md` (wording checked 2026-12-18). |
| [Outreach effectiveness](2026-12-14-outreach-effectiveness.md), 2026-12-14 | The lab's outreach, as a cold-outreach specialist would review it | Decided: D2 (2026-12-15); the O1 checklist was rewritten for it. What remains is A1 (Form 1583) and A5. |
| [Live-app operations](2026-12-14-live-app-ops.md), 2026-12-14 | Whether the lab can run apps real people depend on | Open: G1, G2, G4, G5, G6, G8, G9 (teardown notice rule). Done or decided: G3, G7, G12, B5. |
| [Cleanup](2026-12-14-cleanup.md), 2026-12-14 | Docs, process, code, CI, git and the list of asks | Docs items done by the 2026-12-14 docs cleanup (the queue page, stale lines, archive). Items 7 and 9 declined (main session, 2026-12-20: briefs keep their standing rules; one file per test applies from the next test on); the rest are in the queue or with other sessions. |
| [AutopilotKit](2026-12-15-autopilotkit.md), 2026-12-15 | A similar product's public docs, for ideas to borrow | Decided 2026-12-15: G10 (tracked links, stop rules, pause switch now; the rest later). |
| [State review](2026-12-19-state-review.md), 2026-12-19 | The whole lab, run on Fable | Decided 2026-12-19: D3 (Gate 1 is an event) and the follow-ups in `decisions.md`. |
| [State review](2026-12-21-state-review.md), 2026-12-21 | The whole lab, run on Opus 5.6, with a comparison against the Dec 19 run | Decided 2026-12-21: P3, M2 and M3 as proposed, M4 (the terms read moves to Jan 3), P4 (old gate dates), P2 (D18, the Gate 1 ranking rule). P1 (Jan 5 kept; the steps are in C4), A1 (A6, deployed). Open: M1 (C9) and M5's invite rule, which is the main session's (its offer window and refusal step are in the January runbook). |
| [Free hand](2027-01-01-free-hand.md), 2027-01-01 | Ideas for improving the project, ranked, with results. Unlike the reviews, it is updated as work lands | Zach took its [14-day offer](../proposals/2027-01-01-selling-after-january.md) (2027-01-01); what happens if nobody has paid by Feb 1 waits for him. |
| [State review](2026-12-28-state-review.md), 2026-12-28 | The whole lab, run on Fable, the day before the first planned sends | Zach's asks are in the queue (A5, A9, A10, A11, B16, D17). The main session's calls are in `decisions.md`, 2026-12-28. |
| [Slop review](2026-12-21-slop-review.md), 2026-12-21 | Duplicated, dead and finished code, docs and agent rules in all five repos | Not decided yet: 12 proposed PRs, and E1 settled on 2026-12-21 (bounces over 5%; the Worker deploy is A7). |
| [Scout comparison](2026-12-21-scout-comparison.md), 2026-12-21 | Three scouts on Opus 5.6 against Fable's runs in the same niches | Provisional: the critic's scores wait for `cal3`. Then Zach decides whether scouts stay on Fable. |
| [Jan 5 rehearsal](2026-12-22-jan5-rehearsal.md), 2026-12-22 | A paper walk through the pet-sitter and organizer launches: notes, dates, lists, counts, reply Worker, live pages | Not decided yet: 4 blockers for Jan 4–5, 5 fixes by Jan 8, 6 later, and 4 questions for Zach. |
| [Prompt audit](2026-12-22-prompt-audit.md), 2026-12-22 | The scout and critic prompts, the brief template, the agent rules and the `state-review` skill, against Anthropic's guidance for Opus 5.6 and Fable 5.2 | List A applied 2026-12-22 (main session). Five questions for Zach are open; list B waits for Gate 1 (D16) or Zach's OK. |
| [Bowerkeep first use](2026-12-24-bowerkeep-first-use.md), 2026-12-24 | Four agents playing organizers on a phone-sized screen, from the invite to a first purchase | Not decided yet: four small changes to `tallybin` before Jan 4 (findings 1 to 4), four findings that can wait. |

A private security report (2026-12-14) sits outside the repo in `~/projects/autoshed-private`; its open ask is B4 in the
queue (B2 is done).

Paths in a review are as they were when it was written. Docs moved since are in [`../archive/`](../archive/README.md).

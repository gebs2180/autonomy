# Reddit experiment, December 2026: not run

**Result: not run. Claude's browsers block reddit.com.** No Reddit thread was opened in any niche, so the pass mark
can't be judged. The design is kept below so the experiment can be run later without redesigning it.

## Design (fixed before results; Zach accepted it on 2026-12-07)

The question: does reading Reddit add useful niche evidence beyond a careful web-only baseline?

- **Niches:** 8 niches in 4 matched pairs. A random assignment (seed 20261207) put one niche of each pair in each arm.
  - **Reddit arm:** Piano tuners (`piano-tuners`), Christmas light installers (`christmas-light-installers`), Senior
    move managers (`senior-move-managers`), Custom screen printers (`screen-printers`).
  - **Control arm:** Voice teachers, Trash can cleaning, Professional organizers, Small coffee roasters.
- **Baseline:** all 8 niches already have a baseline in `docs/research/niches/<slug>.md`. It was built from web search
  and fetch with no Reddit (PRs #37 and #38). The baseline sessions weren't told the arms.
- **Method:** a logged-out, read-only browser pass over Reddit's own search and the relevant subreddits. At most 40
  threads per niche, read at a human pace. Results would be appended to each Reddit-arm niche file.
- **Pass mark:** Reddit is useful if, in at least 2 of the 4 Reddit-arm niches, it does either of these:
  - surfaces a pain backed by 2 or more independent threads that the baseline didn't find
  - moves a factor score by 1 or more
- **Prediction:** 1–2 of 4, at low confidence.

## What happened

| Step | Browser | Time (EST, 2026-12-07) | URL tried | Exact message |
|---|---|---|---|---|
| 1 | Built-in browser (logged out) | evening, before 19:00 | `https://www.reddit.com/search/?q=piano%20tuner%20software%20scheduling` | "https://reddit.com is not allowed due to safety restrictions." |
| 2 | Built-in browser (logged out) | evening, before 19:00 | `https://www.reddit.com/r/PianoTechnicians/` | "https://reddit.com is not allowed due to safety restrictions and cannot be opened in the Browser pane." |
| 3 | Built-in browser, retried after Zach's go-ahead | about 19:10 | `https://www.reddit.com/` | Same as step 2 |
| 4 | Claude in Chrome | about 19:15 | none (extension check) | "Claude in Chrome is not connected" (twice); Zach then connected it |
| 5 | Claude in Chrome (Zach's profile, signed in to Reddit) | about 19:20 | `https://www.reddit.com/r/PianoTechnicians/` | "This site is not allowed due to safety restrictions." |

The tool results carry no timestamps, so these times are approximate. They were reconstructed when this file was
written at 19:24 EST.

- Both refusals come from Claude's own browser site policy, not from Reddit. No login wall, rate limit or Reddit error
  page was ever shown.
- Neither browser offered an approval prompt or a `request_access` step for reddit.com.
- As the brief required, nothing was tried to get around the block: no old.reddit.com, no mirrors or front-ends, no
  web fetch and no search-engine caches.
- Using Claude in Chrome, and so Zach's signed-in Reddit session, would have been a change from the logged-out design.
  Zach approved it for this run (relayed by the main session, 2026-12-07). It was never used, because the page was
  refused before anything loaded.
- Reddit's official API needs approval and a commercial contract (see the main session's research), so no permitted
  route to Reddit was available on 2026-12-07.

## Results

| Niche | New pain with 2+ threads | Factor moved by 1+ | Threads read | Useful threads |
|---|---|---|---|---|
| Piano tuners | not run | not run | 0 | 0 |
| Christmas light installers | not run | not run | 0 | 0 |
| Senior move managers | not run | not run | 0 | 0 |
| Custom screen printers | not run | not run | 0 | 0 |

**Verdict against the pass mark:** none. The experiment produced no data, so it neither passes nor fails, and the
1–2 of 4 prediction is untested. The four niche files are unchanged: they have no Reddit section, because there was
nothing to append.

**Cost:** one session, 0 threads, 5 blocked attempts across two browsers, and three round trips to the main session.

## What this does show

- Scouts running on Claude's browser tools can't read Reddit today, whether logged out or signed in. Any plan that has
  scouts read Reddit through these tools won't work on this setup.
- The baselines' own bias notes point to where Reddit might have helped. The senior move managers file has thin
  operator voices, and the screen printers file couldn't read T-Shirt Forums. Those remain the niches where a
  community source would most likely change a score.

## Options (Zach's call)

No recommendation is made here. The options are:

- **Skip Reddit.** Scouts keep the web-only method, and the baseline files stand as they are.
- **Zach reads Reddit by hand and pastes threads in.** The design above still applies. Zach would search the four
  Reddit-arm niches, paste the thread text or URLs into a session, and a session would score them against the pass
  mark.
- **Apply for API access.** Reddit's official API needs approval and a commercial contract. That is an account and
  money decision for Zach.

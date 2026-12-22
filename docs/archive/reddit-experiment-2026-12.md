# Reddit experiment, December 2026: cut short at 1 of 4

> **Archived 2026-12-14** (moved from `docs/research/`): closed by Zach's 2026-12-07 decision. The API application it
> led to was dropped on 2026-12-18 (queue F1).

**Result: cut short at 1 of 4 niches, by hand. Zach judged Reddit valuable on the screen-printer evidence (Zach,
2026-12-07).** Claude's browsers block reddit.com, so no session could run the design below. Zach then read threads
himself and pasted them into the main session, which scored them against the pass mark. Screen printers met the mark;
two other niches got one off-target thread each; piano tuners got none. The pass mark needed 2 of 4, so by its own
terms the experiment did not pass. It was stopped there because a hand-run step can't be part of an autonomous lab.
What replaces it is under "Decision" at the end.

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

The browser attempts below produced no data. The table is from Zach's hand-run pass on the evening of 2026-12-07:
threads he found and pasted in, scored by the main session.

| Niche | New pain with 2+ threads | Factor moved by 1+ | Threads read | Useful threads |
|---|---|---|---|---|
| Custom screen printers | Yes: quoting only, with live blank-garment prices | Yes: builder density 2 → 1 | 3 | 3 |
| Senior move managers | No | No | 1 | 0 (about moving companies, a different trade) |
| Christmas light installers | No | No | 1 | 0 (about hobbyist light-show software) |
| Piano tuners | not run | not run | 0 | 0 |

**Verdict against the pass mark:** 1 of 4, so not passed. The two misses were off-target threads, not targeted
searches that came up empty, so they say little about Reddit. Screen printers is likely Reddit's best case: a large,
active trade subreddit. The 1–2 of 4 prediction held, at the bottom of its range.

**What Reddit showed for screen printers that the web-only baseline didn't** (details in
`docs/research/niches/screen-printers.md`, section "Reddit, hand-run pass"):

- Shop owners building their own systems, with Claude or Lovable named, and outside developers building for shops.
- Price complaints about the funded tools, and shops quoting in spreadsheets on two threads.
- Newer rivals the baseline didn't list: Decogro, Ob-print (in beta), Swivl, DecoNetwork, PriceIt, ShopWorks.

**Across the lab:** the moving-company thread showed owners building their own tools too (one in FileMaker, one
scheduling "thru Claude"), so the pattern showed up in two trades. That thread also listed about a dozen moving
software products, many pitched by vendors in the comments, so vendor replies on r/sweatystartup don't count.

**Cost:** about an hour of Zach's time for 5 threads, plus scoring in the main session.

## What this does show

- Scouts running on Claude's browser tools can't read Reddit today, whether logged out or signed in. Any plan that has
  scouts read Reddit through these tools won't work on this setup.
- The baselines' own bias notes point to where Reddit might have helped. The senior move managers file has thin
  operator voices, and the screen printers file couldn't read T-Shirt Forums. Those remain the niches where a
  community source would most likely change a score.

## Decision (Zach, 2026-12-07)

- Reddit adds evidence the web-only method misses, but a hand-run step can't be part of an autonomous lab.
- Zach applies for Reddit's Data API, the only approved route for unattended reading. The draft application is in
  `docs/archive/reddit-api-application.md`.
- Until then, scouts don't read Reddit, and every brief has a required New entrants block (`docs/scout-brief.md`). It
  measures the main thing Reddit showed here, tools appearing for the job, from sources scouts can read.
- Zach skims Reddit by hand only for the niche he is about to pick: a gate, not a research step.
- The design above stays. If API access comes through, run it on the four Reddit-arm niches through the API.

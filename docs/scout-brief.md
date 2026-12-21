# Scout brief format

Each scout files one brief per idea. The critic ranks the briefs, I pick which ideas get a landing-page test, and the test's
results are written back into the brief. Gate 1 asks whether the critic's picks match each test's own success
measure (Zach, 2026-12-06), so every brief records a prediction before the test and the result after it.

Briefs live in `briefs/` as `YYYY-MM-DD-<slug>.md`, one file per idea. A scout never edits another scout's brief. The
critic adds only its own section, and the results section is filled in after the test.

## Rules for scouts

- **Evidence over opinion.** Every claim links to a source (a forum thread, search volume, a marketplace listing, a
  review). A brief whose evidence is only the scout's own reasoning is rejected.
- **Quote, don't paraphrase,** when the evidence is someone describing the problem. Keep quotes short and link them.
- **No personal data.** Quote public posts without usernames or profile links beyond the post URL.
- **Check before filing.** Search `briefs/` for the same problem. If one exists, add evidence to it in a new
  `## More evidence` section instead of filing a duplicate.
- **Flag, don't decide.** Trademark, legal and Rawmark-overlap questions are flagged for me; the scout doesn't settle
  them.

## Sources scouts can't read

- **Reddit.** Claude's browsers refuse reddit.com, and Reddit's terms allow automated access only through its approved
  API. Until the lab has API access, scouts don't read Reddit and never work around the block: no old.reddit.com, no
  `.json` URLs, no mirrors, front-ends or search-engine caches. Say in the brief that Reddit wasn't read. The
  required New entrants block covers part of what Reddit showed in the December 2026 test
  (`docs/archive/reddit-experiment-2026-12.md`). Before a niche is picked, Zach skims its Reddit threads by hand.
- Any other site that refuses automated reading: list it as "found, not read" and don't cite it.

## Template

Copy everything between the lines into a new file.

---

```markdown
---
id: YYYY-MM-DD-short-slug
scout: <agent role and run id>
niche: professional-organizers
status: new            # new → shortlisted → testing → passed | dropped
filed: YYYY-MM-DD
---

# <One line: who has the problem, and what it is>

## Problem

Two or three sentences. Who has it, when it happens, and what it costs them (time, money, missed cards, stress).

## Evidence

At least three independent sources. For each: link, date, and what it shows.

| Source | Date | What it shows |
|---|---|---|
| <url> | YYYY-MM-DD | <short quote or number> |

How often does it come up? Give a number if one exists (search volume, thread count, listing count) and say where it
came from.

## Who pays

- **Buyer:** who would pay. Be specific: "players who buy sealed product to open" rather than "collectors".
- **What they pay for it now:** money or time spent on today's workaround.
- **Price guess:** one-time or subscription, and the amount. Say what it is based on.

## Revenue potential

Revenue for **this app**, not for the whole niche: only the buyers who have this problem, at this app's price. Three
cases from the same inputs, so briefs can be compared. This is arithmetic on guesses, not a forecast.

- **Niche buyers:** how many buyers in the niche the lab could find and contact (association members, a directory
  count, a census count of businesses), with a link.
- **Share with this problem:** the part of them who do this job and would use this app (for example, shops that
  print team orders, or move managers who run estate sales). Give a source, or say it is a guess and what it rests on.
- **App buyers:** niche buyers × share with this problem. This is the base for the table.
- **Price:** this app's monthly price from the price guess. For a one-time price, divide by 12 and say so.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | | | |
| Medium | 2% | | | |
| High | 5% | | | |

Round customers down to whole numbers. Use the shares as given, so every brief uses the same ones. If one case is
clearly wrong for this app (for example, an association that endorses a rival tool), say why in one line under the
table, and leave the numbers as they are.

## What exists today

The tools, spreadsheets, apps or services people use now, with links, and why they fall short. "Nothing exists" needs
evidence of a search.

**Who already builds here** (required, one line each):

- **Free or hobbyist tools:** built for this buyer and this job, with links. Say "none found" only after a search.
- **Funded industry software:** what it costs and why the smallest buyers don't use it.

**New entrants** (required): tools for this buyer and this job that appeared in the last 24 months, including ones
built by the buyers themselves. This stands in for the community threads scouts can't read (see "Sources scouts
can't read" below).

- **Count:** n new tools, each with a link and its first-seen date (first commit, launch post, first listing or
  first review). Say "date not shown" when there is none.
- **Who built them:** buyers building their own (an operator's repo or "I built" post), outside developers, or funded
  companies. Owner-built tools count even when they are private, if a public page says they exist.
- **Searched:** list each place searched and what it gave, including empty results:
  - GitHub, by the job's words and created in the last 24 months
  - Product Hunt and Indie Hackers launches
  - "<leading product> alternatives" pages, and the rivals each vendor's own comparison pages name
  - App Store and Google Play listings, and their newest reviews
  - the niche's trade forums, for "I built", "my own system", "spreadsheet" and AI builder names (Claude, Lovable,
    Bolt, ChatGPT)

Two or more new entrants for the same job in 24 months means the gap is filling: say so. The critic scores these
under willingness to pay.

## Smallest test

The landing page that would test demand: the headline, the one action a visitor takes (join a waitlist, pre-order,
answer one question), and where the traffic comes from (a subreddit, a Discord, a search ad).

## Prediction

Written before the test and never edited after it.

- **Signup rate expected:** visitors → signups, as a percentage.
- **Visitors needed:** how many before the result means anything.
- **Confidence:** low | medium | high, and why.

## Flags

- [ ] **Trademark:** uses Pokémon names, logos, card images or set art in the product or its marketing.
- [ ] **Rawmark overlap:** touches card grading, pricing or anything Rawmark already does.
- [ ] **Legal or terms of service:** scrapes a site, handles money between users, or depends on a platform's API.
- [ ] **Personal data:** stores anything beyond an email address.

For each ticked box, say what triggers it.

## Critic

Filled in by the critic only.

- **Score:** 1–10 for each: evidence, willingness to pay, ease of building from the template, risk (10 = least risk).
  An idea that can't launch without a lawyer scores 3 or lower on risk.
- **Rank:** this brief's place in the current batch.
- **Verdict:** test | hold | drop, with one sentence.

## Results

Filled in after the test.

- **Dates run:**
- **Visitors / signups / rate:**
- **Matched prediction?** yes | no, and by how much.
- **Decision (Zach, YYYY-MM-DD):** build | drop | retest.
```

---

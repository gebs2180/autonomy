# Reddit Data API application: draft, never sent

> **Archived 2026-12-21** (moved from `docs/research/`): Zach dropped the application on 2026-12-18
> ([queue](../zach-queue.md) F1 and F2). It was never sent.

Draft for Zach to check and submit himself (decided 2026-12-07; see `docs/decisions.md`). The account, the terms and
any contract are Zach's.

## Before applying

- Check Reddit's own Data API Wiki and Data API Terms for the current route. Third-party blogs (read 2026-12-07) agree
  that self-service keys ended in late 2025, that every app now needs approval through Reddit's support form, and that
  commercial use needs a separate agreement. One blog says new requests closed on 2026-10-31; others give other dates.
  None of these is Reddit's own page, so the wiki decides.
- **Pick the commercial category.** Autoshed researches niches to build paid apps, so this is commercial use, even at
  research volume. Applying as a "researcher" would misstate the purpose and risk the key later.
- Prices are unknown. Blogs quote anything from per-call pricing to a five-figure monthly licence, and none is from
  Reddit. If the reply quotes a price, that's a money decision for Zach before anything is signed.
- Use a Reddit account Zach controls for the lab, not a throwaway, and not anything tied to his employer.

## Application text

**App name:** Autoshed niche research

**Category:** Commercial developer (small business)

**What the app does:**
Autoshed is a one-person software lab that builds small web apps for small trades, such as screen printers or piano
technicians. Before we build anything, a research agent reads public discussions where owners in a trade talk about
the tools they use and the problems they have. We'd use the Data API to search a short list of trade subreddits and
read the matching posts and comments.

**What we read:** public posts and comments only, from about 10–20 trade subreddits at a time, found by keyword search
(for example "software", "spreadsheet", "quote"). No private messages, no user profiles, no voting data, nothing from
NSFW or quarantined communities.

**Volume:** a few hundred threads a month, under 1,000 API calls a day, run by hand-started jobs, not continuously.
We'll respect every rate limit and send a descriptive User-Agent.

**What we store:** short quotes (under 15 words) and the post URL, in internal research notes. We don't store
usernames, profile links or account data, and we delete raw API responses after each run.

**What we don't do:** no redistribution or resale of Reddit data, no public dataset, no training of AI models on Reddit
content, no posting, voting or messaging through the API, no advertising targeting, and no attempts to identify users.

**Who's responsible:** one developer, reachable through this Reddit account and the contact email on the form.

## After a reply

- Approved: record the terms in `docs/decisions.md`, keep the credentials out of every session (Zach adds them as a
  secret himself), and run the experiment design in `docs/archive/reddit-experiment-2026-12.md` through the API.
- Refused or priced too high: scouts keep the New entrants block, and Zach's hand skim at the niche pick stays.

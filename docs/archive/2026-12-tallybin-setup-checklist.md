# Tallybin: setup checklist for Zach

> **Archived 2026-12-14** (moved from `docs/tests/`): every step done and the page live since 2026-12-09, except the
> USPTO search (queue C9). "What is ready" describes a local-only copy that no longer exists.

Prepared 2026-12-07 for the organizer test
([plan](../tests/2026-12-organizer-ledger-test-plan.md),
[list](../tests/2026-12-organizer-outreach-list-ohio.md)). Every step below
that creates or changes a repository, Cloudflare, a domain or email is Zach's. Sessions prepared the code and these
steps, and created nothing outside `gebs2180/autonomy`.

## What is ready

- **Code, local only:** `C:\Users\chief\projects\tallybin`, a copy of `gebs2180/app-template` (main at `ebbf1f6`),
  branch `claude/landing-page` with two commits:
  - `7a4114c` new-app: rename to Tallybin (`tallybin.autoshed.app`, Worker and databases `tallybin-preview`).
  - `39fcc20` the landing page and early-access list: business email, optional business name and city, and the one
    question in the same words as the outreach note. Waitlist, page-view counts, Turnstile, owner-only `/admin` with
    CSV export and `admin:create` are ported from Counterlot. Public sign-up and checkout are switched off.
- **Checks run locally (2026-12-07):** typecheck, lint, 228 tests passed (5 skipped), build. `/code-review` (medium):
  two small findings, both fixed. **Not checked:** the page in a browser. The preview pane needed approval on the
  desktop, so nobody has looked at it yet.
- **No remote:** the copy's `origin` points at the local `app-template` folder, so nothing can be pushed by mistake.

## Steps, in order

| # | Step | Who | Time |
|---|---|---|---|
| 1 | Search USPTO's trademark database for "Tallybin" (Classes 9 and 42). Only web search and RDAP were checked. | Zach | 5 min |
| 2 | Create an **empty** GitHub repository `gebs2180/tallybin` (no README, no template: the local copy already holds the template's history). Public or private is Zach's call; Counterlot's is the model. | Zach | 2 min |
| 3 | In `C:\Users\chief\projects\tallybin`: point `origin` at the new repo and push `main` only (commands below). This is the repo's first push, so it is his. | Zach | 2 min |
| 4 | Add the ruleset on `main` requiring CI jobs `typecheck`, `lint`, `test` and `build`, as for the other apps. | Zach | 5 min |
| 4a | In `C:\Users\chief\projects\autonomy`, run `node scripts/check-repo.mjs tallybin` and fix what it lists ([guards](../guards.md)). On 2026-12-08 it reported one gap: "Automatically delete head branches" is off. | Zach | 2 min |
| 5 | Tell the main session. A session then pushes `claude/landing-page` and opens the PR with auto-merge. Zach reads it and the page copy. | session | — |
| 6 | Cloudflare: create the preview database and a Turnstile widget for `tallybin.autoshed.app` (`docs/deploy.md` steps 2 and 3a in the Tallybin repo). Tell the main session; a session commits the database id and the site key in a small PR. | Zach | 10 min |
| 7 | Apply the migrations, set the secrets, deploy, and create the admin account (`docs/deploy.md` steps 3, 6, 7 and 7a, "Landing page phase: the short path": no Stripe or Resend needed). The deploy creates the `tallybin.autoshed.app` custom domain. | Zach | 30 min |
| 8 | Smoke test and the hand check in `docs/deploy.md` step 8 (join with a test address and answer, see it in `/admin`, delete it). | Zach or a session (smoke test only) | 10 min |
| 9 | Check that `privacy@autoshed.app` still forwards to him: the privacy note sends deletion requests there. It was set up for Counterlot. | Zach | 2 min |
| 10 | Take a screenshot of the home page for the first note (no link in the first note). | Zach | 5 min |
| 11 | Approve or edit the list and the note text, then draft the notes in his Gmail, adding the postal address and the screenshot himself. Priority 1, Columbus first. | Zach | per the plan |

Commands for step 3 (PowerShell, in the Tallybin folder; check the folder first):

```powershell
git -C C:\Users\chief\projects\tallybin rev-parse --show-toplevel
```

```powershell
git -C C:\Users\chief\projects\tallybin remote set-url origin https://github.com/gebs2180/tallybin.git
```

```powershell
git -C C:\Users\chief\projects\tallybin push -u origin main
```

## Not needed for this test

- **No mailbox:** Zach sends from his Gmail, and replies come there.
- **No Stripe or Resend setup:** sign-up and checkout are off; the deploy uses the stand-in secrets in
  `docs/deploy.md` step 6. Admin sign-in doesn't need email.
- **No new domain:** the app lives on `tallybin.autoshed.app`, under the lab's existing zone.
- **No production environment:** the test runs on the preview, as Counterlot's did.

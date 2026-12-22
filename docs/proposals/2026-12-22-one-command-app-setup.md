# One command to set up a new app

A design, 2026-12-22. Nothing here is built. It covers an approved name through to a live preview, and retiring an app.

## Summary for Zach

**Today** a new app takes about an hour of your hands-on time, in about ten separate steps. Sitslot also spent five hours
waiting for one label. It is live, but **it still has no CI deploy token, and nothing says so**: each merge to its
`main` ends green with the deploy skipped.

**Proposed:** you run one command, `app-setup`, in your own terminal. It does this:

1. Checks that the name, host and account limits are free, before creating anything.
2. Prints everything it will create. You type `yes`.
3. Creates the repository, rules, database, form check (Turnstile) and secrets. No secret is shown or saved to a file.
4. Opens a Cloudflare page with the token settings mostly filled in. You create the token and paste it once.
5. Opens the rename PR, waits for it to merge, and lets CI do the first deploy, the way every later deploy works.
6. Asks for your admin password, then tests the live app and lists anything that failed.

You finish by submitting the app's form once and signing in. That is **about 10 minutes of your time, estimated**, with
one command, one approval and one paste.

**The main change from the current plan:** use a script instead of the Terraform module in `infra/apps`. That module has
never been applied. It needs three more credentials typed in and keeps each app's Turnstile secret in its state file.
The script uses the Cloudflare and GitHub sign-ins you already have and stores nothing.

**Also new:** Cloudflare's docs now list a token permission for a single Worker. We recorded on 2026-12-19 that this wasn't
possible. If a 15-minute test passes, one app's leaked token could no longer change another app's code. It could still
reach every database, because the docs show no per-database limit.

**Your decisions** are [at the end](#decisions-for-zach). The first one, script or Terraform, is the only one that
blocks building. **Worth doing now, whatever you decide:** give Sitslot its deploy token
(`docs/deploy.md` step 8a in its repository, about 5 minutes).

## The steps today

From Sitslot's setup on 2026-12-21, its pull requests and `docs/deploy.md` in `app-template`. Nobody timed your steps.
Minutes marked "m" come from GitHub timestamps, "c" from the
[Tallybin checklist](../archive/2026-12-tallybin-setup-checklist.md), and "e" are my estimates.

| # | Step | Who | Minutes | Creates | Secret | How it failed, or could without anyone noticing |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Approve the name, trademark search | Zach | 5 c | Nothing | None | Not a setup step; stays as it is |
| 2 | Create the repository, `main` rules, `preview` environment, label | Zach | 2 m | Repository and settings | GitHub sign-in | The template copies files, not settings. A missed rule or label shows only if someone runs `check-repo` |
| 3 | Rename the app, build its page | Session | None | A PR | None | `new-app` leaves the template's Turnstile site key in place; it was removed by hand |
| 4 | Read the PR and add `owner-approved` | Zach | 3 e | A label | GitHub sign-in | The rename edits `AGENTS.md`, an owner-only file. The PR waited 5 h 14 min (m) |
| 5 | Create the database and Turnstile widget | Zach | 10 c | D1 database, widget | Turnstile secret | IDs are copied by hand; a wrong one shows at the first deploy or first form |
| 6 | Put the IDs in `wrangler.jsonc` | Session | None (3 m elapsed) | A second PR | None | An extra round trip between Zach and a session |
| 7 | Run migrations, set six secrets | Zach | 15 e | Tables, Worker secrets | Sign-in, Turnstile, email and two Stripe values, admin email | A wrong Stripe webhook secret on the template went unnoticed until a test. Resend refused Bowerkeep's key and `/healthz` stayed green |
| 8 | First deploy | Zach | 10 e | Worker, host, certificate | Cloudflare sign-in | Failed: all 5 scheduled-job slots were used (error 10072). It took a template change to free one |
| 9 | Create the admin account | Zach | 5 e | An admin user | Admin password | **Not done yet for Sitslot** (queue C4) |
| 10 | Smoke test and hand check | Zach | 10 c | Nothing | None | The smoke test makes four read-only requests. It doesn't cover the form, email, sign-in or scheduled job |
| 11 | Create the CI token and add it to GitHub | Zach | 5 e | Token, environment secret | Cloudflare token | **Not done yet for Sitslot.** CI only prints a notice, so runs are green and later merges don't go live |
| 12 | Add the host to the live health check | Session | None | A PR | None | If forgotten, nobody is told when the app goes down |

Your total is about **65 minutes**, or 60 without the name check. From the repository's creation to "live" took about
6 h 15 min, most of it waiting. Steps 9 and 11 are still open.

## What each step becomes

| Step | Result | How |
| --- | --- | --- |
| Name, trademark search | **Stays with Zach** | The command asks him to confirm both are done |
| Repository, rules, environment, label | Script | [Create from template](https://docs.github.com/en/rest/repos/repos), then apply settings from one file and read them back |
| Rename and IDs | Script | One PR with both. The IDs aren't secret |
| `owner-approved` on the rename | **Goes away** | Move the app's name out of `AGENTS.md`. In a trial copy, that was the only owner-only file `new-app` changed. The gate itself stays the same |
| Database | Script | `wrangler d1 create` |
| Turnstile widget and secret | Script | `wrangler turnstile widget create`, piped straight to the Worker |
| Sign-in secret | Script | Generated, piped, never shown |
| Stripe keys and webhook | **Goes away until payments** | Stop requiring them while checkout is off. Until then, the script fills in the stand-ins `docs/deploy.md` already uses |
| Resend key | **Goes away** | The shared mail Worker (`workers/autoshed-mail`), once it is live and the template uses it |
| Admin email and password | **Stays with Zach** | Asked for during the command; the existing `admin:create` does the work |
| CI token | **Stays with Zach**, shorter | A pre-filled page and one hidden paste |
| First deploy | CI | The merged rename PR triggers it, so the token and pipeline are proven on day one |
| Scheduled-job slot | **Goes away for previews** | The template's preview has used none since its PR 59 |
| Smoke test | Script, wider | See [Checks after](#checks-after) |
| Health check entry | Script | Opens the PR in this repository |

## Three designs

| | A. Terraform module, as planned | B. One script (recommended) | C. Cloudflare builds and deploys |
| --- | --- | --- | --- |
| How it works | `terraform apply`, then a script for secrets, deploy and admin | A script calls `wrangler` and `gh` | [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) replaces the deploy job; a script does the rest |
| Zach's minutes (estimates) | About 15 | About 10 | About 10, plus a one-time GitHub App install |
| Typed or pasted each time | Three credentials, the CI token, admin password | The CI token, admin password | Admin password |
| New standing credentials | An R2 key and a Cloudflare token for all apps, and one CI token per app | One CI token per app, as now | One build token, held by Cloudflare |
| Secrets in stored state | Turnstile secret of every app | None | None |
| One leaked credential reaches | CI token: every Worker and database on the lab account. State key: every app's Turnstile secret | CI token: the same as today. Less if test T1 passes | The default build token: every Worker, KV store and R2 bucket on the account, and routes on **all zones** the user has |
| What breaks for every app at once | One shared state file; a bad plan can touch any app | Nothing is shared: one run can touch one app | The build token or GitHub App connection |
| Cost | $0 | $0 | $0 up to [3,000 build minutes a month](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/), one build at a time |
| Later changes to settings | Terraform shows drift | `check-repo` shows drift; it needs a few more checks | Same as B |
| Built so far | The module and its tests; never applied | `new-app`, `admin:create`, smoke test, `check-repo` | Nothing |

**Why not C.** It is the only design with no paste. But Cloudflare's docs don't say it can wait for GitHub's checks,
and its token must belong to a user and by default covers routes on every zone. Rawmark and Combpatible must stay out of
reach, so that is the wrong direction.

**A central deploy repository was also considered.** One token would replace the token per app, but it has the same reach,
one leak or expiry stops every app, and it needs a way for each app to trigger it. It would also need a new exception to
the rule on long-lived keys.

**Why not a script that creates the CI token itself.** It would save about two minutes. In exchange, it needs a credential
with [Account API Tokens Write](https://developers.cloudflare.com/api/resources/accounts/subresources/tokens/methods/create/),
which can create other tokens. That is the strongest key on the account, to avoid one paste.

## Recommendation: design B

One script in this repository, `app-setup`, which Zach runs in his own terminal. Like `admin:create`, it refuses to run
without a real terminal, so a session can't run it, and its name goes on the deny list too.

**The order matters:**

1. Checks (read-only), then the printed plan, then `yes`.
2. Repository, settings, `preview` environment.
3. Database and Turnstile widget.
4. Secrets, sent together with `wrangler secret bulk`. If the Worker doesn't exist, Wrangler 4.171 creates an empty one
   to hold them (read in its source; not tried). This solves a loop: CI can't deploy without the secrets, and the
   secrets need a Worker.
5. CI token: the page opens, Zach pastes, and the script pipes it to
   [`gh secret set --env preview`](https://cli.github.com/manual/gh_secret_set).
6. Rename PR with the IDs and auto-merge on. The checks and deploy took about two minutes per run on Sitslot, though its
   deploys were skipped.
7. Admin account, checks after, and the health check PR.

**If it stops halfway,** running it again continues. Each step first looks for what it would create. It uses something it
finds only if that matches this app, and otherwise stops. It sets only the secrets that are missing, so a second run
can't replace the sign-in secret and sign everyone out. It never deletes anything.

**Keeping the other projects out of reach:**

- Cloudflare: the account ID is fixed in the script, which stops if the sign-in shows a different one. A separate
  Wrangler sign-in only for this script (`wrangler auth create`, marked experimental) might be limited to the lab
  account; see test T2.
- GitHub: your `gh` sign-in can reach Rawmark and Combpatible, today and in all three designs. The script builds every
  request from the one new repository name, and refuses any repository it didn't create from `app-template`. That is a
  guard in code, not a limit on the credential. A real limit needs the separate GitHub identity planned in queue B3.

**Secrets:** each value goes from the command that makes it to the command that stores it, in memory. The script never
prints one or writes one to disk or a log, and errors show the step's name, not its output. The Turnstile secret can be
read again later, so it needs no copy.

**When a token expires,** the script records the end date (not a secret) as a GitHub variable. The live health check then
warns 14 days before. `app-setup --renew-token` repeats only step 5.

## Checks before

All read-only. Any failure stops the command before it creates anything.

| Check | Why |
| --- | --- |
| Signed in to the lab's Cloudflare account and to GitHub as `gebs2180` | The accounts are shared with other projects |
| Slug is valid, not reserved, and not the host or old name of a live app | Bowerkeep's repository is still `tallybin`, so the repository name alone isn't enough. `infra/apps` doesn't reserve live hosts |
| No repository, Worker, database or widget has the name | Avoids adopting something that belongs to another app |
| Host has no DNS record and no Worker | A deploy must never land on a host that is in use |
| Scheduled jobs: slots used plus this app's, against [5 free or 1,000 paid](https://developers.cloudflare.com/workers/platform/limits/) | Sitslot's failure. The docs show [schedules per Worker](https://developers.cloudflare.com/api/resources/workers/subresources/scripts/subresources/schedules/methods/get/) only, so the script adds them up |
| Databases, against [10 free](https://developers.cloudflare.com/d1/platform/limits/) | **Probably the next limit.** I didn't count what the account has now |
| Widgets, against [20 free](https://developers.cloudflare.com/turnstile/plans/); Workers, against 100 free | Further away, but free to check |
| Mail Worker reports the Resend key as `ok` at `autoshed.app/status/mail` | Otherwise the new app can't send email |
| Template's `main` is green | A new app copies whatever is there |

## Checks after

Each prints pass or fail. Any failure makes the command end in red with the step to repeat.

| Check | How | Automatic? |
| --- | --- | --- |
| Live commit is `main` | `/healthz`, as CI does now | Yes |
| Repository settings, label, environment | Extended `check-repo`, including `owner-paths` as a required check | Yes |
| CI token is present and works | The first deploy used it; its end date is recorded | Yes |
| Turnstile secret is right | Send Cloudflare a made-up answer. [`invalid-input-secret`](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) means the secret is wrong (tried with made-up values); `invalid-input-response` alone should mean it is right | Yes |
| Email | Mail Worker status, then one real email from the form | Half |
| Form and sign-in | Zach submits the form, gets the email, signs in as admin and sees the entry | **Zach, about 3 min.** Cloudflare says [Turnstile treats automated browsers as bots](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) |
| Scheduled job | Compare the deployed schedule with the file. If there is one, the app records its last run and the health check fails when it is over a day late | Yes, once built |
| Webhook | Skipped while checkout is off. Once on: a signed test event must be accepted and a wrongly signed one refused | Yes, once built |

**One CI change matters most:** once an app is set up, a missing deploy token must fail the run. The script sets a GitHub
variable at the end of setup. With it present and the token absent, the deploy job goes red. Fresh copies without
the variable stay green, as now.

## Retiring an app

Today this is step 11 of `docs/deploy.md`, by hand. `app-retire` would use the same script code.

**Before anything is deleted,** it stops unless all of these are true:

- Zach has decided to retire the app, and types its name to confirm.
- The notice period is over, if the app has real users. The rule is queue G9: at least 30 days' notice and a full export
  is recommended, and the decision is due Jan 3.
- An export exists, opens, and has the same number of rows per table as the live database. The export command has never
  been run.
- No live payments or subscriptions exist.

**Then, in this order:**

1. Merge the PR that removes the host from the health check.
2. Delete the token from GitHub, so CI can't deploy the app again. Zach deletes it in Cloudflare too, because the
   script's sign-in can't manage tokens.
3. Delete the Worker, then the widget.
4. Archive the repository.
5. Delete the database **last, with its own confirmation**. For real users' data, this is always Zach's decision.

**Checks after:** the host no longer answers; no Worker, widget, DNS record, scheduled job or GitHub secret has the
name; any scheduled-job slots it used are free again. Zach's time would be about 5 minutes, estimated, after the
notice period. If a step fails, it stops and names what is left.

## What the docs don't settle

Each test uses throwaway names on the lab account, and Zach runs it. T2 and T3 can be part of the first real run.

| Test | Question | What the docs say | Smallest test |
| --- | --- | --- | --- |
| T1 | Can CI deploy with a token limited to one Worker? | [Account-owned tokens](https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/) list "Individual Workers", and the API accepts it for [secrets](https://developers.cloudflare.com/api/resources/workers/subresources/scripts/subresources/secrets/methods/update/) and schedules. [Attaching a host](https://developers.cloudflare.com/api/resources/workers/subresources/domains/methods/update/) isn't in its list. Database access is account-wide | Create a token with Editor on the `app-template` Worker and D1 Edit. Deploy the template with it, first as is, then with the host line removed. About 15 min |
| T2 | Can a Wrangler sign-in be limited to the lab account? | Nothing found | Create one, choose only the lab account, run `wrangler whoami`. 2 min |
| T3 | Do Wrangler's Turnstile commands work with Zach's sign-in? | They are marked alpha. The [API returns the secret](https://developers.cloudflare.com/api/resources/turnstile/subresources/widgets/methods/get/) when asked | List the widgets. If refused, sign in again and retry. 2 min |
| T4 | Does the token page pre-fill everything? | [Permissions and name, yes](https://developers.cloudflare.com/fundamentals/api/how-to/account-owned-token-template/). End date not stated | Open the link and look; create nothing. 2 min |
| T5 | Does deleting a Worker remove its host? | [Not stated](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) | Check DNS after the first retirement. The script checks it anyway |

If T1 passes only without the host line, the script attaches the host once and CI leaves it alone.

I also found no way for GitHub Actions to sign in to Cloudflare without a stored token. The
[GitHub Actions page](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/) still uses one.

## Build plan

Ready before the next app, Beforecard, whose first emails go out Feb 25.

| Order | Repository | PR | Needs |
| --- | --- | --- | --- |
| 1 | `app-template` | Fail the deploy job when a set-up app has no token. Then the same change in the live apps | `owner-approved` |
| 2 | `app-template` | `new-app`: take the database ID and site key, clear the template's own site key, keep the app's name out of `AGENTS.md` | `owner-approved` |
| 3 | `app-template` | Don't require Stripe values while checkout is off, or a Resend key once email uses the mail Worker | Mail Worker live and used by the template |
| 4 | `autonomy` | `app-setup --check`: the checks before and the printed plan. Read-only, so a session can test it | Decision 1 |
| 5 | `autonomy` | `app-setup`: the creating steps, tested against fake `wrangler` and `gh` commands. `/code-review` high | 2, 4 |
| 6 | `autonomy` | Checks after, more settings in `check-repo`, token end date in the health check | 5 |
| 7 | `autonomy` | `app-retire`, tried first on the throwaway app from step 8 | 5, queue G9 |
| 8 | None | Zach runs setup, then retirement, on a throwaway name, and we time it | 6, 7 |
| 9 | Both | Remove `infra/apps`; update `docs/factory.md`, `docs/deploy.md` and the session brief | 8 works |

PRs 1 and 4 are useful even if the rest waits. PR 3 can come after PR 5, because the script can fill in stand-ins.

This stays within Hosting autonomy step 1: Zach presses go. Letting agents do it still waits for Gate 2.

## Decisions for Zach

1. **Script instead of the Terraform module?** This replaces your 2026-12-18 decision that setup becomes one
   `terraform apply`. **Recommended: yes.** You lose Terraform's drift report, which `check-repo` mostly covers, and the
   module already written. You avoid three credentials and a state file that holds secrets.
2. **Keep creating the CI token yourself, once per app?** **Recommended: yes.** The alternative saves about two minutes
   but needs a credential that can create other tokens.
3. **Run test T1 (15 minutes)?** **Recommended: yes, before the next app.** It could keep a leaked token from
   changing other apps' code. It doesn't replace moving production to its own Cloudflare account.
4. **Let the renamed but otherwise empty app go live at its host as soon as the name is approved?** **Recommended:
   yes.** Every preview already tells search engines not to list it. The page PRs then deploy themselves.
5. **Set the admin password during setup?** **Recommended: yes.** Left for later, it is still open for Sitslot.

**The $5 Workers plan** isn't needed for this design while previews run no scheduled jobs. It becomes necessary for a
sixth scheduled job or an eleventh database. Your 2026-12-21 decision, to settle it when an app needs a slot, still works.

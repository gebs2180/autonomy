# Live-app operations: is the lab ready to run apps real people depend on?

Written 2026-12-14 by a review session, at Zach's request. **A proposal, not a decision.** Nothing here is built,
deployed, applied or sent, no existing doc is changed, and every choice below is Zach's. The checks ran on the
evening of 2026-12-13 (US Eastern) and were all read-only.

Security findings are in the private security review; this report doesn't repeat them. Three points from this review
that could help someone attack a live app are in the private file `2026-12-14-ops-review-private.md` (beside the
security review) and are only named here.

## Summary

**Not ready for an app that strangers depend on. Close to ready for a small early-access test, if six things are done
first.** The code is careful and the deploy runbook is good. What's missing is everything that happens after a
deploy: nobody is told when an app breaks, nothing has ever been restored, there's no address a user can write to,
and no page tells Zach what to do at 9 PM when a user says "it's broken".

The six, in order (details in [The gaps, ranked](#the-gaps-ranked)):

1. **Something that tells Zach an app is down or throwing errors.** Today nothing does. Sentry isn't installed in
   any of the three repos.
2. **A way for a user to reach a person.** Replies to every app email are silently dropped today.
3. **One restore drill**, on the template's database, before any app holds a stranger's records.
4. **Know the email quota.** If the Resend account is on the free plan, 100 emails a day is shared by every app and
   project on it, and nothing warns before it runs out.
5. **Export and delete as buttons, and a privacy page that matches the tables**, in Tallybin's first version. (The
   app-first review already asks for these.)
6. **A one-page incident runbook** and five saved replies.

Sessions can build 1, 2, 5 and 6 in about two session-days. Zach's part is about 2.5 hours, mostly dashboards
(section [Ops kit](#a-minimal-ops-kit-for-the-first-live-version)).

**Against the dates:** items 1–3 should be done before Tallybin's first invite goes out (Dec 18 at the earliest);
if they can't be, send Tallybin on Jan 5 with the rest. Everything in the "before Jan 5" list is small. The money
items wait for a paid launch and are only prepared here.

## How it was checked

- Read `origin/main` of `app-template` (`c099009`), `counterlot` (`a2fb1bb`) and `tallybin` (`640c8ae`): Worker
  code, `wrangler.jsonc`, CI, `docs/deploy.md`, `CLAUDE.md`.
- Read `docs/factory.md`, `plan.md`, `decisions.md`, `metrics.md`, the app-first review and the private security
  review.
- HTTP GETs against the three live hosts: `/`, `/healthz`, `/privacy`, `/terms`, `/sign-up`, `/status`,
  `/robots.txt`, `/.well-known/security.txt`, and response headers. No POSTs.
- Public DNS lookups for the domain's mail records.
- Read-only Wrangler commands on the lab account: `whoami`, `d1 list`, `d1 info`, `d1 time-travel info`,
  `deployments list`, `secret list` (names only), `email routing settings` and `email routing rules list`.
- Vendor limits read from the vendors' own pages on 2026-12-13 through a fetch agent (table in
  [Limits and costs](#7-limits-and-costs)). Figures are as the pages state them; recheck before relying on one.

**Not checked** (dashboards only; the exact places are in [What Zach must check](#what-zach-must-check-in-dashboards)):
the Resend plan and usage, whether a Sentry project exists for the lab, Cloudflare notification settings, Stripe
settings, which Turnstile hostnames are listed. No database rows were read: only table counts and sizes.

## Readiness table

| Area | Status | Evidence |
|---|---|---|
| Error tracking | **Missing** | No `@sentry/*` dependency in any of the three repos. `observability.server.ts` only logs, and says Sentry waits for a DSN. Raised in the 2026-12-07 design review; not done. |
| Uptime checks | **Missing** | No scheduled workflow in any repo, no monitor configured in code. `/healthz` is good (config, D1, migrations, commit) but nothing calls it except a deploy's smoke test. |
| Alerts to Zach's phone | **Partial** | Counterlot only: cron-step failures and a daily summary by email to `ADMIN_EMAILS`, through Resend. Tallybin and the template have none. An email is not a page, and it rides on Resend, so it can't report Resend being down or out of quota. |
| Daily health signal | **Partial** | Counterlot's 08:00 UTC summary ("a missing summary means the cron stopped"). Nothing for Tallybin. Nobody is told when a summary *doesn't* arrive. |
| Logs | **Partial** | Structured JSON logs with request IDs, secrets redacted, Workers Logs on. Kept 7 days per Cloudflare's page. No saved queries, no alert on `error.unhandled`. |
| Deploy | **Ready** | `docs/deploy.md` in each repo; `check-deploy.ts` refuses a dirty or stale checkout; `/healthz` reports the commit; smoke script. Only Zach, only from his PC. |
| Rollback | **Partial** | Documented; drilled once on the template (2026-12-05). Never on an app with a schema change. Rolls back code only. |
| Migrations | **Partial** | Forward-only, applied by hand before a deploy; `/healthz` answers 503 naming a missing one. "Keep migrations additive" is a sentence in the runbook, not a check. |
| Deploy drift | **Missing** | All three live deployments are behind `main` (Counterlot 8 commits, the template 6, Tallybin 2), including a merged CSV-export hardening fix. Nothing reports it. |
| Backups and restore | **Partial** | D1 Time Travel answers on both app databases (7 days on the free plan). No export has been kept, no restore has ever been run, and Time Travel doesn't outlive a deleted database. |
| User data export and deletion | **Partial** | `privacy@autoshed.app` forwards to Zach (verified in Email Routing). Counterlot purges entrants' data 30 days after pickup by cron, with tests. No self-serve export or account deletion in the template. No written procedure for a request. |
| Incident runbook | **Missing** | `deploy.md` covers "healthz is 500/503" in two lines. Nothing for app down, wrong data, email not arriving, webhook failing, or spam sign-ups. |
| Support channel | **Missing** | No support address. App mail is sent from `noreply@autoshed.app` with no Reply-To, and the domain's catch-all rule is "drop": a user's reply vanishes with no bounce. No feedback box. |
| Status communication | **Missing** | No status page or agreed way to tell users about an outage. Fine at this size, if there's a saved reply and a banner switch. |
| Money (live Stripe) | **Partial** | Webhook verifies and is idempotent; refunds and lost disputes revoke access; live keys refused outside production. One-time payments only: no subscriptions, so no failed-payment handling. Managed Payments never tried, even in test mode. No alert when the webhook fails. |
| Limits and quota alerts | **Missing** | No alert before any limit. Cloudflare's free plan offers none for Workers or D1 usage. The Resend plan is unknown. Cron Triggers: 2 of the account's 5 used, 3 once the reply Worker is deployed. |
| Privacy note | **Partial** | Both apps have an accurate privacy section on the home page that names what is stored, and Cloudflare (Counterlot also names Resend). `/privacy` is 404 on both. Tallybin's covers the waitlist only. |
| Terms | **Partial** | Counterlot: shop terms at `/terms` and per-drawing official rules. Tallybin and the template: none. |
| Cookies and consent | **Ready** | One sign-in cookie, no analytics cookies, page views counted without cookies. No banner needed as built. |
| Template coverage | **Partial** | Logging, health check, deploy and teardown docs are in the template. Alerts, cron scaffold and retention exist only in Counterlot. |

## Area by area

### 1. Knowing something is wrong

**Exists**

- `reportError` logs every 5xx and unhandled exception as `error.unhandled` with a request ID; 4xx noise is kept
  out. `X-Request-Id` is on every response, so a user's screenshot can be matched to a log line.
- `/healthz` on all three hosts answered 200 with `database: ok`, `migrations: ok` and the commit.
- Counterlot: `alerts.server.ts` emails a failed cron step at most hourly, records it in `ops_failure`, and sends a
  daily summary. The alert text holds no entrant data. This is good work and the template should take it.

**Missing**

- **Sentry.** Not installed anywhere. The global rules list Sentry as a shared account, but no lab app sends to it.
- **Any outside check.** If the Worker can't start (a bad secret, a config error), every page is a 500 and the only
  record is a log line nobody is looking at. Counterlot's own alert can't fire, because it runs inside the Worker
  that's broken.
- **A dead-man's switch.** A daily summary that stops arriving is easy to miss for a week.
- **Request-path alerts.** A failing sign-up email or a broken form in Counterlot or Tallybin alerts nobody; only
  the cron's steps do.

**Cheapest fix that works:** a scheduled GitHub Actions workflow in `autonomy` that runs the template's read-only
smoke script against each live host every 15 minutes or so and fails when one is unhealthy. A failed run emails
Zach and shows in the GitHub mobile app. It needs no secret, no new account and no key. It also catches deploy
drift if it compares `/healthz`'s commit with the app repo's `main`. Then Sentry for errors, once Zach creates a
project and pastes the DSN. Sentry's free plan includes email alerts and one uptime monitor, 5,000 errors a month,
one user.

One caveat on timing: GitHub's scheduled runs can start late and are paused in a repository with no activity for
60 days. It's a floor, not a pager.

### 2. Deploys

**Today**

- Zach runs `npm.cmd run deploy:preview` on his PC. `check-deploy.ts` refuses anything but a clean `main` that
  matches `origin/main`. Migrations are a separate command he runs first. Then the smoke script.
- Rollback is `wrangler rollback`, one command. It swaps code and config; migrations and secrets stay.
- Every live app runs as the `preview` environment. `env.production` in each repo still has placeholder values, and
  `/healthz` says `"environment":"preview"`. Counterlot's alert subjects say "preview" too.
- Deploy history for Counterlot shows the last deploy on 2026-12-08. `main` has moved 8 commits since.

**How long does a fix take to ship?** A session can open a fix PR in about an hour. CI takes a few minutes. Then
it waits for Zach to be at his PC: about 10 minutes of his time, but with a full-time job the wait is realistically
"this evening", and longer if he's away. Nobody else can deploy, and Wrangler is signed in on one machine.

**Gaps**

- **Drift is invisible.** A merged fix isn't live until Zach deploys, and nothing says so.
- **No rule for destructive migrations.** Counterlot already has one (`0003_drop_last_release.sql`). Dropping a
  column makes rollback to older code unsafe. A CI check that flags `DROP`, `RENAME` and `NOT NULL` without a
  default in a new migration file would turn the runbook's sentence into a guard.
- **Migrations aren't rehearsed against real data.** Tests run them on an empty local database. Once an app has
  rows, the runbook should say: note the Time Travel bookmark before `db:migrate`, so there's a point to go back to.
- **Preview or production for early access** is an open decision (the app-first review asks it too). My view: keep
  `preview` for the test, and rename nothing until an app graduates, but say so in `decisions.md` so "preview" in an
  alert doesn't read as "doesn't matter".
- **One deployer, one machine.** Acceptable now. Write down what happens when Zach is away for a week: a banner, a
  saved reply, and no deploys.

### 3. Data

**What each app holds** (from the schemas; no rows were read)

| App | Personal data | Size today |
|---|---|---|
| Counterlot | Waitlist: shop email, optional name and city. Accounts: email, password hash, sessions. Shops: name, address, contact email, state, time zone. Entrants: email, name, state, purged 30 days after pickup ends. Rate-limit keys are keyed hashes. | 17 tables, 254 kB |
| Tallybin (landing page) | Waitlist: business email, optional name, city and a free-text answer. One admin account. | 13 tables, 172 kB |
| Tallybin (first version, planned) | Adds client labels, purchases, card labels capped at four digits. Strangers' business records. | — |

**Backups**

- D1 Time Travel is on by default and `time-travel info` returned a bookmark for both databases. On the free plan
  it reaches back 7 days (30 on Workers Paid).
- A restore **overwrites the database in place** and cancels running queries. It can be undone with the bookmark
  the restore command prints.
- Time Travel doesn't help if the database itself is deleted (the teardown runbook's last step), and 7 days is
  short for a mistake found late.
- No `wrangler d1 export` has been kept anywhere. The runbook mentions export only under teardown.

**Missing**

- **A restore drill.** Nobody has run `time-travel restore` on this account. Do it once on
  `app-template-preview`, which holds no real data (steps in the [ops kit](#zach-does)).
- **A weekly export** of each database that holds users' records, kept outside the repo. The file contains email
  addresses and password hashes, so where it's kept is Zach's call. It also makes the database unavailable for a
  moment while it runs.
- **A procedure for a deletion or export request** arriving at `privacy@`: who answers, by when, the SQL, and a
  line in a log. Until export and delete are buttons, each request is a hand-written `d1 execute` by Zach.
- **A retention line for backups** in the privacy page: deleted data stays in Time Travel for up to 7 days, and in
  any export until that file is deleted.
- **The Counterlot promise** "if we decide not to build it, or shut it down, we delete the list" needs a step in the
  teardown runbook, which today says "keep the data, if anyone needs it".

### 4. Incidents

Nothing is written for any of these. Each needs half a page: how you'd notice, first look, likely causes, fix, who
to tell. Drafted outlines, for a session to turn into `docs/ops/runbook.md`:

| Incident | First look | Likely causes | First move |
|---|---|---|---|
| App down | `/healthz`; `wrangler tail`; Cloudflare status | Bad secret or config (500 on every page), missing migration (503), a bad deploy, the account's daily request limit (error 1027), Cloudflare itself | Roll back if it started at a deploy; otherwise fix the named setting. Banner and saved reply. |
| Data wrong | The user's report and request ID; what changed (deploy, migration) | A bug, a bad migration, a user's own mistake | Stop writes if it's spreading (roll back). Note the Time Travel bookmark **before** touching anything. Restore only if the whole database is wrong; otherwise fix rows by hand, with the user's OK. |
| Email not arriving | Resend dashboard: the message's status; Workers Logs for `email.sent` or a Resend error | Daily or monthly quota (429), bounce, spam folder, Resend paused the account, the domain's records changed | Tell the user to check spam; resend by hand. If it's quota: see [Limits](#7-limits-and-costs). |
| Stripe webhook failing | Stripe > Developers > Webhooks > the destination's deliveries | Wrong signing secret after a rotation, the app down, a code bug | Fix, then resend failed events from the dashboard. The handler is idempotent, so resending is safe. |
| Abuse or spam sign-ups | `/admin` counts; Turnstile analytics; Resend volume | A script on the public form | Set the form's switch to off and redeploy, or tighten the limits. Check Resend bounce and complaint rates. |

**How a user reports a problem today:** they can't, except by writing to `privacy@`, which the pages offer only for
deletion requests. **How fast Zach answers:** not defined. A fair early-access promise for one person with a day
job is "within one working day", stated on the page.

### 5. Support

- **Where support mail goes:** nowhere. The only routing rule on `autoshed.app` is `privacy@` → Zach; the catch-all
  is "drop". Every app email comes from `noreply@autoshed.app` with no Reply-To.
- **Fix:** one more routing rule (`support@autoshed.app` → Zach; his to add), a `Reply-To` on app mail, and the
  address on every page footer. The outreach reply Worker handles `hello.autoshed.app` only and isn't deployed yet
  (that subdomain has no MX record), so it doesn't cover this.
- **Saved replies** (a session drafts, Zach edits): we're looking at it; it's fixed; here's your export; your data
  is deleted; we're shutting this down on a date.
- **Feedback to the lab:** nothing. The app-first review's feedback box covers it; add a weekly line per app in
  `metrics.md` or the main session's notes so feedback is read, not just stored.

### 6. Money, for when Stripe goes live (prepare only)

**In the template now:** signed, idempotent webhook; server-side prices; refunds and lost disputes revoke access;
live keys refused unless production and a flag; other apps' sessions ignored.

**Before the first live sale**, as a checklist for Zach:

- **Subscriptions don't exist in the template.** Checkout is `mode: "payment"`. Counterlot's planned price was
  $9.99 a month. A monthly price needs subscription events, a failed-payment path and a cancel button: a build of
  its own, with a high review.
- **Managed Payments has never been exercised.** `deploy.md` says so. Pass a test-mode checkout with it on first.
  Per the lab's 2026-12-04 research: Stripe handles tax, receipts and dispute responses, but refunds and disputes
  still come out of Zach's balance with a $15 dispute fee, Stripe may refund within 60 days whatever the policy, and
  it expects an answer to its questions within 48 hours.
- **Webhook failure alert.** Stripe retries for up to three days in live mode. Nothing in the app tells Zach a
  delivery is failing. Add: an alert on `stripe.webhook` errors, and a weekly look at the destination's delivery
  page.
- **A reconcile check:** paid sessions in Stripe with no `paid` purchase row. A small script or admin count.
- **One Stripe account serves every app** (design review, 2026-12-07): a dispute problem in one app can freeze
  payouts for all. Decide before the second paid app.
- **Refund policy and who answers billing mail** written on the terms page.
- **Dispute deadline:** card networks give 7 to 21 days. A dispute email must reach Zach's phone.

### 7. Limits and costs

Read from the vendors' pages on 2026-12-13.

| Limit | Free-plan figure | Lab's use today | When hit | Alert before? |
|---|---|---|---|---|
| Workers requests | 100,000 a day, whole account | Tiny (Counterlot's database saw 855 read queries in 24 hours) | Error 1027 on **every app at once** until midnight UTC | None on the free plan |
| Workers CPU | 10 ms per request and per cron run | Unknown under load. Password hashing and a large draw are the heavy paths. | The request fails | None |
| Cron Triggers | 5 per account | 2 (Counterlot). 3 with the reply Worker. A Tallybin reminder job makes 4. | Deploy refused | — |
| D1 rows | 5 million read, 100,000 written a day, whole account | 1,280 read, 12 written (Counterlot, 24 hours) | Queries fail until midnight UTC | None |
| D1 storage | 500 MB a database, 5 GB total, 10 databases | 3 databases, under 1 MB | Writes fail | None |
| D1 Time Travel | 7 days | — | — | — |
| Workers Logs | 7 days kept | — | Older logs are gone | — |
| Resend | Free: 3,000 a month, **100 a day**, 3 domains. Pro: $20 for 50,000, no daily cap | **Plan unknown.** The account is shared with Rawmark and Combpatible per the global rules. | HTTP 429; the email is **not queued or retried** | None in the app |
| Resend reputation | Bounces under 4%, complaints under 0.08% | Unknown | Sending may be paused for the whole account | Dashboard only |
| Sentry (when wired) | 5,000 errors a month, 1 user, 30 days | Not wired | Events dropped | No spend cap needed on free |
| Turnstile | 20 widgets, 10 hostnames each | 2–3 widgets | Can't add an app | — |
| Email Routing | 200 rules, 200 destinations | 1 rule | — | — |
| Anthropic | Prepaid credits, auto-reload off, monthly workspace limits (ops $5) | Agents only; apps don't call it | Agent runs stop | Console |

**What matters here**

- **Email is the limit most likely to be hit first**, and it's shared. One Counterlot drawing with 150 entrants
  sends more than 100 emails in a few minutes. On a free plan that exhausts the day for every app and project on
  the account, sign-in and password-reset mail included, and failed sends aren't retried by Resend. The app should
  count its own sends per day and alert at a threshold. (More in the private file.)
- **Workers Free is fine for now**, and the plan already says "budget alerts once on Workers Paid". The trigger to
  move ($5 a month) is whichever comes first: a sixth Cron Trigger, a CPU-limit error in the logs, or the first app
  with paying users. Zach's decision.
- **CPU on the free plan is unproven under real use.** Ask a session to search Workers Logs for
  `exceededCpu` outcomes after the first week of real sign-ins.

### 8. Legal and policy (prepare only; legal is Zach's)

| | Counterlot | Tallybin | Template |
|---|---|---|---|
| Privacy note | Home page section; accurate to the schema; names Cloudflare and Resend | Home page section; waitlist only; names Cloudflare | Home page section |
| Own `/privacy` page | No (404) | No (404) | No |
| Terms | Shop terms at `/terms`, versioned, accepted before a first drawing; official rules per drawing | None | None |
| Contact for data requests | `privacy@autoshed.app`, receiving | Same | Same |
| Cookie banner | Not needed as built | Not needed | Not needed |
| Search indexing | `noindex` | `noindex` | — |

**For a first version that holds customers' records, prepare:**

- A privacy page listing each table's personal data, why, how long, the processors (Cloudflare, Resend, and
  Sentry once it's on), the 7-day backup window, and how to export and delete.
- Short terms: free during early access, provided as is, may be shut down with 30 days' notice and an export,
  what not to put in it (the never list).
- **Sentry and personal data:** set it to send no request bodies, cookies or user emails, so the privacy page stays
  true.
- **Who is the business behind it?** Counterlot's terms say "Counterlot and the people who run it". A postal
  address and a legal name on the terms is a question for Zach, alongside the outreach mailbox address.
- If any user is outside the US, more applies. The simplest rule is to say on the page that the service is offered
  in the US only.

### 9. Load on Zach

An honest estimate per live app, per week, with today's tooling:

| Task | Active test | Quiet app |
|---|---|---|
| Looking to see if it's healthy (no monitor) | 30 min | 20 min |
| Support and "how do I" replies | 60–120 min | 10 min |
| Deploys (2–3 a week, with migrations and smoke test) | 30–45 min | 10 min |
| Dependency PRs (each app repo gets its own weekly Dependabot set) | 15 min | 15 min |
| Incidents, averaged | 15 min | 5 min |
| **Total** | **2.5–4 hours** | **about 1 hour** |

At 8 hours a week, two apps in an active test take most of the week before any outreach is sent. Three quiet apps
cost as much as one active one. The planned 30-day teardown matters for this reason as much as for data.

**What to automate first, and what allows it**

| # | Automation | Saves | Allowed when |
|---|---|---|---|
| 1 | Scheduled health and drift check, alerting Zach | The daily look; finds outages first | Now. It reads public pages and starts no work. Record it as a guard in `guards.md`. |
| 2 | Sentry alerts | Finding errors by reading logs | Now, once Zach creates the project and pastes the DSN |
| 3 | A weekly ops digest per app (counts, errors, quota used, drift) drafted by a session | The status round | Now as a session Zach starts; scheduled only if Zach says so |
| 4 | Dependency updates applied to the template once and reported to apps by the drift report | 15 min per app per week | Now (the drift guard exists) |
| 5 | Deploy on merge from CI | Zach's 10 minutes per deploy, and the wait | Hosting autonomy step 1–2, Gate 2. Needs a decision first: Cloudflare deploys from CI need a stored API token, which the "no long-lived keys for CI" rule forbids as written. |
| 6 | Ops agent drafts support replies and opens fix PRs | Support time | Hosting autonomy step 3, and O2's gate for anything sent |

### 10. What belongs in the template

So every new app starts with it. Effort: S is under half a session, M about a session.

| # | Addition | Source | Effort |
|---|---|---|---|
| 1 | Sentry wiring behind an optional `SENTRY_DSN`, scrubbed of bodies, cookies and emails | New; the hook is already marked | S |
| 2 | Alerts and daily summary (`alerts.server.ts`, `ops_failure`), made generic, plus the cron scaffold | Counterlot | M |
| 3 | `reportError` also alerts on request-path 5xx, at most hourly per route | New, on top of 2 | S |
| 4 | Daily email-send counter with an alert threshold | New | S |
| 5 | `Reply-To` on app mail and a support address constant in the footer | New | S |
| 6 | Privacy and terms routes generated from one "what we store" list | App-first review, item 4 | M |
| 7 | Export my data and delete my account | App-first review, item 3 | M |
| 8 | Maintenance banner switch (a var, shown on every page) | New | S |
| 9 | CI check that flags destructive SQL in a new migration | New | S |
| 10 | `docs/ops/runbook.md`: the five incidents, the restore steps, the request procedure, saved replies | This review | S |
| 11 | `deploy.md`: note the Time Travel bookmark before migrating; a weekly export step; the deletion promise in teardown | This review | S |
| 12 | `/healthz` returns less to the public | Security review L1; listed there | S |

Items 6 and 7 are already on the app-first review's list; they're repeated so the ops kit is in one place.

## The gaps, ranked

Ranked by what goes wrong and how soon. "Before invites" means before the first stranger is given an account
(Tallybin, Dec 18 at the earliest). "Before Jan 5" means before the January outreach.

| # | Gap | What goes wrong | When | Who |
|---|---|---|---|---|
| 1 | No error tracking, no uptime check | An app is broken for days and the first to know is a prospect Zach worked to get | Before invites | Session builds; Zach creates the Sentry project and turns on phone notifications |
| 2 | No support path; replies dropped | A user who hits a problem writes back, hears nothing, and leaves | Before invites | Zach adds the routing rule; session adds Reply-To and footer |
| 3 | Restore never tried; no export kept | The first real restore is done under pressure, on the only copy | Before invites | Zach, 30 minutes, on the template's database |
| 4 | Email quota unknown and unalerted | A busy hour in one app stops sign-in mail in all of them | Before invites (check); before Jan 5 (counter) | Zach checks the plan; session builds the counter |
| 5 | No self-serve export or delete; privacy text covers the waitlist only | The privacy promise is kept by hand, or isn't | Before invites, in Tallybin's build | Session |
| 6 | No incident runbook or saved replies | Every incident starts from a blank page at night | Before invites (short version) | Session drafts; Zach edits |
| 7 | Deploy drift invisible | A merged fix sits undeployed; Zach believes it's live | Before Jan 5 | Session (part of the health check) |
| 8 | Alerts exist only in Counterlot | Tallybin's failures are silent | Before Jan 5 | Session, through the template |
| 9 | No migration guard; no bookmark step | A dropped column makes a rollback fail | Before Jan 5 | Session |
| 10 | Teardown doesn't keep the deletion promise or give notice | A failed test leaves strangers' data sitting in a database | Before the first teardown | Session drafts; Zach decides |
| 11 | Preview or production undecided | Confusion in alerts and docs; no real harm | Before Jan 5 | Zach |
| 12 | Free-plan ceilings shared by every app | One app's spike takes all apps down for the day | Watch; act at the triggers in section 7 | Zach |
| 13 | Money: no subscriptions, Managed Payments untested, no webhook alert | Can't charge monthly; a failed webhook means a paid user without access | Before any paid launch | Session builds; Zach decides |
| 14 | Zach's hours | Two active apps use the whole week | Now | Zach: cap active tests at two; teardown on schedule |

## A minimal ops kit for the first live version

Sized for Tallybin's first invites. Nothing here needs a new paid service.

### Sessions build

| # | Work | Where | Effort | Review |
|---|---|---|---|---|
| A | Scheduled health and drift check for every live host, failing loudly | `autonomy` (`.github/workflows`), reusing the smoke script's checks | S | Medium |
| B | Sentry wiring behind `SENTRY_DSN`; Reply-To and support address; maintenance banner | `app-template`, then ported to `tallybin` and `counterlot` | M | High (touches every request, sends email) |
| C | Export, delete, privacy and terms pages | Already in Tallybin's brief B (app-first review) | — | High |
| D | `docs/ops/runbook.md` with the five incidents, restore steps, request procedure and saved replies; `deploy.md` additions | `app-template`, copied to apps | S | Docs only |
| E | Alerts, daily summary, email counter and migration guard in the template | `app-template` | M | High |

A, B and D before invites. E before Jan 5. A shares no files with the others; B and E both touch
`observability.server.ts` and `wrangler.jsonc`, so B merges first.

### Zach does

About 2.5 hours in total. None of it can be done by a session.

1. **Sentry (20 min).** Decide: a project in the existing shared Sentry account, or a separate free account for the
   lab (accounts are Zach's; a separate one keeps the lab's quota and data apart from Rawmark's). Create one project
   per app, paste each DSN with `wrangler secret put`, add an alert rule "a new issue → email", and install the
   Sentry mobile app or make sure that email reaches the phone.
2. **GitHub notifications (5 min).** In the GitHub mobile app, turn on notifications for failed workflow runs in
   `autonomy`.
3. **Support address (10 min).** Cloudflare dashboard > `autoshed.app` > Email > Email Routing > Routing rules: add
   `support@autoshed.app` → his address. Send a test from another account.
4. **Resend (10 min).** Check the plan, this month's usage, and the bounce and complaint rates (places below).
5. **Restore drill (30 min)**, on `app-template-preview` only. A session writes the exact commands into the
   runbook first, so each is copy-and-run. The shape: read the current bookmark; add one throwaway row through the
   live template page; run the restore to the bookmark; confirm the row is gone and the smoke test passes; write
   the date and the time it took into `plan.md`.
6. **First export (10 min).** Run the export command for Counterlot's database once, and decide where such files
   live and for how long.
7. **Decisions (20 min):** preview or production for early access; the support promise ("within one working day");
   a cap of two apps in active test at once; whether the teardown runbook gets the 30-day notice rule.
8. **Read and edit the runbook and saved replies (30 min).**
9. **Deploy** the kit to Tallybin and Counterlot, and catch the three hosts up with `main` (15 min each).

## What Zach must check in dashboards

| # | Where | What to look for |
|---|---|---|
| 1 | Resend > Settings > Billing (or Usage) | Which plan. If free: 100 a day and 3,000 a month, shared by every project on the account. |
| 2 | Resend > Domains > `autoshed.app`, and Metrics | Still verified; bounce rate under 4%, complaint rate under 0.08%. |
| 3 | Resend > API Keys | One sending-only key per app, each limited to the domain. |
| 4 | Sentry > Projects | Whether any lab project exists. The code sends nothing today. |
| 5 | Cloudflare (lab account) > Notifications | What's configured, and what the free plan offers. The docs list none for Workers errors or usage on free; confirm. |
| 6 | Cloudflare > Workers & Pages > each Worker > Observability | Logs are arriving; search `error.unhandled` and `exceededCpu` for the last 7 days. |
| 7 | Cloudflare > Workers & Pages > Plans | Still Workers Free; requests used today. |
| 8 | Cloudflare > `autoshed.app` > Email > Email Routing | The `privacy@` rule is on (it is, as of 2026-12-13) and its destination is still the right inbox; the catch-all is "drop". |
| 9 | Cloudflare > Turnstile > each widget | The hostname list holds only that app's host. |
| 10 | Stripe (Autoshed, test mode) > Developers > Webhooks | Destinations per app; recent deliveries; and, in Settings, whether Managed Payments is on in test mode. |
| 11 | Stripe > Settings > Emails | Dispute and failed-webhook emails go to an inbox that reaches the phone. |
| 12 | GitHub > each app repo > Settings > Code security | Dependabot alerts (the security review found them off). |

## Decisions for Zach

1. Do gaps 1–3 before Tallybin's first invite, or move Tallybin's sends to Jan 5?
2. Sentry: the shared account or a separate one for the lab?
3. The health-check workflow: OK to add now as a guard, though it's a schedule that runs on its own?
4. Early access on `preview`, or set up `production` for the first app with strangers' accounts?
5. The support promise, and whether `support@autoshed.app` is the address.
6. Where database exports are kept, and for how long.
7. A cap on apps in active test at once (two is what the hours allow).
8. When to move to Workers Paid: at a trigger from section 7, or at the first paying user.
9. For CI deploys later: allow one stored, narrowly scoped Cloudflare deploy token, or keep deploys by hand until
   Cloudflare supports keyless deploys?

## What this review didn't check

- Anything behind a sign-in: the dashboards above, and the apps' own `/admin` pages.
- Whether the free plan's 10 ms CPU holds for sign-in and for a large Counterlot draw. Nothing was load-tested.
- The outreach reply Worker's operations: it isn't deployed, and the security review covers its code.
- The agents' own operations (scout and critic runs, spend): Phase 1 docs cover them.
- Law. The legal section lists what's present and what to prepare; it isn't advice.
- Vendor figures were read by a fetch agent from live pages on one day. Cloudflare's notification list and Workers
  Logs limits were the least clear; check those two in the dashboard.

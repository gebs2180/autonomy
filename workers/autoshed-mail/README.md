# Shared mail Worker

Sends every lab app's email and holds the only Resend key they use, so a new app needs no key of its own
([decision](../../docs/decisions.md), 2026-12-21). Apps call it through a Cloudflare service binding. It has no
address on the internet: no route, no `workers.dev` address and no preview URLs.

| Entrypoint | Who binds to it | What it does |
| --- | --- | --- |
| `MailSender.send(message)` | The lab's apps | Sends one email and returns `{ ok: true, id }` or `{ ok: false, code, status, message }`. The codes are in [src/types.ts](src/types.ts). |
| `MailStatus.keyStatus()` | The `autoshed.app` site | Says whether Resend accepts the key: `ok`, `refused` or `unknown`. It can't send. |

## Rules

- **Limits:** 50 accepted emails per app and 90 for all apps together, per UTC day. Both are in
  [src/config.ts](src/config.ts). Checking and counting are one SQL statement in D1, so concurrent calls can't pass
  them.
- **What counts:** an email Resend accepts. One Resend answers with an error doesn't, and neither does a refused
  call. Two cases count on purpose, so the limits hold: an email Resend never answered about (it may have gone out),
  and a repeat with the same idempotency key.
- **Sender:** `from` must be at exactly `autoshed.app`. Any other domain, subdomains included, is refused, and so is a
  display name with a comma, colon, semicolon, `@`, quote or backslash.
- **Which app is calling** comes from `props.app` in the caller's own `wrangler.jsonc`, which only a deploy can
  change. No field in a message can. An app's preview and production share its name, so they share its 50.
- **Idempotency keys** are kept apart by app: Resend gets the app's name and a hash of the app's key.
- **Stored:** the number of emails per app and day (kept a week), and the last key check. **Logged:** the app, a code
  and an HTTP status. Never a recipient, a message, a link, an idempotency key or the Resend key.

## Connecting an app

Nothing changes here. An app made from `app-template` comes with this in each deployed environment, with its own name:

```jsonc
"services": [
  { "binding": "MAIL", "service": "autoshed-mail", "entrypoint": "MailSender", "props": { "app": "my-app" } },
],
```

## If it is down

Email stops for every connected app: sign-up confirmations, password resets and the apps' own alerts. The apps keep
running and log `auth.email.failed`. Because an app's alerts are emails too, they can't report this; the live health
check does for a refused key, from GitHub ([guards](../../docs/guards.md#live-health-check)).

To find the cause, look at the Worker's logs in the Cloudflare dashboard (`autoshed-mail`, then Observability):

| Code or event | Meaning | What to do |
| --- | --- | --- |
| `key_refused`, `key.refused` | Resend no longer accepts the key | Replace it (below) |
| `app_limit`, `total_limit` | A daily limit is used up | It starts again at 00:00 UTC. See the counts below |
| `rejected`, status 429 | Resend's own quota, shared with projects outside the lab | Check usage in Resend |
| `rejected`, status 403 | Often the sending domain is no longer verified | Check the domain in Resend |
| `no_answer` | Resend is slow or down | Check Resend's status page |
| `unavailable` | D1 didn't answer, so nothing is sent uncounted | Check Cloudflare's status page |

Counts for the last week (read-only, in `workers\autoshed-mail`):

```powershell
npx.cmd wrangler d1 execute DB --remote --env production --command "SELECT day, app, sent FROM send_count ORDER BY day DESC, sent DESC"
```

## Replacing the key (Zach)

1. In Resend, create an API key named `autoshed-mail` with **Sending access**, limited to the domain `autoshed.app`.
2. In `~\projects\autonomy\workers\autoshed-mail`, paste it when asked. It works at once, with no deploy:

   ```powershell
   npx.cmd wrangler secret put RESEND_API_KEY --env production
   ```

3. Wait ten minutes, since the last check is kept that long, then check that this says `ok`:

   ```powershell
   curl.exe -sS https://autoshed.app/status/mail
   ```

4. Delete the old key in Resend.

## First deploy (Zach)

In a PowerShell window, in order. Stop at the first step that fails.

1. Get the code:

   ```powershell
   Set-Location ~\projects\autonomy; git switch main; if ($?) { git pull }; if ($?) { Set-Location workers\autoshed-mail; npm.cmd ci }
   ```

   Check the account ID is `5e36ff3b0d724c5ae832f7c8b4886076` (if it isn't, run `npx.cmd wrangler login`):

   ```powershell
   npx.cmd wrangler whoami
   ```

2. Create the database and write its ID into `wrangler.jsonc`. It prints the ID, which isn't a secret:

   ```powershell
   $env:CLOUDFLARE_ACCOUNT_ID = '5e36ff3b0d724c5ae832f7c8b4886076'; $out = npx.cmd wrangler d1 create autoshed-mail --location enam --no-update-config | Out-String; $id = [regex]::Match($out, '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}').Value; if (-not $id) { throw "No database ID in the output: $out" }; $path = (Resolve-Path wrangler.jsonc).Path; [IO.File]::WriteAllText($path, ([IO.File]::ReadAllText($path)).Replace('REPLACE_WITH_DATABASE_ID', $id)); $id
   ```

   Tell the main session the ID: a session commits that line by PR, so the repo matches what is deployed. This file
   then has a local edit that makes `git pull` stop. Once that PR is merged, and not before, drop the edit and pull:

   ```powershell
   Set-Location ~\projects\autonomy; git restore workers/autoshed-mail/wrangler.jsonc; if ($?) { git pull }
   ```

   Create the tables:

   ```powershell
   npm.cmd run db:migrate:production
   ```

   Check: this lists `send_count` and `key_status`.

   ```powershell
   npx.cmd wrangler d1 execute DB --remote --env production --command "SELECT name FROM sqlite_master WHERE type = 'table'"
   ```

3. In Resend, create an API key named `autoshed-mail` with **Sending access**, limited to the domain `autoshed.app`.
   Then run this, answer `y` when it offers to create the Worker, and paste the key when asked:

   ```powershell
   npx.cmd wrangler secret put RESEND_API_KEY --env production
   ```

   Check: this lists the name `RESEND_API_KEY`, never its value.

   ```powershell
   npx.cmd wrangler secret list --env production
   ```

4. Deploy:

   ```powershell
   npm.cmd run deploy:production
   ```

   Check: the output says `No targets deployed for autoshed-mail`, which means it has no public address. This shows
   the new version as live:

   ```powershell
   npx.cmd wrangler deployments status --env production
   ```

Whether Resend accepts the key shows once the site is deployed with its binding to this Worker (step 3 of
"Replacing the key").

### Later deploys

After a merged change, in `~\projects\autonomy\workers\autoshed-mail` on an up-to-date `main`:

```powershell
git pull; if ($?) { npm.cmd ci }; if ($?) { npm.cmd run db:migrate:production }; if ($?) { npm.cmd run deploy:production }
```

## Development

```powershell
npm.cmd ci
```

```powershell
npm.cmd run typecheck
```

```powershell
npm.cmd test
```

Tests run in workerd with a local D1 database, and no test can reach Resend. Don't put a real key in `.dev.vars`: with
one, `npm.cmd run dev` would send real email.

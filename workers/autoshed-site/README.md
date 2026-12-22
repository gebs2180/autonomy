# autoshed.app site Worker

The site at the root of the outreach domain, decided with D2 on 2026-12-15 ([decisions](../../docs/decisions.md);
background in the [outreach review](../../docs/reviews/2026-12-14-outreach-effectiveness.md), sections 6 and 7, and
the [AutopilotKit review](../../docs/reviews/2026-12-15-autopilotkit.md), P1). One small Worker with no dependencies
at runtime:

| Request | Answer |
| --- | --- |
| `GET /` on `autoshed.app` | The "who runs this" page: what Autoshed is, that Zach Gebhardt in Columbus, Ohio runs it, how to reach him, how to opt out. Plain HTML, no scripts, no cookies, no third-party requests. |
| `GET /go/<channel>/<campaign>` | A 302 to that campaign's test page with `utm_source=<channel>&utm_campaign=<campaign>`, and one click counted. Only names in the allow-list work. |
| `GET /status/mail` | One word, `ok`, `refused` or `unknown`: whether Resend accepts the key in the shared [mail Worker](../autoshed-mail/README.md), asked over a service binding that can't send. `unknown` also covers an outage of either. The live health check reads it. |
| `GET /robots.txt` | Lets crawlers index the page, keeps them off `/go/`. |
| Anything on `hello.autoshed.app` | A 302 to `https://autoshed.app/` (temporary, so the host can get its own page later). |
| Anything else | 404 (405 for methods other than GET and HEAD). |

## Tracked links

The allow-list is in [src/config.ts](src/config.ts):

- **Channels** (D2): `direct-note`, `host`, `group`, `intro`, `social`.
- **Campaigns**, one per test page: `bowerkeep` → `https://bowerkeep.autoshed.app/`.

So the link for an organizer who replied to a note is `https://autoshed.app/go/direct-note/bowerkeep`, and the one for
the podcast host's show notes is `https://autoshed.app/go/host/bowerkeep`.

The destination always comes from the config, never from the request: the query string is ignored, names must be
lowercase `a-z0-9-`, and every destination must be `https` on a subdomain of `autoshed.app` (a test checks every
entry, and the Worker checks again before redirecting).

**Where not to use them.** The outreach review says first cold notes carry no link and no tracking redirect, and
follow-ups link straight to the test page on the sending domain's family (section 6, "Content"). Use `/go/` links
where the link is public or handed over by hand: a podcast's show notes, a group post, an intro, a social profile,
and the page link sent to someone who replied.

### Adding a link

Add the campaign to `CAMPAIGNS` (or a channel to `CHANNELS`) in `src/config.ts`, by PR; the tests check it. After
merge, Zach redeploys (below). The test pages keep only the `utm_source` values listed in each app's
`app/lib/traffic.ts`; a channel missing there is counted as `other` on the page side.

### Counts

Stored in D1 (`link_click`): one row per UTC day, channel and campaign, with `clicks` and `bot_clicks`. Nothing about
the visitor is stored: no IP address, user agent, referrer or cookie. A request is a bot click when it is a HEAD
request, has no user agent, or names a crawler, link previewer or mail scanner (`looksAutomated` in
[src/links.ts](src/links.ts)). Counting stops at 1,000 requests per link per day (the redirect keeps working), so
nobody can run up D1 writes. Someone can still inflate a count by clicking a link over and over; with no IP stored,
the counts are a guide and page sign-ups are the measure.

To read them (in `workers\autoshed-site`):

```powershell
npx.cmd wrangler d1 execute DB --remote --env production --command "SELECT campaign, channel, SUM(clicks) AS clicks, SUM(bot_clicks) AS bot_clicks, MIN(day) AS first_day, MAX(day) AS last_day FROM link_click GROUP BY campaign, channel ORDER BY campaign, channel"
```

Choices (build session, 2026-12-15):

- **D1, not Workers Analytics Engine.** Exact counts that Zach reads with one `wrangler` command, and the
  outreach-replies digest can read them by binding the same database later. Analytics Engine samples, and reading it
  needs an API token and its SQL API.
- **No first-touch cookie.** The attribution travels in the redirect's `utm_source` and `utm_campaign`, which the
  test page stores with the sign-up, so nothing needs remembering here. A cookie on `autoshed.app` wouldn't reach
  `bowerkeep.autoshed.app` without being shared across all subdomains. If a first-touch cookie is wanted (P1 mentions
  one), it belongs in the app, which sees the visit and the sign-up.
- **DNS by wrangler, not Terraform.** The `routes` in [wrangler.jsonc](wrangler.jsonc) are custom domains, as in the
  apps: `wrangler deploy` creates the proxied records and certificates for `autoshed.app` and `hello.autoshed.app`.
  The Email Routing MX and TXT records on `hello.autoshed.app` ([infra/outreach-dns](../../infra/outreach-dns/main.tf))
  stay as they are; a web record sits beside them.

## Deploy (Zach)

### First deploy

In a PowerShell window, in `~\projects\autonomy` on an up-to-date `main`:

```powershell
git switch main; git pull
```

```powershell
Set-Location workers\autoshed-site; npm.cmd ci
```

Check that nothing answers on the two hostnames yet. Each should print nothing; if one prints an A, AAAA or CNAME
record, stop and ask the main session, since the deploy can't add a custom domain over an existing record:

```powershell
foreach ($h in "autoshed.app", "hello.autoshed.app") { foreach ($t in "A", "AAAA") { Resolve-DnsName $h -Type $t -ErrorAction SilentlyContinue | Where-Object { $_.Section -eq "Answer" } } }
```

Sign in to the lab Cloudflare account and check the account ID is `5e36ff3b0d724c5ae832f7c8b4886076`:

```powershell
npx.cmd wrangler login
```

```powershell
npx.cmd wrangler whoami
```

1. Create the database and write its ID into `wrangler.jsonc` (it prints the ID; not a secret):

   ```powershell
   $env:CLOUDFLARE_ACCOUNT_ID = '5e36ff3b0d724c5ae832f7c8b4886076'; $out = npx.cmd wrangler d1 create autoshed-site --location enam --no-update-config | Out-String; $id = [regex]::Match($out, '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}').Value; if (-not $id) { throw "No database ID in the output: $out" }; $path = (Resolve-Path wrangler.jsonc).Path; [IO.File]::WriteAllText($path, ([IO.File]::ReadAllText($path)).Replace('REPLACE_WITH_DATABASE_ID', $id)); $id
   ```

   Tell the main session the ID: a session commits that line by PR, so the repo matches what is deployed.

2. Create the table:

   ```powershell
   npm.cmd run db:migrate:production
   ```

3. Deploy [autoshed-mail](../autoshed-mail/README.md) first if it isn't there yet: the site's `MAIL_STATUS` binding
   needs it, and the deploy fails without it. Then deploy the site, which also creates the DNS records and certificates
   for both hostnames:

   ```powershell
   npm.cmd run deploy:production
   ```

4. Check it. The page answers 200, `hello.autoshed.app` answers 302 to the root, and the tracked link answers 302 to
   Bowerkeep (curl counts as a bot click, so the real count stays clean). A new certificate can take a few minutes: if
   the first command fails with a TLS error, wait and run it again.

   ```powershell
   curl.exe -sSI https://autoshed.app/
   ```

   ```powershell
   curl.exe -sSI https://hello.autoshed.app/
   ```

   ```powershell
   curl.exe -sSI https://autoshed.app/go/direct-note/bowerkeep
   ```

   Then open https://autoshed.app/ in a browser and read the page once.

   This prints `ok` once the mail Worker's key works:

   ```powershell
   curl.exe -sS https://autoshed.app/status/mail
   ```

### Later deploys

After a merged change to `src/` or `wrangler.jsonc`, in `~\projects\autonomy\workers\autoshed-site` on an
up-to-date `main` (with the database ID committed):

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

`npm.cmd run dev` serves it at http://localhost:8787 against a local database (run `npm.cmd run db:migrate:local`
once first). Tests run in workerd with a fresh local D1 database per file.

# Incident log

What went wrong with live apps and shared services, and what fixed it. Read it before working on a live problem; the
future ops agent starts from it too. Newest first.

**When to add one:** a live app, its email, its data or a deploy broke, whether or not a user noticed. A bug found by
tests before release doesn't count. The session that fixes the problem adds the entry in the same PR, or in its own if
the fix was a setting. If the cause isn't known, say so.

**This repo is public.** No user details, keys or email addresses. A security problem goes in the private repo until
its fix is live.

Each entry has five lines: **Symptom**, **How we found out**, **Cause**, **Fix**, **Next time** (what to check first,
and whether a check now catches it).

## 2026-12-21: Sitslot's first deploy was refused

- **Symptom:** `wrangler deploy` stopped with Cloudflare error 10072, a limit on Cron Triggers.
- **How we found out:** the deploy command failed.
- **Cause:** Workers Free allows five Cron Triggers for the whole account. The template's preview still used one that
  we had decided to give up on 2026-12-18.
- **Fix:** the template's preview config turns its trigger off
  ([app-template PR 59](https://github.com/gebs2180/app-template/pull/59)), and Sitslot took the free slot.
- **Next time:** all five are in use, so the next app with a schedule hits this again. It needs a slot freed or Workers
  Paid ([decisions](decisions.md), 2026-12-21). No check warns before the deploy.

## 2026-12-21: Bowerkeep sent no email

- **Symptom:** sign-up emails never arrived, and nothing showed in Resend's log.
- **How we found out:** Zach signed up and got no email. `/healthz` stayed green, and the app's failure alert couldn't
  arrive because it used the same key.
- **Cause:** Resend refused the app's API key (401).
- **Fix:** Zach set a new key.
- **Next time:** if email stops and Resend's log is empty, suspect the key first. The live health check now catches a
  refused key in the shared mail Worker ([PR 251](https://github.com/gebs2180/autonomy/pull/251)). It doesn't cover
  Bowerkeep, Sitslot, Counterlot or the reply Worker, which hold their own keys until they move to that Worker.

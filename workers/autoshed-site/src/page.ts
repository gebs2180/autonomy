import { CONTACT_EMAIL, OWNER_NAME, OWNER_PLACE, SITE_ORIGIN } from "./config";

/**
 * The root page: plain HTML, no scripts, no web fonts, no images, no third-party requests. Everything it needs is in
 * this one response. The config values are fixed strings with no characters HTML treats specially (tested).
 */
export const HOME_PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Autoshed: who runs this</title>
<meta name="description" content="Autoshed is a one-person lab in ${OWNER_PLACE} that builds small web apps for small businesses. Run by ${OWNER_NAME}.">
<link rel="canonical" href="${SITE_ORIGIN}/">
<style>
  :root { color-scheme: light dark; }
  body { max-width: 38rem; margin: 0 auto; padding: 2rem 1.25rem 3rem; font: 1.0625rem/1.6 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
  h1 { font-size: 1.75rem; line-height: 1.25; margin: 0 0 1rem; }
  h2 { font-size: 1.2rem; margin: 2rem 0 0.5rem; }
  a { color: LinkText; text-underline-offset: 0.15em; }
  footer { margin-top: 2.5rem; font-size: 0.9375rem; }
</style>
</head>
<body>
<main>
<h1>Autoshed</h1>
<p>Autoshed is a small lab that looks for everyday problems small businesses have and builds simple web apps to
solve them. Before building anything, it checks whether the problem is real: a short note to a few businesses and a
plain page describing the idea, at an address like <code>name.autoshed.app</code>.</p>

<h2>Who runs this</h2>
<p>One developer: ${OWNER_NAME}, in ${OWNER_PLACE}. There is no company behind it and no team. Software agents help
with research and code; I approve every note before it goes out, and I read every reply.</p>

<h2>How to reach me</h2>
<p>Email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>. If I wrote to you, you can also just reply to that note.</p>

<h2>If you'd rather not hear from me</h2>
<p>Reply &ldquo;no thanks&rdquo; to any note, or email <a href="mailto:${CONTACT_EMAIL}?subject=Remove%20me">${CONTACT_EMAIL}</a>
with the subject &ldquo;Remove me&rdquo;. I'll take you off the list and won't write again.</p>
</main>
<footer>
<p>This site sets no cookies and loads no scripts or trackers. Links I share that start with
<code>autoshed.app/go/</code> count how many people clicked, per channel, and nothing else: no IP address, no cookie.</p>
</footer>
</body>
</html>
`;

export const ROBOTS_TXT = `User-agent: *
Disallow: /go/
`;

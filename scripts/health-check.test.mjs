import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  DEFAULT_CONFIG,
  USER_AGENT,
  checkDrift,
  checkMail,
  checkPage,
  escapeCommand,
  matchesAny,
  runAll,
  summaryMarkdown,
  validateConfig,
} from "./health-check.mjs";

const SECURE = {
  "content-type": "text/html; charset=utf-8",
  "content-security-policy": "default-src 'self'; script-src 'self' 'nonce-abc'; frame-ancestors 'none'",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "strict-transport-security": "max-age=31536000",
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

/** A fake host and GitHub: `routes` maps a full URL to a function returning a Response. Records every request. */
function fakeFetch(routes) {
  const calls = [];
  const fetch = async (url, init = {}) => {
    const key = String(url);
    calls.push({ url: key, method: init.method ?? "GET", headers: init.headers ?? {} });
    const route = routes[key];
    if (!route) return new Response("not found", { status: 404 });
    return route();
  };
  return { fetch, calls };
}

const app = { name: "demo", url: "https://demo.autoshed.app", repo: "gebs2180/demo", branch: "main", drift: "fail" };
const healthy = (commit = "abc1234") => ({
  "https://demo.autoshed.app/healthz": () => json({ status: "ok", environment: "preview", commit }),
  "https://demo.autoshed.app/": () => new Response("<html>", { status: 200, headers: SECURE }),
  "https://demo.autoshed.app/dashboard": () =>
    new Response(null, { status: 302, headers: { location: "/sign-in?redirectTo=%2Fdashboard" } }),
  "https://demo.autoshed.app/api/stripe/webhook": () => new Response(null, { status: 405 }),
});
const compareUrl = (commit = "abc1234") => `https://api.github.com/repos/gebs2180/demo/compare/${commit}...main`;
const config = { driftGraceHours: 72, apps: [app], pages: [] };
const now = new Date("2026-12-15T12:00:00Z");
const fast = { now, attempts: 2, delayMs: 0 };

test("the committed config is valid", () => {
  const committed = JSON.parse(readFileSync(DEFAULT_CONFIG, "utf8"));
  assert.doesNotThrow(() => validateConfig(committed));
  assert.ok(committed.apps.length > 0 && committed.pages.length > 0);
});

test("a bad config is refused", () => {
  assert.throws(() => validateConfig({ driftGraceHours: 72, apps: [{ name: "x", url: "http://x" }], pages: [] }), /https url/);
  assert.throws(() => validateConfig({ apps: [], pages: [] }), /driftGraceHours/);
});

test("a healthy app on main passes every check", async () => {
  const { fetch, calls } = fakeFetch({ ...healthy(), [compareUrl()]: () => json({ status: "identical" }) });
  const results = await runAll(config, { ...fast, fetch });
  assert.deepEqual(results.map((r) => r.status), ["pass", "pass", "pass", "pass", "pass"]);
  assert.ok(calls.every((c) => c.method === "GET" || c.method === "HEAD"), "read-only requests only");
});

test("a 503 from /healthz fails and names the failing check", async () => {
  const routes = { ...healthy(), "https://demo.autoshed.app/healthz": () => json({ status: "error", checks: { migrations: ["0004_x.sql"] } }, 503) };
  const { fetch, calls } = fakeFetch(routes);
  const results = await runAll(config, { ...fast, fetch });
  assert.equal(results[0].status, "fail");
  assert.match(results[0].detail, /503.*0004_x\.sql/);
  assert.equal(calls.filter((c) => c.url.endsWith("/healthz")).length, 2, "5xx is retried");
  assert.equal(results[4].status, "skip", "drift isn't checked when /healthz failed");
});

test("requests carry a User-Agent the apps don't count as a page view", async () => {
  assert.ok(USER_AGENT.startsWith("smoke-test/"), "page-views.server.ts skips smoke-test/");
  assert.match(USER_AGENT, /monitor/, "the site Worker's bot pattern");
  const { fetch, calls } = fakeFetch({ ...healthy(), [compareUrl()]: () => json({ status: "identical" }) });
  await runAll(config, { ...fast, fetch });
  assert.ok(calls.every((c) => c.headers["User-Agent"] === USER_AGENT));
});

test("missing security headers and a wrong redirect fail", async () => {
  const routes = {
    ...healthy(),
    "https://demo.autoshed.app/": () => new Response("<html>", { status: 200, headers: { "content-type": "text/html" } }),
    "https://demo.autoshed.app/dashboard": () => new Response("<html>", { status: 200 }),
    [compareUrl()]: () => json({ status: "identical" }),
  };
  const { fetch } = fakeFetch(routes);
  const results = await runAll(config, { ...fast, fetch });
  assert.equal(results[1].status, "fail");
  assert.match(results[1].detail, /frame-ancestors/);
  assert.equal(results[2].status, "fail");
});

test("a network error fails the check after the retries", async () => {
  const fetch = async () => {
    throw new Error("getaddrinfo ENOTFOUND");
  };
  const results = await runAll(config, { ...fast, fetch });
  assert.ok(results.slice(0, 4).every((r) => r.status === "fail" && /ENOTFOUND/.test(r.detail)));
});

test("drift: a branch ahead within the grace period passes, past it fails", async () => {
  const compare = (date) => () =>
    json({
      status: "ahead",
      ahead_by: 2,
      base_commit: { sha: "abc1234full" },
      commits: [
        { commit: { committer: { date: "2026-12-01T00:00:00Z" } }, parents: [{ sha: "featurebranch" }] },
        { commit: { committer: { date: date } }, parents: [{ sha: "abc1234full" }, { sha: "x" }] },
      ],
    });
  const recent = fakeFetch({ [compareUrl()]: compare("2026-12-14T12:00:00Z") });
  const pass = await checkDrift(app, "abc1234", { fetch: recent.fetch, now, graceHours: 72 });
  assert.equal(pass.status, "pass", "age counts from the first-parent merge, not the older branch commit");
  assert.match(pass.detail, /24 h/);

  const old = fakeFetch({ [compareUrl()]: compare("2026-12-10T12:00:00Z") });
  assert.equal((await checkDrift(app, "abc1234", { fetch: old.fetch, now, graceHours: 72 })).status, "fail");
  assert.equal((await checkDrift({ ...app, drift: "warn" }, "abc1234", { fetch: old.fetch, now, graceHours: 72 })).status, "warn");
});

test("drift: a branch ahead only by docs, tests and scripts passes, however old", async () => {
  const ignore = ["*.md", "docs/", ".github/", "test/", "scripts/"];
  const compare = (files) => () =>
    json({
      status: "ahead",
      ahead_by: 3,
      base_commit: { sha: "abc1234full" },
      commits: [{ commit: { committer: { date: "2026-12-01T00:00:00Z" } }, parents: [{ sha: "abc1234full" }] }],
      files: files.map((filename) => ({ filename })),
    });
  const docs = fakeFetch({ [compareUrl()]: compare(["docs/ops/runbook.md", "README.md", "test/node/x.test.ts", "scripts/new-app.ts"]) });
  const pass = await checkDrift(app, "abc1234", { fetch: docs.fetch, now, graceHours: 72, ignore });
  assert.equal(pass.status, "pass");
  assert.match(pass.detail, /docs and tests only/);

  const code = fakeFetch({ [compareUrl()]: compare(["docs/deploy.md", "app/routes/home.tsx"]) });
  assert.equal((await checkDrift(app, "abc1234", { fetch: code.fetch, now, graceHours: 72, ignore })).status, "fail");

  const moved = fakeFetch({
    [compareUrl()]: () =>
      json({ status: "ahead", ahead_by: 1, base_commit: { sha: "abc1234full" }, commits: [{ commit: { committer: { date: "2026-12-01T00:00:00Z" } }, parents: [{ sha: "abc1234full" }] }], files: [{ filename: "docs/old.ts", previous_filename: "app/lib/old.ts" }] }),
  });
  assert.equal((await checkDrift(app, "abc1234", { fetch: moved.fetch, now, graceHours: 72, ignore })).status, "fail", "a file moved out of app/ is a code change");

  const many = fakeFetch({ [compareUrl()]: compare(Array.from({ length: 300 }, (_, i) => `docs/${i}.md`)) });
  assert.equal((await checkDrift(app, "abc1234", { fetch: many.fetch, now, graceHours: 72, ignore })).status, "fail", "a cut-off list counts as code");
});

test("drift ignore patterns: folders, endings and exact paths", () => {
  assert.ok(matchesAny("docs/a/b.md", ["docs/"]));
  assert.ok(!matchesAny("app/docs/x.ts", ["docs/"]));
  assert.ok(matchesAny("README.md", ["*.md"]));
  assert.ok(matchesAny("LICENSE", ["LICENSE"]));
  assert.ok(!matchesAny("wrangler.jsonc", ["*.md", "docs/"]));
});

test("drift: a commit off main or unknown to GitHub fails; an API error skips", async () => {
  const diverged = fakeFetch({ [compareUrl()]: () => json({ status: "diverged" }) });
  assert.equal((await checkDrift(app, "abc1234", { fetch: diverged.fetch, now, graceHours: 72 })).status, "fail");

  const unknown = fakeFetch({});
  assert.equal((await checkDrift(app, "abc1234", { fetch: unknown.fetch, now, graceHours: 72 })).status, "fail");

  const limited = fakeFetch({ [compareUrl()]: () => json({ message: "rate limit" }, 403) });
  assert.equal((await checkDrift(app, "abc1234", { fetch: limited.fetch, now, graceHours: 72 })).status, "skip");

  assert.equal((await checkDrift({ ...app, drift: "off" }, "abc1234", { fetch: limited.fetch, now, graceHours: 72 })).status, "skip");
  assert.equal((await checkDrift(app, "unknown", { fetch: limited.fetch, now, graceHours: 72 })).status, "fail");
});

test("drift: the token goes to GitHub only", async () => {
  const { fetch, calls } = fakeFetch({ ...healthy(), [compareUrl()]: () => json({ status: "identical" }) });
  await runAll(config, { ...fast, fetch, token: "ghs_secret" });
  for (const call of calls) {
    const sent = JSON.stringify(call.headers);
    assert.equal(sent.includes("ghs_secret"), call.url.startsWith("https://api.github.com/"), call.url);
  }
});

test("pages: status, Location and Content-Type are checked", async () => {
  const page = { name: "go link", url: "https://autoshed.app/go/a/b", method: "HEAD", status: 302, location: "https://b.autoshed.app/" };
  const good = fakeFetch({ [page.url]: () => new Response(null, { status: 302, headers: { location: "https://b.autoshed.app/" } }) });
  assert.equal((await checkPage(page, { fetch: good.fetch, attempts: 1, delayMs: 0 })).status, "pass");
  assert.equal(good.calls[0].method, "HEAD");

  const wrong = fakeFetch({ [page.url]: () => new Response(null, { status: 302, headers: { location: "https://evil.example/" } }) });
  const result = await checkPage(page, { fetch: wrong.fetch, attempts: 1, delayMs: 0 });
  assert.equal(result.status, "fail");
  assert.match(result.detail, /evil\.example/);

  const html = { name: "home", url: "https://autoshed.app/", method: "GET", status: 200, contentType: "text/html" };
  const plain = fakeFetch({ [html.url]: () => new Response("x", { status: 200, headers: { "content-type": "text/plain" } }) });
  assert.equal((await checkPage(html, { fetch: plain.fetch, attempts: 1, delayMs: 0 })).status, "fail");
});

const mail = { name: "app email", url: "https://autoshed.app/status/mail" };
const mailAnswer = (body, status = 200) => fakeFetch({ [mail.url]: () => new Response(body, { status }) });

test("mail: a refused key fails, an unknown one only warns, a good one passes", async () => {
  const once = { attempts: 1, delayMs: 0 };
  const check = async (body, status) => checkMail(mail, { ...once, fetch: mailAnswer(body, status).fetch });
  assert.equal((await check("ok\n")).status, "pass");
  assert.equal((await check("unknown\n")).status, "warn");
  const refused = await check("refused\n");
  assert.equal(refused.status, "fail");
  assert.match(refused.detail, /replace the key/i);
  assert.equal(refused.host, "autoshed.app");
});

test("mail: a page that doesn't say one of the three words fails", async () => {
  const check = async (body, status) => checkMail(mail, { attempts: 1, delayMs: 0, fetch: mailAnswer(body, status).fetch });
  assert.equal((await check("Not found\n", 404)).status, "fail");
  assert.equal((await check("ok\n", 500)).status, "fail");
  assert.equal((await check("<html>ok</html>")).status, "fail");
  const down = async () => {
    throw new Error("ENOTFOUND");
  };
  assert.equal((await checkMail(mail, { attempts: 1, delayMs: 0, fetch: down })).status, "fail");
});

test("mail: the check runs when the config names it, and the committed config does", async () => {
  const { fetch } = mailAnswer("refused\n");
  const results = await runAll({ driftGraceHours: 72, apps: [], pages: [], mail }, { ...fast, fetch });
  assert.deepEqual(results.map((r) => r.status), ["fail"]);
  assert.equal(JSON.parse(readFileSync(DEFAULT_CONFIG, "utf8")).mail.url, mail.url);
  assert.throws(() => validateConfig({ driftGraceHours: 72, driftIgnore: [], apps: [], pages: [], mail: { name: "x", url: "http://x" } }), /mail.*https url/);
});

/** Runs the script itself, with fetch replaced, and returns its exit code and output. */
function runScript(answer) {
  const dir = mkdtempSync(join(tmpdir(), "health-check-"));
  try {
    const configFile = join(dir, "hosts.json");
    writeFileSync(configFile, JSON.stringify({ driftGraceHours: 72, driftIgnore: [], apps: [], pages: [], mail }));
    const stub = `data:text/javascript,${encodeURIComponent(`globalThis.fetch = async () => new Response(${JSON.stringify(answer)});`)}`;
    const script = fileURLToPath(new URL("./health-check.mjs", import.meta.url));
    const env = { ...process.env, GITHUB_ACTIONS: "true", GITHUB_STEP_SUMMARY: "" };
    const run = spawnSync(process.execPath, ["--import", stub, script, "--config", configFile], { encoding: "utf8", env });
    return { code: run.status, out: run.stdout };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("the script exits non-zero on a refused key and only warns on an unknown one", () => {
  const refused = runScript("refused\n");
  assert.equal(refused.code, 1, refused.out);
  assert.match(refused.out, /^::error /m);
  const unknown = runScript("unknown\n");
  assert.equal(unknown.code, 0, unknown.out);
  assert.match(unknown.out, /^::warning /m);
  assert.equal(runScript("ok\n").code, 0);
});

test("workflow command text can't break out of its annotation", () => {
  assert.equal(escapeCommand("a\n::error::b%"), "a%0A::error::b%25");
});

test("the summary is a table with one row per result", () => {
  const md = summaryMarkdown(
    [
      { host: "a", check: "x", status: "pass", detail: "" },
      { host: "b", check: "y|z", status: "fail", detail: "boom" },
    ],
    now,
  );
  assert.match(md, /1 failed/);
  assert.match(md, /❌ \| b \| y\\\|z \| boom/);
});

#!/usr/bin/env node
// Checks every live host in scripts/live-hosts.json and fails loudly when one is unhealthy. Read-only: GET and HEAD
// requests to the hosts and GET requests to GitHub's public API, nothing else. Run by .github/workflows/live-health.yml
// on a schedule; anyone can run it by hand from the repository root:
//
//   node scripts/health-check.mjs [--config <file>]
//
// For each app it runs the same four checks as the apps' own smoke script (scripts/smoke.ts in app-template and each
// app, identical in all three on 2026-12-15), then compares the commit /healthz reports with the app repo's main
// branch (deploy drift). For each other page it checks the status and, for a redirect, where it points. Last, it reads
// whether Resend accepts the key the apps send email with.
// Exit 0 when nothing failed (warnings and skips allowed), 1 when a check failed, 2 on a bad config.
// GITHUB_TOKEN, if set, is sent to api.github.com only (for its higher rate limit) and is never printed.
// See docs/guards.md, "Live health check".

import { appendFileSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
export const DEFAULT_CONFIG = join(here, "live-hosts.json");
// Starts with "smoke-test/" so the apps don't count it as a page view (page-views.server.ts skips that prefix), and
// says "monitor" so the autoshed.app site Worker counts the tracked-link check as a bot click, not a human one.
export const USER_AGENT = "smoke-test/1.0 (autoshed-health-check monitor; +https://github.com/gebs2180/autonomy)";

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

/** Throws on a config the checks can't use, so a typo fails the run instead of silently checking less. */
export function validateConfig(config) {
  const problems = [];
  if (!Array.isArray(config.apps)) problems.push("apps must be a list");
  if (!Array.isArray(config.pages)) problems.push("pages must be a list");
  if (!Number.isFinite(config.driftGraceHours) || config.driftGraceHours < 0) {
    problems.push("driftGraceHours must be a number of hours");
  }
  if (!Array.isArray(config.driftIgnore) || !config.driftIgnore.every((p) => typeof p === "string" && p.length > 1)) {
    problems.push("driftIgnore must be a list of patterns");
  }
  for (const app of config.apps ?? []) {
    if (!app.name || !/^https:\/\//.test(app.url ?? "")) problems.push(`app ${app.name ?? "?"}: needs a name and an https url`);
    if (!/^[\w.-]+\/[\w.-]+$/.test(app.repo ?? "")) problems.push(`app ${app.name}: repo must be owner/name`);
    if (!app.branch) problems.push(`app ${app.name}: needs a branch`);
    if (!["fail", "warn", "off"].includes(app.drift)) problems.push(`app ${app.name}: drift must be fail, warn or off`);
  }
  for (const page of config.pages ?? []) {
    if (!page.name || !/^https:\/\//.test(page.url ?? "")) problems.push(`page ${page.name ?? "?"}: needs a name and an https url`);
    if (!["GET", "HEAD"].includes(page.method)) problems.push(`page ${page.name}: method must be GET or HEAD`);
    if (!Number.isInteger(page.status)) problems.push(`page ${page.name}: status must be a number`);
  }
  // Optional, so a run against another config needn't have it.
  if (config.mail !== undefined && (!config.mail?.name || !/^https:\/\//.test(config.mail?.url ?? ""))) {
    problems.push("mail: needs a name and an https url");
  }
  if (problems.length) throw new Error(`bad config: ${problems.join("; ")}`);
  return config;
}

/**
 * Fetches with retries for network errors and 5xx answers (cold starts, a deploy in progress), like the smoke script.
 * Returns the last response, or throws the last network error.
 */
async function fetchWithRetry(url, init, { fetch, attempts, delayMs }) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const response = await fetch(url, { ...init, redirect: "manual", signal: AbortSignal.timeout(15_000) });
      if (response.status < 500 || attempt === attempts) return response;
      await response.body?.cancel();
    } catch (error) {
      lastError = error;
      if (attempt === attempts) throw error;
    }
    await sleep(delayMs);
  }
  throw lastError;
}

function headerProblems(response) {
  const problems = [];
  const csp = response.headers.get("content-security-policy") ?? "";
  if (!csp.includes("frame-ancestors 'none'")) problems.push("CSP is missing frame-ancestors 'none'");
  if (response.headers.get("x-content-type-options") !== "nosniff") problems.push("X-Content-Type-Options is not nosniff");
  if (!response.headers.get("referrer-policy")) problems.push("Referrer-Policy is missing");
  if (!response.headers.get("strict-transport-security")) problems.push("Strict-Transport-Security is missing");
  return problems;
}

/** The smoke script's four checks, in its order. Each returns problems (empty when it passed) and an optional note. */
const SMOKE_CHECKS = [
  {
    name: "/healthz answers ok",
    path: "/healthz",
    check: async (response, state) => {
      const body = await response.json().catch(() => undefined);
      if (response.status !== 200) {
        // A 503 names the failing check, e.g. {"migrations":["0002_x.sql"]}.
        const checks = body?.checks ? ` (checks: ${JSON.stringify(body.checks)})` : "";
        return { problems: [`status ${response.status}, expected 200${checks}`] };
      }
      if (body?.status !== "ok") return { problems: [`status field is ${JSON.stringify(body?.status)}`] };
      state.commit = typeof body.commit === "string" ? body.commit : undefined;
      return { problems: [], note: `${body.environment ?? "?"}, commit ${body.commit ?? "?"}` };
    },
  },
  {
    name: "/ renders the home page with security headers",
    path: "/",
    check: async (response) => {
      await response.body?.cancel();
      if (response.status !== 200) return { problems: [`status ${response.status}, expected 200`] };
      const problems = headerProblems(response);
      if (!(response.headers.get("content-type") ?? "").startsWith("text/html")) problems.push("not text/html");
      const csp = response.headers.get("content-security-policy") ?? "";
      if (!/script-src [^;]*'nonce-/.test(csp)) problems.push("CSP script-src has no nonce");
      return { problems };
    },
  },
  {
    name: "/dashboard sends anonymous visitors to sign-in",
    path: "/dashboard",
    check: async (response) => {
      await response.body?.cancel();
      if (![302, 303].includes(response.status)) return { problems: [`status ${response.status}, expected a redirect`] };
      const location = response.headers.get("location") ?? "";
      if (!location.includes("/sign-in?redirectTo=%2Fdashboard")) return { problems: [`redirects to ${location}`] };
      return { problems: [] };
    },
  },
  {
    name: "GET /api/stripe/webhook is refused",
    path: "/api/stripe/webhook",
    check: async (response) => {
      await response.body?.cancel();
      return { problems: response.status === 405 ? [] : [`status ${response.status}, expected 405`] };
    },
  },
];

/** Runs the smoke checks against one app. Returns the results and the commit /healthz reported, if any. */
export async function checkApp(app, options) {
  const results = [];
  const state = {};
  for (const { name, path, check } of SMOKE_CHECKS) {
    const url = new URL(path, app.url);
    try {
      const response = await fetchWithRetry(url, { headers: { "User-Agent": USER_AGENT } }, options);
      const { problems, note } = await check(response, state);
      results.push({ host: app.name, check: name, status: problems.length ? "fail" : "pass", detail: problems.length ? problems.join("; ") : (note ?? "") });
    } catch (error) {
      results.push({ host: app.name, check: name, status: "fail", detail: `no answer: ${error.message}` });
    }
  }
  return { results, commit: state.commit };
}

/**
 * True when `file` matches one of the driftIgnore patterns: "dir/" (a folder and everything under it), "*.ext" (a
 * file name ending) or an exact path.
 */
export function matchesAny(file, patterns) {
  return patterns.some((pattern) => {
    if (pattern.endsWith("/")) return file.startsWith(pattern);
    if (pattern.startsWith("*")) return file.endsWith(pattern.slice(1));
    return file === pattern;
  });
}

/**
 * Compares the deployed commit with the app repo's branch through GitHub's public compare API.
 * - identical, or the branch is ahead only by files that never reach the Worker (driftIgnore): pass.
 * - the branch is ahead: pass while the oldest undeployed merge is younger than the grace period, then the app's
 *   drift mode (fail or warn). The age counts from the first commit on the branch after the deployed one.
 * - the deployed commit isn't on the branch (behind or diverged), or GitHub doesn't know it: the drift mode.
 * - GitHub can't answer (rate limit, outage): skip, so an API hiccup never pages anyone.
 */
export async function checkDrift(app, commit, { fetch, now, graceHours, token, ignore = [] }) {
  const base = { host: app.name, check: `deployed commit matches ${app.branch}` };
  if (app.drift === "off") return { ...base, status: "skip", detail: "drift check off for this host" };
  const miss = app.drift === "warn" ? "warn" : "fail";
  if (!commit || !/^[0-9a-f]{7,40}$/.test(commit)) {
    return { ...base, status: miss, detail: `/healthz reports no commit (${JSON.stringify(commit ?? null)})` };
  }
  const url = `https://api.github.com/repos/${app.repo}/compare/${commit}...${encodeURIComponent(app.branch)}`;
  const headers = { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": USER_AGENT };
  if (token) headers.Authorization = `Bearer ${token}`;
  let response;
  try {
    response = await fetch(url, { headers, signal: AbortSignal.timeout(15_000) });
  } catch (error) {
    return { ...base, status: "skip", detail: `GitHub API unreachable (${error.message}); drift not checked` };
  }
  if (response.status === 404) {
    await response.body?.cancel();
    return { ...base, status: miss, detail: `GitHub doesn't know commit ${commit} in ${app.repo}: deployed from an unpushed commit?` };
  }
  if (!response.ok) {
    await response.body?.cancel();
    return { ...base, status: "skip", detail: `GitHub API answered ${response.status}; drift not checked` };
  }
  const compare = await response.json();
  if (compare.status === "identical") return { ...base, status: "pass", detail: `${commit} is the tip of ${app.branch}` };
  if (compare.status !== "ahead") {
    return { ...base, status: miss, detail: `deployed commit ${commit} is not on ${app.branch} (${compare.status})` };
  }
  // A renamed file counts by both paths: moving app/x.ts to docs/ changes the Worker.
  const files = (compare.files ?? []).flatMap((f) => [f.filename, f.previous_filename].filter(Boolean));
  // The compare API lists at most 300 files; a longer list may hide a code change, so it counts as one.
  if (files.length > 0 && files.length < 300 && files.every((file) => matchesAny(file, ignore))) {
    return { ...base, status: "pass", detail: `${app.branch} is ${compare.ahead_by} commit(s) ahead of deployed ${commit}, docs and tests only` };
  }
  const commits = compare.commits ?? [];
  const next = commits.find((c) => c.parents?.[0]?.sha === compare.base_commit?.sha) ?? commits[0];
  const since = new Date(next?.commit?.committer?.date ?? now);
  const hours = Math.max(0, (now.getTime() - since.getTime()) / 3_600_000);
  const detail = `${app.branch} is ${compare.ahead_by} commit(s) ahead of deployed ${commit}, since ${since.toISOString()} (${Math.floor(hours)} h)`;
  if (hours <= graceHours) return { ...base, status: "pass", detail: `${detail}; within ${graceHours} h` };
  return { ...base, status: miss, detail: `${detail}: deploy it (docs/deploy.md in ${app.repo})` };
}

/** Checks one non-app page: its status and, when the config names one, its Location or Content-Type. */
export async function checkPage(page, options) {
  const base = { host: new URL(page.url).host, check: page.name };
  try {
    const response = await fetchWithRetry(page.url, { method: page.method, headers: { "User-Agent": USER_AGENT } }, options);
    await response.body?.cancel();
    const problems = [];
    if (response.status !== page.status) problems.push(`status ${response.status}, expected ${page.status}`);
    const location = response.headers.get("location");
    if (page.location !== undefined && location !== page.location) problems.push(`redirects to ${location ?? "nowhere"}, expected ${page.location}`);
    const contentType = response.headers.get("content-type") ?? "";
    if (page.contentType !== undefined && !contentType.startsWith(page.contentType)) problems.push(`content type ${contentType}, expected ${page.contentType}`);
    return { ...base, status: problems.length ? "fail" : "pass", detail: problems.length ? problems.join("; ") : `${response.status}${location ? ` to ${location}` : ""}` };
  } catch (error) {
    return { ...base, status: "fail", detail: `no answer: ${error.message}` };
  }
}

const MAIL_ANSWERS = {
  ok: { status: "pass", detail: "Resend accepts the key" },
  refused: {
    status: "fail",
    detail: "Resend refuses the key, so no app can send email: replace the key (workers/autoshed-mail/README.md)",
  },
  unknown: { status: "warn", detail: "no clear answer from Resend or the mail Worker; the key wasn't checked" },
};

/**
 * Checks the key the lab's apps send email with, through the site's status page. A refused key fails; "unknown" only
 * warns, so a Resend outage pages nobody. Any other answer fails: the page is ours, and without it nothing watches the key.
 */
export async function checkMail(mail, options) {
  const base = { host: new URL(mail.url).host, check: mail.name };
  try {
    const response = await fetchWithRetry(mail.url, { headers: { "User-Agent": USER_AGENT } }, options);
    const answer = (await response.text()).trim();
    if (response.status !== 200) return { ...base, status: "fail", detail: `status ${response.status}, expected 200` };
    if (!Object.hasOwn(MAIL_ANSWERS, answer)) return { ...base, status: "fail", detail: "the answer isn't ok, refused or unknown" };
    return { ...base, ...MAIL_ANSWERS[answer] };
  } catch (error) {
    return { ...base, status: "fail", detail: `no answer: ${error.message}` };
  }
}

export async function runAll(config, { fetch = globalThis.fetch, now = new Date(), token, attempts = 3, delayMs = 5000 } = {}) {
  const options = { fetch, attempts, delayMs };
  // Hosts in parallel (checks within an app stay in order), so a hanging host can't push the run past its timeout.
  const apps = config.apps.map(async (app) => {
    const { results: smoke, commit } = await checkApp(app, options);
    const drift =
      smoke[0].status === "pass"
        ? await checkDrift(app, commit, { fetch, now, graceHours: config.driftGraceHours, token, ignore: config.driftIgnore })
        : { host: app.name, check: `deployed commit matches ${app.branch}`, status: "skip", detail: "/healthz failed" };
    return [...smoke, drift];
  });
  const pages = config.pages.map((page) => checkPage(page, options));
  const mail = config.mail ? [checkMail(config.mail, options)] : [];
  return [...(await Promise.all(apps)).flat(), ...(await Promise.all([...pages, ...mail]))];
}

/** Escapes a value for a GitHub workflow command (::error::), so text from a response can't start a new command. */
export function escapeCommand(text) {
  return String(text).replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");
}

export function summaryMarkdown(results, startedAt) {
  const icon = { pass: "✅", warn: "⚠️", fail: "❌", skip: "⏭️" };
  const cell = (text) => String(text).replaceAll("|", "\\|").replaceAll("\n", " ");
  const failed = results.filter((r) => r.status === "fail").length;
  const lines = [
    `## Live health check: ${failed ? `${failed} failed` : "all healthy"}`,
    "",
    `Started ${startedAt.toISOString()}. Hosts are listed in \`scripts/live-hosts.json\`; what to do is in each app's \`docs/ops/runbook.md\`.`,
    "",
    "| | Host | Check | Detail |",
    "|---|---|---|---|",
    ...results.map((r) => `| ${icon[r.status]} | ${cell(r.host)} | ${cell(r.check)} | ${cell(r.detail)} |`),
    "",
  ];
  return lines.join("\n");
}

async function main() {
  const args = process.argv.slice(2);
  const configIndex = args.indexOf("--config");
  const configPath = configIndex >= 0 ? args[configIndex + 1] : DEFAULT_CONFIG;
  let config;
  try {
    config = validateConfig(JSON.parse(readFileSync(configPath, "utf8")));
  } catch (error) {
    console.error(`health-check: ${error.message}`);
    process.exit(2);
  }
  const startedAt = new Date();
  const results = await runAll(config, { now: startedAt, token: process.env.GITHUB_TOKEN || undefined });
  const inActions = process.env.GITHUB_ACTIONS === "true";
  for (const r of results) {
    console.log(`${r.status.toUpperCase().padEnd(4)}  ${r.host}  ${r.check}${r.detail ? ` — ${r.detail}` : ""}`);
    if (inActions && (r.status === "fail" || r.status === "warn")) {
      const level = r.status === "fail" ? "error" : "warning";
      console.log(`::${level} title=${escapeCommand(`${r.host}: ${r.check}`).replaceAll(",", "%2C").replaceAll(":", "%3A")}::${escapeCommand(r.detail)}`);
    }
  }
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summaryMarkdown(results, startedAt));
  const failed = results.filter((r) => r.status === "fail").length;
  console.log(failed ? `${failed} check(s) failed.` : "All checks passed.");
  process.exit(failed ? 1 : 0);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();

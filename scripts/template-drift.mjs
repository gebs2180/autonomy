#!/usr/bin/env node
// Template drift report: which files an app copy of gebs2180/app-template still shares with the template.
// Read-only. Compares the working trees on disk (whatever branch each folder has checked out).
// Usage: node scripts/template-drift.mjs [--json] [--config <file>] [--template <dir>] [<app dir> ...]
// See docs/guards.md.

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

function parseArgs(argv) {
  const args = { json: false, config: join(here, "template-drift.config.json"), template: null, apps: [] };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--json") args.json = true;
    else if (arg === "--config" || arg === "--template") {
      const value = argv[++i];
      if (!value) fail(`${arg} needs a value`);
      args[arg.slice(2)] = value;
    } else if (arg === "--help" || arg === "-h") {
      console.log("Usage: node scripts/template-drift.mjs [--json] [--config <file>] [--template <dir>] [<app dir> ...]");
      process.exit(0);
    } else if (arg.startsWith("--")) fail(`unknown option ${arg}`);
    else args.apps.push(arg);
  }
  return args;
}

function fail(message) {
  console.error(`template-drift: ${message}`);
  process.exit(2);
}

/** Glob to RegExp: `*` stays within one folder, `**` crosses folders, `?` is one character. */
export function globToRegExp(glob) {
  let out = "";
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === "*" && glob[i + 1] === "*") {
      if (glob[i + 2] === "/") {
        out += "(?:.*/)?";
        i += 2;
      } else {
        out += ".*";
        i += 1;
      }
    } else if (c === "*") out += "[^/]*";
    else if (c === "?") out += "[^/]";
    else out += c.replace(/[.+^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp(`^${out}$`);
}

function matcher(globs) {
  const res = (globs ?? []).map(globToRegExp);
  return (path) => res.some((re) => re.test(path));
}

function git(dir, args) {
  const result = spawnSync("git", ["-C", dir, ...args], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  if (result.status !== 0) return null;
  return result.stdout;
}

/**
 * Files git would see in the folder that exist on disk: tracked ones, plus untracked but not ignored ones when
 * `untracked` is set (for apps, whose new work may not be committed yet; never for the template).
 */
function listFiles(dir, { untracked }) {
  const extra = untracked ? ["--others", "--exclude-standard"] : [];
  const out = git(dir, ["ls-files", "-z", "--cached", ...extra]);
  if (out === null) fail(`${dir} is not a git working tree`);
  const files = new Set();
  for (const path of out.split("\0")) {
    if (!path) continue;
    const full = join(dir, path);
    if (existsSync(full) && statSync(full).isFile()) files.add(path);
  }
  return files;
}

function describeRef(dir) {
  const branch = git(dir, ["rev-parse", "--abbrev-ref", "HEAD"])?.trim() ?? "?";
  const commit = git(dir, ["rev-parse", "--short", "HEAD"])?.trim() ?? "?";
  const dirty = (git(dir, ["status", "--porcelain"]) ?? "").split("\n").filter(Boolean).length;
  return { branch, commit, uncommitted: dirty };
}

/** File content for comparing: text with LF line endings, JSON without the keys each app renames. */
function readComparable(dir, path, ignoreKeys) {
  const buf = readFileSync(join(dir, path));
  if (buf.includes(0)) return { binary: true, text: buf.toString("base64") };
  let text = buf.toString("utf8").replace(/\r\n/g, "\n");
  if (ignoreKeys?.length) {
    try {
      const data = JSON.parse(text);
      for (const key of ignoreKeys) delete data[key];
      text = `${JSON.stringify(data, null, 2)}\n`;
    } catch {
      // Not valid JSON: compare as text.
    }
  }
  return { binary: false, text };
}

/** Approximate size of a change: lines only in one side, counted as multisets (ignores moves). */
export function lineDelta(a, b) {
  const counts = new Map();
  for (const line of a.split("\n")) counts.set(line, (counts.get(line) ?? 0) + 1);
  let added = 0;
  for (const line of b.split("\n")) {
    const n = counts.get(line) ?? 0;
    if (n > 0) counts.set(line, n - 1);
    else added++;
  }
  let removed = 0;
  for (const n of counts.values()) removed += n;
  return { added, removed };
}

function compareApp(config, template, app) {
  const isShared = matcher(config.shared);
  const isExpected = matcher(config.expected);
  const isAppOnlyArea = matcher(config.appOnlyIn);
  const appFiles = listFiles(app.path, { untracked: true });
  const files = [];
  const expected = { same: 0, changed: 0, missing: 0 };

  for (const path of [...template.files].sort()) {
    const expectedChange = isExpected(path);
    if (!expectedChange && !isShared(path)) continue;
    const ignoreKeys = config.jsonIgnoreKeys?.[path];
    let status;
    let delta = null;
    if (!appFiles.has(path)) status = "missing";
    else {
      const a = readComparable(template.path, path, ignoreKeys);
      const b = readComparable(app.path, path, ignoreKeys);
      if (a.text === b.text) status = "same";
      else {
        status = "changed";
        if (!a.binary && !b.binary) delta = lineDelta(a.text, b.text);
      }
    }
    if (expectedChange) expected[status]++;
    else files.push({ path, status, ...(delta ?? {}) });
  }

  for (const path of [...appFiles].sort()) {
    if (template.files.has(path) || !isAppOnlyArea(path) || isExpected(path)) continue;
    const { binary, text } = readComparable(app.path, path);
    files.push({ path, status: "app-only", lines: binary ? null : text.split("\n").length - 1 });
  }

  const summary = { same: 0, changed: 0, missing: 0, "app-only": 0 };
  for (const f of files) summary[f.status]++;
  return { name: app.name, path: app.path, ref: describeRef(app.path), summary, expected, files };
}

/** Files changed, or added, in more than one app: the drifts most worth folding back into the template. */
function acrossApps(results, config) {
  const byPath = new Map();
  for (const r of results) {
    for (const f of r.files) {
      if (f.status !== "changed" && f.status !== "app-only") continue;
      const key = `${f.status}\0${f.path}`;
      if (!byPath.has(key)) byPath.set(key, { path: f.path, status: f.status, apps: [] });
      byPath.get(key).apps.push(r);
    }
  }
  const out = [];
  for (const entry of byPath.values()) {
    if (entry.apps.length < 2) continue;
    const ignoreKeys = config.jsonIgnoreKeys?.[entry.path];
    const texts = entry.apps.map((r) => readComparable(r.path, entry.path, ignoreKeys).text);
    out.push({
      path: entry.path,
      status: entry.status,
      apps: entry.apps.map((r) => r.name),
      identical: texts.every((t) => t === texts[0]),
    });
  }
  return out.sort((a, b) => a.path.localeCompare(b.path));
}

function unclassified(config, template) {
  const isShared = matcher(config.shared);
  const isExpected = matcher(config.expected);
  return [...template.files].filter((p) => !isShared(p) && !isExpected(p)).sort();
}

function size(f) {
  return f.status === "app-only" ? (f.lines ?? 0) : (f.added ?? 0) + (f.removed ?? 0);
}

function printText(report) {
  const { template } = report;
  const lines = [];
  lines.push(`Template drift report`);
  lines.push(`Template: ${template.path} (${template.ref.branch} @ ${template.ref.commit})`);
  for (const r of report.apps) {
    const dirty = r.ref.uncommitted ? `, ${r.ref.uncommitted} uncommitted` : "";
    lines.push("");
    lines.push(`== ${r.name}: ${r.path} (${r.ref.branch} @ ${r.ref.commit}${dirty})`);
    const s = r.summary;
    lines.push(
      `   shared files: ${s.same} same, ${s.changed} changed, ${s.missing} missing; ${s["app-only"]} app-only`,
    );
    const e = r.expected;
    lines.push(`   expected to differ (not listed): ${e.changed} changed, ${e.same} same, ${e.missing} missing`);
    for (const status of ["changed", "missing", "app-only"]) {
      const files = r.files.filter((f) => f.status === status).sort((a, b) => size(b) - size(a));
      if (!files.length) continue;
      lines.push(`   ${status}:`);
      for (const f of files) {
        let detail = "";
        if (status === "changed") detail = f.added === undefined ? "binary" : `+${f.added} -${f.removed}`;
        if (status === "app-only") detail = f.lines === null ? "binary" : `${f.lines} lines`;
        lines.push(`     ${f.path.padEnd(48)} ${detail}`);
      }
    }
  }
  if (report.apps.length > 1) {
    lines.push("");
    lines.push("== In more than one app (candidates for the template)");
    if (!report.across.length) lines.push("   none");
    for (const a of report.across) {
      const how = a.identical ? "identical" : "different";
      lines.push(`   ${a.path.padEnd(48)} ${a.status}, ${how}: ${a.apps.join(", ")}`);
    }
  }
  if (report.unclassified.length) {
    lines.push("");
    lines.push("== Template files in neither 'shared' nor 'expected' (add them to the config)");
    for (const p of report.unclassified) lines.push(`   ${p}`);
  }
  console.log(lines.join("\n"));
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const config = JSON.parse(readFileSync(args.config, "utf8"));
  const templatePath = resolve(args.template ?? config.template);
  const apps = args.apps.length
    ? args.apps.map((p) => ({ name: basename(resolve(p)), path: resolve(p) }))
    : (config.apps ?? []).map((a) => ({ name: a.name, path: resolve(a.path) }));
  if (!apps.length) fail("no app folders given");

  const template = { path: templatePath, ref: describeRef(templatePath), files: listFiles(templatePath, { untracked: false }) };
  const results = apps.map((app) => compareApp(config, template, app));
  const report = {
    template: { path: template.path, ref: template.ref },
    apps: results,
    across: acrossApps(results, config),
    unclassified: unclassified(config, template),
  };
  if (args.json) console.log(JSON.stringify(report, null, 2));
  else printText(report);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();

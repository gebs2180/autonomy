#!/usr/bin/env node
// Critic calibration: compares a critic run's scores with Zach's hand scores on the calibration briefs (every brief
// whose Critic section says "Hand-scored by Zach"). Run it before and after any change to agents/scout.md or
// agents/critic.md. Never writes into briefs/.
// Usage:
//   node scripts/critic-calibration.mjs prepare --out <dir>
//       Copies the calibration briefs to <dir> with their Critic sections reset to the template, as the batch for a
//       calibration run of the critic (on a scratch branch that is never merged).
//   node scripts/critic-calibration.mjs compare --run <dir | git ref> [--spend <usd>] [--label <text>]
//       Reads the critic's scores from that run's copies (a folder, or briefs/ at a git ref such as the run's branch)
//       and prints the comparison and a row for the Calibration table in agents/critic.md.
// Exit 0 when it prints a report, 2 on a usage or read error. See docs/guards.md.

import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

import { parseCritic, parseFrontMatter, parseSections, templateSections } from "./check-briefs.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
export const DIMENSIONS = ["evidence", "wtp", "ease", "risk"];
const LABELS = { evidence: "evidence", wtp: "willingness to pay", ease: "ease", risk: "risk" };

/** The trimmed text of a brief's Critic section, or null if it has none. */
export const criticText = (text) => {
  const s = parseSections(parseFrontMatter(text).body).find((x) => x.title === "Critic");
  return s ? s.lines.join("\n").trim() : null;
};

/** The calibration set: { name → Zach's parsed Critic section } for briefs hand-scored by Zach. */
export function calibrationSet(briefs) {
  const set = {};
  for (const [name, text] of Object.entries(briefs)) {
    const c = parseCritic(criticText(text));
    if (!c || c.by !== "zach") continue;
    if (c.problems.length) console.error(`critic-calibration: left out ${name}: ${c.problems.join("; ")}`);
    else set[name] = c;
  }
  return set;
}

/** The brief with its Critic section body replaced by the template's. */
export function resetCritic(text, templateCritic) {
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  const start = lines.findIndex((l) => /^## Critic\s*$/.test(l));
  // Never hand back the brief unchanged: it would carry Zach's scores into the critic's batch.
  if (start < 0) throw new Error("no '## Critic' section to reset");
  let end = lines.findIndex((l, i) => i > start && /^## /.test(l));
  if (end < 0) end = lines.length;
  return [...lines.slice(0, start + 1), "", templateCritic, "", ...lines.slice(end)].join("\n");
}

/**
 * Compares Zach's scores with the critic's. `zach` and `critic` map brief name → parsed Critic section (critic
 * entries may be missing or null when the run skipped a brief). Returns per-brief rows and the summary.
 */
export function compare(zach, critic) {
  const rows = [];
  const diffs = Object.fromEntries(DIMENSIONS.map((d) => [d, []]));
  let verdictsAgree = 0;
  let scored = 0;
  for (const name of Object.keys(zach).sort()) {
    const z = zach[name];
    const c = critic[name] ?? null;
    if (!c) {
      rows.push({ name, zach: z, critic: null });
      continue;
    }
    scored++;
    for (const d of DIMENSIONS) {
      if (z[d] !== null && c[d] !== null) diffs[d].push(c[d] - z[d]);
    }
    if (z.verdict === c.verdict) verdictsAgree++;
    rows.push({ name, zach: z, critic: c });
  }
  const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
  const summary = {
    briefs: Object.keys(zach).length,
    scored,
    verdictsAgree,
    // Mean signed difference (critic − Zach): positive means the critic scores higher, i.e. softer.
    bias: Object.fromEntries(DIMENSIONS.map((d) => [d, mean(diffs[d])])),
    meanAbs: Object.fromEntries(DIMENSIONS.map((d) => [d, mean(diffs[d].map(Math.abs))])),
    // Pairs of briefs ordered the same way by evidence + willingness to pay (the critic's ranking key), ties ignored.
    pairs: orderAgreement(rows.filter((r) => r.critic)),
  };
  return { rows, summary };
}

function orderAgreement(rows) {
  // compare() passes only cleanly parsed critic sections, but guard anyway: a missing score must not count as a
  // disagreement.
  const key = (s) => (s.evidence ?? NaN) + (s.wtp ?? NaN);
  let same = 0;
  let total = 0;
  for (let i = 0; i < rows.length; i++) {
    for (let j = i + 1; j < rows.length; j++) {
      const z = Math.sign(key(rows[i].zach) - key(rows[j].zach));
      const c = Math.sign(key(rows[i].critic) - key(rows[j].critic));
      if (z === 0 || c === 0 || Number.isNaN(z) || Number.isNaN(c)) continue;
      total++;
      if (z === c) same++;
    }
  }
  return { same, total };
}

const fmt = (s) => (s ? `${DIMENSIONS.map((d) => s[d] ?? "?").join(" / ")}, ${s.verdict ?? "?"}` : "not scored");
const signed = (x) => (x === null ? "n/a" : `${x > 0 ? "+" : ""}${x.toFixed(2)}`);

export function report({ rows, summary }, { spend = null, label = "" } = {}) {
  const out = [];
  out.push(`Critic calibration${label ? `: ${label}` : ""}`);
  out.push(`Scores are evidence / willingness to pay / ease / risk, then the verdict.`);
  out.push("");
  out.push("| Brief | Zach | Critic |");
  out.push("|---|---|---|");
  for (const r of rows) out.push(`| ${r.name} | ${fmt(r.zach)} | ${fmt(r.critic)} |`);
  out.push("");
  out.push(`Briefs scored: ${summary.scored} of ${summary.briefs}. Verdicts that match Zach's: ${summary.verdictsAgree}`
    + ` of ${summary.scored}.`);
  out.push(`Order by evidence + willingness to pay, pairs in the same order: ${summary.pairs.same} of `
    + `${summary.pairs.total} (ties left out).`);
  out.push("Mean difference, critic minus Zach (positive = the critic is softer); mean absolute difference:");
  for (const d of DIMENSIONS) {
    const m = summary.meanAbs[d];
    out.push(`  ${LABELS[d]}: ${signed(summary.bias[d])}; ${m === null ? "n/a" : m.toFixed(2)}`);
  }
  if (spend !== null) out.push(`Run spend: $${spend}.`);
  if (summary.briefs < 10) {
    out.push(`With ${summary.briefs} briefs, a difference of about one point is noise. Read it as a direction only.`);
  }
  const bias = DIMENSIONS.map((d) => signed(summary.bias[d])).join(" / ");
  out.push("");
  out.push("Row for the Calibration table in agents/critic.md:");
  const now = new Date();
  const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
  out.push(`| ${today} | ${(label || "(what changed)").replace(/\|/g, "\\|")} | ${summary.verdictsAgree} of `
    + `${summary.scored} | ${summary.pairs.same} of ${summary.pairs.total} | ${bias} | `
    + `${spend === null ? "not given" : `$${spend}`} |`);
  return out.join("\n");
}

// ---- I/O ----------------------------------------------------------------------------------------------------------

function readBriefsDir(dir) {
  if (!existsSync(dir)) throw new Error(`no such folder: ${dir}`);
  return Object.fromEntries(readdirSync(dir).filter((f) => f.endsWith(".md"))
    .map((f) => [f.slice(0, -3), readFileSync(join(dir, f), "utf8")]));
}

function gitShow(ref, path) {
  const r = spawnSync("git", ["show", `${ref}:${path}`], { cwd: root, encoding: "utf8" });
  if (r.error) throw new Error(`could not run git: ${r.error.message}`);
  return r.status === 0 ? r.stdout : null;
}

function readRun(run, names) {
  const dir = resolve(process.cwd(), run);
  if (existsSync(dir)) return readBriefsDir(dir);
  const out = {};
  for (const name of names) {
    const text = gitShow(run, `briefs/${name}.md`);
    if (text !== null) out[name] = text;
  }
  if (!Object.keys(out).length) throw new Error(`'${run}' is neither a folder nor a git ref with the calibration briefs`);
  return out;
}

function usage(message) {
  if (message) console.error(`critic-calibration: ${message}`);
  console.error("Usage: node scripts/critic-calibration.mjs prepare --out <dir>\n"
    + "       node scripts/critic-calibration.mjs compare --run <dir | git ref> [--spend <usd>] [--label <text>]");
  process.exit(2);
}

function main() {
  const [command, ...rest] = process.argv.slice(2);
  const opts = {};
  for (let i = 0; i < rest.length; i++) {
    const m = /^--(out|run|spend|label)$/.exec(rest[i]);
    if (!m) usage(`unknown argument ${rest[i]}`);
    if (rest[i + 1] === undefined) usage(`${rest[i]} needs a value`);
    opts[m[1]] = rest[++i];
  }
  try {
    const briefs = readBriefsDir(join(root, "briefs"));
    const zach = calibrationSet(briefs);
    if (!Object.keys(zach).length) throw new Error("no brief in briefs/ is hand-scored by Zach");
    if (command === "prepare") {
      if (!opts.out) usage("prepare needs --out <dir>");
      const out = resolve(process.cwd(), opts.out);
      const fold = (p) => (process.platform === "win32" ? p.toLowerCase() : p);
      const briefsDir = fold(join(root, "briefs"));
      if (fold(out) === briefsDir || fold(out).startsWith(briefsDir + sep)) {
        usage("--out must be outside briefs/: the hand scores would be lost");
      }
      const template = templateSections(readFileSync(join(root, "docs", "scout-brief.md"), "utf8"));
      mkdirSync(out, { recursive: true });
      for (const name of Object.keys(zach).sort()) {
        writeFileSync(join(out, `${name}.md`), resetCritic(briefs[name], template.Critic));
        console.log(`${name}.md`);
      }
      console.log(`${Object.keys(zach).length} calibration brief(s) written to ${out}, Critic sections empty.`);
    } else if (command === "compare") {
      if (!opts.run) usage("compare needs --run <dir | git ref>");
      if (opts.spend !== undefined && !/^\d+(\.\d+)?$/.test(opts.spend)) usage("--spend is a number of dollars");
      const run = readRun(opts.run, Object.keys(zach));
      const critic = {};
      for (const name of Object.keys(zach)) {
        const c = run[name] ? parseCritic(criticText(run[name])) : null;
        if (c?.problems.length) console.error(`critic-calibration: ${name} counted as not scored: ${c.problems.join("; ")}`);
        critic[name] = c && c.by !== "zach" && !c.problems.length ? c : null;
      }
      console.log(report(compare(zach, critic), { spend: opts.spend ?? null, label: opts.label ?? "" }));
    } else usage(command ? `unknown command ${command}` : "");
  } catch (error) {
    console.error(`critic-calibration: ${error.message}`);
    process.exit(2);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();

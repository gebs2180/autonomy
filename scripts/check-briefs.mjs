#!/usr/bin/env node
// Completion check for briefs: the parts of docs/scout-brief.md a script can check. Read-only.
// Exit 0 when every brief passes, 1 with a list of problems, 2 on a usage or git error.
// Usage:
//   node scripts/check-briefs.mjs [<brief> ...]                     every brief in briefs/ when none is given
//   node scripts/check-briefs.mjs --role scout|critic --base <ref>  also checks what a scout or critic run changed
// See docs/guards.md.

import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { findHiddenContent } from "./agent-text.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");

export const STATUSES = ["new", "shortlisted", "testing", "passed", "dropped"];
export const SECTIONS = [
  "Problem", "Evidence", "Who pays", "What exists today", "Smallest test", "Prediction", "Flags", "Critic", "Results",
];
// Revenue potential and the New entrants block became required on 2026-12-07 (docs/decisions.md). Older briefs
// predate them and are not held to them.
export const NEW_BLOCKS_FROM = "2026-12-07";
export const SHARES = { Minimal: 0.5, Medium: 2, High: 5 };

const normalize = (text) => text.replace(/\r\n?/g, "\n").split("\n").map((l) => l.trimEnd()).join("\n").trimEnd();

/** Splits a brief into front matter (key → value) and body. */
export function parseFrontMatter(text) {
  const t = normalize(text);
  const m = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(t);
  if (!m) return { fields: null, body: t };
  const fields = {};
  for (const line of m[1].split("\n")) {
    const kv = /^([A-Za-z_]+):\s*(.*?)\s*(?:#.*)?$/.exec(line);
    if (kv) fields[kv[1]] = kv[2];
  }
  return { fields, body: t.slice(m[0].length) };
}

/** The body's `## ` sections, in order, ignoring headings inside code fences. */
export function parseSections(body) {
  const sections = [];
  let current = { title: null, lines: [] };
  let fence = false;
  for (const line of body.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    const h = !fence && /^## (.+)$/.exec(line);
    if (h) {
      sections.push(current);
      current = { title: h[1].trim(), lines: [] };
    } else current.lines.push(line);
  }
  sections.push(current);
  return sections;
}

const sectionText = (sections, title) => {
  const s = sections.find((x) => x.title === title);
  return s ? s.lines.join("\n").trim() : null;
};

/** The text with the named sections' bodies emptied (headings kept), or removed entirely when `drop` is set. */
export function withoutSections(text, titles, { drop = false } = {}) {
  const { body } = parseFrontMatter(text);
  const head = normalize(text).slice(0, normalize(text).length - body.length);
  const parts = parseSections(body)
    .filter((s) => !(drop && titles.includes(s.title)))
    .map((s) => {
      if (s.title === null) return s.lines.join("\n");
      const lines = titles.includes(s.title) ? [] : s.lines;
      return [`## ${s.title}`, ...lines].join("\n");
    });
  return normalize(head + parts.join("\n"));
}

const num = (s) => {
  const m = /-?\d[\d,]*(?:\.\d+)?/.exec(s ?? "");
  return m ? Number(m[0].replace(/,/g, "")) : null;
};

/** Table rows (as cell arrays) in a block of text, without the header and separator rows. */
export function tableRows(text) {
  const rows = [];
  let seenHeader = false;
  for (const line of text.split("\n")) {
    if (!line.trim().startsWith("|")) {
      seenHeader = false;
      continue;
    }
    const cells = line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
    if (cells.every((c) => /^:?-+:?$/.test(c))) continue;
    if (!seenHeader) {
      seenHeader = true;
      continue;
    }
    rows.push(cells);
  }
  return rows;
}

function checkEvidence(text, problems) {
  if (text === null) return;
  const rows = tableRows(text);
  if (rows.length < 3) problems.push(`Evidence: ${rows.length} source row(s) in the table; at least 3 are required`);
  rows.forEach((cells, i) => {
    if (!/https?:\/\//.test(cells[0] ?? "")) problems.push(`Evidence row ${i + 1}: no URL in the Source column`);
    if (!/\d{4}-\d{2}-\d{2}|date not shown/i.test(cells[1] ?? "")) {
      problems.push(`Evidence row ${i + 1}: Date column needs YYYY-MM-DD or "date not shown"`);
    }
  });
}

/** Checks the Revenue potential arithmetic. Returns quietly when the table is left empty ("no count found"). */
export function checkRevenue(text, problems) {
  const rows = tableRows(text).filter((r) => r[0] in SHARES);
  const filled = rows.filter((r) => r.slice(2).some((c) => c !== ""));
  if (!filled.length) {
    if (!/no count found/i.test(text)) {
      problems.push('Revenue potential: the table is empty but the section doesn\'t say "no count found"');
    }
    return;
  }
  const appLine = /\*\*App buyers:\*\*(.*)/.exec(text)?.[1] ?? "";
  const expr = /([\d,]+(?:\.\d+)?)\s*[×x*]\s*([\d.]+)\s*%\s*=\s*([\d,]+(?:\.\d+)?)/.exec(appLine);
  let appBuyers = expr ? num(expr[3]) : num(appLine);
  if (expr) {
    const product = (num(expr[1]) * Number(expr[2])) / 100;
    if (Math.abs(product - appBuyers) > 1) {
      problems.push(`Revenue potential: App buyers ${expr[1]} × ${expr[2]}% is ${+product.toFixed(2)}, not ${expr[3]}`);
    }
  }
  if (appBuyers === null) {
    problems.push("Revenue potential: no number on the **App buyers:** line");
    return;
  }
  const priceLine = /\*\*Price:\*\*(.*)/.exec(text)?.[1] ?? "";
  // The format asks for this app's monthly price; a one-time price is divided by 12 "and says so".
  const monthly = /\$(\d[\d,]*(?:\.\d+)?)\s*(?:a|per|\/)\s*(?:month|mo\b)/i.exec(priceLine);
  const price = monthly ? num(monthly[1]) : null;
  if (price === null) {
    problems.push('Revenue potential: the **Price:** line needs a monthly amount, written "$N a month"');
    return;
  }
  for (const [label, share] of Object.entries(SHARES)) {
    const r = rows.find((x) => x[0] === label);
    if (!r) {
      problems.push(`Revenue potential: no ${label} row`);
      continue;
    }
    const [, shareCell, customersCell, monthCell, yearCell] = r;
    if (num(shareCell) !== share) problems.push(`Revenue potential ${label}: share must be ${share}%, not ${shareCell}`);
    const customers = Math.floor((appBuyers * share) / 100 + 1e-9);
    if (num(customersCell) !== customers) {
      problems.push(`Revenue potential ${label}: ${share}% of ${appBuyers} rounded down is ${customers} customers, `
        + `not ${customersCell}`);
    }
    const month = customers * price;
    const monthGiven = num(monthCell);
    if (monthGiven === null || Math.abs(monthGiven - month) > 1) {
      problems.push(`Revenue potential ${label}: ${customers} × $${price} is $${+month.toFixed(2)} a month, `
        + `not ${monthCell || "(empty)"}`);
    }
    const yearGiven = num(yearCell);
    const yearOk = yearGiven !== null
      && (Math.abs(yearGiven - month * 12) <= 1 || (monthGiven !== null && Math.abs(yearGiven - monthGiven * 12) <= 1));
    if (!yearOk) {
      problems.push(`Revenue potential ${label}: 12 × the monthly revenue is $${+(month * 12).toFixed(2)}, `
        + `not ${yearCell || "(empty)"}`);
    }
  }
}

function checkNewEntrants(body, problems) {
  const start = body.search(/^\*\*New entrants/m);
  if (start < 0) {
    problems.push("New entrants: the required **New entrants** block is missing");
    return;
  }
  const rest = body.slice(start);
  const end = rest.slice(1).search(/^(## |\*\*[A-Z])/m);
  const block = end < 0 ? rest : rest.slice(0, end + 1);
  if (!/\*\*Count:\*\*\s*\S/.test(block)) problems.push("New entrants: no **Count:** line");
  if (!/\*\*Searched:\*\*\s*\S/.test(block)) problems.push("New entrants: no **Searched:** line listing where");
}

/**
 * Reads a Critic section. Returns null when it holds no score (empty, the template's text, or a note), else the
 * scores, rank, verdict, who scored, and any format problems.
 */
export function parseCritic(text) {
  if (!text) return null;
  const score = /^- \*\*Score:\*\*(.*)$/m.exec(text)?.[1];
  if (!score || /1–10 for each|1-10 for each/.test(score)) return null;
  const problems = [];
  const read = (name, re) => {
    const m = re.exec(score);
    if (!m) {
      problems.push(`Critic: no ${name} score`);
      return null;
    }
    const v = Number(m[1]);
    if (!Number.isInteger(v) || v < 1 || v > 10) problems.push(`Critic: ${name} must be a whole number from 1 to 10`);
    return v;
  };
  const scores = {
    evidence: read("evidence", /evidence\s+(\d+(?:\.\d+)?)/i),
    wtp: read("willingness to pay", /willingness to pay\s+(\d+(?:\.\d+)?)/i),
    ease: read("ease", /ease[a-z ]*?\s(\d+(?:\.\d+)?)/i),
    risk: read("risk", /risk\s+(\d+(?:\.\d+)?)/i),
  };
  const rank = /^- \*\*Rank:\*\*\s*(\d+) of (\d+)/m.exec(text);
  if (!rank) problems.push('Critic: no **Rank:** line in the form "n of N"');
  else if (Number(rank[1]) < 1 || Number(rank[1]) > Number(rank[2])) problems.push(`Critic: rank ${rank[1]} of ${rank[2]}`);
  const verdict = /^- \*\*Verdict:\*\*\s*(test|hold|drop)\b/im.exec(text)?.[1]?.toLowerCase() ?? null;
  if (!verdict) problems.push("Critic: **Verdict:** must start with test, hold or drop");
  const by = /Hand-scored by Zach/.test(text) ? "zach" : /Scored by the critic agent/.test(text) ? "critic" : "unknown";
  return { ...scores, rank: rank ? Number(rank[1]) : null, of: rank ? Number(rank[2]) : null, verdict, by, problems };
}

/** Checks one brief's content. `file` is its path, used for the id. Returns a list of problems. */
export function checkBrief(file, text) {
  const problems = [];
  const name = basename(file, ".md");
  const { fields, body } = parseFrontMatter(text);
  if (!fields) return ["no front matter (the --- block at the top)"];
  for (const key of ["id", "scout", "niche", "status", "filed"]) {
    if (!fields[key]) problems.push(`front matter: no ${key}`);
  }
  if (!/^\d{4}-\d{2}-\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) {
    problems.push("file name must be YYYY-MM-DD-<slug>.md, lower case");
  }
  if (fields.id && fields.id !== name) problems.push(`front matter: id '${fields.id}' doesn't match the file name`);
  if (fields.status && !STATUSES.includes(fields.status)) {
    problems.push(`front matter: status '${fields.status}' isn't one of ${STATUSES.join(", ")}`);
  }
  if (fields.filed && !/^\d{4}-\d{2}-\d{2}$/.test(fields.filed)) problems.push("front matter: filed must be YYYY-MM-DD");
  else if (fields.filed && fields.filed !== name.slice(0, 10)) {
    problems.push(`front matter: filed ${fields.filed} doesn't match the file name's date ${name.slice(0, 10)}`);
  }
  if (!/^# \S/m.test(body)) problems.push("no title line (# who has the problem, and what it is)");

  const sections = parseSections(body);
  const strict = (fields.filed ?? "") >= NEW_BLOCKS_FROM;
  const required = strict ? [...SECTIONS.slice(0, 3), "Revenue potential", ...SECTIONS.slice(3)] : SECTIONS;
  const titles = sections.map((s) => s.title);
  for (const title of required) {
    if (!titles.includes(title)) problems.push(`no '## ${title}' section`);
  }
  checkEvidence(sectionText(sections, "Evidence"), problems);
  const revenue = sectionText(sections, "Revenue potential");
  if (revenue !== null) checkRevenue(revenue, problems);
  if (strict) checkNewEntrants(body, problems);
  const critic = parseCritic(sectionText(sections, "Critic"));
  if (critic) problems.push(...critic.problems);
  // Hidden or disguised content (HTML comments, invisible characters, misleading links): agents/README.md, "Agent
  // output is untrusted".
  problems.push(...findHiddenContent(text));
  return problems;
}

// ---- A critic run's batch: ranks and verdict bars (agents/critic.md, "Rank" and "Verdict") --------------------

/**
 * The critic's ranking order as a comparator: negative when `a` ranks before `b`, 0 when the rules leave them level
 * (the critic then breaks the tie by which is cheaper to test, a judgment no script checks). Risk 3 or lower goes
 * last; then evidence + willingness to pay, higher first; then ease; then risk.
 */
export function rankOrder(a, b) {
  const last = (s) => (s.risk <= 3 ? 1 : 0);
  return last(a) - last(b)
    || (b.evidence + b.wtp) - (a.evidence + a.wtp)
    || b.ease - a.ease
    || b.risk - a.risk;
}

/** How many ranks count as the top third of a batch of `n`: at least one. */
export const topThird = (n) => Math.max(1, Math.floor(n / 3));

/**
 * Checks one critic run's batch. `entries` is [{ path, critic }] for every brief the run scored, each `critic` a
 * parsed Critic section (from parseCritic, possibly with format problems). Returns { path → problems[] }. Only the arithmetic is checked: the "one more search"
 * note and the other drop reasons (duplicate, missed filter, failed spot-checks) are the critic's judgment.
 */
export function checkCriticBatch(entries) {
  const out = {};
  const add = (path, p) => (out[path] ??= []).push(p);
  const n = entries.length;
  const name = (e) => basename(e.path, ".md");
  const byRank = new Map();
  for (const e of entries) {
    const { rank, of } = e.critic;
    if (rank === null) continue; // a missing rank line is already a format problem
    if (of !== n) add(e.path, `rank says "of ${of}", but this run scored ${n} brief(s)`);
    if (byRank.has(rank)) add(e.path, `rank ${rank} is also given to ${name(byRank.get(rank))}`);
    else byRank.set(rank, e);
  }
  // A brief whose scores didn't parse cleanly counts toward N (the critic ranked it) but is left out of the order and
  // bar checks; its format problems are reported on their own.
  const clean = entries.filter((e) => !e.critic.problems?.length);
  for (const a of clean) {
    for (const b of clean) {
      if (a !== b && a.critic.rank < b.critic.rank && rankOrder(a.critic, b.critic) > 0) {
        add(a.path, `ranked ${a.critic.rank}, above ${name(b)} (${b.critic.rank}), but the ranking rules put it below`);
      }
    }
  }
  const top = topThird(n);
  for (const e of clean) {
    const s = e.critic;
    if (s.verdict === "test") {
      const missed = [
        s.evidence < 4 && "evidence at least 4",
        s.wtp < 3 && "willingness to pay at least 3",
        s.evidence + s.wtp < 8 && "evidence + willingness to pay at least 8",
        s.risk < 5 && "risk at least 5",
        s.rank > top && `ranked in the top third (rank ${top} or better of ${n})`,
      ].filter(Boolean);
      if (missed.length) add(e.path, `verdict test, but it misses the bar: ${missed.join("; ")}`);
    }
    if ((s.risk <= 3 || s.evidence <= 3) && s.verdict !== "drop") {
      add(e.path, `verdict ${s.verdict}, but risk or evidence is 3 or lower, which means drop`);
    }
  }
  return out;
}

// ---- What a scout or critic run changed ------------------------------------------------------------------------

function git(args) {
  const r = spawnSync("git", args, { cwd: root, encoding: "utf8" });
  if (r.error) throw new Error(`could not run git: ${r.error.message}`);
  if (r.status !== 0) throw new Error(`git ${args.join(" ")}: ${(r.stderr || r.stdout).trim()}`);
  return r.stdout;
}

/** The brief template's Critic and Results section bodies, from docs/scout-brief.md. */
export function templateSections(formatDoc) {
  const m = /```markdown\n([\s\S]*?)\n```\s*$/m.exec(normalize(formatDoc));
  if (!m) throw new Error("docs/scout-brief.md: no ```markdown template block");
  const sections = parseSections(parseFrontMatter(m[1]).body);
  return { Critic: sectionText(sections, "Critic"), Results: sectionText(sections, "Results") };
}

/**
 * Checks a run's changes against its role's limits. `changes` is [{ status: "A"|"M"|"D", path, before, after }],
 * paths relative to the repo with forward slashes. Returns { path → problems[] }.
 */
export function checkRunChanges(role, changes, template) {
  const out = {};
  const add = (path, p) => (out[path] ??= []).push(p);
  for (const c of changes) {
    if (!/^briefs\/[^/]+\.md$/.test(c.path)) {
      add(c.path, `a ${role} run changes only files in briefs/`);
      continue;
    }
    if (c.status === "D") {
      add(c.path, `a ${role} run never deletes a brief`);
      continue;
    }
    if (role === "scout") {
      if (c.status === "A") {
        const { fields, body } = parseFrontMatter(c.after);
        if (fields?.status !== "new") add(c.path, "a new brief's status must be new");
        if (!/^scout, run \S+/.test(fields?.scout ?? "")) add(c.path, "front matter scout must be 'scout, run <run id>'");
        const sections = parseSections(body);
        for (const title of ["Critic", "Results"]) {
          if (sectionText(sections, title) !== template[title]) {
            add(c.path, `the ${title} section must be left exactly as the template has it`);
          }
        }
      } else if (withoutSections(c.before, ["More evidence"], { drop: true })
        !== withoutSections(c.after, ["More evidence"], { drop: true })) {
        add(c.path, "a scout may only add a '## More evidence' section to an existing brief");
      }
    } else {
      if (c.status === "A") {
        add(c.path, "a critic run never adds a brief");
        continue;
      }
      if (withoutSections(c.before, ["Critic"]) !== withoutSections(c.after, ["Critic"])) {
        add(c.path, "a critic run changes only the Critic section");
      }
      const before = parseCritic(sectionText(parseSections(parseFrontMatter(c.before).body), "Critic"));
      if (before) add(c.path, "the Critic section was already filled in: the critic skips it");
      const afterText = sectionText(parseSections(parseFrontMatter(c.after).body), "Critic");
      const after = parseCritic(afterText);
      if (!after) add(c.path, "the Critic section has no score");
      if (!/Scored by the critic agent, run \S+/.test(afterText ?? "")) {
        add(c.path, "the Critic section needs the line 'Scored by the critic agent, run <run id>, <date>.'");
      }
    }
  }
  return out;
}

function runChanges(base) {
  const changes = [];
  const seen = new Set();
  // -z: NUL-separated and unquoted, so paths with non-ASCII characters come through as they are.
  const fields = git(["diff", "--name-status", "--no-renames", "-z", base, "--"]).split("\0");
  for (let i = 0; i + 1 < fields.length; i += 2) {
    const status = fields[i];
    const path = fields[i + 1];
    seen.add(path);
    changes.push({
      status: status[0],
      path,
      before: status[0] === "A" ? "" : git(["show", `${base}:${path}`]),
      after: status[0] === "D" ? "" : readFileSync(join(root, path), "utf8"),
    });
  }
  for (const path of git(["ls-files", "--others", "--exclude-standard", "-z"]).split("\0").filter(Boolean)) {
    if (!seen.has(path)) changes.push({ status: "A", path, before: "", after: readFileSync(join(root, path), "utf8") });
  }
  return changes;
}

function usage(message) {
  if (message) console.error(`check-briefs: ${message}`);
  console.error("Usage: node scripts/check-briefs.mjs [--role scout|critic --base <ref>] [<brief> ...]");
  process.exit(2);
}

function main() {
  const argv = process.argv.slice(2);
  let role = null;
  let base = null;
  const files = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--role") role = argv[++i];
    else if (argv[i] === "--base") base = argv[++i];
    else if (argv[i] === "--help" || argv[i] === "-h") usage();
    else if (argv[i].startsWith("-")) usage(`unknown option ${argv[i]}`);
    else files.push(argv[i]);
  }
  if (role !== null && !["scout", "critic"].includes(role)) usage("--role must be scout or critic");
  if ((role === null) !== (base === null)) usage("--role and --base go together");
  if (role && files.length) usage("--role checks the run's changed briefs; don't also list files");

  const results = new Map();
  try {
    if (role) {
      const template = templateSections(readFileSync(join(root, "docs", "scout-brief.md"), "utf8"));
      const changes = runChanges(base);
      for (const [path, problems] of Object.entries(checkRunChanges(role, changes, template))) {
        results.set(path, [...problems]);
      }
      for (const c of changes) {
        if (c.status !== "D" && /^briefs\/[^/]+\.md$/.test(c.path)) {
          results.set(c.path, [...(results.get(c.path) ?? []), ...checkBrief(c.path, c.after)]);
        }
      }
      if (role === "critic") {
        const scored = changes
          .filter((c) => c.status === "M" && /^briefs\/[^/]+\.md$/.test(c.path))
          .map((c) => ({
            path: c.path,
            critic: parseCritic(sectionText(parseSections(parseFrontMatter(c.after).body), "Critic")),
          }))
          .filter((x) => x.critic);
        for (const [path, problems] of Object.entries(checkCriticBatch(scored))) {
          results.set(path, [...(results.get(path) ?? []), ...problems]);
        }
      }
      if (!changes.length) console.log(`No changes since ${base}.`);
    } else {
      const dir = join(root, "briefs");
      const list = files.length ? files
        : existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => join("briefs", f)) : [];
      for (const f of list) {
        const path = resolve(root, f);
        if (!existsSync(path)) usage(`no such file: ${f}`);
        results.set(f.replace(/\\/g, "/"), checkBrief(path, readFileSync(path, "utf8")));
      }
    }
  } catch (error) {
    console.error(`check-briefs: ${error.message}`);
    process.exit(2);
  }

  let failed = 0;
  for (const [path, problems] of [...results].sort(([a], [b]) => a.localeCompare(b))) {
    if (!problems.length) {
      console.log(`${path}: OK`);
      continue;
    }
    failed++;
    console.log(`${path}: ${problems.length} problem(s)`);
    for (const p of problems) console.log(`  - ${p}`);
  }
  // exitCode, not exit(): lets piped output finish writing.
  process.exitCode = failed ? 1 : 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();

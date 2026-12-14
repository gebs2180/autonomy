#!/usr/bin/env node
// The agent run workflow's steps (.github/workflows/agent-run.yml). Plain Node 24, no dependencies.
//   node scripts/agent-run.mjs validate               checks the dispatch inputs (INPUT_* variables)
//   node scripts/agent-run.mjs prepare-calibration    calibration mode: resets the batch's Critic sections and hides
//                                                     Zach's hand scores in the working tree, for a scratch branch
//   node scripts/agent-run.mjs run                    starts the session and answers it until the run ends, takes the
//                                                     outputs, runs check-briefs (one retry turn) and writes OUT_DIR
//   node scripts/agent-run.mjs publish --dir <d>      copies a run's briefs into briefs/ for the PR commit
//   node scripts/agent-run.mjs interrupt              stops the session if the job is cancelled or times out
//   node scripts/agent-run.mjs calibration-report --dir <d>
//                                                     compares a calibration run with Zach's scores
// Writes step outputs to GITHUB_OUTPUT and a summary to GITHUB_STEP_SUMMARY when they are set. The logic is in
// agent-run-lib.mjs, the API client in anthropic-api.mjs. The runbook is in agents/README.md.

import { spawnSync } from "node:child_process";
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { AnthropicApi } from "./anthropic-api.mjs";
import {
  BRIEF_FILE, CALIBRATION_EXTRA_BRIEFS, RETRY_GRACE_MINUTES, REPO_MOUNT, assemblePrBody, branchName, calibrationAction,
  centsToUsd, citedUrls, decideRetry, eventKey, roleConfig, latestOutputs, minutes, planOutputs, prTitle, reactions, resolveBatch, retryMessage,
  runStatus, stripSection, taskMessage, turnEnd, utcDate, validateInputs,
} from "./agent-run-lib.mjs";
import { sanitizeMarkdown } from "./agent-text.mjs";
import { parseFrontMatter, parseSections, templateSections } from "./check-briefs.mjs";
import { calibrationSet, resetCritic } from "./critic-calibration.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const env = process.env;
const POLL_MS = 5000;
const INTERRUPT_WAIT_MS = minutes(5);
const EVENT_TYPES = [
  "agent.custom_tool_use", "agent.tool_use", "agent.mcp_tool_use",
  "session.status_idle", "session.status_terminated", "session.error",
];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log(...a);

// ---- Helpers --------------------------------------------------------------------------------------------------------

function output(name, value) {
  if (env.GITHUB_OUTPUT) appendFileSync(env.GITHUB_OUTPUT, `${name}=${String(value).replace(/\r?\n/g, " ")}\n`);
}

function summary(text) {
  if (env.GITHUB_STEP_SUMMARY) appendFileSync(env.GITHUB_STEP_SUMMARY, `${text}\n`);
}

function fail(message) {
  console.error(`agent-run: ${message}`);
  summary(`**agent-run failed:** ${message}`);
  process.exit(1);
}

function rawInputs() {
  return {
    agent: env.INPUT_AGENT, niche: env.INPUT_NICHE, batch: env.INPUT_BATCH, runId: env.INPUT_RUN_ID,
    budgetUsd: env.INPUT_BUDGET_USD, limitMinutes: env.INPUT_LIMIT_MINUTES, calibration: env.INPUT_CALIBRATION,
  };
}

/** An API client that exchanges its OIDC token under this role's federation rule (its own workspace). */
function apiFor(config) {
  return new AnthropicApi({ env: { ...env, ANTHROPIC_FEDERATION_RULE_ID: config.ruleId } });
}

function readBriefs() {
  const dir = join(root, "briefs");
  return Object.fromEntries(readdirSync(dir).filter((f) => f.endsWith(".md"))
    .map((f) => [f.slice(0, -3), readFileSync(join(dir, f), "utf8")]));
}

const criticText = (text) => {
  const s = parseSections(parseFrontMatter(text).body).find((x) => x.title === "Critic");
  return s ? s.lines.join("\n").trim() : null;
};

// ---- validate -------------------------------------------------------------------------------------------------------

function cmdValidate() {
  const { problems, inputs } = validateInputs(rawInputs());
  if (env.GITHUB_REF && env.GITHUB_REF !== "refs/heads/main") {
    problems.push(`dispatch from main: the Anthropic federation rule only accepts runs on main (this is ${env.GITHUB_REF})`);
  }
  if (problems.length) fail(`bad inputs:\n${problems.map((p) => `- ${p}`).join("\n")}`);
  const date = utcDate(Date.now());
  const branch = branchName(inputs, date, inputs.runId);
  // The branch is pushed after the paid run; a name already taken would make that push fail, so refuse it now.
  const remote = spawnSync("git", ["ls-remote", "--exit-code", "origin", `refs/heads/${branch}`],
    { cwd: root, encoding: "utf8" });
  if (remote.status === 0) fail(`branch ${branch} already exists: pick another run id`);
  if (remote.status !== 2) console.error(`agent-run: couldn't check whether ${branch} exists: ${remote.stderr}`);
  output("date", date);
  output("branch", branch);
  log(`Inputs OK: ${inputs.agent}${inputs.calibration ? " (calibration)" : ""}, run ${inputs.runId}, `
    + `$${centsToUsd(inputs.budgetCents)}, ${inputs.limitMinutes} minutes.`);
}

// ---- prepare-calibration --------------------------------------------------------------------------------------------

function cmdPrepareCalibration() {
  const briefs = readBriefs();
  const zach = calibrationSet(briefs);
  if (!Object.keys(zach).length) fail("no brief is hand-scored by Zach");
  const template = templateSections(readFileSync(join(root, "docs", "scout-brief.md"), "utf8"));
  const extra = CALIBRATION_EXTRA_BRIEFS.filter((n) => briefs[n]);
  const batch = [...Object.keys(zach).sort(), ...extra];
  for (const name of batch) {
    writeFileSync(join(root, "briefs", `${name}.md`), resetCritic(briefs[name], template.Critic));
    log(`reset Critic section: briefs/${name}.md`);
  }
  const patterns = Object.values(zach).map((c) => `${c.evidence} / ${c.wtp} / ${c.ease} / ${c.risk}`);
  const tracked = spawnSync("git", ["ls-files", "-z", "--", "*.md"], { cwd: root, encoding: "utf8" });
  if (tracked.status !== 0) fail(`git ls-files failed: ${tracked.stderr}`);
  for (const path of tracked.stdout.split("\0").filter(Boolean)) {
    const file = join(root, path);
    const text = readFileSync(file, "utf8");
    const action = calibrationAction(path, text, patterns);
    if (action === "strip") {
      writeFileSync(file, stripSection(text, "Calibration"));
      log(`removed the Calibration section: ${path}`);
    } else if (action === "delete") {
      unlinkSync(file);
      log(`removed (quotes hand scores): ${path}`);
    }
  }
  output("batch", batch.join(" "));
  log(`Calibration batch: ${batch.join(", ")}`);
}

// ---- run ------------------------------------------------------------------------------------------------------------

export async function runTurn(api, sessionId, state, deadlineMs) {
  state.lastIdle = null;
  state.unanswered ??= new Map(); // call event id → the event, for answers the API didn't accept
  let interruptedAt = 0;
  let interruptSentAt = 0;
  const answer = async (e) => {
    const { send, note } = reactions(e, () => state.status());
    if (note) state.notes.push(note);
    if (!send.length) return;
    if (await api.sendEvents(sessionId, send)) state.unanswered.delete(e.id);
    else state.unanswered.set(e.id, e);
  };
  const interrupt = async (now) => {
    interruptSentAt = now;
    return api.sendEvents(sessionId, [{ type: "user.interrupt" }]);
  };
  for (;;) {
    const events = await api.newEvents(sessionId, state.seen, eventKey, EVENT_TYPES);
    for (const e of events) {
      if (e.type === "session.status_idle") state.lastIdle = e;
      else if (e.type === "session.error") {
        state.notes.push(`session error: ${String(e.error?.message ?? e.error?.type ?? "no detail").slice(0, 300)}`);
      } else await answer(e);
    }
    const session = await api.getSession(sessionId);
    if (session.usage) state.usage = session.usage;
    // A call the session still waits on, whose answer didn't go through: send it again.
    if (session.status === "idle" && state.lastIdle?.stop_reason?.type === "requires_action") {
      for (const id of state.lastIdle.stop_reason.event_ids ?? []) {
        if (state.unanswered.has(id)) await answer(state.unanswered.get(id));
      }
    }
    const end = turnEnd({ sessionStatus: session.status, lastIdle: state.lastIdle, interrupted: interruptedAt > 0 });
    if (end) return end;
    const now = Date.now();
    if (!interruptedAt && now >= deadlineMs) {
      log("Wall-clock limit reached: interrupting the session.");
      await interrupt(now);
      state.notes.push("the workflow interrupted the session at the wall-clock limit");
      interruptedAt = now;
    } else if (interruptedAt && now - interruptSentAt >= (state.interruptRepeatMs ?? 60_000)) {
      await interrupt(now); // the earlier one may not have landed; repeating it is harmless
    }
    if (interruptedAt && now - interruptedAt > (state.interruptWaitMs ?? INTERRUPT_WAIT_MS)) {
      await interrupt(now);
      state.notes.push("the session hadn't stopped 5 minutes after the interrupt; check it in the Console");
      return "interrupt_timeout";
    }
    await sleep(state.pollMs ?? POLL_MS);
  }
}

async function collectOutputs(api, sessionId) {
  let files = [];
  for (let attempt = 0; attempt < 4; attempt++) {
    await sleep(3000); // outputs appear in the file list a few seconds after the session goes idle
    files = latestOutputs(await api.listOutputFiles(sessionId));
    if (files.length) break;
  }
  const out = [];
  for (const f of files) out.push({ filename: f.filename, text: await api.downloadText(f.id) });
  return out;
}

/** Writes the planned files over a clean briefs/ and runs check-briefs. Returns { passed, output }. */
function applyAndCheck({ role, baseSha, plan, originals }) {
  for (const [path, text] of originals) {
    if (text === null) { if (existsSync(join(root, path))) unlinkSync(join(root, path)); } else writeFileSync(join(root, path), text);
  }
  originals.clear();
  for (const w of plan.writes) {
    const file = join(root, w.path);
    originals.set(w.path, existsSync(file) ? readFileSync(file, "utf8") : null);
    writeFileSync(file, w.text);
  }
  const r = spawnSync(process.execPath, ["scripts/check-briefs.mjs", "--role", role, "--base", baseSha],
    { cwd: root, encoding: "utf8" });
  const parts = [];
  if (plan.problems.length) parts.push("Output files:", ...plan.problems.map((p) => `  - ${p}`), "");
  parts.push((r.stdout ?? "") + (r.stderr ?? ""));
  return { passed: r.status === 0 && !plan.problems.length, output: parts.join("\n").trim() };
}

async function cmdRun() {
  const { problems, inputs } = validateInputs(rawInputs());
  if (problems.length) fail(problems.join("; "));
  const role = inputs.agent;
  const baseSha = env.BASE_SHA;
  const outDir = env.OUT_DIR;
  if (!/^[0-9a-f]{40}$/.test(baseSha ?? "")) fail("BASE_SHA must be the full commit SHA the agent's clone is at");
  if (!outDir) fail("OUT_DIR is not set");
  const config = roleConfig(role, env);
  if (config.missing.length) fail(`Actions variables not set: ${config.missing.join(", ")} (see the runbook)`);
  const head = spawnSync("git", ["rev-parse", "HEAD"], { cwd: root, encoding: "utf8" }).stdout?.trim();
  if (head !== baseSha) fail(`the checkout is at ${head}, not BASE_SHA ${baseSha}`);

  const briefs = readBriefs();
  const existing = new Set(Object.keys(briefs));
  let batch = [];
  if (role === "critic") {
    const template = templateSections(readFileSync(join(root, "docs", "scout-brief.md"), "utf8"));
    const request = inputs.calibration ? env.CALIBRATION_BATCH ?? "" : inputs.batch;
    const r = resolveBatch(request, existing, (n) => criticText(briefs[n]) === template.Critic);
    if (r.problems.length) fail(`batch: ${r.problems.join("; ")}`);
    batch = r.names;
  }
  // The critic's web fetch opens only URLs it was given in a message, so the batch's cited URLs go in the task message.
  const cited = citedUrls(batch.map((n) => briefs[n]));
  if (role === "critic") log(`Cited URLs listed for the critic: ${cited.urls.length}${cited.left ? ` (+${cited.left} cut)` : ""}.`);
  const date = env.RUN_DATE || utcDate(Date.now());
  const checkout = inputs.calibration
    ? { type: "branch", name: env.CHECKOUT_BRANCH }
    : { type: "commit", sha: baseSha };
  if (inputs.calibration && !env.CHECKOUT_BRANCH) fail("CHECKOUT_BRANCH is not set for a calibration run");

  const api = apiFor(config);
  const startedAtMs = Date.now();
  const state = {
    seen: new Set(), notes: [], usage: null, lastIdle: null,
    status: () => runStatus({
      listCost: state.usage?.list_cost, budgetCents: inputs.budgetCents, startedAtMs,
      limitMinutes: inputs.limitMinutes, nowMs: Date.now(),
    }),
  };
  const session = await api.createSession({
    agent: config.agentId,
    environment_id: config.environmentId,
    title: `${role} run ${inputs.runId}${inputs.calibration ? " (calibration)" : ""}`,
    metadata: { run_id: inputs.runId, github_run: String(env.GITHUB_RUN_ID ?? "") },
    resources: [{
      type: "github_repository",
      url: `https://github.com/${env.GITHUB_REPOSITORY ?? "gebs2180/autonomy"}`,
      mount_path: REPO_MOUNT,
      checkout,
    }],
    budget: { type: "limit", max_list_cost: { amount: String(inputs.budgetCents), currency: "USD" } },
    initial_events: [{
      type: "user.message",
      content: [{ type: "text", text: taskMessage({ inputs, startedAtMs, baseSha, batch, cited, date }) }],
    }],
  });
  const consoleUrl = `https://platform.claude.com/workspaces/${config.workspaceId || "default"}`
    + `/agents/sessions/${session.id}`;
  const runUrl = `${env.GITHUB_SERVER_URL ?? "https://github.com"}/${env.GITHUB_REPOSITORY}/actions/runs/${env.GITHUB_RUN_ID}`;
  if (env.SESSION_FILE) writeFileSync(env.SESSION_FILE, session.id);
  log(`Session ${session.id} started. Watch it: ${consoleUrl}`);
  summary(`Session [${session.id}](${consoleUrl}) started ${new Date(startedAtMs).toISOString()}.\n`);
  if (session.usage) state.usage = session.usage;
  try {
    await finishRun({ api, session, state, inputs, role, baseSha, outDir, batch, existing, date, startedAtMs,
      consoleUrl, runUrl });
  } catch (error) {
    // Don't leave a session working with no one answering it: stop it, then fail the job.
    await api.sendEvents(session.id, [{ type: "user.interrupt" }]);
    throw error;
  }
}

async function finishRun({ api, session, state, inputs, role, baseSha, outDir, batch, existing, date, startedAtMs,
  consoleUrl, runUrl }) {
  const deadlineMs = startedAtMs + minutes(inputs.limitMinutes);
  let stopReason = await runTurn(api, session.id, state, deadlineMs);
  log(`Turn ended: ${stopReason}.`);
  const originals = new Map();
  let plan = planOutputs({ role, files: await collectOutputs(api, session.id), existing, batch });
  let check = applyAndCheck({ role, baseSha, plan, originals });
  let retried = false;
  const decision = decideRetry({ checkPassed: check.passed, retried, stopReason, nowMs: Date.now(), deadlineMs });
  log(`check-briefs ${check.passed ? "passed" : "failed"}; retry: ${decision.retry} (${decision.reason}).`);
  if (!check.passed) log(check.output);
  if (decision.retry) {
    retried = true;
    const sent = await api.sendEvents(session.id, [
      { type: "user.message", content: [{ type: "text", text: retryMessage(role, check.output) }] },
    ]);
    if (sent) {
      stopReason = await runTurn(api, session.id, state, deadlineMs + minutes(RETRY_GRACE_MINUTES));
      log(`Retry turn ended: ${stopReason}.`);
      plan = planOutputs({ role, files: await collectOutputs(api, session.id), existing, batch });
      check = applyAndCheck({ role, baseSha, plan, originals });
      log(`check-briefs after the retry: ${check.passed ? "passed" : "failed"}.`);
    } else state.notes.push("the retry message was refused, so no retry turn ran");
  } else if (!check.passed) state.notes.push(`no retry: ${decision.reason}`);

  const final = await api.getSession(session.id).catch(() => null);
  if (final?.usage) state.usage = final.usage;
  const status = state.status();
  const run = {
    sessionId: session.id, consoleUrl, runUrl, spentUsd: status.spent_usd,
    elapsedMinutes: status.elapsed_minutes, stopReason,
  };
  const notes = [...new Set(state.notes)];

  mkdirSync(join(outDir, "briefs"), { recursive: true });
  for (const w of plan.writes) writeFileSync(join(outDir, w.path), w.text);
  const body = assemblePrBody({ inputs, run, check: { ...check, retried }, agentBody: plan.prBody, notes });
  writeFileSync(join(outDir, "pr-body.md"), body);
  if (plan.prBody !== null) writeFileSync(join(outDir, "agent-pr-body.md"), plan.prBody);
  writeFileSync(join(outDir, "check.txt"), `${check.output}\n`);
  const result = {
    agent: role, calibration: inputs.calibration, run_id: inputs.runId, date,
    title: prTitle({ inputs, date, writes: plan.writes }), branch: branchName(inputs, date, inputs.runId),
    session_id: session.id, spent_usd: status.spent_usd, elapsed_minutes: status.elapsed_minutes,
    stop_reason: stopReason, check_passed: check.passed, retried, briefs: plan.writes.map((w) => w.path),
  };
  writeFileSync(join(outDir, "result.json"), `${JSON.stringify(result, null, 2)}\n`);

  const hasOutput = plan.writes.length > 0 || (plan.prBody ?? "").trim() !== "";
  output("has_output", hasOutput);
  output("session_id", session.id);
  output("spent_usd", status.spent_usd ?? "");
  summary(body);
  log(`Done: ${plan.writes.length} brief file(s), spend $${status.spent_usd ?? "?"}, ${status.elapsed_minutes} minutes.`);
}

// ---- publish --------------------------------------------------------------------------------------------------------

function argDir() {
  const i = process.argv.indexOf("--dir");
  const dir = i > 0 ? process.argv[i + 1] : null;
  if (!dir || !existsSync(dir)) fail("--dir <the run's artifact folder> is required");
  return dir;
}

function cmdPublish() {
  const dir = argDir();
  const result = JSON.parse(readFileSync(join(dir, "result.json"), "utf8"));
  const from = join(dir, "briefs");
  const names = existsSync(from) ? readdirSync(from) : [];
  for (const name of names) {
    if (!BRIEF_FILE.test(name)) fail(`unexpected file in the artifact: briefs/${name}`);
    writeFileSync(join(root, "briefs", name), readFileSync(join(from, name)));
  }
  output("title", result.title);
  output("branch", result.branch);
  output("session_id", result.session_id);
  log(`${names.length} brief file(s) copied into briefs/ for ${result.branch}.`);
}

// ---- calibration-report ---------------------------------------------------------------------------------------------

function cmdCalibrationReport() {
  const dir = argDir();
  const result = JSON.parse(readFileSync(join(dir, "result.json"), "utf8"));
  const args = ["scripts/critic-calibration.mjs", "compare", "--run", join(dir, "briefs"),
    "--label", `calibration run ${result.run_id}`];
  if (result.spent_usd !== null && result.spent_usd !== undefined) args.push("--spend", result.spent_usd.toFixed(2));
  const r = spawnSync(process.execPath, args, { cwd: root, encoding: "utf8" });
  const lines = ["## Critic calibration", "", "```text", (r.stdout + r.stderr).trim(), "```", ""];
  for (const name of CALIBRATION_EXTRA_BRIEFS) {
    const file = join(dir, "briefs", `${name}.md`);
    lines.push(`### Blind score, not calibration: ${name}`, "");
    // The critic's own words: shown as plain text, like the agent's part of a PR body.
    const text = existsSync(file) ? criticText(readFileSync(file, "utf8")) : null;
    lines.push(existsSync(file) ? text ? sanitizeMarkdown(text).text : "(no Critic section)" : "(not scored)", "");
  }
  lines.push(`check-briefs: ${result.check_passed ? "passed" : "failed"}${result.retried ? " (after a retry)" : ""}. `
    + `Spend $${result.spent_usd ?? "?"}, ${result.elapsed_minutes} minutes, session ${result.session_id}.`);
  const text = lines.join("\n");
  log(text);
  summary(text);
  if (r.status !== 0) process.exitCode = 1;
}

// ---- interrupt (the job was cancelled or timed out) -----------------------------------------------------------------

async function cmdInterrupt() {
  const file = env.SESSION_FILE;
  if (!file || !existsSync(file)) return log("No session was started.");
  const id = readFileSync(file, "utf8").trim();
  const api = apiFor(roleConfig(env.INPUT_AGENT, env));
  const session = await api.getSession(id);
  if (session.status === "running" || session.status === "rescheduling") {
    await api.sendEvents(id, [{ type: "user.interrupt" }]);
    log(`Interrupted session ${id}.`);
  } else log(`Session ${id} is ${session.status}; nothing to stop.`);
}

// ---- main -----------------------------------------------------------------------------------------------------------

const commands = {
  validate: cmdValidate, "prepare-calibration": cmdPrepareCalibration, run: cmdRun, publish: cmdPublish,
  "calibration-report": cmdCalibrationReport, interrupt: cmdInterrupt,
};
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const command = commands[process.argv[2]];
  if (!command) fail(`usage: node scripts/agent-run.mjs ${Object.keys(commands).join("|")}`);
  Promise.resolve(command()).catch((error) => fail(error.stack ?? error.message));
}

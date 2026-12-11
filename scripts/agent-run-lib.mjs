// Pure logic for the agent run workflow (.github/workflows/agent-run.yml): input checks, budget and time math, the
// task message, what the workflow answers on the session's events, output validation, the retry decision and the PR
// body. No network and no file I/O here, so all of it is unit-tested (scripts/agent-run.test.mjs). The network and the
// workflow steps are in scripts/agent-run.mjs.

export const ROLES = ["scout", "critic"];
// Session budgets above this are refused: it's the larger workspace's monthly limit ($20 scouts), so a typo like "500"
// can't ask for more than the workspace could spend anyway. Raise it with the workspace limits.
export const MAX_BUDGET_CENTS = 2000;
export const MIN_LIMIT_MINUTES = 10;
// The job's timeout-minutes (300) sits above this plus the retry allowance and the download and check steps.
export const MAX_LIMIT_MINUTES = 240;
// A retry turn may run this long past the wall-clock limit, so a check failure found at the end can still be fixed.
export const RETRY_GRACE_MINUTES = 15;
export const REPO_MOUNT = "/workspace/autonomy";
export const OUTPUTS = "/mnt/session/outputs";
export const PR_BODY_FILE = "pr-body.md";
export const MAX_SCOUT_BRIEFS = 3;
export const MAX_OUTPUT_BYTES = 512 * 1024;
// GitHub refuses a PR body over 65,536 characters.
export const MAX_PR_BODY = 60000;
export const BRIEF_FILE = /^\d{4}-\d{2}-\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*\.md$/;
// The Tallybin brief joins every calibration batch as a blind, scored-but-not-calibration brief (Zach, 2026-12-10).
export const CALIBRATION_EXTRA_BRIEFS = ["2026-12-08-organizer-client-purchase-ledger"];

// ---- Inputs ---------------------------------------------------------------------------------------------------------

/** "5", "5.5", "8.00" → cents as an integer; null when it isn't a plain dollar amount. */
export function parseUsd(text) {
  const m = /^\s*\$?(\d{1,4})(?:\.(\d{1,2}))?\s*$/.exec(String(text ?? ""));
  if (!m) return null;
  return Number(m[1]) * 100 + Number((m[2] ?? "0").padEnd(2, "0"));
}

export const centsToUsd = (cents) => Math.round(cents) / 100;
export const formatUsd = (usd) => (usd === null || usd === undefined ? "unknown" : `$${usd.toFixed(2)}`);

/**
 * Checks the dispatch inputs. Returns { problems, inputs } where inputs is normalized: { agent, niche, batch, runId,
 * budgetCents, limitMinutes, calibration }.
 */
export function validateInputs(raw) {
  const problems = [];
  const agent = String(raw.agent ?? "").trim();
  if (!ROLES.includes(agent)) problems.push(`agent must be scout or critic, not '${agent}'`);
  const niche = String(raw.niche ?? "").replace(/\s+/g, " ").trim();
  const batch = String(raw.batch ?? "").trim();
  const runId = String(raw.runId ?? "").trim();
  if (!/^[a-z0-9][a-z0-9-]{0,39}$/.test(runId)) {
    problems.push("run id: 1–40 characters, lower-case letters, digits and hyphens, starting with a letter or digit");
  }
  const budgetCents = parseUsd(raw.budgetUsd);
  if (budgetCents === null || budgetCents <= 0) problems.push(`budget must be a dollar amount such as 5 or 8.50`);
  else if (budgetCents > MAX_BUDGET_CENTS) {
    problems.push(`budget $${centsToUsd(budgetCents)} is over the $${centsToUsd(MAX_BUDGET_CENTS)} the workflow allows`);
  }
  const limitMinutes = /^\d+$/.test(String(raw.limitMinutes ?? "").trim()) ? Number(raw.limitMinutes) : NaN;
  if (!(limitMinutes >= MIN_LIMIT_MINUTES && limitMinutes <= MAX_LIMIT_MINUTES)) {
    problems.push(`wall-clock limit must be whole minutes from ${MIN_LIMIT_MINUTES} to ${MAX_LIMIT_MINUTES}`);
  }
  const calibration = raw.calibration === true || raw.calibration === "true";
  if (agent === "scout") {
    if (!niche) problems.push("a scout run needs a niche");
    if (niche.length > 100) problems.push("niche: 100 characters at most");
    if (batch) problems.push("batch is for critic runs; leave it empty for a scout run");
    if (calibration) problems.push("calibration mode is for critic runs only");
  }
  if (agent === "critic") {
    if (niche) problems.push("niche is for scout runs; leave it empty for a critic run");
    if (calibration && batch) problems.push("calibration mode sets its own batch; leave batch empty");
    if (!calibration && !batch) problems.push("a critic run needs a batch: brief names, or 'empty'");
  }
  return { problems, inputs: { agent, niche, batch, runId, budgetCents, limitMinutes, calibration } };
}

/**
 * The Actions variables for one role. Chosen here, not with `a && b || c` in the workflow, where an unset variable
 * would silently fall through to the other agent's. Returns { agentId, environmentId, ruleId, workspaceId, missing }.
 */
export function roleConfig(role, vars) {
  const r = role === "scout"
    ? { agentId: vars.SCOUT_AGENT_ID, environmentId: vars.SCOUT_ENVIRONMENT_ID || vars.ENVIRONMENT_ID,
      ruleId: vars.ANTHROPIC_RULE_SCOUTS, workspaceId: vars.SCOUTS_WORKSPACE_ID }
    : { agentId: vars.CRITIC_AGENT_ID, environmentId: vars.CRITIC_ENVIRONMENT_ID || vars.ENVIRONMENT_ID,
      ruleId: vars.ANTHROPIC_RULE_CRITIC, workspaceId: vars.CRITIC_WORKSPACE_ID };
  const S = role === "scout" ? "SCOUT" : "CRITIC";
  const missing = [];
  if (!r.agentId) missing.push(`${S}_AGENT_ID`);
  if (!r.environmentId) missing.push(`ENVIRONMENT_ID (or ${S}_ENVIRONMENT_ID)`);
  if (!r.ruleId) missing.push(role === "scout" ? "ANTHROPIC_RULE_SCOUTS" : "ANTHROPIC_RULE_CRITIC");
  for (const name of ["ANTHROPIC_ORGANIZATION_ID", "ANTHROPIC_SERVICE_ACCOUNT_ID"]) if (!vars[name]) missing.push(name);
  return { ...r, missing };
}

/** YYYY-MM-DD in UTC. */
export const utcDate = (ms) => new Date(ms).toISOString().slice(0, 10);

export const branchName = ({ agent, calibration }, date, runId) =>
  `${calibration ? "cal" : agent}/${date}-${runId}`;

/**
 * The critic's batch. `request` is "empty" (every brief whose Critic section is exactly the template's) or brief names
 * separated by spaces or commas, with or without "briefs/" and ".md". `criticIsEmpty(name)` says whether a brief's
 * Critic section is the template's. Returns { names, problems }.
 */
export function resolveBatch(request, existing, criticIsEmpty) {
  const problems = [];
  if (request.trim().toLowerCase() === "empty") {
    const names = [...existing].filter(criticIsEmpty).sort();
    if (!names.length) problems.push("no brief has an empty Critic section");
    return { names, problems };
  }
  const names = [];
  for (const raw of request.split(/[\s,]+/).filter(Boolean)) {
    const name = raw.replace(/^briefs\//, "").replace(/\.md$/, "");
    if (!existing.has(name)) problems.push(`no brief named ${name}`);
    else if (!names.includes(name)) names.push(name);
  }
  if (!names.length && !problems.length) problems.push("the batch is empty");
  return { names, problems };
}

// ---- Run status (the run_status tool) -------------------------------------------------------------------------------

/**
 * What run_status returns: spend from the session's own usage (`usage.list_cost`, cents as an integer string) and the
 * time since the run started. spent_usd is null when the session reports no list cost yet.
 */
export function runStatus({ listCost, budgetCents, startedAtMs, limitMinutes, nowMs }) {
  const cents = listCost && /^\d+$/.test(String(listCost.amount)) ? Number(listCost.amount) : null;
  const status = {
    spent_usd: cents === null ? null : centsToUsd(cents),
    budget_usd: centsToUsd(budgetCents),
    elapsed_minutes: Math.max(0, Math.round((nowMs - startedAtMs) / 6000) / 10),
    limit_minutes: limitMinutes,
  };
  if (cents === null) status.note = "The session has reported no spend yet; ask again after your next step.";
  return status;
}

export const minutes = (n) => n * 60 * 1000;

// ---- Task and retry messages ----------------------------------------------------------------------------------------

/** The first user message. Starts with the "Run signals" lines from agents/README.md. */
export function taskMessage({ inputs, startedAtMs, baseSha, batch = [], date = utcDate(startedAtMs) }) {
  const lines = [
    `Run id: ${inputs.runId}`,
    `Started: ${new Date(startedAtMs).toISOString()}`,
    `Wall-clock limit: ${inputs.limitMinutes} minutes`,
    `Cost budget: ${formatUsd(centsToUsd(inputs.budgetCents))}`,
    "Spend and elapsed time: call the run_status tool. It reads the session's own usage; don't estimate.",
    "",
    `Today's date is ${date}. The repository is cloned at ${REPO_MOUNT}, at commit ${baseSha}.`,
  ];
  if (inputs.agent === "scout") {
    lines.push(`Niche: ${inputs.niche}`);
  } else {
    lines.push("Batch: the briefs below, all of them.");
    for (const name of batch) lines.push(`- briefs/${name}.md`);
  }
  lines.push(
    "",
    `Where your work goes: write every file you produce to ${OUTPUTS}/, flat, with no folders.`,
    inputs.agent === "scout"
      ? `- Each brief as ${OUTPUTS}/YYYY-MM-DD-<slug>.md, the same name it will have in briefs/. A brief you add a`
        + " '## More evidence' section to is written whole, under its existing name."
      : `- Each scored brief, the whole file with only its Critic section changed, as ${OUTPUTS}/<its file name>.md.`,
    `- The PR body as ${OUTPUTS}/${PR_BODY_FILE}.`,
    "Don't commit, push or open a PR, and don't edit files in the clone expecting them to be kept: you have no GitHub"
      + " credential. The run workflow takes your output files and runs scripts/check-briefs.mjs on them"
      + (inputs.calibration ? "." : `, then commits them, pushes branch ${branchName(inputs, date, inputs.runId)}`
        + " and opens the PR for Zach."),
  );
  return lines.join("\n");
}

/** The one retry turn's message: the check's output and what to do. */
export function retryMessage(role, checkOutput) {
  return [
    `The run workflow's completion check (scripts/check-briefs.mjs --role ${role}) failed on your output files:`,
    "",
    "```text",
    checkOutput.trim(),
    "```",
    "",
    `Fix the files in ${OUTPUTS}/ (rewrite each one whole, under the same name) and update ${PR_BODY_FILE} if what it`
      + " says changes. This is the only retry: after it, the PR opens with whatever the check says, marked as failing."
      + " Call run_status first.",
  ].join("\n");
}

// ---- Session events -------------------------------------------------------------------------------------------------

/**
 * What the workflow sends back for one session event. `status()` returns the current run_status object. Returns
 * { send: [events], note: string|null }. Nobody watches a run, so a built-in or MCP call that pauses for approval
 * is denied; the agent sees the denial and carries on.
 */
export function reactions(event, status) {
  const send = [];
  let note = null;
  if (event.type === "agent.custom_tool_use") {
    if (event.evaluated_permission === "deny") return { send, note: `the platform denied a ${event.name} call` };
    if (event.evaluated_permission === "ask") {
      send.push({ type: "user.tool_confirmation", tool_use_id: event.id, result: "allow" });
    }
    const known = event.name === "run_status";
    send.push({
      type: "user.custom_tool_result",
      custom_tool_use_id: event.id,
      content: [{ type: "text", text: known ? JSON.stringify(status()) : `No tool named ${event.name}.` }],
      ...(known ? {} : { is_error: true }),
    });
    if (!known) note = `the agent called an unknown custom tool, ${event.name}`;
  } else if ((event.type === "agent.tool_use" || event.type === "agent.mcp_tool_use")
    && event.evaluated_permission === "ask") {
    send.push({ type: "user.tool_confirmation", tool_use_id: event.id, result: "deny" });
    note = `denied a ${event.name ?? "tool"} call that paused for approval (no one watches the run)`;
  }
  return { send, note };
}

/** A key for de-duplicating events; interrupts can come back with an empty id. */
export const eventKey = (e) => e.id || `${e.type}@${e.processed_at ?? ""}`;

/**
 * How a turn ended, from the latest idle event of this turn and the session's status. Returns null while the turn
 * is still going (running, or idle waiting on an answer the workflow is sending).
 */
export function turnEnd({ sessionStatus, lastIdle, interrupted }) {
  if (sessionStatus === "terminated") return "terminated";
  if (sessionStatus !== "idle" || !lastIdle) return null;
  const type = lastIdle.stop_reason?.type ?? "unknown";
  if (type === "requires_action") return null;
  if (type === "end_turn" && interrupted) return "interrupted";
  return type;
}

// ---- Outputs --------------------------------------------------------------------------------------------------------

/** The newest file per file name, from the session's file list ({ id, filename, created_at, downloadable }). */
export function latestOutputs(files) {
  const best = new Map();
  for (const f of files) {
    if (f.downloadable === false) continue;
    const prev = best.get(f.filename);
    if (!prev || String(f.created_at) > String(prev.created_at)) best.set(f.filename, f);
  }
  return [...best.values()].sort((a, b) => a.filename.localeCompare(b.filename));
}

/**
 * Turns the downloaded outputs into writes under briefs/. `files` is [{ filename, text }], `existing` the set of brief
 * names in briefs/, `batch` the critic's batch. Returns { writes: [{ path, text, isNew }], prBody, problems }.
 * Problems mean the run's output doesn't meet the contract; they go to the retry turn with check-briefs' output.
 */
export function planOutputs({ role, files, existing, batch = [] }) {
  const problems = [];
  const writes = [];
  let prBody = null;
  for (const f of files) {
    const name = f.filename;
    if (Buffer.byteLength(f.text ?? "", "utf8") > MAX_OUTPUT_BYTES) {
      problems.push(`${name}: over ${MAX_OUTPUT_BYTES / 1024} KiB, not taken`);
      continue;
    }
    if (name === PR_BODY_FILE) {
      prBody = f.text;
      continue;
    }
    if (!BRIEF_FILE.test(name)) {
      problems.push(`${name}: not taken; outputs are ${PR_BODY_FILE} and briefs named YYYY-MM-DD-<slug>.md, flat`);
      continue;
    }
    const slug = name.slice(0, -3);
    if (role === "critic" && !batch.includes(slug)) {
      problems.push(`${name}: not in this run's batch, not taken`);
      continue;
    }
    writes.push({ path: `briefs/${name}`, text: f.text, isNew: !existing.has(slug) });
  }
  if (prBody === null || !prBody.trim()) problems.push(`no ${PR_BODY_FILE} in ${OUTPUTS}/`);
  if (role === "scout") {
    const added = writes.filter((w) => w.isNew).length;
    if (added > MAX_SCOUT_BRIEFS) problems.push(`${added} new briefs; a scout run files ${MAX_SCOUT_BRIEFS} at most`);
  }
  return { writes, prBody, problems };
}

/** Whether to send the one retry turn after a failed check. Returns { retry, reason }. */
export function decideRetry({ checkPassed, retried, stopReason, nowMs, deadlineMs }) {
  if (checkPassed) return { retry: false, reason: "the check passed" };
  if (retried) return { retry: false, reason: "the one retry was used" };
  if (stopReason === "budget_reached") {
    return { retry: false, reason: "the session budget was reached, so the session takes no new message" };
  }
  if (stopReason === "terminated") return { retry: false, reason: "the session ended" };
  if (stopReason === "interrupted") return { retry: false, reason: "the run was stopped at its wall-clock limit" };
  if (nowMs >= deadlineMs) return { retry: false, reason: "the wall-clock limit has passed" };
  return { retry: true, reason: "the check failed and there is time and budget for one retry" };
}

// ---- The PR ---------------------------------------------------------------------------------------------------------

const oneLine = (s, max) => String(s).replace(/[\r\n`]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max);

export function prTitle({ inputs, date, writes }) {
  if (inputs.agent === "scout") {
    const n = writes.filter((w) => w.isNew).length;
    return `Scout run ${date}: ${n} brief(s) for ${oneLine(inputs.niche, 80)}`;
  }
  return `Critic run ${date}: ${writes.length} brief(s) scored`;
}

/**
 * The text with every GitHub @mention broken by a zero-width space after the "@", so a handle the agent quoted from a
 * page notifies no one: the agents contact no one. Email addresses (a word character before the "@") are left alone.
 */
export const noMentions = (text) => text.replace(/(^|[^\w])@(?=[A-Za-z0-9])/g, "$1@​");

const ENDINGS = {
  end_turn: "finished its turn",
  interrupted: "stopped by the workflow at the wall-clock limit",
  budget_reached: "paused at its session budget",
  terminated: "terminated",
  interrupt_timeout: "didn't go idle after the wall-clock interrupt",
};

/**
 * The PR body: the workflow's facts about the run first, then the agent's pr-body.md. Kept under GitHub's limit by
 * shortening the agent's part.
 */
export function assemblePrBody({ inputs, run, check, agentBody, notes = [] }) {
  const role = inputs.agent;
  const checkLine = check.passed
    ? check.retried ? "passed after one retry" : "passed"
    : `**failed${check.retried ? " after one retry" : ""}**: Zach, read the output below before merging`;
  const head = [
    `> Opened by the agent-run workflow ([run](${run.runUrl})), not by the agent, which holds no GitHub credential.`
      + " Zach reviews and merges; nothing merges this PR automatically.",
    "",
    "| Run | |",
    "|---|---|",
    `| Run id | ${inputs.runId} |`,
    `| Session | [${run.sessionId}](${run.consoleUrl}) |`,
    `| Spend (session list cost) | ${formatUsd(run.spentUsd)} of ${formatUsd(centsToUsd(inputs.budgetCents))} |`,
    `| Elapsed | ${run.elapsedMinutes} of ${inputs.limitMinutes} minutes |`,
    `| Session | ${ENDINGS[run.stopReason] ?? run.stopReason} |`,
    `| \`check-briefs --role ${role}\` | ${checkLine} |`,
  ];
  if (notes.length) head.push("", "**Workflow notes:**", "", ...notes.map((n) => `- ${n}`));
  if (!check.passed) head.push("", "<details open><summary>check-briefs output</summary>", "", "```text",
    check.output.trim().slice(0, 8000), "```", "", "</details>");
  head.push("", "---", "");
  const headText = head.join("\n");
  let body = agentBody && agentBody.trim() ? noMentions(agentBody.trim()) : "_The agent wrote no pr-body.md._";
  const room = MAX_PR_BODY - headText.length - 200;
  if (body.length > room) body = `${body.slice(0, room)}\n\n_(Cut to fit GitHub's limit; the full text is in the run's artifact.)_`;
  return `${headText}${body}\n`;
}

// ---- Calibration branch ---------------------------------------------------------------------------------------------

/** The text with one `## <title>` section (up to the next `## ` heading or the end) removed. */
export function stripSection(text, title) {
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  const start = lines.findIndex((l) => l.trim() === `## ${title}`);
  if (start < 0) return text;
  let end = lines.findIndex((l, i) => i > start && /^## /.test(l));
  if (end < 0) end = lines.length;
  return [...lines.slice(0, start), ...lines.slice(end)].join("\n").replace(/\n{3,}$/, "\n\n");
}

/**
 * What the calibration branch does with a file outside briefs/ so the critic can't read Zach's hand scores:
 * "strip" (agents/critic.md: drop its Calibration section), "delete" (docs/decisions.md, and any other markdown that
 * quotes a calibration brief's scores or says "Hand-scored by Zach") or "keep". `scorePatterns` are strings such as
 * "5 / 3 / 8 / 7". The branch is never merged.
 */
export function calibrationAction(path, text, scorePatterns) {
  if (!path.endsWith(".md") || path.startsWith("briefs/")) return "keep";
  if (path === "agents/critic.md") return "strip";
  if (path === "docs/decisions.md") return "delete";
  if (path === "docs/scout-brief.md") return "keep";
  if (text.includes("Hand-scored by Zach") || scorePatterns.some((p) => text.includes(p))) return "delete";
  return "keep";
}

// Holds the shape of the agent hold's workflows (docs/guards.md, "Agent hold"): what makes pull_request_target safe to
// use, and what keeps the check reporting. The rule itself is tested in check-agent-hold.test.ts.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const dir = join(root, ".github", "workflows");
/** A workflow's text without its whole-line comments. */
const read = (name) =>
  readFileSync(join(dir, name), "utf8").replace(/\r\n/g, "\n").replace(/^[ \t]*#.*\n/gm, "");
const count = (text, pattern) => (text.match(pattern) ?? []).length;

const hold = read("agent-hold.yml");
const dispatched = read("agent-hold-dispatch.yml");
const agentRun = read("agent-run.yml");

test("runs for every change to a pull request into main, from main's copy", () => {
  assert.match(
    hold,
    /^on:\n {2}pull_request_target:\n {4}types: \[opened, reopened, synchronize, edited, labeled, unlabeled\]\n {4}branches: \[main\]\n\n/m,
  );
});

test("no other workflow runs on pull_request_target", () => {
  const others = readdirSync(dir).filter((name) => name !== "agent-hold.yml");
  assert.ok(others.length > 0);
  for (const name of others) assert.doesNotMatch(read(name), /pull_request_target|workflow_run/, name);
});

test("each file has the one job, with no condition that could skip it into a pass", () => {
  assert.deepEqual(hold.match(/^ {2}[a-z_-]+:\n/gm), ["  pull_request_target:\n", "  agent-hold:\n"]);
  assert.deepEqual(dispatched.match(/^ {2}[a-z_-]+:\n/gm), ["  workflow_dispatch:\n", "  agent-hold:\n"]);
  for (const text of [hold, dispatched]) {
    assert.ok(text.includes("\n  agent-hold:\n    name: agent-hold\n"));
    assert.doesNotMatch(text, /\bif:|continue-on-error|\|\| true/);
  }
});

test("never checks out or runs the pull request's code", () => {
  for (const text of [hold, dispatched]) {
    assert.equal(count(text, /uses: /g), 2);
    assert.match(text, /uses: actions\/checkout@[0-9a-f]{40} # v[\d.]+\n {8}with:\n {10}persist-credentials: false\n/);
    assert.doesNotMatch(text, /\bref:|repository:|refs\/pull|head_ref|head\.(sha|ref)|merge_commit/);
    assert.doesNotMatch(text, /npm |npx |cache|git (fetch|checkout|pull|merge)|curl|gh /);
    assert.equal(count(text, /^ {6}(?:- | {2})run: /gm), 1);
    assert.ok(text.includes("run: node scripts/check-agent-hold-run.ts\n"));
  }
});

test("puts nothing from the pull request into the workflow text, and holds no secret", () => {
  assert.deepEqual(hold.match(/\$\{\{[^}]*\}\}/g), ["${{ github.token }}"]);
  assert.equal(count(dispatched, /\$\{\{/g), 0);
  for (const text of [hold, dispatched]) assert.doesNotMatch(text, /secrets\.|environment:|id-token/);
});

test("the token reads, and the pull request run may also remove a label", () => {
  for (const text of [hold, dispatched]) {
    assert.match(text, /^permissions: \{\}\n/m);
    assert.equal(count(text, /permissions:/g), 2);
  }
  assert.match(hold, /\n {4}permissions:\n {6}contents: read\n {6}pull-requests: write\n {4}steps:/);
  assert.match(dispatched, /\n {4}permissions:\n {6}contents: read\n {4}steps:/);
});

// A pull request opened with the workflow token starts no `pull_request` run, so a check that is required on main and
// missing here would leave it waiting for good.
test("the agent-run workflow starts every pull request check on the branch it pushed", () => {
  const checks = ["ci.yml", "agent-hold-dispatch.yml", "autoshed-mail.yml", "autoshed-site.yml"];
  for (const file of checks) {
    assert.ok(agentRun.includes(`gh workflow run ${file} --repo "$GITHUB_REPOSITORY" --ref "$BRANCH"\n`), file);
    assert.match(read(file), /^ {2}workflow_dispatch:\n/m, file);
  }
  const onPullRequest = readdirSync(dir).filter((name) => /^ {2}pull_request:/m.test(read(name)));
  const elsewhere = ["dependabot-automerge.yml"]; // Dependabot's pull requests only.
  assert.deepEqual(onPullRequest.filter((name) => !checks.includes(name) && !elsewhere.includes(name)), []);
});

test("the Actions policy allows that one trigger for that one file", () => {
  const policy = JSON.parse(readFileSync(join(root, "docs", "ops", "actions-policy-agent-hold.json"), "utf8"));
  assert.equal(policy.enforcement, "active");
  assert.deepEqual(policy.conditions, {
    workflow_path: { include: [".github/workflows/agent-hold.yml"], exclude: [] },
  });
  assert.deepEqual(policy.rules, [
    { type: "restrict_action_events", parameters: { allowed_events: ["pull_request_target"] } },
  ]);
});

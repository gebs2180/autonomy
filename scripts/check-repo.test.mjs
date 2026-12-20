// Tests for scripts/check-repo.mjs's findProblems, against API shapes copied from `gh api` (no network).
import { test } from "node:test";
import assert from "node:assert/strict";
import { findProblems, GITHUB_ACTIONS_APP_ID, REQUIRED_CHECKS } from "./check-repo.mjs";

const repo = { default_branch: "main", allow_auto_merge: true, delete_branch_on_merge: true };
const checks = (ids = GITHUB_ACTIONS_APP_ID) =>
  REQUIRED_CHECKS.map((context) => (ids === null ? { context } : { context, integration_id: ids }));

function rules({ statusChecks = checks(), pullRequest = { allowed_merge_methods: ["merge", "squash", "rebase"] } } = {}) {
  const list = [
    { type: "deletion", ruleset_id: 1 },
    { type: "non_fast_forward", ruleset_id: 1 },
    {
      type: "required_status_checks",
      ruleset_id: 1,
      parameters: { required_status_checks: statusChecks, strict_required_status_checks_policy: false },
    },
  ];
  if (pullRequest) list.push({ type: "pull_request", ruleset_id: 1, parameters: pullRequest });
  return list;
}

test("an app's ruleset with all five checks passes", () => {
  assert.deepEqual(REQUIRED_CHECKS, ["typecheck", "lint", "test", "build", "e2e"]);
  assert.deepEqual(findProblems(repo, rules()), []);
});

test("a ruleset from before e2e was required is reported, naming e2e", () => {
  const statusChecks = checks().filter((c) => c.context !== "e2e");
  assert.deepEqual(findProblems(repo, rules({ statusChecks })), ["'main' does not require the check(s): e2e"]);
});

test("a missing pull-request rule is reported", () => {
  const problems = findProblems(repo, rules({ pullRequest: null }));
  assert.equal(problems.length, 1);
  assert.match(problems[0], /does not require a pull request/);
});

test("a pull-request rule without merge commits is reported", () => {
  const problems = findProblems(repo, rules({ pullRequest: { allowed_merge_methods: ["squash"] } }));
  assert.equal(problems.length, 1);
  assert.match(problems[0], /does not allow merge commits/);
});

test("a pull-request rule with no merge-method list allows merge commits", () => {
  assert.deepEqual(findProblems(repo, rules({ pullRequest: {} })), []);
});

test("checks not pinned to GitHub Actions are reported, by name", () => {
  const statusChecks = [...checks().filter((c) => c.context !== "build"), { context: "build", integration_id: 99 }];
  const problems = findProblems(repo, rules({ statusChecks }));
  assert.equal(problems.length, 1);
  assert.match(problems[0], /does not pin the check\(s\) to GitHub Actions: build$/);
});

test("checks with no integration id are unpinned", () => {
  const problems = findProblems(repo, rules({ statusChecks: checks(null) }));
  assert.equal(problems.length, 1);
  assert.match(problems[0], /typecheck, lint, test, build, e2e$/);
});

test("a missing check is reported once, not also as unpinned", () => {
  const problems = findProblems(repo, rules({ statusChecks: checks().filter((c) => c.context !== "build") }));
  assert.deepEqual(problems, ["'main' does not require the check(s): build"]);
});

test("no ruleset at all stops after that problem", () => {
  assert.deepEqual(findProblems(repo, []), ["no active ruleset applies to the default branch 'main'"]);
});

test("missing deletion and force-push rules are still reported", () => {
  const list = rules().filter((r) => r.type !== "deletion" && r.type !== "non_fast_forward");
  const problems = findProblems(repo, list);
  assert.equal(problems.length, 2);
});

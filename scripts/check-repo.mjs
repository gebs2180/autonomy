#!/usr/bin/env node
// Checks a lab app repository's settings against the lab's rules. Read-only: it only sends GET requests through
// `gh api` and never changes a setting. Exit 0 when everything is in place, 1 when something is missing, 2 on error.
// Usage: node scripts/check-repo.mjs [--checks=a,b] <repo> [<repo> ...]   (a bare name means gebs2180/<name>)
// --checks replaces the required checks, for repos that aren't apps (autonomy: see docs/guards.md).
// See docs/guards.md.

import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

export const OWNER = "gebs2180";
export const REQUIRED_CHECKS = ["typecheck", "lint", "test", "build", "e2e"];
// The GitHub Actions app's integration id: required checks are pinned to it, so only a workflow run can satisfy them.
export const GITHUB_ACTIONS_APP_ID = 15368;

function ghGet(path) {
  // --method GET is explicit so a typo can never turn this into a write.
  const result = spawnSync("gh", ["api", "--method", "GET", path], { encoding: "utf8" });
  if (result.error) throw new Error(`could not run gh: ${result.error.message}`);
  if (result.status !== 0) throw new Error(`gh api ${path}: ${(result.stderr || result.stdout).trim()}`);
  return JSON.parse(result.stdout);
}

/**
 * Compares a repository and the rules active on its default branch with the lab's rules.
 * `repo` is GET /repos/{o}/{r}; `rules` is GET /repos/{o}/{r}/rules/branches/{default}, which lists only rules from
 * active rulesets; `rulesets` are those rulesets in full (GET /repos/{o}/{r}/rulesets/{id}), for their bypass list.
 * Returns the problems found, empty when none.
 */
export function findProblems(repo, rules, requiredChecks = REQUIRED_CHECKS, rulesets = []) {
  const problems = [];
  if (repo.allow_auto_merge === undefined) {
    problems.push("can't see allow_auto_merge (the gh token needs admin access to the repository)");
  } else if (!repo.allow_auto_merge) problems.push("auto-merge is not allowed (Settings > General > Allow auto-merge)");
  if (repo.delete_branch_on_merge === undefined) {
    problems.push("can't see delete_branch_on_merge (the gh token needs admin access to the repository)");
  } else if (!repo.delete_branch_on_merge) {
    problems.push("head branches are not deleted on merge (Settings > General > Automatically delete head branches)");
  }

  const branch = repo.default_branch;
  const fromRuleset = rules.filter((r) => r.ruleset_id !== undefined);
  if (!fromRuleset.length) {
    problems.push(`no active ruleset applies to the default branch '${branch}'`);
    return problems;
  }
  const requiredEntries = fromRuleset
    .filter((r) => r.type === "required_status_checks")
    .flatMap((r) => r.parameters?.required_status_checks ?? []);
  const required = new Set(requiredEntries.map((c) => c.context));
  const missingChecks = requiredChecks.filter((c) => !required.has(c));
  if (missingChecks.length) {
    problems.push(`'${branch}' does not require the check(s): ${missingChecks.join(", ")}`);
  }
  // A check is pinned when some entry for it names GitHub Actions; an unpinned one passes for any app that posts a
  // status with the same name.
  const pinned = new Set(
    requiredEntries.filter((c) => c.integration_id === GITHUB_ACTIONS_APP_ID).map((c) => c.context),
  );
  const unpinned = requiredChecks.filter((c) => required.has(c) && !pinned.has(c));
  if (unpinned.length) {
    problems.push(`'${branch}' does not pin the check(s) to GitHub Actions: ${unpinned.join(", ")}`);
  }
  const pullRequestRules = fromRuleset.filter((r) => r.type === "pull_request");
  if (!pullRequestRules.length) {
    problems.push(`'${branch}' does not require a pull request (ruleset rule "Require a pull request before merging")`);
  } else if (
    !pullRequestRules.every((r) => (r.parameters?.allowed_merge_methods ?? ["merge"]).includes("merge"))
  ) {
    problems.push(`'${branch}' does not allow merge commits, which \`gh pr merge --merge --auto\` needs`);
  }
  if (!fromRuleset.some((r) => r.type === "non_fast_forward")) {
    problems.push(`'${branch}' does not block force pushes (ruleset rule "Block force pushes")`);
  }
  if (!fromRuleset.some((r) => r.type === "deletion")) {
    problems.push(`'${branch}' does not block deletion (ruleset rule "Restrict deletions")`);
  }
  for (const ruleset of rulesets) {
    const actors = ruleset.bypass_actors ?? [];
    if (actors.length) {
      const who = actors.map((a) => `${a.actor_type}${a.actor_id ? ` ${a.actor_id}` : ""} (${a.bypass_mode})`);
      problems.push(`ruleset '${ruleset.name}' lets these bypass it: ${who.join(", ")}`);
    }
  }
  return problems;
}

function checkRepo(name, checks) {
  const full = name.includes("/") ? name : `${OWNER}/${name}`;
  const repo = ghGet(`repos/${full}`);
  const rules = ghGet(`repos/${full}/rules/branches/${encodeURIComponent(repo.default_branch)}`);
  const ids = [...new Set(rules.map((r) => r.ruleset_id).filter((id) => id !== undefined))];
  const rulesets = ids.map((id) => ghGet(`repos/${full}/rulesets/${id}`));
  return { full, problems: findProblems(repo, rules, checks, rulesets) };
}

function main() {
  const args = process.argv.slice(2);
  const checksArg = args.find((a) => a.startsWith("--checks="));
  const checks = checksArg ? checksArg.slice("--checks=".length).split(",").filter(Boolean) : REQUIRED_CHECKS;
  const names = args.filter((a) => a !== checksArg);
  if (!names.length || !checks.length || names.some((n) => n.startsWith("-"))) {
    console.error("Usage: node scripts/check-repo.mjs [--checks=a,b] <repo> [<repo> ...]   (bare name: gebs2180/<name>)");
    process.exit(2);
  }
  let exit = 0;
  for (const name of names) {
    try {
      const { full, problems } = checkRepo(name, checks);
      if (!problems.length) {
        console.log(`${full}: OK (auto-merge, delete branch on merge, ruleset: ${checks.join(", ")}`
          + " pinned to GitHub Actions, pull request with merge commits, no force push, no deletion)");
        continue;
      }
      exit = Math.max(exit, 1);
      console.log(`${full}: ${problems.length} missing`);
      for (const p of problems) console.log(`  - ${p}`);
    } catch (error) {
      exit = 2;
      console.error(`${name}: ${error.message}`);
    }
  }
  // exitCode, not exit(): lets piped output finish writing.
  process.exitCode = exit;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();

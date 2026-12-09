// Tests for critic-calibration.mjs. Run: node --test scripts/critic-calibration.test.mjs
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { parseCritic, templateSections } from "./check-briefs.mjs";
import { calibrationSet, compare, report, resetCritic } from "./critic-calibration.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const template = templateSections(readFileSync(join(root, "docs", "scout-brief.md"), "utf8"));
const repoBriefs = Object.fromEntries(readdirSync(join(root, "briefs")).filter((f) => f.endsWith(".md"))
  .map((f) => [f.slice(0, -3), readFileSync(join(root, "briefs", f), "utf8")]));

const s = (evidence, wtp, ease, risk, verdict) => ({ evidence, wtp, ease, risk, verdict });

test("the calibration set is the briefs hand-scored by Zach", () => {
  const set = calibrationSet(repoBriefs);
  assert.ok(Object.keys(set).length >= 4);
  assert.deepEqual(
    [set["2026-12-04-card-shop-release-drawings"].evidence, set["2026-12-04-card-shop-release-drawings"].verdict],
    [5, "test"],
  );
  assert.equal(set["2026-12-08-organizer-client-purchase-ledger"], undefined);
});

test("resetCritic empties only the Critic section", () => {
  const name = "2026-12-06-prerelease-seat-waitlist";
  const reset = resetCritic(repoBriefs[name], template.Critic);
  assert.equal(parseCritic(reset.split("## Critic")[1].split("## Results")[0]), null);
  assert.ok(!reset.includes("Hand-scored by Zach"));
  assert.equal(reset.split("## Critic")[0], repoBriefs[name].replace(/\r\n?/g, "\n").split("## Critic")[0]);
  assert.ok(reset.includes("## Results"));
});

test("compare reports bias, absolute difference, verdict and order agreement", () => {
  const zach = { a: s(5, 3, 8, 7, "test"), b: s(2, 2, 8, 9, "drop"), c: s(3, 3, 8, 8, "hold") };
  const critic = { a: s(6, 4, 7, 7, "test"), b: s(2, 3, 7, 6, "drop"), c: null };
  const { summary, rows } = compare(zach, critic);
  assert.equal(summary.scored, 2);
  assert.equal(summary.verdictsAgree, 2);
  assert.equal(summary.bias.evidence, 0.5);
  assert.equal(summary.bias.risk, -1.5);
  assert.equal(summary.meanAbs.wtp, 1);
  assert.deepEqual(summary.pairs, { same: 1, total: 1 });
  assert.equal(rows.find((r) => r.name === "c").critic, null);
  const text = report({ summary, rows }, { spend: "1.25", label: "after rubric change" });
  assert.match(text, /\| a \| 5 \/ 3 \/ 8 \/ 7, test \| 6 \/ 4 \/ 7 \/ 7, test \|/);
  assert.match(text, /\| c \| 3 \/ 3 \/ 8 \/ 8, hold \| not scored \|/);
  assert.match(text, /after rubric change \| 2 of 2 \| 1 of 1 \| \+0\.50 \/ \+1\.00 \/ -1\.00 \/ -1\.50 \| \$1\.25 \|/);
  assert.match(text, /noise/);
});

test("resetCritic refuses a brief with no Critic heading, and accepts a trailing space", () => {
  assert.throws(() => resetCritic("# x\n\n## Results\n", template.Critic), /no '## Critic'/);
  assert.ok(!resetCritic("## Critic \n\nHand-scored by Zach\n\n## Results\n", template.Critic).includes("Zach"));
});

test("a missing score is left out of the order count, and | in a label is escaped", () => {
  const zach = { a: s(5, 3, 1, 1, "test"), b: s(2, 2, 1, 1, "drop") };
  const critic = { a: s(null, 3, 1, 1, "test"), b: s(2, 2, 1, 1, "drop") };
  const result = compare(zach, critic);
  assert.deepEqual(result.summary.pairs, { same: 0, total: 0 });
  assert.match(report(result, { label: "a | b" }), /\| a \\\| b \|/);
});

test("pairs that disagree in order are counted, ties left out", () => {
  const zach = { a: s(5, 3, 1, 1, "test"), b: s(2, 2, 1, 1, "drop"), c: s(4, 4, 1, 1, "hold") };
  const critic = { a: s(2, 2, 1, 1, "drop"), b: s(5, 3, 1, 1, "test"), c: s(4, 4, 1, 1, "hold") };
  // Zach: a 8, b 4, c 8 → a=c tie skipped; a>b, c>b. Critic: a 4, b 8, c 8 → a<b, c=b tie skipped.
  assert.deepEqual(compare(zach, critic).summary.pairs, { same: 0, total: 1 });
});

// Tests for check-domains.mjs. Run: node --test scripts/check-domains.test.mjs
// No network: every lookup goes to a fake resolver. Every domain and address here is made up.
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import { checkDomains, extractAddresses, formatReport, main } from "./check-domains.mjs";

function dnsError(code) {
  return Object.assign(new Error(`queryX ${code}`), { code });
}

/**
 * A fake resolver: records { mx, a, aaaa } per domain; a missing record answers ENODATA, a missing domain ENOTFOUND,
 * and `fail` answers that error code for every query.
 */
function fakeResolver(zones) {
  const calls = [];
  const answer = (kind) => async (domain) => {
    calls.push(`${kind} ${domain}`);
    const zone = zones[domain];
    if (!zone) throw dnsError("ENOTFOUND");
    if (zone.fail) throw dnsError(zone.fail);
    if (!zone[kind] || zone[kind].length === 0) throw dnsError("ENODATA");
    return zone[kind];
  };
  return { calls, resolveMx: answer("mx"), resolve4: answer("a"), resolve6: answer("aaaa") };
}

const ZONES = {
  "spotless.example": { mx: [{ exchange: "mx1.mailhost.example", priority: 10 }] },
  "brightpane.example": { a: ["192.0.2.10"] },
  "oldsite.example": {},
  "nullmx.example": { mx: [{ exchange: "", priority: 0 }], a: ["192.0.2.11"] },
  "flaky.example": { fail: "ETIMEOUT" },
};

test("a domain with an MX record is ok", async () => {
  const [result] = await checkDomains(["owner@spotless.example"], fakeResolver(ZONES));
  assert.equal(result.domain, "spotless.example");
  assert.equal(result.status, "ok");
});

test("a domain with no MX but an A record is ok, marked A only", async () => {
  const [result] = await checkDomains(["hello@brightpane.example"], fakeResolver(ZONES));
  assert.equal(result.status, "a-only");
  assert.match(formatReport([result]), /brightpane\.example.*A only/);
});

test("a domain with neither is listed as no mail", async () => {
  const results = await checkDomains(["info@oldsite.example", "x@gone.example"], fakeResolver(ZONES));
  assert.deepEqual(
    results.map((r) => [r.domain, r.status]),
    [
      ["gone.example", "no-mail"],
      ["oldsite.example", "no-mail"],
    ],
  );
  const report = formatReport(results);
  assert.match(report, /no mail/i);
  assert.match(report, /info@oldsite\.example/);
});

test("a null MX (RFC 7505) means no mail, even with an A record", async () => {
  const [result] = await checkDomains(["a@nullmx.example"], fakeResolver(ZONES));
  assert.equal(result.status, "no-mail");
});

test("a lookup that fails for another reason is reported, not passed", async () => {
  const [result] = await checkDomains(["a@flaky.example"], fakeResolver(ZONES));
  assert.equal(result.status, "error");
  assert.match(formatReport([result]), /ETIMEOUT/);
});

test("each domain is looked up once, and the A fallback only when there is no MX", async () => {
  const resolver = fakeResolver(ZONES);
  await checkDomains(["a@spotless.example", "B@Spotless.Example", "c@spotless.example"], resolver);
  assert.deepEqual(resolver.calls, ["mx spotless.example"]);
});

test("addresses are read from any text, such as a CSV batch file, once each", () => {
  const csv = 'business,contact_email\n"Spotless, Example",Owner@Spotless.Example\nBright Pane,hello@brightpane.example\nagain,owner@spotless.example\n';
  assert.deepEqual(extractAddresses(csv), ["owner@spotless.example", "hello@brightpane.example"]);
});

test("main takes a batch file or addresses, prints the report and exits 1 when any domain fails", async () => {
  const dir = mkdtempSync(join(tmpdir(), "check-domains-"));
  const file = join(dir, "batch.csv");
  writeFileSync(file, "contact_email\nowner@spotless.example\ninfo@oldsite.example\n");
  const lines = [];
  const out = (line) => lines.push(line);

  assert.equal(await main([file], { resolver: fakeResolver(ZONES), out }), 1);
  assert.match(lines.join("\n"), /oldsite\.example/);

  lines.length = 0;
  assert.equal(await main(["owner@spotless.example", "hello@brightpane.example"], { resolver: fakeResolver(ZONES), out }), 0);
  assert.match(lines.join("\n"), /2 domains/);

  assert.equal(await main([], { resolver: fakeResolver(ZONES), out }), 2);
});

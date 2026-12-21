#!/usr/bin/env node
/**
 * Domain check before each outreach batch (N2, outreach comparison, adopted 2026-12-21). For each address's domain it
 * looks up the MX record, falling back to an A or AAAA record (RFC 5321's implicit MX), and lists the domains with
 * neither, so Zach drops or replaces those contacts before sending. A certain bounce costs reputation and counts
 * towards the 5% bounce stop.
 *
 *   node scripts/check-domains.mjs C:\path\to\batch.csv
 *   node scripts/check-domains.mjs owner@spotless.example hello@brightpane.example
 *
 * A file argument is read as text and every address in it is checked, so the private send log or a batch CSV works
 * as it is. Read-only DNS through the system's resolver: no service, no account, no key. Nothing is written.
 *
 * Exit code: 0 when every domain takes mail, 1 when any has no mail or a lookup failed, 2 on bad usage.
 */
import { Resolver } from "node:dns/promises";
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const ADDRESS = /[a-z0-9._%+'-]+@([a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+)/gi;
/** Answers that mean "no such record", as opposed to a lookup that failed. */
const NO_RECORD = new Set(["ENODATA", "ENOTFOUND", "NODATA", "NOTFOUND"]);

/** Every address in the text, lowercased, once each, in first-seen order. */
export function extractAddresses(text) {
  const seen = new Set();
  for (const match of text.matchAll(ADDRESS)) seen.add(match[0].toLowerCase().replace(/^['.]+|[.']+$/g, ""));
  return [...seen];
}

/** The records of one kind, or [] when the domain has none; throws for any other failure. */
async function records(lookup, domain) {
  try {
    return await lookup(domain);
  } catch (error) {
    if (NO_RECORD.has(error?.code)) return [];
    throw error;
  }
}

async function checkDomain(domain, resolver) {
  try {
    const mx = await records((d) => resolver.resolveMx(d), domain);
    if (mx.length > 0) {
      // RFC 7505 null MX: a single record pointing at "." says the domain takes no mail.
      const isNull = mx.every((r) => r.exchange === "" || r.exchange === ".");
      return isNull ? { status: "no-mail", detail: "null MX" } : { status: "ok", detail: mx[0].exchange };
    }
    const a = await records((d) => resolver.resolve4(d), domain);
    const aaaa = a.length > 0 ? [] : await records((d) => resolver.resolve6(d), domain);
    if (a.length > 0 || aaaa.length > 0) return { status: "a-only", detail: (a[0] ?? aaaa[0]).toString() };
    return { status: "no-mail", detail: "no MX, A or AAAA record" };
  } catch (error) {
    return { status: "error", detail: error?.code ?? String(error?.message ?? error) };
  }
}

/**
 * One result per domain, sorted by domain: { domain, status: ok | a-only | no-mail | error, detail, addresses }.
 * `resolver` has resolveMx, resolve4 and resolve6, like node:dns/promises.
 */
export async function checkDomains(addresses, resolver) {
  const byDomain = new Map();
  for (const address of addresses) {
    const clean = address.trim().toLowerCase();
    const domain = clean.slice(clean.lastIndexOf("@") + 1).replace(/\.$/, "");
    if (!clean.includes("@") || !domain) continue;
    if (!byDomain.has(domain)) byDomain.set(domain, []);
    if (!byDomain.get(domain).includes(clean)) byDomain.get(domain).push(clean);
  }
  const domains = [...byDomain.keys()].sort();
  const results = [];
  for (const domain of domains) {
    results.push({ domain, ...(await checkDomain(domain, resolver)), addresses: byDomain.get(domain) });
  }
  return results;
}

export function formatReport(results) {
  const lines = [];
  const noMail = results.filter((r) => r.status === "no-mail");
  const failed = results.filter((r) => r.status === "error");
  const aOnly = results.filter((r) => r.status === "a-only");
  const ok = results.filter((r) => r.status === "ok");
  if (noMail.length > 0) {
    lines.push(`No mail (drop or replace before sending): ${noMail.length}`);
    for (const r of noMail) lines.push(`  ${r.domain} (${r.detail}): ${r.addresses.join(", ")}`);
  }
  if (failed.length > 0) {
    lines.push(`Lookup failed (run again; don't send until it passes): ${failed.length}`);
    for (const r of failed) lines.push(`  ${r.domain} (${r.detail}): ${r.addresses.join(", ")}`);
  }
  for (const r of aOnly) lines.push(`${r.domain}: ok, A only (no MX; mail goes to ${r.detail})`);
  lines.push(
    `${results.length} domains: ${ok.length} with MX, ${aOnly.length} A only, ${noMail.length} no mail, ${failed.length} failed.`,
  );
  return lines.join("\n");
}

export async function main(argv, { resolver = new Resolver({ timeout: 5000, tries: 2 }), out = console.log } = {}) {
  if (argv.length === 0) {
    out("Usage: node scripts/check-domains.mjs <batch file> | <address> [<address> ...]");
    return 2;
  }
  const addresses = [];
  for (const arg of argv) {
    if (arg.includes("@") && !existsSync(arg)) addresses.push(...extractAddresses(arg));
    else addresses.push(...extractAddresses(readFileSync(arg, "utf8")));
  }
  if (addresses.length === 0) {
    out("No addresses found.");
    return 2;
  }
  const results = await checkDomains(addresses, resolver);
  out(formatReport(results));
  return results.some((r) => r.status === "no-mail" || r.status === "error") ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  process.exitCode = await main(process.argv.slice(2));
}

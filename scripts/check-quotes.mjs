#!/usr/bin/env node
// Quote check for briefs (demand-side comparison N2, adopted 2026-12-20): for each quoted source in a brief's Evidence
// table and `## More evidence`, fetch the cited page and say whether the quote is on it. Report-only: it fails nothing,
// and the scout and critic prompts don't know about it. See docs/guards.md, "Quote check".
//
// Results, per quote:
//   found               every word of the quote is on the page, in order, as one run (an ellipsis may join runs)
//   not found           the page was read and the quote isn't on it, word for word
//   too short to check  fewer than four words: too easy to find by chance, so never "found"
//   unreadable          the page answered with an error, timed out, isn't HTML or text, or has too little text without
//                       scripts to judge; the note says which. No second try by another route.
//   not fetched         reddit (docs/scout-brief.md, "Sources scouts can't read"), a URL that isn't https, or a host
//                       that is or resolves to a private or loopback address; no request is made. The host is looked
//                       up once per hop and the request connects to the address that was checked.
//   no URL              the quote's row or item has no link
//
// Usage:
//   node scripts/check-quotes.mjs [--json] [<brief> ...]   every brief in briefs/ when none is given
// Prints a Markdown table (or JSON with --json). Exit 0 whatever the results; 2 only for a bad option or a missing file.

import { lookup as dnsLookup } from "node:dns/promises";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { request as httpsRequest } from "node:https";
import { BlockList, isIP } from "node:net";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Readable, pipeline } from "node:stream";
import { createBrotliDecompress, createGunzip, createInflate } from "node:zlib";

import { markInvisible, sanitizeLine } from "./agent-text.mjs";
import { parseFrontMatter } from "./check-briefs.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");

export const MIN_WORDS = 4;
// A page with fewer words than this, on which the quote isn't found, is reported unreadable: its text is probably
// drawn by scripts, which this check doesn't run.
export const MIN_PAGE_WORDS = 80;
// The most words an ellipsis in a quote may stand for.
export const MAX_GAP = 60;
const NEGATIONS = new Set(["not", "no", "never", "nor"]);
const TIMEOUT_MS = 15_000;
const MAX_BYTES = 5 * 1024 * 1024;
const MAX_REDIRECTS = 5;
const USER_AGENT = "check-quotes/1 (reads one page per cited source; report-only)";
const SECTIONS = new Set(["Evidence", "More evidence"]);

// ---- Words and matching ---------------------------------------------------------------------------------------------

/**
 * The text as a list of lowercase words. Curly and straight apostrophes are the same; "n't" and "cannot" become a
 * separate "not", so a quote that drops one from the page differs by a whole word. Other punctuation separates words.
 */
export function words(text) {
  return String(text)
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u2018\u2019\u201B\u2032\u02BC`\u00B4]/g, "'")
    .replace(/\bcannot\b/g, "can not")
    .replace(/n't\b/g, " not")
    .replace(/'/g, "")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

const ELLIPSIS = /\[\s*(?:\.{3}|…)\s*\]|\.{3,}|…/;

/**
 * "found", "not found" or "too short to check". Each part of the quote (split at an ellipsis) must appear on the page
 * as an unbroken run of words, the parts in order; what an ellipsis stands for is at most MAX_GAP words and has no
 * "not", "no", "never" or "nor" in it.
 */
export function matchQuote(quote, page) {
  const parts = String(quote).split(ELLIPSIS).map(words).filter((p) => p.length);
  const total = parts.reduce((n, p) => n + p.length, 0);
  if (total < MIN_WORDS) return "too short to check";
  const pageWords = Array.isArray(page) ? page : words(page);
  const runAt = (part, at) => part.every((w, i) => pageWords[at + i] === w);

  for (let start = 0; start + parts[0].length <= pageWords.length; start++) {
    if (!runAt(parts[0], start)) continue;
    let end = start + parts[0].length;
    let ok = true;
    for (const part of parts.slice(1)) {
      let next = -1;
      for (let s = end; s <= end + MAX_GAP && s + part.length <= pageWords.length; s++) {
        if (runAt(part, s)) {
          next = s;
          break;
        }
        if (NEGATIONS.has(pageWords[s])) break;
      }
      if (next < 0) {
        ok = false;
        break;
      }
      end = next + part.length;
    }
    if (ok) return "found";
  }
  return "not found";
}

// ---- Page text ------------------------------------------------------------------------------------------------------

const NAMED = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ensp: " ", emsp: " ", thinsp: " ",
  ldquo: "“", rdquo: "”", lsquo: "‘", rsquo: "’", sbquo: "‚", bdquo: "„", laquo: "«", raquo: "»",
  mdash: "—", ndash: "–", hellip: "…", copy: "©", reg: "®", trade: "™", middot: "·", bull: "•", shy: "",
};

function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z][a-z0-9]*);/gi, (m, e) => {
    if (e[0] === "#") {
      const cp = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : " ";
    }
    return NAMED[e.toLowerCase()] ?? m;
  });
}

/** The readable text of an HTML page: no comments, scripts, styles or templates; tags become spaces. */
export function pageText(html) {
  return decodeEntities(String(html)
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|template|svg)\b[\s\S]*?<\/\1\s*>/gi, " ")
    .replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

// ---- Quotes in a brief ----------------------------------------------------------------------------------------------

const URL_RE = /<(https?:\/\/[^\s>]+)>|(https?:\/\/[^\s<>|")\]]+)/;
const QUOTE_RE = /"([^"]+)"|“([^”]+)”/g;

/**
 * Each quoted passage in the Evidence table and `## More evidence`, with the URL of its table row, list item or
 * paragraph (null if it has none). Code fences are skipped.
 */
export function extractQuotes(text) {
  const { body } = parseFrontMatter(text);
  const out = [];
  let section = null;
  let fence = false;
  let item = null;
  const flush = () => {
    if (item && section) {
      const m = URL_RE.exec(item);
      const url = m ? (m[1] ?? m[2].replace(/[.,;:!?]+$/, "")) : null;
      for (const q of item.matchAll(QUOTE_RE)) {
        const quote = (q[1] ?? q[2]).replace(/\s+/g, " ").trim();
        if (quote) out.push({ section, url, quote });
      }
    }
    item = null;
  };
  for (const line of body.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) {
      flush();
      fence = !fence;
      continue;
    }
    if (fence) continue;
    const h = /^#{1,6} (.+?)\s*$/.exec(line);
    if (h) {
      flush();
      section = /^## /.test(line) && SECTIONS.has(h[1]) ? h[1] : null;
      continue;
    }
    if (!line.trim()) flush();
    else if (/^\s*\|/.test(line)) {
      flush();
      item = line;
      flush();
    } else if (item === null || /^\s*([-*+]|\d+[.)])\s/.test(line)) {
      flush();
      item = line;
    } else item += ` ${line}`;
  }
  flush();
  return out;
}

// ---- Fetching -------------------------------------------------------------------------------------------------------

const blocked = new BlockList();
for (const [net, prefix] of [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16], ["172.16.0.0", 12],
  ["192.0.0.0", 24], ["192.0.2.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15], ["198.51.100.0", 24],
  ["203.0.113.0", 24], ["224.0.0.0", 3],
]) blocked.addSubnet(net, prefix, "ipv4");
for (const [net, prefix] of [
  ["::", 127], ["64:ff9b::", 96], ["100::", 64], ["2001:db8::", 32], ["fc00::", 7], ["fe80::", 10],
  ["ff00::", 8],
]) blocked.addSubnet(net, prefix, "ipv6");

/** True for a loopback, private, link-local, reserved or IPv4-mapped address. */
export function isPrivateAddress(address) {
  const family = isIP(address);
  if (!family) return true;
  return blocked.check(address, family === 4 ? "ipv4" : "ipv6");
}

const isReddit = (host) => ["reddit.com", "redd.it", "redditmedia.com", "redditstatic.com"]
  .some((d) => host === d || host.endsWith(`.${d}`));

/**
 * Where a URL may be fetched: { address, family }, the one address the request must connect to, or { refused } with
 * why it isn't fetched. The host is looked up here, once; the fetch then connects to this address and does no lookup
 * of its own, so a host that answers differently the second time can't move the request to a private address.
 */
async function target(url, lookup) {
  const refuse = (result, note) => ({ refused: { result, note } });
  let u;
  try {
    u = new URL(url);
  } catch {
    return refuse("not fetched", "not a URL");
  }
  if (u.protocol !== "https:") return refuse("not fetched", `${u.protocol} URL: only https is fetched`);
  if (u.username || u.password) return refuse("not fetched", "URL carries a user name or password");
  const host = u.hostname.toLowerCase().replace(/^\[|\]$/g, "").replace(/\.$/, "");
  if (isReddit(host)) return refuse("not fetched", "reddit is not read (docs/scout-brief.md)");
  if (host === "localhost" || host.endsWith(".localhost")) return refuse("not fetched", "loopback host");
  if (isIP(host)) {
    return isPrivateAddress(host)
      ? refuse("not fetched", "private or loopback address")
      : { address: host, family: isIP(host) };
  }
  let addresses;
  try {
    addresses = await lookup(host, { all: true, verbatim: true });
  } catch (e) {
    return refuse("unreadable", `host not found (${e.code ?? e.message})`);
  }
  if (!addresses?.length) return refuse("not fetched", "host resolves to no address");
  const bad = addresses.find((a) => isPrivateAddress(a.address));
  if (bad) return refuse("not fetched", `host resolves to a private or loopback address (${bad.address})`);
  const { address } = addresses[0];
  return { address, family: isIP(address) };
}

const DECODERS = {
  gzip: () => createGunzip(),
  "x-gzip": () => createGunzip(),
  deflate: () => createInflate(),
  br: () => createBrotliDecompress(),
};

/**
 * One GET over https to `address`, with no DNS lookup: the URL's host is still sent as the Host header and the TLS
 * server name, and the certificate is checked against it. No redirects are followed and no socket is reused. The
 * caller checks the address first (fetchPage does). Resolves to { status, headers, body } with a web stream body, the
 * parts of a Response that fetchPage reads.
 */
export function pinnedFetch(url, { address, family, signal, headers = {} } = {}) {
  if (!address || !family) return Promise.reject(new Error("pinnedFetch needs a checked address"));
  const u = new URL(url);
  return new Promise((done, fail) => {
    const req = httpsRequest({
      hostname: u.hostname.replace(/^\[|\]$/g, ""),
      port: u.port || 443,
      path: `${u.pathname}${u.search}`,
      method: "GET",
      headers: { ...headers, "accept-encoding": "gzip, deflate, br" },
      agent: false,
      signal,
      lookup: (_host, opts, cb) => (opts?.all ? cb(null, [{ address, family }]) : cb(null, address, family)),
    }, (res) => {
      const resHeaders = new Headers();
      for (let i = 0; i + 1 < res.rawHeaders.length; i += 2) {
        try {
          resHeaders.append(res.rawHeaders[i], res.rawHeaders[i + 1]);
        } catch {
          // a header Headers won't hold; fetchPage reads only content-type and location
        }
      }
      const decoder = DECODERS[(res.headers["content-encoding"] ?? "").trim().toLowerCase()]?.();
      let stream = res;
      // pipeline, not pipe: a response that closes early becomes an error on the decoded stream, not a hang
      if (decoder) stream = pipeline(res, decoder, () => {});
      stream.on("close", () => res.destroy()); // a cancelled or finished body frees the socket
      done({ status: res.statusCode, headers: resHeaders, body: Readable.toWeb(stream) });
    });
    req.on("error", fail);
    req.end();
  });
}

/** A TextDecoder for the response's charset, UTF-8 when it names none or one TextDecoder doesn't know. */
function decoderFor(contentType) {
  const label = /;\s*charset\s*=\s*"?([^";\s]+)/i.exec(contentType ?? "")?.[1];
  try {
    return new TextDecoder(label ?? "utf-8");
  } catch {
    return new TextDecoder("utf-8");
  }
}

async function readCapped(res) {
  if (!res.body) return "";
  const decoder = decoderFor(res.headers.get("content-type"));
  const reader = res.body.getReader();
  const chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    size += value.length;
    if (size >= MAX_BYTES) {
      await reader.cancel();
      break;
    }
  }
  return decoder.decode(Buffer.concat(chunks).subarray(0, MAX_BYTES));
}

/**
 * Fetches a cited page: { result: "ok", text, url } with its readable text, or { result: "unreadable" | "not fetched",
 * note }. Redirects are followed by hand, at most five, and each target is checked like the first URL. Each hop's host is
 * looked up once and the request is pinned to the address that was checked (pinnedFetch); a test's fetchImpl gets
 * that address as `address` and `family`.
 */
export async function fetchPage(url, { fetchImpl = pinnedFetch, lookup = dnsLookup, timeoutMs = TIMEOUT_MS } = {}) {
  let current = url;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    const { refused, address, family } = await target(current, lookup);
    if (refused) return hop ? { ...refused, note: `redirected to ${current}: ${refused.note}` } : refused;
    const signal = AbortSignal.timeout(timeoutMs);
    let res;
    try {
      res = await fetchImpl(current, {
        address,
        family,
        redirect: "manual",
        signal,
        headers: { "user-agent": USER_AGENT, accept: "text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.1" },
      });
    } catch (e) {
      return failed(e, timeoutMs, signal);
    }
    if (res.status !== 200) res.body?.cancel?.().catch(() => {});
    if ([301, 302, 303, 307, 308].includes(res.status)) {
      const location = res.headers.get("location");
      if (!location) return { result: "unreadable", note: `HTTP ${res.status} with no Location` };
      try {
        current = new URL(location, current).href;
      } catch {
        return { result: "unreadable", note: `HTTP ${res.status} to a bad Location` };
      }
      continue;
    }
    if (res.status !== 200) return { result: "unreadable", note: `HTTP ${res.status}` };
    const type = (res.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
    const html = type === "text/html" || type === "application/xhtml+xml";
    if (!html && type !== "text/plain") {
      res.body?.cancel?.().catch(() => {});
      return { result: "unreadable", note: `not a web page (${type || "no type"})` };
    }
    let body;
    try {
      body = await readCapped(res);
    } catch (e) {
      return failed(e, timeoutMs, signal); // the timeout also covers the body
    }
    return { result: "ok", text: html ? pageText(body) : body, url: current };
  }
  return { result: "unreadable", note: `more than ${MAX_REDIRECTS} redirects` };
}

// Over https a timeout after the headers destroys the socket and the body fails with ECONNRESET, so the signal decides.
function failed(e, timeoutMs, signal) {
  if (signal?.aborted || e?.name === "TimeoutError" || e?.name === "AbortError") {
    return { result: "unreadable", note: `timed out after ${Math.round(timeoutMs / 1000)} s` };
  }
  return { result: "unreadable", note: `request failed (${e?.cause?.code ?? e?.code ?? e?.message ?? e})` };
}

// ---- The check ------------------------------------------------------------------------------------------------------

/** One row per quote across the briefs ([{ file, text }]): { file, section, url, quote, result, note }. */
export async function checkQuotes(briefs, deps = {}) {
  const pages = new Map();
  const rows = [];
  for (const { file, text } of briefs) {
    for (const q of extractQuotes(text)) {
      const row = { file, ...q, result: "", note: "" };
      rows.push(row);
      if (!q.url) {
        row.result = "no URL";
        continue;
      }
      if (matchQuote(q.quote, "") === "too short to check") {
        row.result = "too short to check";
        continue;
      }
      if (!pages.has(q.url)) {
        const page = await fetchPage(q.url, deps);
        pages.set(q.url, page.result === "ok" ? { ...page, words: words(page.text) } : page);
      }
      const page = pages.get(q.url);
      if (page.result !== "ok") {
        row.result = page.result;
        row.note = page.note;
        continue;
      }
      row.result = matchQuote(q.quote, page.words);
      if (row.result === "not found" && page.words.length < MIN_PAGE_WORDS) {
        row.result = "unreadable";
        row.note = `page has ${page.words.length} words without scripts; it may need a browser`;
      }
    }
  }
  return rows;
}

const RESULTS = ["found", "not found", "too short to check", "unreadable", "not fetched", "no URL"];

export function summarize(rows) {
  const counts = Object.fromEntries(RESULTS.map((r) => [r, rows.filter((x) => x.result === r).length]));
  const parts = RESULTS.filter((r) => counts[r]).map((r) => `${counts[r]} ${r}`);
  return { counts, line: `${rows.length} quote${rows.length === 1 ? "" : "s"}: ${parts.join(", ") || "none"}` };
}

const cell = (text, max = 0) => {
  let t = String(text ?? "").replace(/\s+/g, " ").trim();
  if (max && t.length > max) t = `${t.slice(0, max - 1)}…`;
  return sanitizeLine(t).replace(/\|/g, "\\|");
};

/** A Markdown table of the rows, for a PR body, then a one-line count. Brief text is shown as plain text. */
export function formatTable(rows) {
  const lines = ["| Brief | Quote | URL | Result | Note |", "|---|---|---|---|---|"];
  for (const r of rows) {
    const url = r.url ? `<${markInvisible(r.url).text.replace(/[<>|\s]/g, encodeURIComponent)}>` : "";
    lines.push(`| ${cell(basename(r.file))} | ${cell(r.quote, 120)} | ${url} | ${r.result} | ${cell(r.note)} |`);
  }
  return `${lines.join("\n")}\n\n${summarize(rows).line}`;
}

// ---- Command line ---------------------------------------------------------------------------------------------------

function usage(message) {
  if (message) console.error(message);
  console.error("Usage: node scripts/check-quotes.mjs [--json] [<brief> ...]");
  process.exit(2);
}

async function main() {
  const argv = process.argv.slice(2);
  const json = argv.includes("--json");
  const files = []; // { file: as shown, path: as read }
  for (const a of argv) {
    if (a === "--json") continue;
    if (a.startsWith("-")) usage(`Unknown option: ${a}`);
    files.push({ file: a.replace(/\\/g, "/"), path: resolve(a) });
  }
  if (!files.length) {
    const dir = join(root, "briefs");
    for (const f of readdirSync(dir).filter((f) => f.endsWith(".md") && f !== "README.md").sort()) {
      files.push({ file: `briefs/${f}`, path: join(dir, f) });
    }
  }
  const briefs = files.map(({ file, path }) => {
    if (!existsSync(path)) usage(`No such file: ${file}`);
    return { file, text: readFileSync(path, "utf8") };
  });
  const rows = await checkQuotes(briefs);
  if (json) console.log(JSON.stringify({ rows, counts: summarize(rows).counts }, null, 2));
  else console.log(formatTable(rows));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();

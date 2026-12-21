// Tests for check-quotes.mjs. Run: node --test scripts/check-quotes.test.mjs
// No network: every page comes from scripts/fixtures/check-quotes/ through a fake fetch, and every address lookup is
// a fake. All page text and brief text here is made up.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import {
  checkQuotes, extractQuotes, fetchPage, formatTable, matchQuote, pageText,
} from "./check-quotes.mjs";

const fixtures = join(dirname(fileURLToPath(import.meta.url)), "fixtures", "check-quotes");
const fixture = (name) => readFileSync(join(fixtures, name), "utf8");

const publicLookup = async () => [{ address: "93.184.215.14", family: 4 }];

/** A fake fetch serving { url: { status, body, headers } }; records every URL asked for. */
function fakeFetch(pages) {
  const calls = [];
  const inits = [];
  const fn = async (url, init) => {
    calls.push(url);
    inits.push(init);
    const page = pages[url];
    if (!page) throw new Error(`test asked for an unexpected URL: ${url}`);
    if (page.error) throw page.error;
    return new Response(page.body ?? "", {
      status: page.status ?? 200,
      headers: { "content-type": "text/html; charset=utf-8", ...page.headers },
    });
  };
  fn.calls = calls;
  fn.inits = inits;
  return fn;
}

// ---- Matching: the expected values from the brief -------------------------------------------------------------------

test("a quote with an extra word on the page is not found", () => {
  assert.equal(matchQuote("I track returns in a spreadsheet", "I track my returns in a spreadsheet"), "not found");
});

test("case, spacing and punctuation differences are found", () => {
  assert.equal(matchQuote("I track returns in a spreadsheet", "I Track returns in a  spreadsheet."), "found");
});

test("a dropped negation is not found", () => {
  assert.equal(matchQuote("this is worth paying for", "this is not worth paying for"), "not found");
});

test("a dropped n't is not found", () => {
  assert.equal(matchQuote("she is ready to switch", "and that she isn't ready to switch"), "not found");
  assert.equal(matchQuote("we did keep any of them", "We didn't keep any of them"), "not found");
});

test("a dropped no or never is not found", () => {
  assert.equal(matchQuote("there is way to split receipts", "there is no way to split receipts"), "not found");
  assert.equal(matchQuote("the statement matches the receipts", "the statement never matches the receipts"),
    "not found");
});

test("curly and straight quotes and apostrophes are the same", () => {
  assert.equal(matchQuote("It’s a bookkeeping nightmare", "A reader wrote: \"It's a bookkeeping nightmare\""), "found");
  assert.equal(matchQuote("It's a bookkeeping nightmare", "wrote “It’s a bookkeeping nightmare” and"), "found");
});

test("a quote that keeps the page's n't is found", () => {
  assert.equal(matchQuote("she isn't ready to switch", "and that she isn’t ready to switch."), "found");
});

test("a missing word is not found", () => {
  assert.equal(matchQuote("I track refunds in a spreadsheet", "I track returns in a spreadsheet"), "not found");
});

test("words must be whole words", () => {
  assert.equal(matchQuote("track return in a spreadsheet", "I track returns in a spreadsheet"), "not found");
});

test("a quote of fewer than four words is too short to check, never found", () => {
  assert.equal(matchQuote("a bookkeeping nightmare", "It's a bookkeeping nightmare"), "too short to check");
});

test("an ellipsis splits a quote into parts found in order", () => {
  const page = "We tried three apps. We kept one of them past the trial, because none of them could split";
  assert.equal(matchQuote("We tried three apps … none of them could split", page), "found");
  assert.equal(matchQuote("We tried three apps... none of them could split", page), "found");
  assert.equal(matchQuote("none of them could split ... We tried three apps", page), "not found");
});

test("an ellipsis over a negation is not found", () => {
  const page = "This is a tool I would not pay for under any plan";
  assert.equal(matchQuote("This is a tool I would ... pay for under any plan", page), "not found");
});

test("an ellipsis part shorter than two words still counts toward length", () => {
  assert.equal(matchQuote("We tried … apps", "We tried three apps"), "too short to check");
});

// ---- Page text ------------------------------------------------------------------------------------------------------

test("page text drops scripts, styles and comments and decodes entities", () => {
  const text = pageText(fixture("shop-blog.html"));
  assert.match(text, /I Track returns in a\s+spreadsheet/);
  assert.match(text, /“It’s a bookkeeping nightmare”/);
  assert.match(text, /\$20 to \$35/);
  assert.doesNotMatch(text, /hidden = /);
  assert.doesNotMatch(text, /font-style/);
  assert.doesNotMatch(text, /Made-up page/);
});

// ---- Pulling quotes out of a brief ----------------------------------------------------------------------------------

const BRIEF = `---
id: 2026-12-10-invented
---

# An invented brief

## Problem

A quote here is not evidence: "this line is in the Problem section only".

## Evidence

| Source | Date | What it shows |
|---|---|---|
| <https://shop.example/blog> | 2026-01-01 | An owner: "I track returns in a spreadsheet" and later “none of them could split one receipt”. |
| <https://forum.example/t/1> | 2026-02-01 | No quote on this row, only a summary. |
| <https://forum.example/t/2> | 2026-02-02 | A member: "a bookkeeping nightmare". |

## Who pays

Owners.

## More evidence

- <https://other.example/post>, 2026-03-01: a reader said "we gave up on the third app after a month".
- A line with a quote and no link: "this has nowhere to be checked".
`;

test("quotes come from the Evidence table and More evidence, each with its row's URL", () => {
  assert.deepEqual(extractQuotes(BRIEF), [
    { section: "Evidence", url: "https://shop.example/blog", quote: "I track returns in a spreadsheet" },
    { section: "Evidence", url: "https://shop.example/blog", quote: "none of them could split one receipt" },
    { section: "Evidence", url: "https://forum.example/t/2", quote: "a bookkeeping nightmare" },
    { section: "More evidence", url: "https://other.example/post", quote: "we gave up on the third app after a month" },
    { section: "More evidence", url: null, quote: "this has nowhere to be checked" },
  ]);
});

test("a row in a code fence is not read", () => {
  const brief = "## Evidence\n\n```\n| <https://a.example/> | x | \"quoted inside a fence here\" |\n```\n";
  assert.deepEqual(extractQuotes(brief), []);
});

// ---- Fetching -------------------------------------------------------------------------------------------------------

test("a 404 is unreadable, with the status", async () => {
  const fetchImpl = fakeFetch({ "https://shop.example/gone": { status: 404, body: "Not found" } });
  const page = await fetchPage("https://shop.example/gone", { fetchImpl, lookup: publicLookup });
  assert.equal(page.result, "unreadable");
  assert.match(page.note, /404/);
});

test("a 403 and a 429 are unreadable, with no second request", async () => {
  for (const status of [403, 429]) {
    const fetchImpl = fakeFetch({ "https://shop.example/x": { status } });
    const page = await fetchPage("https://shop.example/x", { fetchImpl, lookup: publicLookup });
    assert.equal(page.result, "unreadable");
    assert.match(page.note, new RegExp(String(status)));
    assert.equal(fetchImpl.calls.length, 1);
  }
});

test("a timeout is unreadable", async () => {
  const error = Object.assign(new Error("aborted"), { name: "TimeoutError" });
  const fetchImpl = fakeFetch({ "https://slow.example/": { error } });
  const page = await fetchPage("https://slow.example/", { fetchImpl, lookup: publicLookup });
  assert.equal(page.result, "unreadable");
  assert.match(page.note, /timed out/);
});

test("a body that fails part way is unreadable, not a crash", async () => {
  const body = new ReadableStream({
    pull() {
      throw Object.assign(new Error("aborted"), { name: "TimeoutError" });
    },
  });
  const fetchImpl = async () => new Response(body, { headers: { "content-type": "text/html" } });
  const page = await fetchPage("https://slow.example/body", { fetchImpl, lookup: publicLookup });
  assert.equal(page.result, "unreadable");
  assert.match(page.note, /timed out/);
});

test("a body cut off by the timeout is reported as timed out, whatever error the socket gives", async () => {
  // Over https a timeout after the headers destroys the socket, and the body fails with ECONNRESET, not AbortError.
  const fetchImpl = async (_url, init) => new Response(new ReadableStream({
    pull: () => new Promise((_, fail) => init.signal.addEventListener("abort", () => {
      fail(Object.assign(new Error("aborted"), { code: "ECONNRESET" }));
    })),
  }), { headers: { "content-type": "text/html" } });
  const page = await fetchPage("https://slow.example/body", { fetchImpl, lookup: publicLookup, timeoutMs: 50 });
  assert.equal(page.result, "unreadable");
  assert.match(page.note, /timed out/);
});

test("a page in windows-1252 is decoded by its charset", async () => {
  // "There’s a healthy fear of scalping" with the curly apostrophe as byte 0x92.
  const bytes = Buffer.concat([Buffer.from("<p>There"), Buffer.from([0x92]), Buffer.from("s a healthy fear of scalping</p>")]);
  const fetchImpl = async () => new Response(bytes, { headers: { "content-type": "text/html; charset=windows-1252" } });
  const page = await fetchPage("https://news.example/a", { fetchImpl, lookup: publicLookup });
  assert.equal(page.result, "ok");
  assert.equal(matchQuote("There’s a healthy fear of scalping", page.text), "found");
});

test("a page that is not HTML or text is unreadable", async () => {
  const fetchImpl = fakeFetch({
    "https://shop.example/file": { body: "%PDF-1.7", headers: { "content-type": "application/pdf" } },
  });
  const page = await fetchPage("https://shop.example/file", { fetchImpl, lookup: publicLookup });
  assert.equal(page.result, "unreadable");
  assert.match(page.note, /application\/pdf/);
});

test("reddit and http URLs, and private or loopback hosts, are not fetched and make no request", async () => {
  const fetchImpl = fakeFetch({});
  const urls = [
    "https://www.reddit.com/r/invented/comments/1",
    "https://old.reddit.com/r/invented",
    "https://redd.it/abc",
    "http://shop.example/blog",
    "https://127.0.0.1/",
    "https://localhost/",
    "https://10.1.2.3/",
    "https://[::1]/",
    "https://[::ffff:127.0.0.1]/",
    "https://[fd00::1]/",
  ];
  for (const url of urls) {
    const page = await fetchPage(url, { fetchImpl, lookup: publicLookup });
    assert.equal(page.result, "not fetched", url);
  }
  assert.equal(fetchImpl.calls.length, 0);
});

test("a host that resolves to a private address is not fetched", async () => {
  const fetchImpl = fakeFetch({});
  const lookup = async () => [{ address: "192.168.1.20", family: 4 }];
  const page = await fetchPage("https://intranet.example/", { fetchImpl, lookup });
  assert.equal(page.result, "not fetched");
  assert.equal(fetchImpl.calls.length, 0);
});

test("a redirect to a private address or to reddit is not followed", async () => {
  const fetchImpl = fakeFetch({
    "https://shop.example/a": { status: 302, headers: { location: "https://127.0.0.1/admin" } },
    "https://shop.example/b": { status: 301, headers: { location: "https://www.reddit.com/r/x" } },
  });
  for (const url of ["https://shop.example/a", "https://shop.example/b"]) {
    const page = await fetchPage(url, { fetchImpl, lookup: publicLookup });
    assert.equal(page.result, "not fetched", url);
  }
  assert.deepEqual(fetchImpl.calls, ["https://shop.example/a", "https://shop.example/b"]);
});

// ---- Pinning: the host is looked up once and the fetch goes to the address that was checked --------------------------

/** A fake lookup that answers each call with the next address in the list, and counts its calls. */
function sequenceLookup(...answers) {
  const fn = async () => {
    const address = answers[Math.min(fn.calls++, answers.length - 1)];
    return [{ address, family: address.includes(":") ? 6 : 4 }];
  };
  fn.calls = 0;
  return fn;
}

test("a host whose second lookup returns 127.0.0.1 is fetched at the first address only", async () => {
  const fetchImpl = fakeFetch({ "https://rebind.example/": { body: fixture("shop-blog.html") } });
  const lookup = sequenceLookup("93.184.215.14", "127.0.0.1");
  const page = await fetchPage("https://rebind.example/", { fetchImpl, lookup });
  assert.equal(page.result, "ok");
  assert.equal(lookup.calls, 1, "one lookup per hop");
  assert.equal(fetchImpl.inits.length, 1);
  assert.equal(fetchImpl.inits[0].address, "93.184.215.14");
  assert.ok(!fetchImpl.inits.some((i) => i?.address === "127.0.0.1"));
});

test("a host resolving to a private, loopback or link-local address is refused, saying why", async () => {
  for (const address of ["10.0.0.5", "169.254.169.254", "::1", "fd00::1"]) {
    const fetchImpl = fakeFetch({});
    const page = await fetchPage("https://intranet.example/", { fetchImpl, lookup: sequenceLookup(address) });
    assert.equal(page.result, "not fetched", address);
    assert.match(page.note, /private or loopback/, address);
    assert.ok(page.note.includes(address), `note names ${address}: ${page.note}`);
    assert.equal(fetchImpl.calls.length, 0, address);
  }
});

test("a redirect to a host that resolves to a private address is refused", async () => {
  const fetchImpl = fakeFetch({
    "https://shop.example/a": { status: 302, headers: { location: "https://rebind.example/admin" } },
  });
  const lookup = async (host) => [{ address: host === "shop.example" ? "93.184.215.14" : "10.0.0.5", family: 4 }];
  const page = await fetchPage("https://shop.example/a", { fetchImpl, lookup });
  assert.equal(page.result, "not fetched");
  assert.match(page.note, /redirected to https:\/\/rebind\.example\/admin: .*10\.0\.0\.5/);
  assert.deepEqual(fetchImpl.calls, ["https://shop.example/a"]);
});

test("a public address is fetched, pinned to that address", async () => {
  const fetchImpl = fakeFetch({ "https://shop.example/blog": { body: fixture("shop-blog.html") } });
  const page = await fetchPage("https://shop.example/blog", { fetchImpl, lookup: publicLookup });
  assert.equal(page.result, "ok");
  assert.match(page.text, /bookkeeping nightmare/);
  assert.deepEqual(fetchImpl.inits.map((i) => [i.address, i.family]), [["93.184.215.14", 4]]);
});

test("the default fetch connects to the pinned address, not to what DNS says for the host", async () => {
  // A local listener stands in for "the address that was checked"; the host name can't resolve (.invalid), so a
  // connection to the listener can only come from the pinned address. No outside network.
  const { pinnedFetch } = await import("./check-quotes.mjs");
  assert.equal(typeof pinnedFetch, "function", "check-quotes.mjs exports pinnedFetch");
  const { createServer } = await import("node:net");
  let connections = 0;
  const server = createServer((socket) => {
    connections++;
    socket.destroy(); // not a TLS server: the request fails after connecting, which is all this test needs
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  try {
    const { port } = server.address();
    await assert.rejects(pinnedFetch(`https://pinned.invalid:${port}/`, {
      address: "127.0.0.1", family: 4, signal: AbortSignal.timeout(5000), headers: {},
    }));
    assert.equal(connections, 1);
  } finally {
    server.close();
  }
});

test("a redirect to a public https page is followed", async () => {
  const fetchImpl = fakeFetch({
    "https://shop.example/old": { status: 301, headers: { location: "/blog" } },
    "https://shop.example/blog": { body: fixture("shop-blog.html") },
  });
  const page = await fetchPage("https://shop.example/old", { fetchImpl, lookup: publicLookup });
  assert.equal(page.result, "ok");
  assert.match(page.text, /bookkeeping nightmare/);
});

// ---- The whole check ------------------------------------------------------------------------------------------------

test("checkQuotes reports found, not found, too short, unreadable and not fetched", async () => {
  const brief = `## Evidence

| Source | Date | What it shows |
|---|---|---|
| <https://shop.example/blog> | 2026-01-01 | "I track returns in a spreadsheet" |
| <https://shop.example/blog> | 2026-01-01 | "this is worth paying for, at least" |
| <https://shop.example/blog> | 2026-01-01 | "a bookkeeping nightmare" |
| <https://app.example/thread> | 2026-01-01 | "the export button has been broken for weeks" |
| <https://shop.example/gone> | 2026-01-01 | "we lost the receipts for the whole month" |
| <https://www.reddit.com/r/invented/1> | 2026-01-01 | "a quote from a site we never read" |

## More evidence

- A line with a quote and no link: "this has nowhere to be checked".
`;
  const fetchImpl = fakeFetch({
    "https://shop.example/blog": { body: fixture("shop-blog.html") },
    "https://app.example/thread": { body: fixture("needs-js.html") },
    "https://shop.example/gone": { status: 404 },
  });
  const rows = await checkQuotes([{ file: "briefs/invented.md", text: brief }], { fetchImpl, lookup: publicLookup });
  assert.deepEqual(rows.map((r) => r.result), [
    "found", "not found", "too short to check", "unreadable", "unreadable", "not fetched", "no URL",
  ]);
  assert.match(rows[3].note, /scripts/);
  assert.equal(fetchImpl.calls.filter((u) => u === "https://shop.example/blog").length, 1, "each URL fetched once");
  assert.ok(!fetchImpl.calls.some((u) => u.includes("reddit")));
});

test("a quote found on a short page is still found", async () => {
  const brief = '## Evidence\n\n| <https://tiny.example/> | 2026 | "enable JavaScript to run this app" |\n';
  const fetchImpl = fakeFetch({ "https://tiny.example/": { body: fixture("needs-js.html") } });
  const rows = await checkQuotes([{ file: "b.md", text: brief }], { fetchImpl, lookup: publicLookup });
  assert.equal(rows[0].result, "found");
});

test("the table escapes pipes and shows invisible characters", () => {
  const table = formatTable([
    { file: "briefs/x.md", section: "Evidence", url: "https://a.example/", quote: "a | b\u200Bc d e", result: "found", note: "" },
  ]);
  const lines = table.split("\n");
  assert.equal(lines[0], "| Brief | Quote | URL | Result | Note |");
  assert.match(lines[2], /a \\\| b⟨U\+200B⟩c d e/);
  assert.match(table, /1 quote: 1 found/);
});

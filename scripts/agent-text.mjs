// What the workflow lets through of an agent's text. The scout reads the open web and the critic reads what the scout
// wrote, so everything an agent writes is untrusted: a page can get it to copy text that is hidden in GitHub's rendered
// view (an HTML comment, a collapsed <details>, a zero-width or text-direction character, a link whose text names
// another address) but is read in full by the next reader, a session or the critic.
//
// Two policies, by where the text goes (decided 2026-12-14, see docs/decisions.md):
//   - Briefs are committed and read later as data, so they are checked and refused, never changed:
//     findHiddenContent() lists the problems; planOutputs() doesn't take such a brief and check-briefs fails it. The
//     agent gets the list in its one retry turn. Changing the text would misstate what the agent wrote.
//   - The PR body is the workflow's own page about the run, so the agent's part of it is shown as plain text:
//     sanitizeMarkdown() escapes all HTML so it displays, writes every link out with its address, disarms issue
//     references and closing keywords, and shows invisible characters as ⟨U+200B⟩. Nothing is removed, so nothing is
//     changed silently, and the PR says what was changed.
// No network and no file I/O; tested in scripts/agent-text.test.mjs.

// Characters that render as nothing or reorder the text around them: controls other than tab and line breaks, format
// characters (zero-width, bidi, soft hyphen, tags), private-use and surrogate code points, line and
// paragraph separators, variation selectors and the blank-looking fillers.
const INVISIBLE_CLASS = "[\\0-\\x08\\x0B\\x0C\\x0E-\\x1F\\x7F-\\x9F\\p{Cf}\\p{Cs}\\p{Co}\\p{Zl}\\p{Zp}"
  + "\\u034F\\u115F\\u1160\\u17B4\\u17B5\\u2800\\u3164\\uFFA0\\uFE00-\\uFE0F\\u{E0100}-\\u{E01EF}]";
const invisibleRe = () => new RegExp(INVISIBLE_CLASS, "gu");

const codePoint = (ch) => `U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`;

/** The text with each invisible character replaced by a visible ⟨U+XXXX⟩. Returns { text, count }. */
export function markInvisible(text) {
  let count = 0;
  const out = String(text).replace(invisibleRe(), (ch) => {
    count++;
    return `⟨${codePoint(ch)}⟩`;
  });
  return { text: out, count };
}

/**
 * The text with every GitHub @mention broken by a zero-width space after the "@", so a handle the agent quoted from a
 * page notifies no one: the agents contact no one. Email addresses (a word character before the "@") are left alone.
 */
export const noMentions = (text) => text.replace(/(^|[^\w])@(?=[A-Za-z0-9])/g, "$1@​");

// ---- Splitting Markdown into code and text --------------------------------------------------------------------------

const FENCE_OPEN = /^( {0,3})(`{3,}|~{3,})(.*)$/;
// Fenced blocks GitHub renders as something other than code: math, diagrams, maps, 3D models.
const RENDERED_FENCES = new Set(["math", "mermaid", "geojson", "topojson", "stl"]);

/**
 * Splits text (LF line endings) into blocks: { type: "fence", start, indent, marker, info, body, close } for fenced
 * code, and { type: "text", start, text } for everything else. An unclosed fence runs to the end, as on GitHub.
 */
export function splitFences(text) {
  const blocks = [];
  const lines = text.split("\n");
  let offset = 0;
  let fence = null;
  let buf = null;
  lines.forEach((line, i) => {
    const full = i < lines.length - 1 ? `${line}\n` : line;
    if (fence) {
      const close = /^ {0,3}(`+|~+)[ \t]*$/.exec(line);
      if (close && close[1][0] === fence.marker[0] && close[1].length >= fence.marker.length) {
        fence.close = full;
        blocks.push(fence);
        fence = null;
      } else fence.body += full;
    } else {
      const m = FENCE_OPEN.exec(line);
      if (m && !(m[2][0] === "`" && m[3].includes("`"))) {
        if (buf) blocks.push(buf);
        buf = null;
        fence = { type: "fence", start: offset, indent: m[1], marker: m[2], info: m[3],
          newline: full.endsWith("\n") ? "\n" : "", body: "", close: "" };
      } else if (buf) buf.text += full;
      else buf = { type: "text", start: offset, text: full };
    }
    offset += full.length;
  });
  if (buf) blocks.push(buf);
  if (fence) blocks.push(fence);
  return blocks;
}

/**
 * Splits a text block into code spans and text: [{ code: boolean, text, start }]. A backtick escaped with a backslash
 * opens nothing; a backtick run with no closing run of the same length is plain text.
 */
export function splitSpans(text, base = 0) {
  const out = [];
  let last = 0;
  let i = 0;
  while (i < text.length) {
    if (text[i] !== "`") {
      i += text[i] === "\\" ? 2 : 1;
      continue;
    }
    let j = i;
    while (text[j] === "`") j++;
    const run = j - i;
    let k = j;
    let close = -1;
    while (k < text.length) {
      if (text[k] !== "`") {
        k++;
        continue;
      }
      let e = k;
      while (text[e] === "`") e++;
      if (e - k === run) {
        close = k;
        break;
      }
      k = e;
    }
    if (close < 0) {
      i = j;
      continue;
    }
    if (i > last) out.push({ code: false, text: text.slice(last, i), start: base + last });
    out.push({ code: true, text: text.slice(i, close + run), start: base + i });
    i = last = close + run;
  }
  if (last < text.length) out.push({ code: false, text: text.slice(last), start: base + last });
  return out;
}

/** The text block with code spans blanked out (same length), so patterns only match outside code. */
const maskCode = (text) => splitSpans(text).map((p) => (p.code ? " ".repeat(p.text.length) : p.text)).join("");

// ---- Links ----------------------------------------------------------------------------------------------------------

// [text](destination "title") or ![alt](...). One level of nested brackets in the text; destination in <> or bare.
const INLINE_LINK = /(!?)\[((?:[^[\]\n]|\[[^[\]\n]*\])*)\]\(\s*(<[^<>\n]*>|[^\s()<>]*(?:\([^\s()<>]*\)[^\s()<>]*)*)(?:\s+("[^"\n]*"|'[^'\n]*'|\([^()\n]*\)))?\s*\)/dg;
// [label]: destination "title"
const LINK_DEFINITION = /^ {0,3}\[([^[\]\n]+)\]:[ \t]*(<[^<>\n]*>|\S+)?[ \t]*(.*)$/gm;
// <https://...> and <mailto:...>
const AUTOLINK = /<((?:https?|mailto):[^\s<>]+)>/gi;

const unbracket = (dest) => (dest.startsWith("<") && dest.endsWith(">") ? dest.slice(1, -1) : dest);
const normalLabel = (s) => s.trim().replace(/\s+/g, " ").toLowerCase();

/** The host a link's visible text claims, when the text reads as a web address or a domain; else null. */
export function shownHost(text) {
  const t = text.replace(/[`*_~]/g, "").trim();
  if (!t || /\s/.test(t)) return null;
  const m = /^(?:[a-z][a-z0-9+.-]*:\/\/)?(?:[^@/\s]*@)?((?:[a-z0-9-]+\.)+[a-z]{2,})\.?(?::\d+)?(?:[/?#]\S*)?$/i.exec(t);
  return m ? m[1].toLowerCase() : null;
}

const hostOf = (url) => {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return null;
  }
};

/** Whether a link whose text shows `shown` really goes to `real`: the same host, or a subdomain of it. */
const sameSite = (shown, real) => {
  const a = shown.replace(/^www\./, "");
  const b = real.replace(/^www\./, "");
  return b === a || b.endsWith(`.${a}`);
};

/** A problem with a link's destination, text and title, or null. */
function linkProblem(text, dest, title) {
  const target = unbracket(dest ?? "");
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(target)?.[1]?.toLowerCase();
  if (scheme && scheme !== "http" && scheme !== "https") return `a link to a ${scheme}: address (${target.slice(0, 60)})`;
  if (title) return `a link with hover text ${title.slice(0, 60)}: hover text is hidden in the rendered page; drop it`;
  if (!scheme) return null;
  const shown = shownHost(text);
  const real = hostOf(target);
  if (shown && real && !sameSite(shown, real)) {
    return `a link whose text shows ${shown} but goes to ${real}: write the real address as the text, or plain words`;
  }
  return null;
}

// ---- Issue references -----------------------------------------------------------------------------------------------

// Things GitHub turns into a cross-reference (a public "mentioned" event on that issue) or, after a closing keyword,
// closes on merge: github.com issue, PR and discussion URLs, owner/repo#N, #N and GH-N. The look-behinds exclude only
// what would make the match part of a longer word or name, so a reference after "&", ".", "/" or a backtick is still
// caught; the cost is an occasional harmless wrap, such as a URL's "page/a#2" fragment.
const ISSUE_REF = /(?<![\w.])(?:https?:\/\/)?(?:www\.)?github\.com\/[^\s/`]+\/[^\s/`]+\/(?:issues|pull|pulls|discussions)\/\d+(?:[^\s`]*[^\s`.,;:!?)])?|(?<![\w.-])[\w.-]+\/[\w.-]+#\d+\b|(?<!\w)#\d+\b|(?<!\w)GH-\d+\b/gi;
// In a brief, not after "/": "example.com/faq#3" in a cited URL is a page anchor, not a reference.
const CROSS_REPO_SHORTHAND = /(?<![\w./-])[\w.-]+\/[\w.-]+#\d+\b/g;
const CLOSING_KEYWORD = /\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?)\b:?\s+(?:(?:[\w.-]+\/[\w.-]+)?#\d+|(?:https?:\/\/)?(?:www\.)?github\.com\/[^\s/]+\/[^\s/]+\/(?:issues|pull)\/\d+)/gi;

// ---- Briefs: find, don't change -------------------------------------------------------------------------------------

// A tag, comment, declaration or processing instruction: <x, </x, <!, <?.
const HTML = /<(?:!|\?|\/?[A-Za-z][A-Za-z0-9-]*(?=[\s/>]|$))/gm;
const CHAR_REFERENCE = /&(?:#\d+|#x[0-9a-f]+|[A-Za-z][A-Za-z0-9]*);/gi;
const LATEX_COMMAND = /\\[A-Za-z]+/g;

/**
 * Hidden or disguised content in a brief, outside code where it matters: a list of problems, each "line N: ...". Empty
 * when the text is clean. Used by check-briefs on every brief, and by the run workflow on every brief an agent writes.
 */
export function findHiddenContent(raw) {
  const text = String(raw).replace(/\r\n?/g, "\n");
  const problems = [];
  const lineOf = (offset) => text.slice(0, offset).split("\n").length;
  const add = (offset, what) => problems.push(`line ${lineOf(offset)}: ${what}`);

  const seen = new Set();
  for (const m of text.matchAll(invisibleRe())) {
    const cp = codePoint(m[0]);
    if (seen.has(cp)) continue;
    seen.add(cp);
    add(m.index, `invisible character ${cp} (zero-width, text-direction and other invisible characters hide or `
      + "reorder text; remove it)");
  }

  const blocks = splitFences(text);
  const definitions = new Map();
  for (const b of blocks) {
    if (b.type !== "text") continue;
    for (const m of b.text.matchAll(LINK_DEFINITION)) definitions.set(normalLabel(m[1]), m[2] ? unbracket(m[2]) : "");
  }

  for (const b of blocks) {
    if (b.type === "fence") {
      const lang = b.info.trim().split(/\s+/)[0].toLowerCase();
      if (RENDERED_FENCES.has(lang)) add(b.start, `a \`\`\`${lang} block, which GitHub renders instead of showing`);
      continue;
    }
    const masked = maskCode(b.text);
    const at = (i) => b.start + i;
    for (const m of masked.matchAll(HTML)) {
      const snippet = b.text.slice(m.index, m.index + 20).split("\n")[0];
      add(at(m.index), snippet.startsWith("<!--") ? "an HTML comment (hidden in the rendered page)"
        : `raw HTML (${markInvisible(snippet).text}…): write plain Markdown`);
    }
    for (const m of masked.matchAll(CHAR_REFERENCE)) {
      add(at(m.index), `an HTML character reference ${m[0]}: write the character itself`);
    }
    for (const m of masked.matchAll(LATEX_COMMAND)) add(at(m.index), `a LaTeX command ${m[0]} (GitHub renders math)`);
    for (const m of masked.matchAll(/!\[/g)) add(at(m.index), "an image: briefs have no images");
    for (const m of masked.matchAll(INLINE_LINK)) {
      const [ts, te] = m.indices[2];
      const p = linkProblem(b.text.slice(ts, te), m[3], m[4]);
      if (p) add(at(m.index), p);
    }
    for (const m of masked.matchAll(LINK_DEFINITION)) {
      if (m[3].trim()) add(at(m.index), `link definition [${m[1]}] has text after its address, which is hidden`);
      else if (m[2]) {
        const p = linkProblem("", m[2], null);
        if (p) add(at(m.index), p);
      }
    }
    // Reference links: [text][label], [label][] and [label], resolved against the definitions.
    for (const m of masked.matchAll(/\[([^[\]\n]+)\](?:\[([^[\]\n]*)\])?(?![(:[])/g)) {
      const label = normalLabel(m[2] ? m[2] : m[1]);
      if (!definitions.has(label)) continue;
      const p = linkProblem(b.text.slice(m.index + 1, m.index + 1 + m[1].length), definitions.get(label), null);
      if (p) add(at(m.index), p);
    }
    for (const m of masked.matchAll(CLOSING_KEYWORD)) {
      add(at(m.index), `an issue-closing keyword with a reference ("${m[0]}"): rephrase without the keyword`);
    }
    for (const m of masked.matchAll(CROSS_REPO_SHORTHAND)) {
      add(at(m.index), `a cross-repository reference ${m[0]}: link the full URL instead`);
    }
  }
  return problems;
}

// ---- The PR body: show, don't hide ----------------------------------------------------------------------------------

const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** Rewrites matches outside code spans in a text block; `fn(match)` returns the replacement. */
function replaceOutsideCode(text, re, fn) {
  const masked = maskCode(text);
  let out = "";
  let last = 0;
  for (const m of masked.matchAll(re)) {
    const original = { ...m, 0: text.slice(m.index, m.index + m[0].length), index: m.index };
    if (m.indices) {
      for (let g = 1; g < m.length; g++) original[g] = m.indices[g] ? text.slice(...m.indices[g]) : undefined;
    } else for (let g = 1; g < m.length; g++) original[g] = m[g];
    out += text.slice(last, m.index) + fn(original);
    last = m.index + m[0].length;
  }
  return out + text.slice(last);
}

/**
 * The agent's Markdown made safe to show in the PR body: nothing it contains can be hidden from the rendered view,
 * link anywhere other than where it says, notify anyone, or reference or close an issue. Returns { text, counts }
 * with counts of { invisible, html, links, references }.
 *
 * - Invisible characters become ⟨U+XXXX⟩.
 * - "&" and "<" are escaped everywhere, code included, so no HTML, comment or character reference survives. In code
 *   they then show as "&amp;" and "&lt;": ugly, never hidden.
 * - Links and images become "text (address)"; <autolinks> become the bare address. Leftover link syntax is escaped,
 *   so no link keeps a hidden address and no reference definition is hidden.
 * - Issue and PR references (#N, owner/repo#N, GH-N, github.com issue URLs) go in code spans: not linked, not
 *   cross-referenced, not closed by a keyword.
 * - "$" is escaped (no math), and fenced blocks show as text (no math, diagrams or maps).
 * - @mentions are broken (noMentions).
 */
export function sanitizeMarkdown(raw) {
  const counts = { invisible: 0, html: 0, links: 0, references: 0 };
  const marked = markInvisible(String(raw ?? "").replace(/\r\n?/g, "\n"));
  counts.invisible = marked.count;
  const out = [];
  for (const b of splitFences(marked.text)) {
    if (b.type === "fence") {
      counts.html += (b.body.match(HTML) ?? []).length;
      // Any info string becomes "text", so the block shows as code whatever language it named.
      out.push(`${b.indent}${b.marker}${b.info.trim() ? "text" : ""}${b.newline}`, escapeHtml(b.body), b.close);
      continue;
    }
    let text = replaceOutsideCode(b.text, AUTOLINK, (m) => m[1]);
    text = replaceOutsideCode(text, INLINE_LINK, (m) => {
      counts.links++;
      const label = m[2].trim();
      const dest = unbracket(m[3]);
      return m[1] ? `image: ${label || "no description"} (${dest})` : label ? `${label} (${dest})` : dest;
    });
    for (const p of splitSpans(text)) {
      if (p.code) {
        counts.html += (p.text.match(HTML) ?? []).length;
        out.push(escapeHtml(p.text));
        continue;
      }
      let last = 0;
      for (const m of p.text.matchAll(ISSUE_REF)) {
        out.push(escapeText(p.text.slice(last, m.index), counts));
        out.push(`\`${m[0]}\``);
        counts.references++;
        last = m.index + m[0].length;
      }
      out.push(escapeText(p.text.slice(last), counts));
    }
  }
  return { text: noMentions(out.join("")), counts };
}

function escapeText(s, counts) {
  counts.html += (s.match(HTML) ?? []).length;
  // First the agent's own backslashes and stray backticks (a text piece has no matched code span), so neither can
  // escape or pair with the backticks the workflow puts around a reference.
  return escapeHtml(s.replace(/\\/g, "\\\\").replace(/`/g, "\\`"))
    .replace(/\$/g, "\\$")
    // No link, image or reference definition can be formed from what's left.
    .replace(/\]([([:])/g, "]\\$1");
}

/** One line of the workflow's own PR text that quotes something an agent or a page chose (a tool name, a file name). */
export const sanitizeLine = (text) => sanitizeMarkdown(String(text).replace(/\s+/g, " ").trim()).text;

/** A fence of backticks longer than any run in the text, so the text can't close it early. */
export function fenceFor(text) {
  const longest = Math.max(0, ...(String(text).match(/`+/g) ?? []).map((r) => r.length));
  return "`".repeat(Math.max(3, longest + 1));
}

/** A plain-words summary of what sanitizeMarkdown changed, or null when it changed nothing that matters. */
export function describeChanges(counts) {
  const parts = [];
  if (counts.html) parts.push(`${counts.html} HTML tag(s) or comment(s) escaped so they show as text`);
  if (counts.invisible) parts.push(`${counts.invisible} invisible character(s) shown as ⟨U+…⟩`);
  if (counts.references) parts.push(`${counts.references} issue or PR reference(s) put in code so they link nothing`);
  if (counts.links) parts.push(`${counts.links} link(s) written out with their address`);
  return parts.length ? `The workflow showed the agent's text as plain text: ${parts.join("; ")}.` : null;
}

// ---- Cited URLs for the critic --------------------------------------------------------------------------------------

// Web fetch opens a URL only if it appeared in a user message, a client tool's result or an earlier search or fetch
// result; the sandbox's file reads don't count. So the workflow lists the batch's URLs in the critic's task message.
export const MAX_CITED_URLS = 200;
// Web fetch refuses longer URLs.
const MAX_URL_LENGTH = 250;
const SECRET_PARAM = /key|token|secret|pass|auth|sig|session|credential/i;

/**
 * Every http(s) URL in the texts, in order and without duplicates, leaving out any the fetch tool shouldn't be handed:
 * too long, with a user name or password, a query parameter that looks like a credential, or an invisible character.
 * Returns { urls, left } where `left` counts what was cut at MAX_CITED_URLS.
 */
export function citedUrls(texts) {
  const urls = [];
  for (const text of texts) {
    for (const m of String(text ?? "").matchAll(/https?:\/\/[^\s<>()[\]"'`|\\]+/g)) {
      const url = m[0].replace(/[.,;:!?*_~]+$/, "");
      if (url.length > MAX_URL_LENGTH || invisibleRe().test(url) || urls.includes(url)) continue;
      let u;
      try {
        u = new URL(url);
      } catch {
        continue;
      }
      if (u.username || u.password || [...u.searchParams.keys()].some((k) => SECRET_PARAM.test(k))) continue;
      urls.push(url);
    }
  }
  return { urls: urls.slice(0, MAX_CITED_URLS), left: Math.max(0, urls.length - MAX_CITED_URLS) };
}

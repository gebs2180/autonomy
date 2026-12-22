/**
 * Is the From address really the sender? Decided from the Authentication-Results field that Cloudflare Email Routing
 * prepends before it invokes the Worker (developers.cloudflare.com/email-routing/email-workers/runtime-api/,
 * "Authentication results"). Following those docs:
 *
 * - Read the raw header block, not `message.headers`, which joins repeated fields into one string.
 * - Use only the FIRST Authentication-Results field, and only if its authserv-id is mx.cloudflare.net. Anything
 *   below it may have been written by the sender. Missing, unparsable or another authserv-id: not verified.
 * - SPF or DKIM passing alone says nothing about the From domain. A sender is verified when DMARC passes for the
 *   From domain, or when a DKIM signature passes whose signing domain (header.d) is the From domain or a parent
 *   of it (DMARC's relaxed alignment, without the Public Suffix List; a signature for a bare TLD can't exist).
 *
 * - A DMARC failure for the From domain is final: no DKIM result outweighs it.
 *
 * The From header must also appear exactly once and hold one address: DMARC is undefined otherwise.
 *
 * Parts of that field repeat what the sender chose (the envelope address, a DKIM identity). So a field that can be
 * read in more than one way verifies nobody: quotes or backslashes, parentheses that don't pair up, or more than one
 * DMARC result. The same goes for an envelope address that needs quoting. No ordinary address or domain causes any
 * of these; when it happens anyway, the message is logged as unverified and Zach decides.
 */

export const CLOUDFLARE_AUTHSERV_ID = "mx.cloudflare.net";

export interface SenderAuth {
  /** True when the From address's domain is authenticated (see above). */
  verified: boolean;
  /** Short reason for logs, e.g. "dmarc=pass" or "no cloudflare authentication-results". */
  reason: string;
}

interface ResInfo {
  method: string;
  result: string;
  props: Map<string, string>;
}

/** The header fields of a raw message, unfolded, in order. Lowercased names. */
export function rawHeaderFields(rawText: string): Array<[string, string]> {
  const normalised = rawText.replace(/\r\n?/g, "\n");
  const end = normalised.indexOf("\n\n");
  const head = end >= 0 ? normalised.slice(0, end) : normalised;
  const fields: Array<[string, string]> = [];
  for (const line of head.split("\n")) {
    const last = fields[fields.length - 1];
    if (/^[ \t]/.test(line)) {
      if (last) last[1] += ` ${line.trim()}`;
      continue;
    }
    const colon = line.indexOf(":");
    if (colon <= 0) {
      // Not a field: drop it, and its folded lines with it, rather than joining them to the field before.
      fields.push(["", line]);
      continue;
    }
    fields.push([line.slice(0, colon).trim().toLowerCase(), line.slice(colon + 1).trim()]);
  }
  return fields.filter(([name]) => name !== "");
}

/** Characters an address only has when its local part is quoted, or that end a comment or a result. */
const NEEDS_QUOTING = /["\\()<>;,\s]/;

/** True when the field's parentheses pair up, so every comment ends where it seems to. */
function commentsPairUp(value: string): boolean {
  let depth = 0;
  for (const ch of value) {
    if (ch === "(") depth++;
    if (ch === ")" && --depth < 0) return false;
  }
  return depth === 0;
}

/** Removes RFC 5322 comments, nested ones included, outside quoted strings. */
function stripComments(value: string): string {
  let out = "";
  let depth = 0;
  let quoted = false;
  for (let i = 0; i < value.length; i++) {
    const ch = value[i]!;
    if (ch === "\\" && i + 1 < value.length) {
      if (depth === 0) out += ch + value[i + 1];
      i++;
      continue;
    }
    if (depth === 0 && ch === '"') quoted = !quoted;
    if (!quoted && ch === "(") {
      depth++;
      continue;
    }
    if (!quoted && ch === ")" && depth > 0) {
      depth--;
      out += " ";
      continue;
    }
    if (depth === 0) out += ch;
  }
  return out;
}

function splitOutsideQuotes(value: string, separator: string): string[] {
  const parts: string[] = [];
  let current = "";
  let quoted = false;
  for (const ch of value) {
    if (ch === '"') quoted = !quoted;
    if (ch === separator && !quoted) {
      parts.push(current);
      current = "";
      continue;
    }
    current += ch;
  }
  parts.push(current);
  return parts;
}

function unquote(value: string): string {
  return value.replace(/^"(.*)"$/, "$1").trim().toLowerCase();
}

/** Parses an Authentication-Results value (RFC 8601). Null when it doesn't parse. */
export function parseAuthenticationResults(value: string): { authservId: string; results: ResInfo[] } | null {
  const [first, ...rest] = splitOutsideQuotes(stripComments(value), ";");
  // authserv-id, optionally followed by a version number.
  const authservId = (first ?? "").trim().split(/\s+/)[0]?.toLowerCase() ?? "";
  if (!/^[a-z0-9.-]+$/.test(authservId)) return null;
  const results: ResInfo[] = [];
  for (const part of rest) {
    const tokens = part.trim().split(/\s+/).filter(Boolean);
    const head = tokens.shift();
    if (!head) continue;
    const match = /^([a-z0-9_.-]+)(?:\/[^=]*)?=([a-z0-9_-]+)$/i.exec(head);
    if (!match) {
      if (head.toLowerCase() === "none" && tokens.length === 0) continue;
      return null;
    }
    const props = new Map<string, string>();
    for (const token of tokens) {
      const eq = token.indexOf("=");
      if (eq <= 0) continue;
      props.set(token.slice(0, eq).toLowerCase(), unquote(token.slice(eq + 1)));
    }
    results.push({ method: match[1]!.toLowerCase(), result: match[2]!.toLowerCase(), props });
  }
  return { authservId, results };
}

/** The domain of an address in a DKIM header.i / header.from property, or the value itself. */
function domainOf(value: string): string {
  const at = value.lastIndexOf("@");
  return (at >= 0 ? value.slice(at + 1) : value).replace(/\.$/, "").toLowerCase();
}

function aligned(signingDomain: string, fromDomain: string): boolean {
  if (!signingDomain.includes(".")) return false;
  return fromDomain === signingDomain || fromDomain.endsWith(`.${signingDomain}`);
}

/**
 * Decides whether `fromAddress` (the address in the single From header) is authenticated, from the raw text of
 * the message. `fromAddress` must already be lowercased. `envelopeFrom` is the SMTP sender, empty for bounces.
 */
export function authenticateSender(rawText: string, fromAddress: string, envelopeFrom = ""): SenderAuth {
  const fields = rawHeaderFields(rawText);
  const fromDomain = fromAddress.includes("@") ? domainOf(fromAddress) : "";
  if (!fromDomain) return { verified: false, reason: "no from address" };
  const fromFields = fields.filter(([name]) => name === "from");
  if (fromFields.length !== 1) return { verified: false, reason: "from header not unique" };
  // One mailbox only: DMARC's result for a From with several is not defined to match the one extractAddress picks.
  // A display name that repeats the address ("pat@x.example" <pat@x.example>) is common and fine.
  const addresses = new Set((fromFields[0]![1].match(/[^\s<>"(),;:]+@[^\s<>"(),;:]+/g) ?? []).map((a) => a.toLowerCase()));
  if (addresses.size > 1) return { verified: false, reason: "from header has several addresses" };

  const first = fields.find(([name]) => name === "authentication-results");
  if (!first) return { verified: false, reason: "no authentication-results" };
  if (/["\\]/.test(first[1]) || !commentsPairUp(first[1]) || NEEDS_QUOTING.test(envelopeFrom)) {
    return { verified: false, reason: "authentication-results ambiguous" };
  }
  const parsed = parseAuthenticationResults(first[1]);
  if (!parsed) return { verified: false, reason: "authentication-results unparsable" };
  if (parsed.authservId !== CLOUDFLARE_AUTHSERV_ID) return { verified: false, reason: "authentication-results not from cloudflare" };

  const dmarc = parsed.results.filter((result) => result.method === "dmarc");
  if (dmarc.length > 1) return { verified: false, reason: "authentication-results ambiguous" };
  if (dmarc[0]?.result === "fail") return { verified: false, reason: "no aligned pass: dmarc=fail" };
  if (dmarc[0]?.result === "pass") {
    const headerFrom = dmarc[0].props.get("header.from");
    if (headerFrom === undefined || domainOf(headerFrom) === fromDomain) return { verified: true, reason: "dmarc=pass" };
  }
  for (const result of parsed.results) {
    if (result.method !== "dkim" || result.result !== "pass") continue;
    const signer = result.props.get("header.d") ?? result.props.get("header.i");
    if (signer && aligned(domainOf(signer), fromDomain)) return { verified: true, reason: "dkim=pass aligned" };
  }
  return { verified: false, reason: "no aligned dmarc or dkim pass" };
}

/**
 * Keyword triage. No LLM call: plain rules, checked in this order, first match wins.
 *
 * 1. report     - mail to dmarc@ (aggregate DMARC reports).
 * 2. bounce     - a delivery failure: a mailer-daemon or postmaster sender, a delivery-status report, or a
 *                 failure subject.
 * 3. auto_reply - Auto-Submitted, X-Autoreply and similar headers, Precedence bulk/junk/auto_reply, an
 *                 out-of-office subject, or a no-reply sender.
 * 4. opt_out    - the contact's own new text (quoted history and our own footer removed) asks to stop: "no thanks",
 *                 "unsubscribe", "remove" with me, us, my or a list near it, "take me off your list", and a few close
 *                 phrasings. Erring towards opt-out is the safe side for one contact, but a false one suppresses a
 *                 real answer for every test.
 * 5. reply      - everything else.
 *
 * Opt-out phrases are matched only in the new text, never in the quoted note or footer, because every note's own footer
 * says "Reply 'no thanks'" (see dropOwnText).
 */
import type { Label } from "./schema";

export interface TriageInput {
  /** Envelope recipient, lowercased. */
  recipient: string;
  /** Envelope sender (empty for bounces). */
  envelopeFrom: string;
  /** Address in the From header, lowercased. */
  fromAddress: string;
  subject: string;
  /** Lowercased header name to value. */
  headers: ReadonlyMap<string, string>;
  /** The new text of the message, quoted history removed. */
  newText: string;
}

const BOUNCE_SENDER = /^(mailer-daemon|postmaster)@/i;
const BOUNCE_SUBJECT =
  /\b(undeliverable|undelivered mail|delivery status notification|delivery has failed|mail delivery (failed|failure|subsystem)|returned mail|failure notice|could not be delivered|address not found)\b/i;

const AUTO_SUBJECT =
  /\b(out of (the )?office|automatic reply|auto[- ]?reply|autoreply|auto[- ]?response|away from (the )?office|on vacation|on holiday)\b/i;
const NO_REPLY_SENDER = /^(no-?reply|do-?not-?reply|donotreply|notifications?|forwarding-noreply)[^@]*@/i;

/**
 * A request that stands alone: it starts the text, a paragraph or a sentence, or follows "please", and nothing but
 * "again" or thanks comes after it. A line break alone starts nothing, since mail apps wrap long lines, so "most
 * clients\nnever contact me before the visit" and "please don't email this address, use my other one" are answers.
 */
const request = (words: string) =>
  new RegExp(
    `(?:^\\s*|\\n\\n|[.!?]\\s+|\\bplease,?\\s+)(?:${words})(?:\\s+(?:again|any\\s?more|ever again))?(?:,?\\s+(?:please|thanks?|thank you))?\\s*(?:[.!]|\\n\\n|$)`,
    "i",
  );
const OPT_OUT = [
  /\bno,? thanks?\b/i,
  /\bno thank you\b/i,
  /\bunsubs?cribe\b|\bunsuscribe\b/i,
  /^[ \t]*(?:please[ \t,]+)?unsub(?:[ \t]+(?:me|us))?[ \t.!,]*(?:please|thanks?|thank you)?[ \t.!]*$/im,
  // "remove" alone is how cleaners describe their work ("we remove pet hair"), so it counts only with me, us or my
  // close after it, "removed" close after me or us, "be removed", or a list in the same sentence (N5).
  /\bremove\W+(?:\w+\W+){0,2}?(?:me|us)\b/i,
  /\bremove\W+(?:\w+\W+)?my\b/i,
  /\b(?:me|us)\W+(?:\w+\W+)?removed\b/i,
  /\bbe removed\b/i,
  // A line that is only the request: "Please remove.", "Remove", "remove this address, thanks".
  /^[ \t]*(?:please[ \t,]+)?remove(?:[ \t]+(?:this|that|our|the)?[ \t]*(?:email|e-mail|address|business|contact)(?:[ \t]+address)?)?[ \t]*[.!,]*[ \t]*(?:thanks?|thank you)?[ \t.!]*$/im,
  /\bremoved?\b[^.!?\n]{0,60}\b(?:(?:from|off) (?:your|the|this|ur) list|(?:mailing|email|e-mail|contact) list)\b/i,
  /\b(?:(?:mailing|email|e-mail|contact) list)\b[^.!?\n]{0,60}\bremoved?\b/i,
  /\bopt(ing)?[- ]?out\b/i,
  /\bstop (emailing|e-mailing|writing|contacting|sending)\b/i,
  /\b(do not|don['’]?t) (email|e-mail|contact|write to|message) (me|us)\b/i,
  request("(?:do not|don['’]?t|never) (?:email|e-mail|contact|write to|message) (?:this|our|my) (?:(?:email|e-mail) address|email|e-mail|address|business|company|inbox)"),
  request("never (?:email|e-mail|contact|write to|message) (?:me|us)"),
  request("(?:quit|cease) (?:emailing|e-mailing|contacting|messaging|writing(?: to)?) (?:me|us)"),
  request("(?:just )?leave (?:me|us) alone"),
  // Only as a request (a sentence of its own, or after "please"), and only for mail or nothing named: "clients don't
  // send us photos" and "please don't send me attachments, just the link" are answers.
  /(?:^|[.!?]\s*|\bplease,?\s+)(?:do not|don['’]?t)\s+send\s+(?:me|us)\s+(?:(?:any|more|further|these|your|such)\s+){0,2}(?:e-?mails?|messages?|mailings?|anything|stuff)\b(?!\s+(?:until|before|yet))/im,
  /(?:^|[.!?]\s*|\bplease,?\s+)(?:do not|don['’]?t)\s+send\s+(?:me|us)(?:\s+(?:any\s*more|again))?\s*(?:[.!]|$)/im,
  // "Take me off your list", "get our address off this mailing list", "take off your list".
  /\b(?:take|get)\W+(?:me|us)\W+off\W+(?:of\W+)?(?:(?:your|the|this|these|that|all|any)\W+){0,2}(?:\w+\W+){0,2}?(?:lists?|e-?mails?|mailings?)\b/i,
  /\b(?:take|get)\W+(?:my|our|this|that)\W+(?:\w+\W+){0,2}?(?:name|e-?mail|address|business|company|contact)\W+(?:address\W+)?off\b[^.!?\n]{0,40}\blists?\b/i,
  /\btake\W+off\W+(?:of\W+)?(?:your|the|this)\W+(?:\w+\W+)?list\b/i,
  // Lines that are only the request: "Take me off, please.", "Stop.", "No more emails please".
  /^[ \t]*(?:please[ \t,]+)?(?:take|get)[ \t]+(?:me|us)[ \t]+off(?:[ \t]+(?:of[ \t]+)?(?:this|it|here))?[ \t.!,]*(?:please|thanks?|thank you)?[ \t.!]*$/im,
  /^[ \t]*(?:please[ \t,]+)?(?:stop|no more (?:e-?mails?|messages?))[ \t.!,]*(?:please|thanks?|thank you)?[ \t.!]*$/im,
  // "I don't want your emails", "we no longer wish to receive these messages", "I don't want to hear from you".
  /\b(?:i|we)\W+(?:do not|don['’]?t|no longer)\W+(?:want|wish)\W+(?:to\W+(?:receive|get)\W+(?:\w+\W+){0,3}?(?:e-?mails?|messages?)|to\W+hear\W+from\W+you|(?:any\W+)?more\W+(?:e-?mails?|messages?)(?=\s+from\s+you\b|\s*,?\s*(?:please|thanks?|thank you)?\s*(?:[.!]|$))|your\W+(?:e-?mails?|messages?)\b)/im,
  /\bnot interested\b/i,
];

export function triage(input: TriageInput): Label {
  if (input.recipient.startsWith("dmarc@")) return "report";
  if (isBounce(input)) return "bounce";
  if (isAutoReply(input)) return "auto_reply";
  if (isOptOut(input.subject, input.newText)) return "opt_out";
  return "reply";
}

function isBounce({ envelopeFrom, fromAddress, subject, headers }: TriageInput): boolean {
  if (BOUNCE_SENDER.test(fromAddress) || BOUNCE_SENDER.test(envelopeFrom)) return true;
  const contentType = headers.get("content-type") ?? "";
  if (/multipart\/report/i.test(contentType) && /report-type\s*=\s*"?delivery-status/i.test(contentType)) return true;
  if (headers.has("x-failed-recipients")) return true;
  // A failure subject counts only from a sender with no envelope address (a null return path), as real bounces have.
  return envelopeFrom === "" && BOUNCE_SUBJECT.test(subject);
}

function isAutoReply({ fromAddress, subject, headers }: TriageInput): boolean {
  const autoSubmitted = headers.get("auto-submitted");
  if (autoSubmitted && autoSubmitted.trim().toLowerCase() !== "no") return true;
  // Not X-Auto-Response-Suppress: Outlook sets it on ordinary mail too.
  if (headers.has("x-autoreply") || headers.has("x-autorespond")) return true;
  const precedence = headers.get("precedence")?.trim().toLowerCase();
  if (precedence === "bulk" || precedence === "junk" || precedence === "auto_reply") return true;
  if (AUTO_SUBJECT.test(subject)) return true;
  return NO_REPLY_SENDER.test(fromAddress);
}

function isOptOut(subject: string, newText: string): boolean {
  // The subject counts only when the contact wrote one: "Re: <our subject>" carries nothing of theirs.
  const ownSubject = /^\s*(re|aw|sv|antw)\s*:/i.test(subject) ? "" : subject;
  const text = collapseRuns(`${ownSubject}\n\n${dropOwnText(collapseRuns(newText))}`);
  return OPT_OUT.some((pattern) => pattern.test(text));
}

/**
 * Shortens runs of spaces and punctuation, which carry no meaning here. Several patterns try every way of splitting
 * such a run, so a message with thousands of dots after "stop" would use up the Worker's CPU time.
 */
function collapseRuns(text: string): string {
  return text
    .replace(/[^\S\n]+/g, " ")
    .replace(/\n[\n ]*\n/g, "\n\n")
    .replace(/[^\w\s>]{4,}/g, (run) => run.slice(0, 3))
    .replace(/(?:[.!,-] ){3,}/g, (run) => run.slice(0, 4));
}

/**
 * Our footer's opt-out sentence, as clients copy it: straight or curly quotes (or none), either apostrophe.
 * "Reply" may be missing: a mail app can wrap the line just after it.
 * The notes themselves carry no opt-out wording (checked against every envelope on 2026-12-21); the footer is the
 * only own text that would match.
 */
const OWN_OPT_OUT_SENTENCE = /(?:reply\s+)?["'“”‘’]?\s*no thanks\s*["'“”‘’]?\s+and\s+i\s+won['’]?t\s+write\s+again\.?/gi;
/** The footer's address line: "Autoshed · [postal address]". */
const OWN_ADDRESS_LINE = /^autoshed\s*·/i;

/**
 * Text the contact may have copied from our own mail, removed before opt-out matching (N5): quoted lines (">"),
 * our footer's address line, and our footer's opt-out sentence wherever it appears, since some clients quote with no
 * markers or fold the quote into one line.
 */
export function dropOwnText(text: string): string {
  return text
    .split("\n")
    .filter((line) => !/^[ \t]*>/.test(line) && !OWN_ADDRESS_LINE.test(line.trim()))
    .map((line) => line.replace(OWN_OPT_OUT_SENTENCE, " "))
    .join("\n");
}

/**
 * The part of a reply the contact wrote: drops quoted lines ("> ...") and everything from the first
 * "On <date>, <name> wrote:" or "-----Original Message-----" / Outlook "From: ... Sent: ..." block onwards. If that
 * leaves nothing, they may have answered under the quote: what follows its ">" lines is theirs.
 */
export function stripQuoted(text: string): string {
  const normalised = text.replace(/\r\n?/g, "\n");
  const cutMarkers = [
    // Gmail and Apple Mail, which may wrap the attribution over two lines.
    /^[ \t]*On [^\n]{0,200}(\n[^\n]{0,200})?wrote:[ \t]*$/m,
    /^[ \t]*-{2,}\s*(Original Message|Forwarded message)\s*-{2,}/im,
    // Outlook: a From: line followed within two lines by Sent: or Date:.
    /^[ \t]*From:[^\n]*\n([^\n]*\n)?[ \t]*(Sent|Date):/m,
    /^_{10,}[ \t]*$/m,
  ];
  const quoteStart = (part: string) => Math.min(part.length, ...cutMarkers.map((marker) => marker.exec(part)?.index ?? part.length));
  const isQuoted = (line: string) => /^[ \t]*>/.test(line);
  const unquoted = (lines: string[]) => lines.filter((line) => !isQuoted(line)).join("\n");
  const end = quoteStart(normalised);
  const above = unquoted(normalised.slice(0, end).split("\n")).trim();
  if (above !== "") return above;
  const lines = normalised.slice(end).split("\n");
  const firstQuoted = lines.findIndex(isQuoted);
  if (firstQuoted === -1) return "";
  const below = unquoted(lines.slice(firstQuoted));
  return below.slice(0, quoteStart(below)).trim();
}

/** Whitespace collapsed and cut to `max` characters, with an ellipsis when cut. */
export function makeSnippet(text: string, max = 280): string {
  const collapsed = text.replace(/\s+/g, " ").trim();
  return collapsed.length <= max ? collapsed : `${collapsed.slice(0, max - 1).trimEnd()}…`;
}

/**
 * Keyword triage. No LLM call: plain rules, checked in this order, first match wins.
 *
 * 1. report     - mail to dmarc@ (aggregate DMARC reports).
 * 2. bounce     - a delivery failure: a mailer-daemon or postmaster sender, a delivery-status report, or a
 *                 failure subject.
 * 3. auto_reply - Auto-Submitted, X-Autoreply and similar headers, Precedence bulk/junk/auto_reply, an
 *                 out-of-office subject, or a no-reply sender.
 * 4. opt_out    - the contact's own new text (quoted history and our own footer removed) asks to stop: "no thanks",
 *                 "unsubscribe", "remove" with me, us, my or a list near it, and a few close phrasings. Erring towards
 *                 opt-out is the safe side for one contact, but a false one suppresses a real answer for every test.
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

const OPT_OUT = [
  /\bno,? thanks?\b/i,
  /\bno thank you\b/i,
  /\bunsubscribe\b/i,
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
  /\b(do not|don'?t) (email|e-mail|contact|write to) (me|us)\b/i,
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
  const text = `${ownSubject}\n${dropOwnText(newText)}`;
  return OPT_OUT.some((pattern) => pattern.test(text));
}

/**
 * Our footer's opt-out sentence, as clients copy it: straight or curly quotes (or none), either apostrophe.
 * The notes themselves carry no opt-out wording (checked against every envelope on 2026-12-21); the footer is the
 * only own text that would match.
 */
const OWN_OPT_OUT_SENTENCE = /reply\s+["'“”‘’]?\s*no thanks\s*["'“”‘’]?\s+and\s+i\s+won['’]?t\s+write\s+again\.?/gi;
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
 * "On <date>, <name> wrote:" or "-----Original Message-----" / Outlook "From: ... Sent: ..." block onwards.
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
  let end = normalised.length;
  for (const marker of cutMarkers) {
    const match = marker.exec(normalised);
    if (match && match.index < end) end = match.index;
  }
  return normalised
    .slice(0, end)
    .split("\n")
    .filter((line) => !/^[ \t]*>/.test(line))
    .join("\n")
    .trim();
}

/** Whitespace collapsed and cut to `max` characters, with an ellipsis when cut. */
export function makeSnippet(text: string, max = 280): string {
  const collapsed = text.replace(/\s+/g, " ").trim();
  return collapsed.length <= max ? collapsed : `${collapsed.slice(0, max - 1).trimEnd()}…`;
}

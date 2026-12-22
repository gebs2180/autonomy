/**
 * Turns an inbound message into the fields the log needs. Never throws: a message that can't be parsed is still
 * logged (with what the envelope and headers give).
 *
 * Only the first RAW_LIMIT bytes are read. That bounds CPU time (Workers Free allows 10 ms of CPU per invocation)
 * and is plenty for headers and the start of the text. Attachments past the limit are never read.
 */
import PostalMime from "postal-mime";

import { authenticateSender } from "./auth";

import { makeSnippet, stripQuoted, triage } from "./triage";
import type { Label } from "./schema";

export const RAW_LIMIT = 64 * 1024;

export interface InboundEnvelope {
  from: string;
  to: string;
  headers: Headers;
  raw: ReadableStream<Uint8Array>;
}

export interface ParsedInbound {
  messageId: string;
  envelopeFrom: string;
  fromAddress: string;
  recipient: string;
  subject: string;
  snippet: string;
  label: Label;
  /** The sender, or for a bounce the failed recipient if the report names one (else null). */
  contactEmail: string | null;
  /**
   * True when Email Routing's Authentication-Results show the From domain passed DMARC or aligned DKIM (src/auth.ts).
   * Unverified mail is logged but never suppresses an address or counts towards a test.
   */
  senderVerified: boolean;
  authReason: string;
}

export async function parseInbound(message: InboundEnvelope): Promise<ParsedInbound> {
  const headers = new Map<string, string>();
  message.headers.forEach((value, key) => headers.set(key.toLowerCase(), value));

  const recipient = message.to.trim().toLowerCase();
  const envelopeFrom = normaliseEnvelope(message.from);
  const fromAddress = extractAddress(headers.get("from") ?? "") ?? envelopeFrom;
  let subject = headers.get("subject") ?? "";
  const messageId = (headers.get("message-id") ?? "").trim().slice(0, 500) || `missing-${crypto.randomUUID()}`;

  let rawText = "";
  let bodyText = "";
  try {
    const raw = await readCapped(message.raw, RAW_LIMIT);
    rawText = new TextDecoder().decode(raw);
    const email = await PostalMime.parse(raw);
    // Decoded: a subject with an accent or an emoji arrives as "=?utf-8?B?...?=", which no wording rule can read.
    subject = email.subject ?? subject;
    bodyText = email.text ?? (email.html ? htmlToText(email.html) : "");
  } catch (error) {
    console.error("parse.failed", { messageId, error: String(error) });
  }

  subject = subject.slice(0, 300);
  const newText = stripQuoted(bodyText);
  const label = triage({ recipient, envelopeFrom, fromAddress, subject, headers, newText });
  const contactEmail = label === "bounce" ? failedRecipient(headers, rawText) : fromAddress || null;
  const auth = authenticateSender(rawText, fromAddress, envelopeFrom);

  return {
    messageId,
    envelopeFrom,
    fromAddress,
    recipient,
    subject,
    snippet: makeSnippet(label === "bounce" ? bodyText : newText),
    label,
    contactEmail,
    senderVerified: auth.verified,
    authReason: auth.reason,
  };
}

/** Reads at most `limit` bytes and leaves the rest of the stream unread. */
export async function readCapped(stream: ReadableStream<Uint8Array>, limit: number): Promise<Uint8Array> {
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (total < limit) {
      const { done, value } = await reader.read();
      if (done) break;
      const take = value.subarray(0, limit - total);
      chunks.push(take);
      total += take.length;
    }
  } finally {
    // Release rather than cancel: the rest is simply left unread.
    reader.releaseLock();
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.length;
  }
  return out;
}

const ADDRESS = /[A-Z0-9._%+'-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;

/** The address in a From header such as `"Pat" <pat@example.com>`, lowercased. */
export function extractAddress(header: string): string | null {
  const angle = /<([^<>]+)>/.exec(header);
  const candidate = angle?.[1] ?? header;
  const match = ADDRESS.exec(candidate);
  return match ? match[0].toLowerCase() : null;
}

function normaliseEnvelope(from: string): string {
  const trimmed = from.trim().replace(/^<|>$/g, "");
  return trimmed.toLowerCase();
}

/** The address a delivery report says failed: X-Failed-Recipients, else Final- or Original-Recipient. */
export function failedRecipient(headers: ReadonlyMap<string, string>, rawText: string): string | null {
  const fromHeader = headers.get("x-failed-recipients");
  if (fromHeader) {
    const address = extractAddress(fromHeader.split(",")[0] ?? "");
    if (address) return address;
  }
  const match = /^(?:Final|Original)-Recipient:\s*rfc822\s*;\s*<?([^\s<>;]+@[^\s<>;]+?)>?\s*$/im.exec(rawText);
  return match?.[1] ? match[1].toLowerCase() : null;
}

/** Rough HTML to text for replies with no text part. Quoted history in common clients is dropped first. */
export function htmlToText(html: string): string {
  let body = html;
  const quoteStart = body.search(/<div[^>]+(gmail_quote|divRplyFwdMsg|appendonsend)|<blockquote|<hr\b/i);
  if (quoteStart >= 0) body = body.slice(0, quoteStart);
  return body
    .replace(/<(style|script|head)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<br\s*\/?>|<\/(p|div|li|tr|h[1-6])>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/[ \t]+/g, " ");
}

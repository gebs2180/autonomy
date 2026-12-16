import { vi } from "vitest";

import type { InboundEnvelope } from "../../src/parse";

/** A message as Email Routing would hand it over, built from raw MIME text. */
export function makeMessage(options: { from: string; to: string; raw: string }) {
  const [head = ""] = options.raw.replace(/\r\n/g, "\n").split("\n\n");
  const headers = new Headers();
  let current: [string, string] | null = null;
  for (const line of head.split("\n")) {
    if (/^\s/.test(line) && current) {
      current[1] += ` ${line.trim()}`;
      continue;
    }
    if (current) headers.append(current[0], current[1]);
    const index = line.indexOf(":");
    current = index > 0 ? [line.slice(0, index), line.slice(index + 1).trim()] : null;
  }
  if (current) headers.append(current[0], current[1]);

  const bytes = new TextEncoder().encode(options.raw.replace(/\r?\n/g, "\r\n"));
  const forward = vi.fn<(rcptTo: string, headers?: Headers) => Promise<unknown>>(() => Promise.resolve({}));
  // forward is a spy only: the Worker must never call it (log-only since D2).
  const message: InboundEnvelope & { forward: typeof forward } = {
    from: options.from,
    to: options.to,
    headers,
    raw: new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(bytes);
        controller.close();
      },
    }),
    forward,
  };
  return { message, forward };
}

/** The Authentication-Results field Email Routing prepends when the From domain passes DMARC. */
export function passingAuth(fromHeader: string): string {
  const domain = /@([^\s>]+)/.exec(fromHeader)?.[1]?.toLowerCase() ?? "example.test";
  return `Authentication-Results: mx.cloudflare.net; spf=pass smtp.mailfrom=${domain}; dkim=pass header.d=${domain} header.s=s1 header.b=abc; dmarc=pass header.from=${domain}`;
}

export function plainEmail(options: {
  from: string;
  to?: string;
  subject: string;
  body: string;
  messageId?: string;
  extraHeaders?: string;
  /** The first header field, as Email Routing prepends it. Defaults to a DMARC pass for the From domain; null for none. */
  authResults?: string | null;
}) {
  const auth = options.authResults === undefined ? passingAuth(options.from) : options.authResults;
  return [
    ...(auth ? [auth] : []),
    `From: ${options.from}`,
    `To: ${options.to ?? "zach@hello.autoshed.app"}`,
    `Subject: ${options.subject}`,
    `Message-ID: ${options.messageId ?? `<${crypto.randomUUID()}@example.test>`}`,
    "Date: Tue, 06 Jan 2027 15:00:00 +0000",
    "MIME-Version: 1.0",
    ...(options.extraHeaders ? [options.extraHeaders] : []),
    "Content-Type: text/plain; charset=utf-8",
    "",
    options.body,
  ].join("\n");
}

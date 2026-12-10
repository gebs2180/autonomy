import { vi } from "vitest";

import type { ForwardableMessage } from "../../src/index";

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
  const message: ForwardableMessage = {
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

export function plainEmail(options: { from: string; to?: string; subject: string; body: string; messageId?: string; extraHeaders?: string }) {
  return [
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

/**
 * The shared mail Worker (README.md). Two entrypoints, each reached only through a service binding in the caller's
 * wrangler.jsonc:
 *
 * - `MailSender`, for the lab's apps: sends one email. The binding's `props.app` says which app is calling.
 * - `MailStatus`, for the autoshed.app site: says whether Resend accepts the key. It can't send.
 */
import { WorkerEntrypoint } from "cloudflare:workers";

import { sendMail } from "./send";
import { keyStatus } from "./status";
import type { KeyStatus, MailMessage, MailProps, MailResult } from "./types";

export class MailSender extends WorkerEntrypoint<Env, MailProps> {
  send(message: MailMessage): Promise<MailResult> {
    return sendMail(this.env, this.ctx.props, message);
  }
}

export class MailStatus extends WorkerEntrypoint<Env> {
  keyStatus(): Promise<KeyStatus> {
    return keyStatus(this.env);
  }
}

/** Nothing on the internet reaches this Worker; a binding that names no entrypoint gets this. */
export default {
  fetch: () => new Response("Not found\n", { status: 404 }),
} satisfies ExportedHandler<Env>;

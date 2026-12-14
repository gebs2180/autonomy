/**
 * Reply Worker for outreach O1. Two handlers, no HTTP surface:
 *
 * - email: log the message to D1 with a triage label (and suppress opt-outs and bounces), then forward it to
 *   FORWARD_TO. Logging never blocks forwarding: a logging error is reported and the mail still goes through. A
 *   forwarding error is thrown, so Email Routing answers 4xx and the sending server retries; the retry logs nothing
 *   twice, because rows are unique per Message-ID.
 * - scheduled: the daily digest (src/digest.ts).
 *
 * This Worker never sends outreach. OUTREACH_ENABLED is a stub for the stage-O2 sender and is only reported here.
 */
import { assertExternal, runDigest } from "./digest";
import { parseInbound, type InboundEnvelope } from "./parse";
import { db, recordInbound } from "./store";

export interface ForwardableMessage extends InboundEnvelope {
  forward(rcptTo: string, headers?: Headers): Promise<unknown>;
}

export async function handleEmail(message: ForwardableMessage, env: Env, now: Date = new Date()): Promise<void> {
  try {
    const parsed = await parseInbound(message);
    const result = await recordInbound(db(env.DB), parsed, now);
    if (result.capped) console.warn("inbound.daily_cap_reached", { label: parsed.label });
    console.log("inbound.logged", {
      label: parsed.label,
      inserted: result.inserted,
      senderVerified: parsed.senderVerified,
      auth: parsed.authReason,
      testId: result.testId,
      suppressed: result.suppressed,
    });
  } catch (error) {
    console.error("inbound.log_failed", { error: String(error) });
  }

  // A missing or looping FORWARD_TO throws here, after the message is logged, so the sender retries.
  assertExternal(env.FORWARD_TO, env.MAIL_DOMAIN, "FORWARD_TO");
  await message.forward(env.FORWARD_TO);
}

export default {
  async email(message, env) {
    await handleEmail(message, env);
  },

  async scheduled(controller, env) {
    const result = await runDigest(env, db(env.DB), new Date(controller.scheduledTime));
    console.log("digest.done", result);
  },
} satisfies ExportedHandler<Env>;

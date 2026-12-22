/**
 * Reply Worker for outreach O1. Two handlers, no HTTP surface:
 *
 * - email: log the message to D1 with a triage label (and suppress opt-outs and bounces). Nothing is forwarded: since
 *   D2 (2026-12-15) every message here is a copy. The original is already in the Google Workspace mailbox, and a
 *   Workspace routing rule delivers the copy to log@in.hello.autoshed.app. The handler never throws: a rejected copy
 *   could make Google send a delivery failure to the original sender, a contact, naming this address. A logging error
 *   is reported in the Worker's logs instead. Rows are unique per Message-ID, so a redelivered copy logs once.
 * - scheduled: the daily digest (src/digest.ts).
 *
 * This Worker never sends outreach. OUTREACH_ENABLED is a stub for the stage-O2 sender and is only reported here.
 */
import { runDigest } from "./digest";
import { extractAddress, parseInbound, type InboundEnvelope } from "./parse";
import { db, recordInbound } from "./store";

export async function handleEmail(message: InboundEnvelope, env: Env, now: Date = new Date()): Promise<void> {
  try {
    const parsed = await parseInbound(message);
    // The Worker's own digest, if DIGEST_TO is the Workspace mailbox, comes back as a routing copy. Logging it would
    // list each day's digest in the next one. Only a verified copy is skipped, so a forged From can't hide mail.
    if (parsed.senderVerified && parsed.fromAddress === extractAddress(env.DIGEST_FROM)) {
      console.log("inbound.own_digest_skipped");
      return;
    }
    const result = await recordInbound(db(env.DB), parsed, now);
    if (result.capped) console.warn("inbound.daily_cap_reached", { label: parsed.label, suppressed: result.suppressed });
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

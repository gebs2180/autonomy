/**
 * What a caller sends and gets back. app-template keeps its own copy of these shapes (app/lib/mail-binding.ts), so a
 * change here must stay compatible with apps deployed earlier: add optional fields and new codes, change nothing.
 */

/** Set in the calling app's own wrangler.jsonc (`services[].props`), so no request can change it. */
export interface MailProps {
  /** The app's slug: lowercase letters, digits and hyphens. Counts and idempotency keys are kept per app. */
  app: string;
}

export interface MailMessage {
  /** `Name <address@autoshed.app>` or a bare address. */
  from: string;
  /** One address. */
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
  /** A second email from the same app with the same key within 24 hours isn't sent again. */
  idempotencyKey?: string;
}

/**
 * - `app_limit`, `total_limit`: over a daily limit; nothing was sent. Starts again at 00:00 UTC.
 * - `bad_app`: the binding has no usable `props.app`.
 * - `bad_sender`: `from` isn't at exactly autoshed.app.
 * - `bad_message`: a field is missing or malformed.
 * - `key_refused`: Resend doesn't accept the Worker's key. No app can send until it is replaced.
 * - `rejected`: Resend answered with an error; `status` is its HTTP status.
 * - `no_answer`: Resend didn't answer in time. The email may have gone out, so it counts.
 * - `unavailable`: the Worker's own database didn't answer, so nothing was sent.
 */
export type MailFailureCode =
  | "app_limit"
  | "total_limit"
  | "bad_app"
  | "bad_sender"
  | "bad_message"
  | "key_refused"
  | "rejected"
  | "no_answer"
  | "unavailable";

export type MailResult =
  | { ok: true; id: string | undefined }
  | {
      ok: false;
      code: MailFailureCode;
      /** An HTTP-style status: Resend's own when it answered. */
      status: number;
      /** For logs. Never quotes the message, an address or Resend's text. */
      message: string;
    };

export type KeyStatus = "ok" | "refused" | "unknown";

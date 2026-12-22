/**
 * The numbers and names the mail Worker runs on. Changing one is a PR and a deploy of this Worker; adding an app is
 * neither (README.md, "Connecting an app").
 */

/** Emails accepted per app per UTC day (main session, 2026-12-21; docs/decisions.md). */
export const APP_DAILY_LIMIT = 50;
/**
 * Emails accepted per UTC day for all apps together. Resend's free plan allows 100 a day for the whole account, which
 * the lab shares with projects outside it.
 */
export const TOTAL_DAILY_LIMIT = 90;

/** The only domain mail may come from, matched exactly: not a subdomain. */
export const SENDER_DOMAIN = "autoshed.app";

/** The least time between two "is the key accepted?" calls to Resend, however many requests ask. */
export const KEY_CHECK_EVERY_MS = 10 * 60 * 1000;

/** Counts older than this are deleted. */
export const COUNT_RETENTION_DAYS = 7;

export const RESEND_ORIGIN = "https://api.resend.com";
/** Resend asks API clients to name themselves. */
export const USER_AGENT = "autoshed-mail/1.0";
/** Below the 30 seconds a caller's request may take, and long enough for a slow answer. */
export const RESEND_TIMEOUT_MS = 10_000;

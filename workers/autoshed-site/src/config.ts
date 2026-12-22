/**
 * Everything about the site that changes by hand: the contact line and the tracked-link allow-list. Editing this file
 * and redeploying is the whole procedure for adding a channel or a campaign (README.md, "Adding a link").
 */

/** Shown on the page. The repo is public: only what Zach approved for the public page goes here. */
export const OWNER_NAME = "Zach Gebhardt";
export const OWNER_PLACE = "Columbus, Ohio";
export const CONTACT_EMAIL = "hello@hello.autoshed.app";

/** The site's own origin. hello.autoshed.app redirects here. */
export const SITE_ORIGIN = "https://autoshed.app";

/**
 * Outreach channels (decided 2026-12-15, D2). Each becomes `utm_source` on the test page, so the names match what
 * the apps' `TRAFFIC_SOURCES` lists compare.
 */
export const CHANNELS: ReadonlySet<string> = new Set(["direct-note", "host", "group", "intro", "social"]);

/**
 * Campaigns: one per test page. The key is the `<campaign>` path segment and becomes `utm_campaign`; the value is the
 * only place that link may send anyone. Destinations must be https on a subdomain of autoshed.app (checked by tests
 * and again at runtime). A destination is never taken from the request.
 */
export const CAMPAIGNS: ReadonlyMap<string, string> = new Map([
  // Professional organizers: purchase ledger test (docs/tests/2026-12-organizer-ledger-test-plan.md).
  ["bowerkeep", "https://bowerkeep.autoshed.app/"],
]);

/** Shape of a channel or campaign name: lowercase letters, digits and single hyphens, at most 40 characters. */
export const NAME_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const NAME_MAX_LENGTH = 40;

/**
 * Per UTC day, per link: counting stops past this many requests (people and bots together), so a script hammering
 * one link can't run up D1 writes. The redirect still works past the cap.
 */
export const DAILY_CLICK_CAP = 1000;

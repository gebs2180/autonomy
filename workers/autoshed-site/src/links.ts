import { CAMPAIGNS, CHANNELS, DAILY_CLICK_CAP, NAME_MAX_LENGTH, NAME_PATTERN } from "./config";

export interface TrackedLink {
  channel: string;
  campaign: string;
  /** Absolute URL, built from the allow-listed destination only. */
  location: string;
}

/** True for an https URL on a subdomain of autoshed.app with no credentials and the default port. */
export function isAllowedDestination(value: string): boolean {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  return (
    url.protocol === "https:" &&
    url.hostname.endsWith(".autoshed.app") &&
    url.port === "" &&
    url.username === "" &&
    url.password === ""
  );
}

function isName(value: string): boolean {
  return value.length <= NAME_MAX_LENGTH && NAME_PATTERN.test(value);
}

/**
 * Resolves `/go/<channel>/<campaign>` (one optional trailing slash) against the allow-list. Anything else, including
 * a name that isn't listed, returns null. The request's query string, fragment and host are never used.
 */
export function resolveLink(pathname: string): TrackedLink | null {
  const match = /^\/go\/([^/]+)\/([^/]+)\/?$/.exec(pathname);
  if (!match) return null;
  const [, channel = "", campaign = ""] = match;
  if (!isName(channel) || !isName(campaign)) return null;
  if (!CHANNELS.has(channel)) return null;
  const destination = CAMPAIGNS.get(campaign);
  if (destination === undefined || !isAllowedDestination(destination)) return null;

  const url = new URL(destination);
  url.searchParams.set("utm_source", channel);
  url.searchParams.set("utm_campaign", campaign);
  return { channel, campaign, location: url.toString() };
}

/**
 * Requests that are probably not a person: no user agent, a HEAD request, or a user agent naming a crawler, link
 * previewer or mail scanner. Counted separately, never dropped, so the split can be checked.
 */
const BOT_USER_AGENT =
  /bot|crawl|spider|slurp|preview|scan|fetch|monitor|headless|python|curl|wget|httpclient|okhttp|java\/|go-http|node-fetch|axios|facebookexternalhit|whatsapp|skypeuripreview|bitlybot|embedly|outlook|microsoft office|barracuda|mimecast|proofpoint|safelinks/i;

export function looksAutomated(request: Request): boolean {
  if (request.method === "HEAD") return true;
  const userAgent = request.headers.get("user-agent")?.trim() ?? "";
  return userAgent === "" || BOT_USER_AGENT.test(userAgent);
}

/** Adds one click (or one bot click) to today's row, up to the daily cap. Stores no request data. */
export async function countClick(db: D1Database, link: TrackedLink, automated: boolean, now: Date): Promise<void> {
  const day = now.toISOString().slice(0, 10);
  const human = automated ? 0 : 1;
  await db
    .prepare(
      `INSERT INTO link_click (day, channel, campaign, clicks, bot_clicks) VALUES (?1, ?2, ?3, ?4, ?5)
       ON CONFLICT (day, channel, campaign) DO UPDATE SET
         clicks = clicks + excluded.clicks,
         bot_clicks = bot_clicks + excluded.bot_clicks
       WHERE link_click.clicks + link_click.bot_clicks < ?6`,
    )
    .bind(day, link.channel, link.campaign, human, 1 - human, DAILY_CLICK_CAP)
    .run();
}

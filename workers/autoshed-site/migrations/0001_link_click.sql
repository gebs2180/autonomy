-- Clicks on the tracked links, one row per UTC day, channel and campaign. No IP address, user agent, referrer or
-- cookie is stored: only counts. `bot_clicks` holds requests that look automated (link previews, mail scanners,
-- crawlers, HEAD requests), kept apart so they don't inflate `clicks`.
CREATE TABLE link_click (
  day TEXT NOT NULL,
  channel TEXT NOT NULL,
  campaign TEXT NOT NULL,
  clicks INTEGER NOT NULL DEFAULT 0,
  bot_clicks INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, channel, campaign)
) WITHOUT ROWID;

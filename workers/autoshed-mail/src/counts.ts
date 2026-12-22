/** The daily counts behind the limits, in D1. */
import { APP_DAILY_LIMIT, COUNT_RETENTION_DAYS, TOTAL_DAILY_LIMIT } from "./config";

export function utcDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/**
 * Takes one of today's places for `app`, or says which limit is used up. The check and the increment are one SQL
 * statement and D1 runs writes one at a time, so concurrent calls can't both take the last place.
 */
export async function reserve(db: D1Database, app: string, now: Date): Promise<"reserved" | "app_limit" | "total_limit"> {
  const day = utcDay(now);
  const row = await db
    .prepare(
      `INSERT INTO send_count (day, app, sent)
       SELECT ?1, ?2, 1 WHERE (SELECT COALESCE(SUM(sent), 0) FROM send_count WHERE day = ?1) < ?4
       ON CONFLICT (day, app) DO UPDATE SET sent = sent + 1 WHERE sent < ?3
       RETURNING sent`,
    )
    .bind(day, app, APP_DAILY_LIMIT, TOTAL_DAILY_LIMIT)
    .first<{ sent: number }>();
  if (row) {
    // The app's first email of the day also clears old days, so no Cron Trigger is needed.
    if (row.sent === 1) await prune(db, now).catch(() => {});
    return "reserved";
  }
  const own = await db
    .prepare("SELECT sent FROM send_count WHERE day = ?1 AND app = ?2")
    .bind(day, app)
    .first<{ sent: number }>();
  return (own?.sent ?? 0) >= APP_DAILY_LIMIT ? "app_limit" : "total_limit";
}

/** Gives the place back, on the day it was taken. */
export async function release(db: D1Database, app: string, reservedAt: Date): Promise<void> {
  await db
    .prepare("UPDATE send_count SET sent = sent - 1 WHERE day = ?1 AND app = ?2 AND sent > 0")
    .bind(utcDay(reservedAt), app)
    .run();
}

async function prune(db: D1Database, now: Date): Promise<void> {
  const oldest = new Date(now.getTime() - COUNT_RETENTION_DAYS * 24 * 60 * 60 * 1000);
  await db.prepare("DELETE FROM send_count WHERE day < ?1").bind(utcDay(oldest)).run();
}

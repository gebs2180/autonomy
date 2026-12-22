-- Emails accepted per UTC day and app: what the daily limits count. Only counts: no recipient, subject, body, link or
-- idempotency key is stored anywhere in this database.
CREATE TABLE send_count (
  day TEXT NOT NULL,
  app TEXT NOT NULL,
  sent INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, app)
) WITHOUT ROWID;

-- The last answer to "does Resend accept the key?", in one row. `checked_at` (Unix milliseconds) is also the lock that
-- keeps public requests to one Resend call every ten minutes.
CREATE TABLE key_status (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  status TEXT NOT NULL CHECK (status IN ('ok', 'refused', 'unknown')),
  checked_at INTEGER NOT NULL
);

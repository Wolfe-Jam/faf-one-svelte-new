-- The FAF news list (Cloudflare D1 database: faf-news). Nobody is on it until they confirm.
CREATE TABLE IF NOT EXISTS subscribers (
  id TEXT PRIMARY KEY,          -- random; the secret part of the person's own link, /news/<id>
  email TEXT NOT NULL UNIQUE,   -- lower case
  source TEXT NOT NULL,         -- the form they used
  created_at INTEGER NOT NULL,  -- ms
  mailed_at INTEGER,            -- ms; the last email the sign-up form sent them
  confirmed_at INTEGER          -- ms; empty until they press Confirm
);

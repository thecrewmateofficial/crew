-- Crewmate backend database (Cloudflare D1).
--
-- Create the database once, then run this file against it:
--   npx wrangler d1 create crewmate
--   npx wrangler d1 execute crewmate --remote --file=db/schema.sql
--   npx wrangler d1 execute crewmate --remote --file=db/seed-jobs.sql

-- Every website enquiry. One row per form, keyed by the form's own random
-- submission key so a double click never creates two leads.
CREATE TABLE IF NOT EXISTS leads (
  id              TEXT PRIMARY KEY,           -- CM-YYYYMMDD-XXXX
  submission_key  TEXT NOT NULL UNIQUE,
  created_at      TEXT NOT NULL,              -- India time, "YYYY-MM-DD HH:MM:SS"
  name            TEXT,
  phone           TEXT,
  company         TEXT,
  requirement     TEXT,
  email           TEXT,
  website         TEXT,
  industry        TEXT,
  budget          TEXT,
  timeline        TEXT,
  details         TEXT,
  source          TEXT,                       -- which form on the site
  landing_page    TEXT,
  referrer        TEXT,
  utm_source      TEXT,
  utm_medium      TEXT,
  utm_campaign    TEXT,
  utm_content     TEXT,
  utm_term        TEXT,
  status          TEXT NOT NULL DEFAULT 'New',
  notes           TEXT,                       -- written by the site (form, extra details)
  admin_notes     TEXT                        -- written by the team in the dashboard
);
CREATE INDEX IF NOT EXISTS leads_created ON leads (created_at DESC);

-- Open roles shown on /careers. Set is_open = 0 to take a role down.
CREATE TABLE IF NOT EXISTS jobs (
  slug        TEXT PRIMARY KEY,
  title       TEXT NOT NULL,
  team        TEXT,
  location    TEXT,
  job_type    TEXT,
  experience  TEXT,
  degree      TEXT,
  openings    INTEGER,
  hours       TEXT,
  days        TEXT,
  tagline     TEXT,
  duties      TEXT,                           -- JSON array of strings
  skills      TEXT,                           -- JSON array of strings
  benefits    TEXT,                           -- JSON array of strings
  is_open     INTEGER NOT NULL DEFAULT 1,
  sort        INTEGER NOT NULL DEFAULT 0
);

-- Job applications. The CV itself lives in R2 under resume_key.
CREATE TABLE IF NOT EXISTS applications (
  id               TEXT PRIMARY KEY,          -- AP-YYYYMMDD-XXXX
  created_at       TEXT NOT NULL,
  role             TEXT NOT NULL,
  name             TEXT NOT NULL,
  email            TEXT NOT NULL,
  phone            TEXT NOT NULL,
  city             TEXT,
  degree           TEXT,
  year_passed      TEXT,
  experience       TEXT,
  notice           TEXT,
  current_salary   TEXT,
  expected_salary  TEXT,
  portfolio        TEXT,
  note             TEXT,
  resume_key       TEXT,
  resume_name      TEXT,
  resume_type      TEXT,
  resume_size      INTEGER,
  status           TEXT NOT NULL DEFAULT 'New'
);
CREATE INDEX IF NOT EXISTS applications_created ON applications (created_at DESC);

-- Sign-in attempts on the admin dashboard, used to block guessing.
CREATE TABLE IF NOT EXISTS admin_logins (
  ip  TEXT NOT NULL,
  at  INTEGER NOT NULL,                       -- unix seconds
  ok  INTEGER NOT NULL
);

-- CVs, when the R2 bucket is not bound: base64 chunks per file.
CREATE TABLE IF NOT EXISTS cv_chunks (
  key   TEXT NOT NULL,
  seq   INTEGER NOT NULL,
  data  TEXT NOT NULL,
  PRIMARY KEY (key, seq)
);

-- Website chatbot. One row per visitor conversation, keyed by a random id the
-- browser makes. The API also creates these tables on first use, so running
-- this file again is only needed on a brand-new database.
CREATE TABLE IF NOT EXISTS chat_sessions (
  id           TEXT PRIMARY KEY,              -- random, from the browser
  ref          TEXT NOT NULL,                 -- CH-YYYYMMDD-XXXX, what the team reads
  created_at   TEXT NOT NULL,                 -- India time
  updated_at   TEXT NOT NULL,
  page         TEXT,                          -- where the chat was opened
  referrer     TEXT,
  utm          TEXT,                          -- "source / medium / campaign"
  country      TEXT,                          -- from Cloudflare, approximate
  city         TEXT,
  name         TEXT,
  phone        TEXT,
  email        TEXT,
  location     TEXT,                          -- what the visitor typed
  interests    TEXT,                          -- JSON {"SEO and AI search": 2, ...}
  lead_step    TEXT,                          -- name | phone | email | location while collecting details
  lead_id      TEXT,                          -- the row in leads, once details are complete
  lead_asked   INTEGER,                       -- visitor message count when the bot last offered a call back
  messages     INTEGER NOT NULL DEFAULT 0,    -- visitor messages
  unanswered   INTEGER NOT NULL DEFAULT 0,
  status       TEXT NOT NULL DEFAULT 'New',
  admin_notes  TEXT
);
CREATE INDEX IF NOT EXISTS chat_sessions_updated ON chat_sessions (updated_at DESC);

-- Every message in every conversation, both sides.
CREATE TABLE IF NOT EXISTS chat_messages (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id  TEXT NOT NULL,
  at          TEXT NOT NULL,                  -- India time
  role        TEXT NOT NULL,                  -- visitor | bot
  kind        TEXT NOT NULL,                  -- question | detail | answer | fallback | prompt
  text        TEXT NOT NULL,
  norm        TEXT,                           -- the question, normalised, for the Questions report
  entry_id    TEXT,                           -- which knowledge entry answered it
  topic       TEXT,
  score       REAL,
  answered    INTEGER                         -- 1 or 0, on visitor questions
);
CREATE INDEX IF NOT EXISTS chat_messages_session ON chat_messages (session_id, id);
CREATE INDEX IF NOT EXISTS chat_messages_norm ON chat_messages (norm) WHERE norm IS NOT NULL;

-- Chat requests per UTC day, so the chat can stop itself inside Cloudflare's free allowance.
CREATE TABLE IF NOT EXISTS chat_usage (
  day  TEXT PRIMARY KEY,                     -- YYYY-MM-DD, UTC (Cloudflare's limits reset at 00:00 UTC)
  n    INTEGER NOT NULL
);

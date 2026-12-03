-- Cloudflare D1 (SQLite) schema for Blue Orange Tech.
-- Apply with:
--   npx wrangler d1 execute blue-orange-tech-db --remote --file=db/schema.sql
-- The Worker binding is `DB` (see wrangler.jsonc).

CREATE TABLE IF NOT EXISTS enquiries (
  id        TEXT PRIMARY KEY,
  createdAt TEXT NOT NULL,
  name      TEXT NOT NULL,
  email     TEXT NOT NULL,
  phone     TEXT,
  company   TEXT,
  service   TEXT,
  message   TEXT NOT NULL,
  source    TEXT NOT NULL DEFAULT 'contact'
);

CREATE TABLE IF NOT EXISTS tickets (
  id          TEXT PRIMARY KEY,
  createdAt   TEXT NOT NULL,
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  category    TEXT NOT NULL,
  priority    TEXT NOT NULL,
  subject     TEXT NOT NULL,
  description TEXT NOT NULL,
  status      TEXT NOT NULL DEFAULT 'open'
);

CREATE TABLE IF NOT EXISTS quotes (
  id        TEXT PRIMARY KEY,
  createdAt TEXT NOT NULL,
  name      TEXT NOT NULL,
  email     TEXT NOT NULL,
  phone     TEXT,
  company   TEXT,
  message   TEXT,
  items     TEXT NOT NULL,
  status    TEXT NOT NULL DEFAULT 'new'
);

CREATE INDEX IF NOT EXISTS idx_enquiries_createdAt ON enquiries (createdAt DESC);
CREATE INDEX IF NOT EXISTS idx_tickets_createdAt ON tickets (createdAt DESC);
CREATE INDEX IF NOT EXISTS idx_quotes_createdAt ON quotes (createdAt DESC);

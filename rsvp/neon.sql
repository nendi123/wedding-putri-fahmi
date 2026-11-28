-- Neon Postgres — RSVP & Wishes
-- Jalankan di Neon SQL Editor (Console → SQL Editor)

CREATE TABLE IF NOT EXISTS wishes (
  id          BIGSERIAL PRIMARY KEY,
  name        TEXT NOT NULL,
  attendance  TEXT,
  guests      INTEGER DEFAULT 0,
  wishes      TEXT NOT NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS wishes_created_at_idx
  ON wishes (created_at DESC);

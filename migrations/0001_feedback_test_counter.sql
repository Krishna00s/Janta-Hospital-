-- Cloudflare D1 Database Migration: 0001_feedback_test_counter.sql
-- Janta Hospital Internal Sequential Testing Counter
-- Free-tier compliant: single atomic counter row, concurrency-safe.

CREATE TABLE IF NOT EXISTS test_counter (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  current_index INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Seed initial row at index 0 (item 0)
INSERT OR IGNORE INTO test_counter (id, current_index, updated_at)
VALUES (1, 0, datetime('now'));

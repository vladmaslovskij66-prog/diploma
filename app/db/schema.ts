export const schemaSql = `
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS property (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  address TEXT NOT NULL DEFAULT '',
  reading_day INTEGER NOT NULL DEFAULT 25 CHECK (reading_day BETWEEN 1 AND 28)
);

CREATE TABLE IF NOT EXISTS meter (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  property_id INTEGER NOT NULL REFERENCES property(id) ON DELETE CASCADE,
  resource TEXT NOT NULL,
  serial TEXT NOT NULL DEFAULT '',
  int_digits INTEGER NOT NULL,
  frac_digits INTEGER NOT NULL DEFAULT 0,
  unit TEXT NOT NULL,
  is_active INTEGER NOT NULL DEFAULT 1,
  replaced_by_id INTEGER REFERENCES meter(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS reading (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  meter_id INTEGER NOT NULL REFERENCES meter(id) ON DELETE CASCADE,
  taken_on TEXT NOT NULL,
  value REAL NOT NULL,
  source TEXT NOT NULL CHECK (source IN ('initial', 'camera', 'gallery', 'manual')),
  photo_uri TEXT,
  recognized_value REAL,
  confidence TEXT,
  was_corrected INTEGER NOT NULL DEFAULT 0,
  rollover INTEGER NOT NULL DEFAULT 0,
  UNIQUE (meter_id, taken_on)
);
CREATE INDEX IF NOT EXISTS reading_meter_date ON reading (meter_id, taken_on);

CREATE TABLE IF NOT EXISTS tariff (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  resource TEXT NOT NULL,
  price_per_unit REAL NOT NULL CHECK (price_per_unit >= 0),
  monthly_fee REAL NOT NULL DEFAULT 0 CHECK (monthly_fee >= 0),
  valid_from TEXT NOT NULL,
  UNIQUE (resource, valid_from)
);

CREATE TABLE IF NOT EXISTS reminder (
  property_id INTEGER PRIMARY KEY REFERENCES property(id) ON DELETE CASCADE,
  enabled INTEGER NOT NULL DEFAULT 0,
  hour INTEGER NOT NULL DEFAULT 10 CHECK (hour BETWEEN 0 AND 23),
  notification_id TEXT
);

CREATE TABLE IF NOT EXISTS recognition_sample (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  photo_uri TEXT NOT NULL,
  expected_value TEXT NOT NULL,
  int_digits INTEGER NOT NULL,
  frac_digits INTEGER NOT NULL DEFAULT 0,
  ocr_json TEXT
);

CREATE TABLE IF NOT EXISTS app_setting (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
`;

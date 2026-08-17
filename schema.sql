-- ─────────────────────────────────────────────────────────────────────
-- CivicFind — PostgreSQL / PostGIS schema
--
-- The demo build runs on an in-memory/JSON repository (see lib/store.ts and
-- the typed seed datasets in /data). This schema is the production target:
-- relational tables matching the domain model, geospatial search via PostGIS,
-- full-text search, and audit-safe admin writes.
-- ─────────────────────────────────────────────────────────────────────

CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- ── Sources (official portals) ───────────────────────────────────────
CREATE TABLE sources (
  id            TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  organization  TEXT NOT NULL,
  url           TEXT NOT NULL,
  type          TEXT NOT NULL CHECK (type IN ('government', 'directory', 'portal')),
  note          TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── Departments ──────────────────────────────────────────────────────
CREATE TABLE departments (
  id          TEXT PRIMARY KEY,
  slug        TEXT UNIQUE NOT NULL,
  name        TEXT NOT NULL,
  short_name  TEXT,
  level       TEXT NOT NULL CHECK (level IN ('central', 'state')),
  state       TEXT,
  description TEXT NOT NULL,
  website     TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── Users (citizens + admins) ────────────────────────────────────────
CREATE TABLE users (
  id            TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,               -- scrypt, salted
  role          TEXT NOT NULL DEFAULT 'citizen' CHECK (role IN ('citizen', 'admin')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── Offices (geospatial) ─────────────────────────────────────────────
CREATE TABLE offices (
  id               TEXT PRIMARY KEY,
  slug             TEXT UNIQUE NOT NULL,
  name             TEXT NOT NULL,
  category         TEXT NOT NULL,            -- administrative | healthcare | ... (see data/types.ts)
  office_type      TEXT NOT NULL,
  department_id    TEXT REFERENCES departments(id),
  state            TEXT NOT NULL,
  district         TEXT NOT NULL,
  taluk            TEXT,
  city             TEXT NOT NULL,
  address          TEXT NOT NULL,
  pin_code         TEXT,
  location         GEOGRAPHY(Point, 4326) NOT NULL,
  phone            TEXT,
  email            TEXT,
  website          TEXT,
  description      TEXT NOT NULL,
  working_hours    JSONB,                    -- { days, hours, note }
  accessibility    JSONB NOT NULL DEFAULT '{}', -- { wheelchairAccess, parking, ... }
  verification_status TEXT NOT NULL DEFAULT 'unverified'
                    CHECK (verification_status IN ('verified', 'needs_review', 'unverified')),
  source_id        TEXT REFERENCES sources(id),
  source_url       TEXT,
  last_verified    DATE,
  last_updated     DATE NOT NULL DEFAULT CURRENT_DATE,
  archived         BOOLEAN NOT NULL DEFAULT FALSE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Geospatial + text indexes
CREATE INDEX idx_offices_location ON offices USING GIST (location);
CREATE INDEX idx_offices_category ON offices (category);
CREATE INDEX idx_offices_state_district ON offices (state, district);
CREATE INDEX idx_offices_name_trgm ON offices USING GIN (name gin_trgm_ops);
CREATE INDEX idx_offices_verification ON offices (verification_status) WHERE verification_status = 'verified';

-- ── Services ─────────────────────────────────────────────────────────
CREATE TABLE services (
  id                TEXT PRIMARY KEY,
  slug              TEXT UNIQUE NOT NULL,
  name              TEXT NOT NULL,
  category          TEXT NOT NULL,           -- Certificates | Transport | ... (see data/types.ts)
  short_description TEXT NOT NULL,
  long_description  TEXT NOT NULL,
  department_id     TEXT REFERENCES departments(id),
  online_available  BOOLEAN NOT NULL DEFAULT FALSE,
  offline_available BOOLEAN NOT NULL DEFAULT FALSE,
  office_types      TEXT[] NOT NULL DEFAULT '{}',
  documents         JSONB NOT NULL DEFAULT '[]', -- [{ label, note }]
  process           JSONB NOT NULL DEFAULT '[]', -- [string steps]
  eligibility_note  TEXT,
  how_to_apply      JSONB,                   -- { online, offline }
  source_id         TEXT REFERENCES sources(id),
  source_url        TEXT NOT NULL,
  last_verified     DATE NOT NULL,
  keywords          TEXT[] NOT NULL DEFAULT '{}',
  popular           BOOLEAN NOT NULL DEFAULT FALSE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_services_category ON services (category);
CREATE INDEX idx_services_name_trgm ON services USING GIN (name gin_trgm_ops);
CREATE INDEX idx_services_keywords ON services USING GIN (keywords);

-- Many-to-many: services ↔ offices
CREATE TABLE office_services (
  office_id  TEXT NOT NULL REFERENCES offices(id) ON DELETE CASCADE,
  service_id TEXT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  PRIMARY KEY (office_id, service_id)
);

-- ── Verification records (history) ───────────────────────────────────
CREATE TABLE verification_records (
  id           BIGSERIAL PRIMARY KEY,
  office_id    TEXT REFERENCES offices(id) ON DELETE CASCADE,
  service_id   TEXT REFERENCES services(id) ON DELETE CASCADE,
  status       TEXT NOT NULL CHECK (status IN ('verified', 'needs_review', 'unverified')),
  source_id    TEXT REFERENCES sources(id),
  source_url   TEXT,
  verified_by  TEXT REFERENCES users(id),
  note         TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_verification_office ON verification_records (office_id, created_at DESC);

-- ── Community reports (corrections) ─────────────────────────────────
CREATE TABLE reports (
  id          TEXT PRIMARY KEY,
  type        TEXT NOT NULL CHECK (type IN ('office', 'service', 'other')),
  target_id   TEXT,
  target_name TEXT,
  issue       TEXT NOT NULL,
  details     TEXT,
  contact     TEXT,
  status      TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'reviewing', 'resolved', 'dismissed')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── Saved items & search history ─────────────────────────────────────
CREATE TABLE saved_offices (
  user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  office_id  TEXT NOT NULL REFERENCES offices(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, office_id)
);

CREATE TABLE saved_services (
  user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  service_id TEXT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, service_id)
);

CREATE TABLE search_history (
  id         BIGSERIAL PRIMARY KEY,
  user_id    TEXT REFERENCES users(id) ON DELETE CASCADE,
  query      TEXT NOT NULL,
  zero_result BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── Government updates feed ──────────────────────────────────────────
CREATE TABLE government_updates (
  id            TEXT PRIMARY KEY,
  slug          TEXT UNIQUE NOT NULL,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL CHECK (category IN ('service', 'office', 'notice', 'deadline', 'announcement')),
  date          DATE NOT NULL,
  department_id TEXT REFERENCES departments(id),
  summary       TEXT NOT NULL,
  source_url    TEXT NOT NULL,
  last_verified DATE NOT NULL,
  important     BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── Admin users (or use role on users) ───────────────────────────────
CREATE TABLE admin_users (
  id            TEXT PRIMARY KEY,
  user_id       TEXT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  permissions   TEXT[] NOT NULL DEFAULT '{}',  -- e.g. {offices.write, reports.review}
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── Audit log ────────────────────────────────────────────────────────
CREATE TABLE audit_logs (
  id          TEXT PRIMARY KEY,
  admin_email TEXT NOT NULL,
  action      TEXT NOT NULL,               -- create | edit | verify | archive | report | ...
  target_type TEXT NOT NULL,
  target_id   TEXT,
  details     TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_audit_target ON audit_logs (target_type, target_id);

-- ── Helpers ──────────────────────────────────────────────────────────
-- Nearby offices within a radius (km):
-- SELECT id, name,
--        ST_Distance(location, ST_MakePoint($lng, $lat)::geography) / 1000 AS distance_km
-- FROM offices
-- WHERE ST_DWithin(location, ST_MakePoint($lng, $lat)::geography, $radius_km * 1000)
-- ORDER BY distance_km;

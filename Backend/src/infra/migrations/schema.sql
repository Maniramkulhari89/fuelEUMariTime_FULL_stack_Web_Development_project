-- routes table
CREATE TABLE IF NOT EXISTS routes (
  id SERIAL PRIMARY KEY,
  route_id TEXT UNIQUE,
  vessel_type TEXT,
  fuel_type TEXT,
  year INT,
  ghg_intensity NUMERIC,
  fuel_consumption NUMERIC,
  distance_km NUMERIC,
  total_emissions NUMERIC,
  is_baseline BOOLEAN DEFAULT FALSE
);

-- ship compliance snapshots
CREATE TABLE IF NOT EXISTS ship_compliance (
  id SERIAL PRIMARY KEY,
  ship_id TEXT,
  year INT,
  cb_gco2eq NUMERIC
);

-- bank entries
CREATE TABLE IF NOT EXISTS bank_entries (
  id SERIAL PRIMARY KEY,
  ship_id TEXT,
  year INT,
  amount_gco2eq NUMERIC,
  created_at TIMESTAMP DEFAULT NOW()
);

-- pools
CREATE TABLE IF NOT EXISTS pools (
  id SERIAL PRIMARY KEY,
  year INT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS pool_members (
  id SERIAL PRIMARY KEY,
  pool_id INT REFERENCES pools(id) ON DELETE CASCADE,
  ship_id TEXT,
  cb_before NUMERIC,
  cb_after NUMERIC
);

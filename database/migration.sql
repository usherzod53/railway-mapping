-- PostgreSQL va PostGIS extension yaratish
CREATE EXTENSION IF NOT EXISTS postgis;

-- Railway line table yaratish
CREATE TABLE IF NOT EXISTS railway_line (
    id BIGSERIAL PRIMARY KEY,
    geom GEOGRAPHY(LINESTRING, 4326) NOT NULL,
    name VARCHAR(255),
    line_type VARCHAR(100),
    description TEXT,
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW()
);

-- Spatial index yaratish
CREATE INDEX IF NOT EXISTS railway_line_geom_idx 
ON railway_line USING GIST (geom);

-- Name bo'yicha index
CREATE INDEX IF NOT EXISTS railway_line_name_idx 
ON railway_line (name);

-- Line type bo'yicha index
CREATE INDEX IF NOT EXISTS railway_line_type_idx 
ON railway_line (line_type);

-- Mavjud ma'lumotlar bo'lsa, ularni ko'rsatish
SELECT 
    id,
    name,
    line_type,
    ST_AsText(geom::geometry) as geometry_wkt,
    created_at
FROM railway_line
ORDER BY id;

-- Ma'lumotlar sonini ko'rsatish
SELECT COUNT(*) as total_lines FROM railway_line;

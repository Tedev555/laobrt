CREATE TABLE stations (
    id          SERIAL PRIMARY KEY,
    name        TEXT NOT NULL,
    name_lo     TEXT NOT NULL,
    latitude    DOUBLE PRECISION NOT NULL,
    longitude   DOUBLE PRECISION NOT NULL,
    landmarks   TEXT,
    route_order SMALLINT NOT NULL UNIQUE
);

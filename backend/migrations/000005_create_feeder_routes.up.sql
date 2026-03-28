CREATE TABLE feeder_routes (
    id                     SERIAL PRIMARY KEY,
    name                   TEXT NOT NULL,
    frequency_min          SMALLINT NOT NULL,
    connects_to_station_id INTEGER REFERENCES stations(id),
    launched_date          DATE,
    route_order            SMALLINT NOT NULL
);

CREATE TABLE driver_routes (
    id          SERIAL PRIMARY KEY,
    driver_id   INTEGER NOT NULL REFERENCES drivers(id) ON DELETE CASCADE,
    origin      TEXT NOT NULL,
    destination TEXT NOT NULL
);

CREATE TABLE driver_route_stations (
    id              SERIAL PRIMARY KEY,
    driver_route_id INTEGER NOT NULL REFERENCES driver_routes(id) ON DELETE CASCADE,
    station_id      INTEGER NOT NULL REFERENCES stations(id),
    station_order   SMALLINT NOT NULL,
    UNIQUE (driver_route_id, station_id)
);

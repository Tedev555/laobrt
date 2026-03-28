CREATE TYPE direction AS ENUM ('northbound', 'southbound');
CREATE TYPE period_type AS ENUM ('peak', 'off_peak');

CREATE TABLE schedules (
    id             SERIAL PRIMARY KEY,
    direction      direction NOT NULL,
    period         period_type NOT NULL,
    start_time     TIME NOT NULL,
    end_time       TIME NOT NULL,
    frequency_min  SMALLINT NOT NULL,
    UNIQUE (direction, period, start_time)
);

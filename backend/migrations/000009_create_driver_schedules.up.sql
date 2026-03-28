CREATE TYPE schedule_type AS ENUM ('recurring', 'one_off');
CREATE TYPE trip_direction AS ENUM ('outbound', 'return');

CREATE TABLE driver_schedules (
    id            SERIAL PRIMARY KEY,
    driver_id     INTEGER NOT NULL REFERENCES drivers(id) ON DELETE CASCADE,
    schedule_type schedule_type NOT NULL,
    direction     trip_direction NOT NULL,
    day_of_week   SMALLINT,
    specific_date DATE,
    start_time    TIME NOT NULL,
    end_time      TIME NOT NULL,
    CHECK (
        (schedule_type = 'recurring' AND day_of_week IS NOT NULL AND specific_date IS NULL) OR
        (schedule_type = 'one_off' AND specific_date IS NOT NULL AND day_of_week IS NULL)
    )
);

CREATE TYPE id_document_type AS ENUM ('passport', 'national_id', 'family_book');

CREATE TABLE drivers (
    id              SERIAL PRIMARY KEY,
    name            TEXT NOT NULL,
    phone           TEXT NOT NULL UNIQUE,
    id_doc_type     id_document_type NOT NULL,
    id_doc_number   TEXT NOT NULL,
    vehicle_make    TEXT NOT NULL,
    vehicle_model   TEXT NOT NULL,
    vehicle_color   TEXT NOT NULL,
    vehicle_plate   TEXT NOT NULL,
    available_seats SMALLINT NOT NULL CHECK (available_seats >= 1),
    is_available    BOOLEAN NOT NULL DEFAULT true,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

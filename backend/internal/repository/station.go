package repository

import (
	"context"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/mbteamlead/laobrt/backend/internal/model"
)

type StationRepository struct {
	pool *pgxpool.Pool
}

func NewStationRepository(pool *pgxpool.Pool) *StationRepository {
	return &StationRepository{pool: pool}
}

func (r *StationRepository) List(ctx context.Context) ([]model.Station, error) {
	rows, err := r.pool.Query(ctx,
		"SELECT id, name, name_lo, latitude, longitude, landmarks, route_order, is_terminus FROM stations ORDER BY route_order")
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	stations := make([]model.Station, 0)
	for rows.Next() {
		var s model.Station
		if err := rows.Scan(&s.ID, &s.Name, &s.NameLo, &s.Latitude, &s.Longitude, &s.Landmarks, &s.RouteOrder, &s.IsTerminus); err != nil {
			return nil, err
		}
		stations = append(stations, s)
	}
	return stations, rows.Err()
}

func (r *StationRepository) GetByID(ctx context.Context, id int) (*model.Station, error) {
	var s model.Station
	err := r.pool.QueryRow(ctx,
		"SELECT id, name, name_lo, latitude, longitude, landmarks, route_order, is_terminus FROM stations WHERE id = $1", id).
		Scan(&s.ID, &s.Name, &s.NameLo, &s.Latitude, &s.Longitude, &s.Landmarks, &s.RouteOrder, &s.IsTerminus)
	if err != nil {
		return nil, err
	}
	return &s, nil
}

package repository

import (
	"context"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/mbteamlead/laobrt/backend/internal/model"
)

type FeederRouteRepository struct {
	pool *pgxpool.Pool
}

func NewFeederRouteRepository(pool *pgxpool.Pool) *FeederRouteRepository {
	return &FeederRouteRepository{pool: pool}
}

func (r *FeederRouteRepository) List(ctx context.Context) ([]model.FeederRoute, error) {
	rows, err := r.pool.Query(ctx,
		"SELECT id, name, frequency_min, connects_to_station_id, launched_date::text, route_order FROM feeder_routes ORDER BY route_order")
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	routes := make([]model.FeederRoute, 0)
	for rows.Next() {
		var fr model.FeederRoute
		if err := rows.Scan(&fr.ID, &fr.Name, &fr.FrequencyMin, &fr.ConnectsToStationID, &fr.LaunchedDate, &fr.RouteOrder); err != nil {
			return nil, err
		}
		routes = append(routes, fr)
	}
	return routes, rows.Err()
}

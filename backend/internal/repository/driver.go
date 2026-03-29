package repository

import (
	"context"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/mbteamlead/laobrt/backend/internal/model"
)

type DriverRepository struct {
	pool *pgxpool.Pool
}

func NewDriverRepository(pool *pgxpool.Pool) *DriverRepository {
	return &DriverRepository{pool: pool}
}

func (r *DriverRepository) Create(ctx context.Context, d *model.Driver) (*model.Driver, error) {
	err := r.pool.QueryRow(ctx,
		`INSERT INTO drivers (name, phone, id_doc_type, id_doc_number, vehicle_make, vehicle_model, vehicle_color, vehicle_plate, available_seats)
		 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
		 RETURNING id, name, phone, id_doc_type, id_doc_number, vehicle_make, vehicle_model, vehicle_color, vehicle_plate, available_seats, is_available, created_at, updated_at`,
		d.Name, d.Phone, d.IDDocType, d.IDDocNumber, d.VehicleMake, d.VehicleModel, d.VehicleColor, d.VehiclePlate, d.AvailableSeats).
		Scan(&d.ID, &d.Name, &d.Phone, &d.IDDocType, &d.IDDocNumber, &d.VehicleMake, &d.VehicleModel, &d.VehicleColor, &d.VehiclePlate, &d.AvailableSeats, &d.IsAvailable, &d.CreatedAt, &d.UpdatedAt)
	if err != nil {
		return nil, err
	}
	return d, nil
}

func (r *DriverRepository) GetByID(ctx context.Context, id int) (*model.Driver, error) {
	var d model.Driver
	err := r.pool.QueryRow(ctx,
		`SELECT id, name, phone, id_doc_type, id_doc_number, vehicle_make, vehicle_model, vehicle_color, vehicle_plate, available_seats, is_available, created_at, updated_at
		 FROM drivers WHERE id = $1`, id).
		Scan(&d.ID, &d.Name, &d.Phone, &d.IDDocType, &d.IDDocNumber, &d.VehicleMake, &d.VehicleModel, &d.VehicleColor, &d.VehiclePlate, &d.AvailableSeats, &d.IsAvailable, &d.CreatedAt, &d.UpdatedAt)
	if err != nil {
		return nil, err
	}
	return &d, nil
}

func (r *DriverRepository) GetByPhone(ctx context.Context, phone string) (*model.Driver, error) {
	var d model.Driver
	err := r.pool.QueryRow(ctx,
		`SELECT id, name, phone, id_doc_type, id_doc_number, vehicle_make, vehicle_model, vehicle_color, vehicle_plate, available_seats, is_available, created_at, updated_at
		 FROM drivers WHERE phone = $1`, phone).
		Scan(&d.ID, &d.Name, &d.Phone, &d.IDDocType, &d.IDDocNumber, &d.VehicleMake, &d.VehicleModel, &d.VehicleColor, &d.VehiclePlate, &d.AvailableSeats, &d.IsAvailable, &d.CreatedAt, &d.UpdatedAt)
	if err != nil {
		return nil, err
	}
	return &d, nil
}

func (r *DriverRepository) UpdateAvailability(ctx context.Context, id int, isAvailable bool) error {
	_, err := r.pool.Exec(ctx,
		`UPDATE drivers SET is_available = $1, updated_at = now() WHERE id = $2`,
		isAvailable, id)
	return err
}

func (r *DriverRepository) ValidateStationIDs(ctx context.Context, ids []int) (bool, error) {
	if len(ids) == 0 {
		return true, nil
	}
	var count int
	err := r.pool.QueryRow(ctx,
		`SELECT COUNT(*) FROM stations WHERE id = ANY($1)`, ids).
		Scan(&count)
	if err != nil {
		return false, err
	}
	return count == len(ids), nil
}

func (r *DriverRepository) CreateRoute(ctx context.Context, driverID int, origin, destination string, stationIDs []int) (*model.DriverRoute, error) {
	tx, err := r.pool.Begin(ctx)
	if err != nil {
		return nil, err
	}
	defer tx.Rollback(ctx)

	var route model.DriverRoute
	err = tx.QueryRow(ctx,
		`INSERT INTO driver_routes (driver_id, origin, destination) VALUES ($1, $2, $3) RETURNING id, driver_id, origin, destination`,
		driverID, origin, destination).
		Scan(&route.ID, &route.DriverID, &route.Origin, &route.Destination)
	if err != nil {
		return nil, err
	}

	route.Stations = make([]model.RouteStation, 0, len(stationIDs))
	for i, stationID := range stationIDs {
		var rs model.RouteStation
		err = tx.QueryRow(ctx,
			`INSERT INTO driver_route_stations (driver_route_id, station_id, station_order) VALUES ($1, $2, $3)
			 RETURNING station_id, station_order`,
			route.ID, stationID, i+1).
			Scan(&rs.StationID, &rs.StationOrder)
		if err != nil {
			return nil, err
		}

		err = tx.QueryRow(ctx, `SELECT name FROM stations WHERE id = $1`, stationID).Scan(&rs.StationName)
		if err != nil {
			return nil, err
		}
		route.Stations = append(route.Stations, rs)
	}

	if err = tx.Commit(ctx); err != nil {
		return nil, err
	}
	return &route, nil
}

func (r *DriverRepository) GetRoutesByDriverID(ctx context.Context, driverID int) ([]model.DriverRoute, error) {
	rows, err := r.pool.Query(ctx,
		`SELECT dr.id, dr.driver_id, dr.origin, dr.destination, drs.station_id, drs.station_order, s.name
		 FROM driver_routes dr
		 LEFT JOIN driver_route_stations drs ON drs.driver_route_id = dr.id
		 LEFT JOIN stations s ON s.id = drs.station_id
		 WHERE dr.driver_id = $1
		 ORDER BY dr.id, drs.station_order`, driverID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	routeMap := make(map[int]*model.DriverRoute)
	for rows.Next() {
		var routeID, driverIDOut, stationOrder int
		var origin, destination string
		var stationID *int
		var stationName *string

		if err := rows.Scan(&routeID, &driverIDOut, &origin, &destination, &stationID, &stationOrder, &stationName); err != nil {
			return nil, err
		}

		if _, ok := routeMap[routeID]; !ok {
			routeMap[routeID] = &model.DriverRoute{
				ID:          routeID,
				DriverID:    driverIDOut,
				Origin:      origin,
				Destination: destination,
				Stations:    make([]model.RouteStation, 0),
			}
		}

		if stationID != nil && stationName != nil {
			routeMap[routeID].Stations = append(routeMap[routeID].Stations, model.RouteStation{
				StationID:    *stationID,
				StationOrder: stationOrder,
				StationName:  *stationName,
			})
		}
	}

	routes := make([]model.DriverRoute, 0, len(routeMap))
	for _, route := range routeMap {
		routes = append(routes, *route)
	}
	return routes, rows.Err()
}

func (r *DriverRepository) CreateSchedule(ctx context.Context, s *model.DriverSchedule) (*model.DriverSchedule, error) {
	err := r.pool.QueryRow(ctx,
		`INSERT INTO driver_schedules (driver_id, schedule_type, direction, day_of_week, specific_date, start_time, end_time)
		 VALUES ($1, $2, $3, $4, $5, $6, $7)
		 RETURNING id, driver_id, schedule_type, direction, day_of_week, specific_date, start_time, end_time`,
		s.DriverID, s.ScheduleType, s.Direction, s.DayOfWeek, s.SpecificDate, s.StartTime, s.EndTime).
		Scan(&s.ID, &s.DriverID, &s.ScheduleType, &s.Direction, &s.DayOfWeek, &s.SpecificDate, &s.StartTime, &s.EndTime)
	if err != nil {
		return nil, err
	}
	return s, nil
}

func (r *DriverRepository) GetSchedulesByDriverID(ctx context.Context, driverID int) ([]model.DriverSchedule, error) {
	rows, err := r.pool.Query(ctx,
		`SELECT id, driver_id, schedule_type, direction, day_of_week, specific_date, start_time, end_time
		 FROM driver_schedules WHERE driver_id = $1`, driverID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	schedules := make([]model.DriverSchedule, 0)
	for rows.Next() {
		var s model.DriverSchedule
		if err := rows.Scan(&s.ID, &s.DriverID, &s.ScheduleType, &s.Direction, &s.DayOfWeek, &s.SpecificDate, &s.StartTime, &s.EndTime); err != nil {
			return nil, err
		}
		schedules = append(schedules, s)
	}
	return schedules, rows.Err()
}

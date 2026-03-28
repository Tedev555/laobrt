package model

import "time"

type Driver struct {
	ID             int       `json:"id"`
	Name           string    `json:"name"`
	Phone          string    `json:"phone"`
	IDDocType      string    `json:"id_doc_type"`
	IDDocNumber    string    `json:"id_doc_number"`
	VehicleMake    string    `json:"vehicle_make"`
	VehicleModel   string    `json:"vehicle_model"`
	VehicleColor   string    `json:"vehicle_color"`
	VehiclePlate   string    `json:"vehicle_plate"`
	AvailableSeats int       `json:"available_seats"`
	IsAvailable    bool      `json:"is_available"`
	CreatedAt      time.Time `json:"created_at"`
	UpdatedAt      time.Time `json:"updated_at"`
}

type DriverRoute struct {
	ID          int            `json:"id"`
	DriverID    int            `json:"driver_id"`
	Origin      string         `json:"origin"`
	Destination string         `json:"destination"`
	Stations    []RouteStation `json:"stations"`
}

type RouteStation struct {
	StationID    int    `json:"station_id"`
	StationOrder int    `json:"station_order"`
	StationName  string `json:"station_name"`
}

type DriverSchedule struct {
	ID           int     `json:"id"`
	DriverID     int     `json:"driver_id"`
	ScheduleType string  `json:"schedule_type"`
	Direction    string  `json:"direction"`
	DayOfWeek    *int    `json:"day_of_week"`
	SpecificDate *string `json:"specific_date"`
	StartTime    string  `json:"start_time"`
	EndTime      string  `json:"end_time"`
}

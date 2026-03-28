package model

type FeederRoute struct {
	ID                  int     `json:"id"`
	Name                string  `json:"name"`
	FrequencyMin        int     `json:"frequency_min"`
	ConnectsToStationID *int    `json:"connects_to_station_id"`
	LaunchedDate        *string `json:"launched_date"`
	RouteOrder          int     `json:"route_order"`
}

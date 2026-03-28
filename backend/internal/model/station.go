package model

type Station struct {
	ID         int      `json:"id"`
	Name       string   `json:"name"`
	NameLo     string   `json:"name_lo"`
	Latitude   float64  `json:"latitude"`
	Longitude  float64  `json:"longitude"`
	Landmarks  *string  `json:"landmarks"`
	RouteOrder int      `json:"route_order"`
	IsTerminus bool     `json:"is_terminus"`
}

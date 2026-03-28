package model

type Schedule struct {
	ID           int    `json:"id"`
	Direction    string `json:"direction"`
	Period       string `json:"period"`
	StartTime    string `json:"start_time"`
	EndTime      string `json:"end_time"`
	FrequencyMin int    `json:"frequency_min"`
}

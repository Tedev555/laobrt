package model

import "encoding/json"

type SystemInfo struct {
	Key   string          `json:"key"`
	Value json.RawMessage `json:"value"`
}

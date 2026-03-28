package handler

import (
	"encoding/json"
	"net/http"
	"strconv"

	"github.com/jackc/pgx/v5"
	"github.com/mbteamlead/laobrt/backend/internal/repository"
)

type StationHandler struct {
	repo *repository.StationRepository
}

func NewStationHandler(repo *repository.StationRepository) *StationHandler {
	return &StationHandler{repo: repo}
}

func (h *StationHandler) List(w http.ResponseWriter, r *http.Request) {
	stations, err := h.repo.List(r.Context())
	if err != nil {
		http.Error(w, "failed to fetch stations", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(stations)
}

func (h *StationHandler) GetByID(w http.ResponseWriter, r *http.Request) {
	idStr := r.PathValue("id")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		http.Error(w, "invalid station id", http.StatusBadRequest)
		return
	}

	station, err := h.repo.GetByID(r.Context(), id)
	if err != nil {
		if err == pgx.ErrNoRows {
			http.Error(w, "station not found", http.StatusNotFound)
			return
		}
		http.Error(w, "failed to fetch station", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(station)
}

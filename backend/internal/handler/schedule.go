package handler

import (
	"encoding/json"
	"net/http"

	"github.com/mbteamlead/laobrt/backend/internal/repository"
)

type ScheduleHandler struct {
	repo *repository.ScheduleRepository
}

func NewScheduleHandler(repo *repository.ScheduleRepository) *ScheduleHandler {
	return &ScheduleHandler{repo: repo}
}

func (h *ScheduleHandler) List(w http.ResponseWriter, r *http.Request) {
	direction := r.URL.Query().Get("direction")
	period := r.URL.Query().Get("period")

	schedules, err := h.repo.ListFiltered(r.Context(), direction, period)
	if err != nil {
		http.Error(w, "failed to fetch schedules", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(schedules)
}

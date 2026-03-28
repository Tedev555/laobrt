package handler

import (
	"encoding/json"
	"net/http"

	"github.com/mbteamlead/laobrt/backend/internal/repository"
)

type FeederRouteHandler struct {
	repo *repository.FeederRouteRepository
}

func NewFeederRouteHandler(repo *repository.FeederRouteRepository) *FeederRouteHandler {
	return &FeederRouteHandler{repo: repo}
}

func (h *FeederRouteHandler) List(w http.ResponseWriter, r *http.Request) {
	routes, err := h.repo.List(r.Context())
	if err != nil {
		http.Error(w, "failed to fetch feeder routes", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(routes)
}

package handler

import (
	"encoding/json"
	"net/http"

	"github.com/jackc/pgx/v5"
	"github.com/mbteamlead/laobrt/backend/internal/repository"
)

type SystemInfoHandler struct {
	repo *repository.SystemInfoRepository
}

func NewSystemInfoHandler(repo *repository.SystemInfoRepository) *SystemInfoHandler {
	return &SystemInfoHandler{repo: repo}
}

func (h *SystemInfoHandler) GetAll(w http.ResponseWriter, r *http.Request) {
	items, err := h.repo.GetAll(r.Context())
	if err != nil {
		http.Error(w, "failed to fetch system info", http.StatusInternalServerError)
		return
	}

	result := make(map[string]json.RawMessage)
	for _, item := range items {
		result[item.Key] = item.Value
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(result)
}

func (h *SystemInfoHandler) GetByKey(w http.ResponseWriter, r *http.Request) {
	key := r.PathValue("key")

	item, err := h.repo.GetByKey(r.Context(), key)
	if err != nil {
		if err == pgx.ErrNoRows {
			http.Error(w, "key not found", http.StatusNotFound)
			return
		}
		http.Error(w, "failed to fetch system info", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.Write(item.Value)
}

package handler

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"

	"github.com/jackc/pgx/v5"
	"github.com/mbteamlead/laobrt/backend/internal/model"
	"github.com/mbteamlead/laobrt/backend/internal/repository"
)

type DriverHandler struct {
	repo *repository.DriverRepository
}

func NewDriverHandler(repo *repository.DriverRepository) *DriverHandler {
	return &DriverHandler{repo: repo}
}

type registerRequest struct {
	Name           string `json:"name"`
	Phone          string `json:"phone"`
	IDDocType      string `json:"id_doc_type"`
	IDDocNumber    string `json:"id_doc_number"`
	VehicleMake    string `json:"vehicle_make"`
	VehicleModel   string `json:"vehicle_model"`
	VehicleColor   string `json:"vehicle_color"`
	VehiclePlate   string `json:"vehicle_plate"`
	AvailableSeats int    `json:"available_seats"`
}

func (h *DriverHandler) Register(w http.ResponseWriter, r *http.Request) {
	var req registerRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "invalid request body", http.StatusBadRequest)
		return
	}

	if req.Name == "" || req.Phone == "" || req.IDDocType == "" || req.IDDocNumber == "" ||
		req.VehicleMake == "" || req.VehicleModel == "" || req.VehicleColor == "" || req.VehiclePlate == "" {
		http.Error(w, "all fields are required", http.StatusBadRequest)
		return
	}

	if !validatePhone(req.Phone) {
		http.Error(w, "phone must start with 020 and be at least 10 characters", http.StatusBadRequest)
		return
	}

	if req.IDDocType != "passport" && req.IDDocType != "national_id" && req.IDDocType != "family_book" {
		http.Error(w, "id_doc_type must be passport, national_id, or family_book", http.StatusBadRequest)
		return
	}

	if req.AvailableSeats < 1 || req.AvailableSeats > 10 {
		http.Error(w, "available_seats must be between 1 and 10", http.StatusBadRequest)
		return
	}

	existing, err := h.repo.GetByPhone(r.Context(), req.Phone)
	if err != nil {
		http.Error(w, "failed to check existing driver", http.StatusInternalServerError)
		return
	}
	if existing != nil {
		http.Error(w, "a driver with this phone number already exists", http.StatusConflict)
		return
	}

	driver := &model.Driver{
		Name:           req.Name,
		Phone:          req.Phone,
		IDDocType:      req.IDDocType,
		IDDocNumber:    req.IDDocNumber,
		VehicleMake:    req.VehicleMake,
		VehicleModel:   req.VehicleModel,
		VehicleColor:   req.VehicleColor,
		VehiclePlate:   req.VehiclePlate,
		AvailableSeats: req.AvailableSeats,
	}

	created, err := h.repo.Create(r.Context(), driver)
	if err != nil {
		http.Error(w, "failed to register driver", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(created)
}

func (h *DriverHandler) GetByID(w http.ResponseWriter, r *http.Request) {
	idStr := r.PathValue("id")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		http.Error(w, "invalid driver id", http.StatusBadRequest)
		return
	}

	driver, err := h.repo.GetByID(r.Context(), id)
	if err != nil {
		if err == pgx.ErrNoRows {
			http.Error(w, "driver not found", http.StatusNotFound)
			return
		}
		http.Error(w, "failed to fetch driver", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(driver)
}

type availabilityRequest struct {
	IsAvailable bool `json:"is_available"`
}

func (h *DriverHandler) ToggleAvailability(w http.ResponseWriter, r *http.Request) {
	idStr := r.PathValue("id")
	id, err := strconv.Atoi(idStr)
	if err != nil {
		http.Error(w, "invalid driver id", http.StatusBadRequest)
		return
	}

	var req availabilityRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "invalid request body", http.StatusBadRequest)
		return
	}

	if _, err := h.repo.GetByID(r.Context(), id); err != nil {
		if err == pgx.ErrNoRows {
			http.Error(w, "driver not found", http.StatusNotFound)
			return
		}
		http.Error(w, "failed to fetch driver", http.StatusInternalServerError)
		return
	}

	if err := h.repo.UpdateAvailability(r.Context(), id, req.IsAvailable); err != nil {
		http.Error(w, "failed to update availability", http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusNoContent)
}

type createRouteRequest struct {
	Origin      string `json:"origin"`
	Destination string `json:"destination"`
	StationIDs  []int  `json:"station_ids"`
}

func (h *DriverHandler) CreateRoute(w http.ResponseWriter, r *http.Request) {
	idStr := r.PathValue("id")
	driverID, err := strconv.Atoi(idStr)
	if err != nil {
		http.Error(w, "invalid driver id", http.StatusBadRequest)
		return
	}

	var req createRouteRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "invalid request body", http.StatusBadRequest)
		return
	}

	if req.Origin == "" || req.Destination == "" {
		http.Error(w, "origin and destination are required", http.StatusBadRequest)
		return
	}

	if len(req.StationIDs) == 0 {
		http.Error(w, "at least one station is required", http.StatusBadRequest)
		return
	}

	valid, err := h.repo.ValidateStationIDs(r.Context(), req.StationIDs)
	if err != nil {
		http.Error(w, "failed to validate stations", http.StatusInternalServerError)
		return
	}
	if !valid {
		http.Error(w, "one or more station IDs are invalid", http.StatusBadRequest)
		return
	}

	route, err := h.repo.CreateRoute(r.Context(), driverID, req.Origin, req.Destination, req.StationIDs)
	if err != nil {
		http.Error(w, "failed to create route", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(route)
}

func (h *DriverHandler) GetRoutes(w http.ResponseWriter, r *http.Request) {
	idStr := r.PathValue("id")
	driverID, err := strconv.Atoi(idStr)
	if err != nil {
		http.Error(w, "invalid driver id", http.StatusBadRequest)
		return
	}

	routes, err := h.repo.GetRoutesByDriverID(r.Context(), driverID)
	if err != nil {
		http.Error(w, "failed to fetch routes", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(routes)
}

type createScheduleRequest struct {
	ScheduleType string  `json:"schedule_type"`
	Direction    string  `json:"direction"`
	DayOfWeek    *int    `json:"day_of_week"`
	SpecificDate *string `json:"specific_date"`
	StartTime    string  `json:"start_time"`
	EndTime      string  `json:"end_time"`
}

func (h *DriverHandler) CreateSchedule(w http.ResponseWriter, r *http.Request) {
	idStr := r.PathValue("id")
	driverID, err := strconv.Atoi(idStr)
	if err != nil {
		http.Error(w, "invalid driver id", http.StatusBadRequest)
		return
	}

	var req createScheduleRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "invalid request body", http.StatusBadRequest)
		return
	}

	if req.ScheduleType != "recurring" && req.ScheduleType != "one_off" {
		http.Error(w, "schedule_type must be recurring or one_off", http.StatusBadRequest)
		return
	}

	if req.Direction != "outbound" && req.Direction != "return" {
		http.Error(w, "direction must be outbound or return", http.StatusBadRequest)
		return
	}

	if req.StartTime == "" || req.EndTime == "" {
		http.Error(w, "start_time and end_time are required", http.StatusBadRequest)
		return
	}

	if req.ScheduleType == "recurring" && req.DayOfWeek == nil {
		http.Error(w, "day_of_week is required for recurring schedules", http.StatusBadRequest)
		return
	}

	if req.ScheduleType == "one_off" && req.SpecificDate == nil {
		http.Error(w, "specific_date is required for one-off schedules", http.StatusBadRequest)
		return
	}

	schedule := &model.DriverSchedule{
		DriverID:     driverID,
		ScheduleType: req.ScheduleType,
		Direction:    req.Direction,
		DayOfWeek:    req.DayOfWeek,
		SpecificDate: req.SpecificDate,
		StartTime:    req.StartTime,
		EndTime:      req.EndTime,
	}

	created, err := h.repo.CreateSchedule(r.Context(), schedule)
	if err != nil {
		http.Error(w, "failed to create schedule", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(created)
}

func (h *DriverHandler) GetSchedules(w http.ResponseWriter, r *http.Request) {
	idStr := r.PathValue("id")
	driverID, err := strconv.Atoi(idStr)
	if err != nil {
		http.Error(w, "invalid driver id", http.StatusBadRequest)
		return
	}

	schedules, err := h.repo.GetSchedulesByDriverID(r.Context(), driverID)
	if err != nil {
		http.Error(w, "failed to fetch schedules", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(schedules)
}

func validatePhone(phone string) bool {
	return len(phone) >= 10 && strings.HasPrefix(phone, "020")
}

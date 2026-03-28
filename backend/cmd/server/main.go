package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/mbteamlead/laobrt/backend/internal/config"
	"github.com/mbteamlead/laobrt/backend/internal/database"
	"github.com/mbteamlead/laobrt/backend/internal/handler"
	"github.com/mbteamlead/laobrt/backend/internal/repository"
)

func main() {
	cfg := config.Load()

	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	pool, err := database.Connect(ctx, cfg.DatabaseURL)
	if err != nil {
		log.Fatalf("Failed to connect to database: %v", err)
	}
	defer pool.Close()

	stationRepo := repository.NewStationRepository(pool)
	scheduleRepo := repository.NewScheduleRepository(pool)
	systemInfoRepo := repository.NewSystemInfoRepository(pool)
	feederRouteRepo := repository.NewFeederRouteRepository(pool)
	driverRepo := repository.NewDriverRepository(pool)

	healthH := handler.NewHealthHandler()
	stationH := handler.NewStationHandler(stationRepo)
	scheduleH := handler.NewScheduleHandler(scheduleRepo)
	systemInfoH := handler.NewSystemInfoHandler(systemInfoRepo)
	feederRouteH := handler.NewFeederRouteHandler(feederRouteRepo)
	driverH := handler.NewDriverHandler(driverRepo)

	mux := http.NewServeMux()
	mux.HandleFunc("GET /api/health", healthH.Health)
	mux.HandleFunc("GET /api/stations", stationH.List)
	mux.HandleFunc("GET /api/stations/{id}", stationH.GetByID)
	mux.HandleFunc("GET /api/schedules", scheduleH.List)
	mux.HandleFunc("GET /api/system-info", systemInfoH.GetAll)
	mux.HandleFunc("GET /api/system-info/{key}", systemInfoH.GetByKey)
	mux.HandleFunc("GET /api/feeder-routes", feederRouteH.List)
	mux.HandleFunc("POST /api/drivers", driverH.Register)
	mux.HandleFunc("GET /api/drivers/{id}", driverH.GetByID)
	mux.HandleFunc("PATCH /api/drivers/{id}/availability", driverH.ToggleAvailability)
	mux.HandleFunc("POST /api/drivers/{id}/routes", driverH.CreateRoute)
	mux.HandleFunc("GET /api/drivers/{id}/routes", driverH.GetRoutes)
	mux.HandleFunc("POST /api/drivers/{id}/schedules", driverH.CreateSchedule)
	mux.HandleFunc("GET /api/drivers/{id}/schedules", driverH.GetSchedules)

	server := &http.Server{
		Addr:         ":" + cfg.Port,
		Handler:      corsMiddleware(cfg.CORSOrigin)(mux),
		ReadTimeout:  10 * time.Second,
		WriteTimeout: 10 * time.Second,
	}

	go func() {
		log.Printf("Server starting on :%s", cfg.Port)
		if err := server.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("Server failed: %v", err)
		}
	}()

	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit

	log.Println("Shutting down server...")
	shutdownCtx, shutdownCancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer shutdownCancel()
	if err := server.Shutdown(shutdownCtx); err != nil {
		log.Fatalf("Server forced to shutdown: %v", err)
	}
	log.Println("Server stopped")
}

func corsMiddleware(origin string) func(http.Handler) http.Handler {
	return func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set("Access-Control-Allow-Origin", origin)
			w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PATCH, OPTIONS")
			w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
			if r.Method == http.MethodOptions {
				w.WriteHeader(http.StatusNoContent)
				return
			}
			next.ServeHTTP(w, r)
		})
	}
}

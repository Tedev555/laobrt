package config

import (
	"os"

	"github.com/joho/godotenv"
)

type Config struct {
	Port        string
	DatabaseURL string
	CORSOrigin  string
}

func Load() Config {
	godotenv.Load()

	return Config{
		Port:        getEnv("BACKEND_PORT", "8080"),
		DatabaseURL: getEnv("DATABASE_URL", "postgres://brt:brt_dev_password@localhost:5435/brt_vientiane?sslmode=disable"),
		CORSOrigin:  getEnv("CORS_ORIGIN", "http://localhost:3000"),
	}
}

func getEnv(key, fallback string) string {
	if val := os.Getenv(key); val != "" {
		return val
	}
	return fallback
}

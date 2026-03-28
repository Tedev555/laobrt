#!/usr/bin/env bash
set -e

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"

if docker compose -f "$ROOT_DIR/docker-compose.yml" exec db pg_isready -U brt -q 2>/dev/null; then
  echo "Database already running."
else
  echo "Starting PostgreSQL..."
  docker compose -f "$ROOT_DIR/docker-compose.yml" up -d db
  echo "Waiting for database to be ready..."
  until docker compose -f "$ROOT_DIR/docker-compose.yml" exec db pg_isready -U brt -q 2>/dev/null; do
    sleep 1
  done
  echo "Database is ready."
fi

cd "$ROOT_DIR/backend"
echo "Checking migrations..."
go run cmd/migrate/main.go up

echo "Starting backend on :8080..."
go run cmd/server/main.go &
BACKEND_PID=$!

echo "Starting frontend on :3000..."
cd "$ROOT_DIR/frontend"
npm run dev &
FRONTEND_PID=$!

cleanup() {
  echo ""
  echo "Shutting down..."
  kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
  wait $BACKEND_PID $FRONTEND_PID 2>/dev/null
  echo "Done."
}
trap cleanup EXIT INT TERM

wait

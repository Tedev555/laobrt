.PHONY: db-up db-down migrate-up migrate-down backend frontend dev

# Start PostgreSQL
db-up:
	docker compose up -d db

# Stop PostgreSQL
db-down:
	docker compose down

# Run migrations up
migrate-up:
	cd backend && go run cmd/migrate/main.go up

# Run migrations down
migrate-down:
	cd backend && go run cmd/migrate/main.go down

# Start backend server
backend:
	cd backend && go run cmd/server/main.go

# Start frontend dev server
frontend:
	cd frontend && npm run dev

# Start everything for development
dev: db-up
	@echo "Waiting for database to be ready..."
	@sleep 3
	$(MAKE) migrate-up
	@echo "Starting backend and frontend..."
	$(MAKE) -j2 backend frontend

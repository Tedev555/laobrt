# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

BRT Vientiane — a Bus Rapid Transit information app for the Dongdok–Talat Sao corridor in Vientiane, Laos. Go backend API + Next.js frontend + PostgreSQL.

## Development Commands

```bash
# Start everything (db, migrations, backend, frontend)
./dev.sh

# Or manually:
make db-up          # Start PostgreSQL container
make migrate-up     # Run database migrations
make -j2 backend frontend  # Start both servers in parallel

# Individual services
make backend        # Go server on :8080
make frontend       # Next.js dev on :3000
make migrate-down   # Rollback migrations

# Frontend
cd frontend && npm run dev      # Dev server
cd frontend && npm run build    # Production build
cd frontend && npm run lint     # ESLint
```

## Environment

Copy `.env.example` to `.env` (root and frontend). Defaults:
- `DATABASE_URL=postgres://brt:brt_dev_password@localhost:5435/brt_vientiane`
- `BACKEND_PORT=8080`
- `NEXT_PUBLIC_API_URL=http://localhost:8080`
- `CORS_ORIGIN=http://localhost:3000`

PostgreSQL runs via Docker on port **5435** (mapped to 5432 inside container).

## Architecture

**Backend** (`backend/`) — Go 1.22+, standard library `net/http` router, pgx v5 connection pool.

```
cmd/server/main.go      — HTTP server entry point
cmd/migrate/main.go     — Migration runner (up/down)
internal/config/        — Env config loader
internal/database/      — pgx pool setup
internal/handler/       — HTTP handlers (health, stations, schedules)
internal/repository/    — Database query layer
internal/model/         — Data structs (Station, Schedule)
migrations/             — SQL migration files
```

API endpoints: `GET /api/health`, `GET /api/stations`, `GET /api/stations/{id}`, `GET /api/schedules`. CORS middleware allows GET/OPTIONS only.

**Frontend** (`frontend/`) — Next.js 16, React 19, TypeScript, Tailwind CSS v4.

```
app/                    — Pages (home, stations, schedule) using App Router
components/             — Nav, ScheduleTable
lib/api.ts              — API client (fetch with 1-hour ISR revalidation)
lib/types.ts            — TypeScript interfaces
```

Pages are async server components that fetch data at render time.

**Database** — PostgreSQL 16. Two tables: `stations` (19 stops with Lao names, coordinates, landmarks, route_order) and `schedules` (direction enum northbound/southbound, period_type enum peak/off_peak, time ranges, frequency).

## Important Notes

- **Next.js 16 has breaking changes** from earlier versions. Read `frontend/AGENTS.md` and consult docs in `node_modules/next/dist/docs/` before modifying frontend code.
- Tailwind CSS v4 uses `@tailwindcss/postcss` plugin (not the v3 PostCSS plugin).
- No test framework is currently configured.
- No database seed files — migrations create schema only.

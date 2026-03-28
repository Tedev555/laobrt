package repository

import (
	"context"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/mbteamlead/laobrt/backend/internal/model"
)

type ScheduleRepository struct {
	pool *pgxpool.Pool
}

func NewScheduleRepository(pool *pgxpool.Pool) *ScheduleRepository {
	return &ScheduleRepository{pool: pool}
}

func (r *ScheduleRepository) List(ctx context.Context) ([]model.Schedule, error) {
	rows, err := r.pool.Query(ctx,
		"SELECT id, direction, period, start_time::text, end_time::text, frequency_min FROM schedules ORDER BY direction, start_time")
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	schedules := make([]model.Schedule, 0)
	for rows.Next() {
		var s model.Schedule
		if err := rows.Scan(&s.ID, &s.Direction, &s.Period, &s.StartTime, &s.EndTime, &s.FrequencyMin); err != nil {
			return nil, err
		}
		schedules = append(schedules, s)
	}
	return schedules, rows.Err()
}

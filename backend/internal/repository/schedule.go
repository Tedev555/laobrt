package repository

import (
	"context"
	"fmt"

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
	return r.ListFiltered(ctx, "", "")
}

func (r *ScheduleRepository) ListFiltered(ctx context.Context, direction, period string) ([]model.Schedule, error) {
	query := "SELECT id, direction, period, start_time::text, end_time::text, frequency_min FROM schedules"
	args := make([]any, 0)
	conditions := make([]string, 0)

	if direction != "" {
		args = append(args, direction)
		conditions = append(conditions, "direction = $"+fmt.Sprintf("%d", len(args)))
	}
	if period != "" {
		args = append(args, period)
		conditions = append(conditions, "period = $"+fmt.Sprintf("%d", len(args)))
	}

	if len(conditions) > 0 {
		query += " WHERE " + conditions[0]
		for _, c := range conditions[1:] {
			query += " AND " + c
		}
	}
	query += " ORDER BY direction, start_time"

	rows, err := r.pool.Query(ctx, query, args...)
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

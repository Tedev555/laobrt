package repository

import (
	"context"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/mbteamlead/laobrt/backend/internal/model"
)

type SystemInfoRepository struct {
	pool *pgxpool.Pool
}

func NewSystemInfoRepository(pool *pgxpool.Pool) *SystemInfoRepository {
	return &SystemInfoRepository{pool: pool}
}

func (r *SystemInfoRepository) GetAll(ctx context.Context) ([]model.SystemInfo, error) {
	rows, err := r.pool.Query(ctx, "SELECT key, value FROM system_info ORDER BY key")
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	items := make([]model.SystemInfo, 0)
	for rows.Next() {
		var s model.SystemInfo
		if err := rows.Scan(&s.Key, &s.Value); err != nil {
			return nil, err
		}
		items = append(items, s)
	}
	return items, rows.Err()
}

func (r *SystemInfoRepository) GetByKey(ctx context.Context, key string) (*model.SystemInfo, error) {
	var s model.SystemInfo
	err := r.pool.QueryRow(ctx, "SELECT key, value FROM system_info WHERE key = $1", key).
		Scan(&s.Key, &s.Value)
	if err != nil {
		return nil, err
	}
	return &s, nil
}

# Database Initialization

## Target runtime

- Production database: PostgreSQL
- Local fallback: SQLite via `DATABASE_URL=sqlite:///./kanggao.db`

## Migration flow

1. Install backend dependencies from `backend/requirements.txt`
2. Set `DATABASE_URL` in `backend/.env`
3. From `backend/`, run `alembic upgrade head`
4. Start the app with `uvicorn app.main:app --reload`

## Schema conventions

- All content tables include `created_at` and `updated_at`
- Publishable tables include `status` and `sort_order`
- Articles index `slug` and `published_at`
- Public endpoints only expose rows with `status=published`

## Seed behavior

- The backend bootstraps a default single-admin account from env vars
- The backend also seeds demo site/team/content data unless `AUTO_SEED_DATA=false`

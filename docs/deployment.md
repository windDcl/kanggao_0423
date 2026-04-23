# Deployment Baseline

## Runtime topology

- `frontend`: Next.js production server
- `backend`: FastAPI API service
- `postgres`: PostgreSQL database
- `nginx`: reverse proxy and uploaded file gateway

## Environment strategy

- Frontend reads `NEXT_PUBLIC_API_BASE_URL` for browser requests
- Frontend reads `API_BASE_URL` for server-rendered fetches
- Backend reads `DATABASE_URL`, `SECRET_KEY`, upload path, and seed flags
- Nginx proxies `/` to frontend, `/api/` to backend, and serves `/uploads/`

## Files added

- `docker-compose.yml`
- `backend/Dockerfile`
- `frontend/Dockerfile`
- `nginx/default.conf`

## Backup and storage notes

- PostgreSQL data persists in `postgres_data`
- Uploaded files persist in `backend/uploads/`
- In production, the storage layer can move from local disk to S3/MinIO without changing API contracts

## Suggested go-live checklist

1. Replace demo admin credentials and secret key
2. Point `DATABASE_URL` to managed PostgreSQL
3. Disable demo seeding
4. Replace placeholder PDFs and images with final assets
5. Run `alembic upgrade head`
6. Smoke test `/`, `/team`, `/insights`, `/research`, `/careers`, `/admin/login`, and PDF downloads

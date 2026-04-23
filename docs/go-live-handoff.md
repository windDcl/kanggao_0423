# Go-Live Handoff

## Current Deployment Status

The project is ready for production-style deployment. The remaining go-live step is to run the prepared stack on the target host/domain and execute the smoke checklist against the public URLs.

## Services

- Frontend: Next.js app
- Backend: FastAPI CMS API
- Database: PostgreSQL
- Upload storage: mounted local upload directory, replaceable with S3/MinIO later
- Reverse proxy: Nginx

## Default Local Production URLs

- Website: `http://127.0.0.1:3000`
- Admin: `http://127.0.0.1:3000/admin/login`
- API: `http://127.0.0.1:8000/api`
- Nginx gateway if using Docker Compose: `http://127.0.0.1:8080`

## Admin Credentials

The default development credentials are:

- Email: `admin@kanggao.local`
- Password: `ChangeMe123!`

These must be replaced before a real public launch.

## Deployment Commands

### Docker Compose

```bash
docker compose up --build -d
```

The backend container runs `alembic upgrade head` before starting the API.

### Manual Production-Style Run

```bash
cd backend
PYTHONPATH=. DATABASE_URL=sqlite:///./kanggao-prod.db .venv/bin/alembic upgrade head
PYTHONPATH=. DATABASE_URL=sqlite:///./kanggao-prod.db UPLOAD_ROOT=./uploads .venv/bin/uvicorn app.main:app --host 127.0.0.1 --port 8000
```

```bash
cd frontend
API_BASE_URL=http://127.0.0.1:8000/api NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000/api npm run build
npm run start
```

## Smoke Test

```bash
WEB_BASE_URL=http://127.0.0.1:3000 API_BASE_URL=http://127.0.0.1:8000/api scripts/deploy/smoke.sh
```

The smoke script checks:

- API health
- Homepage
- Team page
- Insights page
- Research page
- Careers page
- Admin login page
- Admin authenticated dashboard API
- Public home payload

## Acceptance Checklist

- Homepage loads successfully
- Team list and team detail routes load
- Insights list and detail routes load
- Research list and detail routes load
- Careers page shows positions or empty state
- Admin login works
- Protected admin API rejects unauthenticated requests
- Uploaded files can be served from `/uploads/`
- Placeholder images/PDFs are replaced with final assets before public launch
- `SECRET_KEY`, admin email, and admin password are changed before public launch

## Operations Notes

- Back up PostgreSQL regularly.
- Back up the upload volume together with database backups.
- Rotate admin credentials before handoff.
- Disable demo seeding by setting `AUTO_SEED_DATA=false` after formal content is imported.

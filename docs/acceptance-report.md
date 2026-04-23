# Acceptance Report

## 2026-04-23 Local Container Go-Live Verification

The project was deployed with Docker Compose on the local host as a production-style stack.

## Running Services

- `postgres`: PostgreSQL container
- `backend`: FastAPI container with Alembic migrations on startup
- `frontend`: Next.js production container
- `nginx`: reverse proxy container

## Verified URLs

- Website gateway: `http://127.0.0.1:8080`
- Frontend direct: `http://127.0.0.1:3000`
- API direct: `http://127.0.0.1:8000/api`

## Smoke Test Result

Command:

```bash
WEB_BASE_URL=http://127.0.0.1:8080 API_BASE_URL=http://127.0.0.1:8000/api scripts/deploy/smoke.sh
```

Result:

- API health: passed
- Home page: passed
- Team page: passed
- Insights page: passed
- Research page: passed
- Careers page: passed
- Admin login page: passed
- Authenticated admin dashboard API: passed
- Public home payload: passed

## Notes

- This verifies the containerized deployment path locally.
- A public Internet launch still requires replacing development secrets, setting the production domain, and running the same smoke script against the public URLs.

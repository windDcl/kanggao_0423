# Kanggao

Kanggao is a greenfield law firm website and lightweight CMS monorepo.

## Structure

- `frontend/`: Next.js App Router site and admin console
- `backend/`: FastAPI CMS API, auth, uploads, and public content endpoints
- `docs/`: PRD, implementation notes, design/content guidelines, and task tracking

## Stack

- Frontend: Next.js + TypeScript + CSS Modules
- Backend: FastAPI + SQLAlchemy + Alembic
- Database: PostgreSQL in production, SQLite fallback for local/demo use
- Storage: Local filesystem with an adapter ready for MinIO/S3

## Quick start

### Backend

1. Create a virtualenv and install `backend/requirements.txt`
2. Copy `backend/.env.example` to `backend/.env`
3. Run `uvicorn app.main:app --reload` from `backend/`

### Frontend

1. Install dependencies in `frontend/`
2. Copy `frontend/.env.example` to `frontend/.env.local`
3. Run `npm run dev` from `frontend/`

## Conventions

- Conventional Commits are used for change history.
- Work from `dev` or feature branches and merge into `main`.
- All tracked tasks should map back to `docs/todo.md`.

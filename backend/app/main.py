from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles

import app.models  # noqa: F401
from app.api.router import api_router
from app.core.settings import get_settings
from app.db.base import Base
from app.db.session import SessionLocal, engine
from app.services.seed import bootstrap_seed_data


settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    upload_root = Path(settings.upload_root)
    upload_root.mkdir(parents=True, exist_ok=True)
    if settings.auto_create_tables:
        Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        bootstrap_seed_data(db)
    yield


app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def catch_exceptions(request, call_next):
    try:
        return await call_next(request)
    except Exception as exc:  # pragma: no cover - defensive runtime boundary
        return JSONResponse(
            status_code=500,
            content={
                "detail": "Internal server error",
                "error": str(exc) if settings.debug else "Unexpected application failure",
            },
        )


app.include_router(api_router, prefix=settings.api_prefix)
app.mount(
    settings.upload_url_prefix,
    StaticFiles(directory=settings.upload_root),
    name="uploads",
)

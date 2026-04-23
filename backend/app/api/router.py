from fastapi import APIRouter

from app.api.routes import (
    admin_careers,
    admin_insights,
    admin_site,
    admin_team,
    auth,
    health,
    public,
    uploads,
)
from app.api.routes import admin_research


api_router = APIRouter()
api_router.include_router(health.router, tags=["health"])
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(uploads.router, prefix="/admin/uploads", tags=["uploads"])
api_router.include_router(admin_team.router, prefix="/admin/team", tags=["admin-team"])
api_router.include_router(admin_insights.router, prefix="/admin/insights", tags=["admin-insights"])
api_router.include_router(admin_research.router, prefix="/admin/research", tags=["admin-research"])
api_router.include_router(admin_careers.router, prefix="/admin/careers", tags=["admin-careers"])
api_router.include_router(admin_site.router, prefix="/admin/site", tags=["admin-site"])
api_router.include_router(public.router, prefix="/public", tags=["public"])

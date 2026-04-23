from fastapi import APIRouter
from sqlalchemy import func

from app.core.dependencies import CurrentAdmin, DbSession
from app.models.career_position import CareerPosition
from app.models.insight_article import InsightArticle
from app.models.research_article import ResearchArticle
from app.models.site_setting import SiteSetting
from app.models.team_member import TeamMember
from app.schemas.site import DashboardStats, SiteSettingRead, SiteSettingUpdate


router = APIRouter()


def _singleton(db: DbSession) -> SiteSetting:
    return db.query(SiteSetting).first()


@router.get("", response_model=SiteSettingRead)
def get_site_settings(_: CurrentAdmin, db: DbSession):
    return _singleton(db)


@router.put("", response_model=SiteSettingRead)
def update_site_settings(_: CurrentAdmin, payload: SiteSettingUpdate, db: DbSession):
    site = _singleton(db)
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(site, field, value)
    db.commit()
    db.refresh(site)
    return site


@router.get("/dashboard", response_model=DashboardStats)
def get_dashboard(_: CurrentAdmin, db: DbSession):
    return DashboardStats(
        team_count=db.query(func.count(TeamMember.id)).scalar() or 0,
        insight_count=db.query(func.count(InsightArticle.id)).scalar() or 0,
        research_count=db.query(func.count(ResearchArticle.id)).scalar() or 0,
        career_count=db.query(func.count(CareerPosition.id)).scalar() or 0,
    )

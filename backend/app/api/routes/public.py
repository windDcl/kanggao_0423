from sqlalchemy import desc
from fastapi import APIRouter, HTTPException, status

from app.core.dependencies import DbSession
from app.models.career_position import CareerPosition
from app.models.insight_article import InsightArticle
from app.models.research_article import ResearchArticle
from app.models.site_setting import SiteSetting
from app.models.team_member import TeamMember
from app.schemas.article import (
    InsightArticleRead,
    InsightDetailResponse,
    ResearchArticleRead,
    ResearchDetailResponse,
)
from app.schemas.career import CareerRead
from app.schemas.common import AdjacentLink
from app.schemas.site import SiteSettingRead
from app.schemas.team import TeamMemberRead


router = APIRouter()


def _published_query(model, db: DbSession):
    return db.query(model).filter(model.status == "published")


def _adjacent_links(items, current_slug: str) -> tuple[AdjacentLink | None, AdjacentLink | None]:
    index = next((idx for idx, item in enumerate(items) if item.slug == current_slug), None)
    if index is None:
        return None, None
    previous = items[index - 1] if index > 0 else None
    next_item = items[index + 1] if index < len(items) - 1 else None
    return (
        AdjacentLink(slug=previous.slug, title=previous.title) if previous else None,
        AdjacentLink(slug=next_item.slug, title=next_item.title) if next_item else None,
    )


@router.get("/home")
def home(db: DbSession):
    site = db.query(SiteSetting).first()
    team = (
        _published_query(TeamMember, db)
        .order_by(TeamMember.featured.desc(), TeamMember.sort_order.asc(), TeamMember.created_at.desc())
        .limit(3)
        .all()
    )
    insights = (
        _published_query(InsightArticle, db)
        .order_by(desc(InsightArticle.published_at), desc(InsightArticle.created_at))
        .limit(3)
        .all()
    )
    research = (
        _published_query(ResearchArticle, db)
        .order_by(ResearchArticle.featured.desc(), desc(ResearchArticle.published_at), desc(ResearchArticle.created_at))
        .limit(2)
        .all()
    )
    careers = _published_query(CareerPosition, db).order_by(CareerPosition.sort_order.asc()).limit(4).all()
    return {
        "site": SiteSettingRead.model_validate(site),
        "team": [TeamMemberRead.model_validate(item) for item in team],
        "insights": [InsightArticleRead.model_validate(item) for item in insights],
        "research": [ResearchArticleRead.model_validate(item) for item in research],
        "careers": [CareerRead.model_validate(item) for item in careers],
    }


@router.get("/site", response_model=SiteSettingRead)
def public_site(db: DbSession):
    return db.query(SiteSetting).first()


@router.get("/team", response_model=list[TeamMemberRead])
def public_team(db: DbSession):
    return _published_query(TeamMember, db).order_by(TeamMember.sort_order.asc(), TeamMember.created_at.desc()).all()


@router.get("/team/{slug}", response_model=TeamMemberRead)
def public_team_detail(slug: str, db: DbSession):
    member = _published_query(TeamMember, db).filter(TeamMember.slug == slug).first()
    if not member:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Team member not found")
    return member


@router.get("/insights", response_model=list[InsightArticleRead])
def public_insights(db: DbSession):
    return (
        _published_query(InsightArticle, db)
        .order_by(desc(InsightArticle.published_at), desc(InsightArticle.created_at))
        .all()
    )


@router.get("/insights/{slug}", response_model=InsightDetailResponse)
def public_insight_detail(slug: str, db: DbSession):
    items = (
        _published_query(InsightArticle, db)
        .order_by(desc(InsightArticle.published_at), desc(InsightArticle.created_at))
        .all()
    )
    item = next((entry for entry in items if entry.slug == slug), None)
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Insight article not found")
    previous, next_item = _adjacent_links(items, slug)
    return InsightDetailResponse(item=InsightArticleRead.model_validate(item), previous=previous, next=next_item)


@router.get("/research", response_model=list[ResearchArticleRead])
def public_research(db: DbSession):
    return (
        _published_query(ResearchArticle, db)
        .order_by(desc(ResearchArticle.published_at), desc(ResearchArticle.created_at))
        .all()
    )


@router.get("/research/{slug}", response_model=ResearchDetailResponse)
def public_research_detail(slug: str, db: DbSession):
    items = (
        _published_query(ResearchArticle, db)
        .order_by(desc(ResearchArticle.published_at), desc(ResearchArticle.created_at))
        .all()
    )
    item = next((entry for entry in items if entry.slug == slug), None)
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Research article not found")
    previous, next_item = _adjacent_links(items, slug)
    return ResearchDetailResponse(item=ResearchArticleRead.model_validate(item), previous=previous, next=next_item)


@router.get("/careers", response_model=list[CareerRead])
def public_careers(db: DbSession):
    return _published_query(CareerPosition, db).order_by(CareerPosition.sort_order.asc()).all()

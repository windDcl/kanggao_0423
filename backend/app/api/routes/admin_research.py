from sqlalchemy import desc
from fastapi import APIRouter, HTTPException, status

from app.core.dependencies import CurrentAdmin, DbSession
from app.models.research_article import ResearchArticle
from app.schemas.article import ResearchArticleCreate, ResearchArticleRead, ResearchArticleUpdate
from app.schemas.common import MessageResponse
from app.services.slugs import slugify


router = APIRouter()


def _get_or_404(db: DbSession, item_id: int) -> ResearchArticle:
    item = db.get(ResearchArticle, item_id)
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Research article not found")
    return item


@router.get("", response_model=list[ResearchArticleRead])
def list_research(_: CurrentAdmin, db: DbSession):
    return (
        db.query(ResearchArticle)
        .order_by(ResearchArticle.sort_order.asc(), desc(ResearchArticle.published_at), desc(ResearchArticle.created_at))
        .all()
    )


@router.post("", response_model=ResearchArticleRead, status_code=status.HTTP_201_CREATED)
def create_research(_: CurrentAdmin, payload: ResearchArticleCreate, db: DbSession):
    slug = payload.slug or slugify(payload.title)
    if db.query(ResearchArticle).filter(ResearchArticle.slug == slug).first():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Slug already exists")
    item = ResearchArticle(**payload.model_dump(exclude={"slug"}), slug=slug)
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.get("/{item_id}", response_model=ResearchArticleRead)
def get_research(_: CurrentAdmin, item_id: int, db: DbSession):
    return _get_or_404(db, item_id)


@router.put("/{item_id}", response_model=ResearchArticleRead)
def update_research(_: CurrentAdmin, item_id: int, payload: ResearchArticleUpdate, db: DbSession):
    item = _get_or_404(db, item_id)
    updates = payload.model_dump(exclude_unset=True)
    if "slug" in updates and updates["slug"]:
        conflict = db.query(ResearchArticle).filter(ResearchArticle.slug == updates["slug"], ResearchArticle.id != item_id).first()
        if conflict:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Slug already exists")
    for field, value in updates.items():
        setattr(item, field, value)
    db.commit()
    db.refresh(item)
    return item


@router.delete("/{item_id}", response_model=MessageResponse)
def delete_research(_: CurrentAdmin, item_id: int, db: DbSession):
    item = _get_or_404(db, item_id)
    db.delete(item)
    db.commit()
    return MessageResponse(detail="Research article deleted")

from sqlalchemy import desc
from fastapi import APIRouter, HTTPException, status

from app.core.dependencies import CurrentAdmin, DbSession
from app.models.insight_article import InsightArticle
from app.schemas.article import InsightArticleCreate, InsightArticleRead, InsightArticleUpdate
from app.schemas.common import MessageResponse
from app.services.slugs import slugify


router = APIRouter()


def _get_or_404(db: DbSession, item_id: int) -> InsightArticle:
    item = db.get(InsightArticle, item_id)
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Insight article not found")
    return item


@router.get("", response_model=list[InsightArticleRead])
def list_insights(_: CurrentAdmin, db: DbSession):
    return (
        db.query(InsightArticle)
        .order_by(InsightArticle.sort_order.asc(), desc(InsightArticle.published_at), desc(InsightArticle.created_at))
        .all()
    )


@router.post("", response_model=InsightArticleRead, status_code=status.HTTP_201_CREATED)
def create_insight(_: CurrentAdmin, payload: InsightArticleCreate, db: DbSession):
    slug = payload.slug or slugify(payload.title)
    if db.query(InsightArticle).filter(InsightArticle.slug == slug).first():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Slug already exists")
    item = InsightArticle(**payload.model_dump(exclude={"slug"}), slug=slug)
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.get("/{item_id}", response_model=InsightArticleRead)
def get_insight(_: CurrentAdmin, item_id: int, db: DbSession):
    return _get_or_404(db, item_id)


@router.put("/{item_id}", response_model=InsightArticleRead)
def update_insight(_: CurrentAdmin, item_id: int, payload: InsightArticleUpdate, db: DbSession):
    item = _get_or_404(db, item_id)
    updates = payload.model_dump(exclude_unset=True)
    if "slug" in updates and updates["slug"]:
        conflict = db.query(InsightArticle).filter(InsightArticle.slug == updates["slug"], InsightArticle.id != item_id).first()
        if conflict:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Slug already exists")
    for field, value in updates.items():
        setattr(item, field, value)
    db.commit()
    db.refresh(item)
    return item


@router.delete("/{item_id}", response_model=MessageResponse)
def delete_insight(_: CurrentAdmin, item_id: int, db: DbSession):
    item = _get_or_404(db, item_id)
    db.delete(item)
    db.commit()
    return MessageResponse(detail="Insight article deleted")

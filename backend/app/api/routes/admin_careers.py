from fastapi import APIRouter, HTTPException, status

from app.core.dependencies import CurrentAdmin, DbSession
from app.models.career_position import CareerPosition
from app.schemas.career import CareerCreate, CareerRead, CareerUpdate
from app.schemas.common import MessageResponse
from app.services.slugs import slugify


router = APIRouter()


def _get_or_404(db: DbSession, item_id: int) -> CareerPosition:
    item = db.get(CareerPosition, item_id)
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Career position not found")
    return item


@router.get("", response_model=list[CareerRead])
def list_careers(_: CurrentAdmin, db: DbSession):
    return db.query(CareerPosition).order_by(CareerPosition.sort_order.asc(), CareerPosition.created_at.desc()).all()


@router.post("", response_model=CareerRead, status_code=status.HTTP_201_CREATED)
def create_career(_: CurrentAdmin, payload: CareerCreate, db: DbSession):
    slug = payload.slug or slugify(payload.title)
    if db.query(CareerPosition).filter(CareerPosition.slug == slug).first():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Slug already exists")
    item = CareerPosition(**payload.model_dump(exclude={"slug"}), slug=slug)
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.get("/{item_id}", response_model=CareerRead)
def get_career(_: CurrentAdmin, item_id: int, db: DbSession):
    return _get_or_404(db, item_id)


@router.put("/{item_id}", response_model=CareerRead)
def update_career(_: CurrentAdmin, item_id: int, payload: CareerUpdate, db: DbSession):
    item = _get_or_404(db, item_id)
    updates = payload.model_dump(exclude_unset=True)
    if "slug" in updates and updates["slug"]:
        conflict = db.query(CareerPosition).filter(CareerPosition.slug == updates["slug"], CareerPosition.id != item_id).first()
        if conflict:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Slug already exists")
    for field, value in updates.items():
        setattr(item, field, value)
    db.commit()
    db.refresh(item)
    return item


@router.delete("/{item_id}", response_model=MessageResponse)
def delete_career(_: CurrentAdmin, item_id: int, db: DbSession):
    item = _get_or_404(db, item_id)
    db.delete(item)
    db.commit()
    return MessageResponse(detail="Career position deleted")

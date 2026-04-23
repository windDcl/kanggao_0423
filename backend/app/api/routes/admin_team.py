from fastapi import APIRouter, HTTPException, status

from app.core.dependencies import CurrentAdmin, DbSession
from app.models.team_member import TeamMember
from app.schemas.common import MessageResponse
from app.schemas.team import TeamMemberCreate, TeamMemberRead, TeamMemberUpdate
from app.services.slugs import slugify


router = APIRouter()


def _get_or_404(db: DbSession, member_id: int) -> TeamMember:
    member = db.get(TeamMember, member_id)
    if not member:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Team member not found")
    return member


@router.get("", response_model=list[TeamMemberRead])
def list_team(_: CurrentAdmin, db: DbSession):
    return db.query(TeamMember).order_by(TeamMember.sort_order.asc(), TeamMember.created_at.desc()).all()


@router.post("", response_model=TeamMemberRead, status_code=status.HTTP_201_CREATED)
def create_team_member(_: CurrentAdmin, payload: TeamMemberCreate, db: DbSession):
    slug = payload.slug or slugify(payload.name)
    if db.query(TeamMember).filter(TeamMember.slug == slug).first():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Slug already exists")
    member = TeamMember(**payload.model_dump(exclude={"slug"}), slug=slug)
    db.add(member)
    db.commit()
    db.refresh(member)
    return member


@router.get("/{member_id}", response_model=TeamMemberRead)
def get_team_member(_: CurrentAdmin, member_id: int, db: DbSession):
    return _get_or_404(db, member_id)


@router.put("/{member_id}", response_model=TeamMemberRead)
def update_team_member(_: CurrentAdmin, member_id: int, payload: TeamMemberUpdate, db: DbSession):
    member = _get_or_404(db, member_id)
    updates = payload.model_dump(exclude_unset=True)
    if "slug" in updates and updates["slug"]:
        conflict = db.query(TeamMember).filter(TeamMember.slug == updates["slug"], TeamMember.id != member_id).first()
        if conflict:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Slug already exists")
    for field, value in updates.items():
        setattr(member, field, value)
    db.commit()
    db.refresh(member)
    return member


@router.delete("/{member_id}", response_model=MessageResponse)
def delete_team_member(_: CurrentAdmin, member_id: int, db: DbSession):
    member = _get_or_404(db, member_id)
    db.delete(member)
    db.commit()
    return MessageResponse(detail="Team member deleted")

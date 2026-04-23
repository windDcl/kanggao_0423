from pydantic import BaseModel

from app.schemas.common import StatusMixin, TimestampedSchema


class TeamMemberBase(StatusMixin):
    slug: str | None = None
    name: str
    position: str
    short_bio: str = ""
    full_bio: str = ""
    education: str = ""
    experience: str = ""
    photo_url: str | None = None
    resume_url: str | None = None
    featured: bool = False


class TeamMemberCreate(TeamMemberBase):
    pass


class TeamMemberUpdate(BaseModel):
    slug: str | None = None
    name: str | None = None
    position: str | None = None
    short_bio: str | None = None
    full_bio: str | None = None
    education: str | None = None
    experience: str | None = None
    photo_url: str | None = None
    resume_url: str | None = None
    featured: bool | None = None
    status: str | None = None
    sort_order: int | None = None


class TeamMemberRead(TimestampedSchema):
    slug: str
    name: str
    position: str
    short_bio: str
    full_bio: str
    education: str
    experience: str
    photo_url: str | None
    resume_url: str | None
    featured: bool
    status: str
    sort_order: int

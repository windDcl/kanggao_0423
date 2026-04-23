from pydantic import BaseModel

from app.schemas.common import StatusMixin, TimestampedSchema


class CareerBase(StatusMixin):
    slug: str | None = None
    title: str
    location: str
    summary: str = ""
    responsibilities: str = ""
    requirements: str = ""
    contact_email: str


class CareerCreate(CareerBase):
    pass


class CareerUpdate(BaseModel):
    slug: str | None = None
    title: str | None = None
    location: str | None = None
    summary: str | None = None
    responsibilities: str | None = None
    requirements: str | None = None
    contact_email: str | None = None
    status: str | None = None
    sort_order: int | None = None


class CareerRead(TimestampedSchema):
    slug: str
    title: str
    location: str
    summary: str
    responsibilities: str
    requirements: str
    contact_email: str
    status: str
    sort_order: int

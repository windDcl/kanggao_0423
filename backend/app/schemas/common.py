from datetime import datetime

from pydantic import BaseModel, ConfigDict


class OrmSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)


class MessageResponse(BaseModel):
    detail: str


class AdjacentLink(BaseModel):
    slug: str
    title: str


class StatusMixin(BaseModel):
    status: str = "draft"
    sort_order: int = 0


class TimestampedSchema(OrmSchema):
    id: int
    created_at: datetime
    updated_at: datetime

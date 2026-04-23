from datetime import datetime

from pydantic import BaseModel

from app.schemas.common import AdjacentLink, StatusMixin, TimestampedSchema


class ArticleBase(StatusMixin):
    slug: str | None = None
    title: str
    excerpt: str = ""
    content_markdown: str = ""
    published_at: datetime | None = None
    featured: bool = False


class InsightArticleCreate(ArticleBase):
    cover_image_url: str | None = None


class InsightArticleUpdate(BaseModel):
    slug: str | None = None
    title: str | None = None
    excerpt: str | None = None
    content_markdown: str | None = None
    cover_image_url: str | None = None
    published_at: datetime | None = None
    featured: bool | None = None
    status: str | None = None
    sort_order: int | None = None


class InsightArticleRead(TimestampedSchema):
    slug: str
    title: str
    excerpt: str
    content_markdown: str
    cover_image_url: str | None
    published_at: datetime | None
    featured: bool
    status: str
    sort_order: int


class InsightDetailResponse(BaseModel):
    item: InsightArticleRead
    previous: AdjacentLink | None = None
    next: AdjacentLink | None = None


class ResearchArticleCreate(ArticleBase):
    attachment_url: str | None = None


class ResearchArticleUpdate(BaseModel):
    slug: str | None = None
    title: str | None = None
    excerpt: str | None = None
    content_markdown: str | None = None
    attachment_url: str | None = None
    published_at: datetime | None = None
    featured: bool | None = None
    status: str | None = None
    sort_order: int | None = None


class ResearchArticleRead(TimestampedSchema):
    slug: str
    title: str
    excerpt: str
    content_markdown: str
    attachment_url: str | None
    published_at: datetime | None
    featured: bool
    status: str
    sort_order: int


class ResearchDetailResponse(BaseModel):
    item: ResearchArticleRead
    previous: AdjacentLink | None = None
    next: AdjacentLink | None = None

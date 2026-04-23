from pydantic import BaseModel

from app.schemas.common import TimestampedSchema


class SiteSettingUpdate(BaseModel):
    firm_name: str | None = None
    hero_tagline: str | None = None
    hero_summary: str | None = None
    about_title: str | None = None
    about_summary: str | None = None
    about_content: str | None = None
    about_pdf_url: str | None = None
    talent_statement: str | None = None
    address: str | None = None
    phone: str | None = None
    email: str | None = None
    copyright_text: str | None = None


class SiteSettingRead(TimestampedSchema):
    firm_name: str
    hero_tagline: str
    hero_summary: str
    about_title: str
    about_summary: str
    about_content: str
    about_pdf_url: str | None
    talent_statement: str
    address: str
    phone: str
    email: str
    copyright_text: str


class DashboardStats(BaseModel):
    team_count: int
    insight_count: int
    research_count: int
    career_count: int

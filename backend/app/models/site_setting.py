from sqlalchemy import String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base
from app.models.mixins import TimestampMixin


class SiteSetting(TimestampMixin, Base):
    __tablename__ = "site_settings"

    id: Mapped[int] = mapped_column(primary_key=True)
    firm_name: Mapped[str] = mapped_column(String(180), nullable=False)
    hero_tagline: Mapped[str] = mapped_column(
        String(255),
        default="在不确定中，提供确定性的法律解决方案",
        nullable=False,
    )
    hero_summary: Mapped[str] = mapped_column(Text, default="", nullable=False)
    about_title: Mapped[str] = mapped_column(String(180), default="关于康高", nullable=False)
    about_summary: Mapped[str] = mapped_column(Text, default="", nullable=False)
    about_content: Mapped[str] = mapped_column(Text, default="", nullable=False)
    about_pdf_url: Mapped[str | None] = mapped_column(String(255))
    talent_statement: Mapped[str] = mapped_column(Text, default="", nullable=False)
    address: Mapped[str] = mapped_column(String(255), default="", nullable=False)
    phone: Mapped[str] = mapped_column(String(60), default="", nullable=False)
    email: Mapped[str] = mapped_column(String(255), default="", nullable=False)
    copyright_text: Mapped[str] = mapped_column(String(255), default="", nullable=False)

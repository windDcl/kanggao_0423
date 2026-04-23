"""Initial schema."""

from alembic import op
import sqlalchemy as sa


revision = "20260421_01"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "admin_users",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("email", sa.String(length=255), nullable=False),
        sa.Column("password_hash", sa.String(length=255), nullable=False),
        sa.Column("display_name", sa.String(length=120), nullable=False),
        sa.Column("is_active", sa.Boolean(), nullable=False, server_default=sa.true()),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )
    op.create_index("ix_admin_users_email", "admin_users", ["email"], unique=True)

    op.create_table(
        "team_members",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("slug", sa.String(length=160), nullable=False),
        sa.Column("name", sa.String(length=120), nullable=False),
        sa.Column("position", sa.String(length=160), nullable=False),
        sa.Column("short_bio", sa.Text(), nullable=False),
        sa.Column("full_bio", sa.Text(), nullable=False),
        sa.Column("education", sa.Text(), nullable=False),
        sa.Column("experience", sa.Text(), nullable=False),
        sa.Column("photo_url", sa.String(length=255), nullable=True),
        sa.Column("resume_url", sa.String(length=255), nullable=True),
        sa.Column("featured", sa.Boolean(), nullable=False, server_default=sa.false()),
        sa.Column("status", sa.String(length=32), nullable=False),
        sa.Column("sort_order", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )
    op.create_index("ix_team_members_slug", "team_members", ["slug"], unique=True)
    op.create_index("ix_team_members_status", "team_members", ["status"])
    op.create_index("ix_team_members_sort_order", "team_members", ["sort_order"])

    op.create_table(
        "insight_articles",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("slug", sa.String(length=180), nullable=False),
        sa.Column("title", sa.String(length=255), nullable=False),
        sa.Column("excerpt", sa.Text(), nullable=False),
        sa.Column("content_markdown", sa.Text(), nullable=False),
        sa.Column("cover_image_url", sa.String(length=255), nullable=True),
        sa.Column("published_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("featured", sa.Boolean(), nullable=False, server_default=sa.false()),
        sa.Column("status", sa.String(length=32), nullable=False),
        sa.Column("sort_order", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )
    op.create_index("ix_insight_articles_slug", "insight_articles", ["slug"], unique=True)
    op.create_index("ix_insight_articles_status", "insight_articles", ["status"])
    op.create_index("ix_insight_articles_sort_order", "insight_articles", ["sort_order"])
    op.create_index("ix_insight_articles_published_at", "insight_articles", ["published_at"])

    op.create_table(
        "research_articles",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("slug", sa.String(length=180), nullable=False),
        sa.Column("title", sa.String(length=255), nullable=False),
        sa.Column("excerpt", sa.Text(), nullable=False),
        sa.Column("content_markdown", sa.Text(), nullable=False),
        sa.Column("attachment_url", sa.String(length=255), nullable=True),
        sa.Column("published_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("featured", sa.Boolean(), nullable=False, server_default=sa.false()),
        sa.Column("status", sa.String(length=32), nullable=False),
        sa.Column("sort_order", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )
    op.create_index("ix_research_articles_slug", "research_articles", ["slug"], unique=True)
    op.create_index("ix_research_articles_status", "research_articles", ["status"])
    op.create_index("ix_research_articles_sort_order", "research_articles", ["sort_order"])
    op.create_index("ix_research_articles_published_at", "research_articles", ["published_at"])

    op.create_table(
        "career_positions",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("slug", sa.String(length=180), nullable=False),
        sa.Column("title", sa.String(length=180), nullable=False),
        sa.Column("location", sa.String(length=120), nullable=False),
        sa.Column("summary", sa.Text(), nullable=False),
        sa.Column("responsibilities", sa.Text(), nullable=False),
        sa.Column("requirements", sa.Text(), nullable=False),
        sa.Column("contact_email", sa.String(length=255), nullable=False),
        sa.Column("status", sa.String(length=32), nullable=False),
        sa.Column("sort_order", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )
    op.create_index("ix_career_positions_slug", "career_positions", ["slug"], unique=True)
    op.create_index("ix_career_positions_status", "career_positions", ["status"])
    op.create_index("ix_career_positions_sort_order", "career_positions", ["sort_order"])

    op.create_table(
        "site_settings",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("firm_name", sa.String(length=180), nullable=False),
        sa.Column("hero_tagline", sa.String(length=255), nullable=False),
        sa.Column("hero_summary", sa.Text(), nullable=False),
        sa.Column("about_title", sa.String(length=180), nullable=False),
        sa.Column("about_summary", sa.Text(), nullable=False),
        sa.Column("about_content", sa.Text(), nullable=False),
        sa.Column("about_pdf_url", sa.String(length=255), nullable=True),
        sa.Column("talent_statement", sa.Text(), nullable=False),
        sa.Column("address", sa.String(length=255), nullable=False),
        sa.Column("phone", sa.String(length=60), nullable=False),
        sa.Column("email", sa.String(length=255), nullable=False),
        sa.Column("copyright_text", sa.String(length=255), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )


def downgrade() -> None:
    op.drop_table("site_settings")
    op.drop_index("ix_career_positions_sort_order", table_name="career_positions")
    op.drop_index("ix_career_positions_status", table_name="career_positions")
    op.drop_index("ix_career_positions_slug", table_name="career_positions")
    op.drop_table("career_positions")
    op.drop_index("ix_research_articles_published_at", table_name="research_articles")
    op.drop_index("ix_research_articles_sort_order", table_name="research_articles")
    op.drop_index("ix_research_articles_status", table_name="research_articles")
    op.drop_index("ix_research_articles_slug", table_name="research_articles")
    op.drop_table("research_articles")
    op.drop_index("ix_insight_articles_published_at", table_name="insight_articles")
    op.drop_index("ix_insight_articles_sort_order", table_name="insight_articles")
    op.drop_index("ix_insight_articles_status", table_name="insight_articles")
    op.drop_index("ix_insight_articles_slug", table_name="insight_articles")
    op.drop_table("insight_articles")
    op.drop_index("ix_team_members_sort_order", table_name="team_members")
    op.drop_index("ix_team_members_status", table_name="team_members")
    op.drop_index("ix_team_members_slug", table_name="team_members")
    op.drop_table("team_members")
    op.drop_index("ix_admin_users_email", table_name="admin_users")
    op.drop_table("admin_users")

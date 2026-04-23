# Kanggao V1 Product Baseline

## Final page list

- `/`
- `/about`
- `/team`
- `/team/[slug]`
- `/insights`
- `/insights/[slug]`
- `/research`
- `/research/[slug]`
- `/careers`
- `/admin/login`
- `/admin`

## V1 goals

1. Build trust through a restrained, premium law-firm brand experience.
2. Surface professional credibility through team and long-form content.
3. Support light recruiting through a jobs page and email-based applications.

## V1 non-goals

- Bilingual content
- On-site search
- Tags or categories
- Online application forms
- Resume ingestion workflow
- Multi-role permissions
- AI-assisted authoring or retrieval features

## Frozen navigation

- 关于我们
- 专业团队
- 专业资讯
- 专业研究
- 加入我们

No dropdowns, no deep hierarchies, and no extra top-level items are introduced in V1.

## Frozen homepage order

1. Opening animation
2. Hero
3. About
4. Featured team
5. Latest insights
6. Featured research
7. Careers
8. Footer

## CMS scope

The CMS is a single-admin system with these modules:

- Dashboard
- About content
- Team members
- Insights
- Research
- Careers
- Site settings
- File uploads

## Implementation baseline

- Frontend: Next.js App Router + TypeScript + CSS Modules
- Backend: FastAPI + SQLAlchemy + Alembic
- DB: PostgreSQL in production, SQLite fallback for local demos
- Auth: Single admin with JWT access token
- Storage: Local filesystem adapter with future S3/MinIO compatibility

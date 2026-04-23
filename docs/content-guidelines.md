# Content Guidelines

## Slug rules

- Team, insight, and research slugs use lowercase kebab-case.
- Chinese-only titles should be transliterated or manually authored rather than URL-encoded.
- Slugs must be unique per content type.
- Once published, slugs should be treated as stable identifiers.

## Publishing time rules

- Canonical timezone: `Asia/Shanghai`.
- API stores timezone-aware datetimes where supported.
- Frontend displays dates in `YYYY.MM.DD`.
- Draft content may have a null `published_at`; published content must have one.

## Summary guidance

- Insight excerpt target: 70-120 Chinese characters.
- Research excerpt target: 80-140 Chinese characters.
- Team short bio target: 40-80 Chinese characters.
- Long excerpts should be manually trimmed rather than auto-truncated in CMS.

## Team profile field boundaries

- `short_bio`: card-friendly positioning statement.
- `full_bio`: full narrative profile for detail page hero/introduction.
- `education`: newline-separated or bullet-style education history.
- `experience`: practice history, bar/licensing, representative track record.

## Media naming

- Team portraits: `team-{slug}.jpg`
- Insight covers: `insight-{slug}.jpg`
- Research attachments: `research-{slug}.pdf`
- Firm profile: `firm-profile-{version}.pdf`

## Upload directories

- Team portraits: `uploads/team/photos/`
- Resume PDFs: `uploads/team/resumes/`
- Insight covers: `uploads/insights/covers/`
- Research files: `uploads/research/files/`
- Firm assets: `uploads/site/`

## Editorial rules

- No tags or categories in V1.
- Keep titles formal and restrained.
- Avoid stock-language marketing copy.
- Use markdown for article bodies and structured text areas.

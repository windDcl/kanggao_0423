from dataclasses import dataclass
from pathlib import Path
import mimetypes
import secrets

from fastapi import HTTPException, UploadFile, status

from app.core.settings import get_settings
from app.services.slugs import slugify


IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".svg"}
PDF_EXTENSIONS = {".pdf"}

CATEGORY_TO_DIR = {
    "team_photo": "team/photos",
    "team_resume": "team/resumes",
    "insight_cover": "insights/covers",
    "research_file": "research/files",
    "site_asset": "site",
}


@dataclass
class StoredFile:
    name: str
    path: str
    url: str
    content_type: str
    size: int


class LocalStorageService:
    def __init__(self) -> None:
        self.settings = get_settings()
        self.root = Path(self.settings.upload_root)
        self.root.mkdir(parents=True, exist_ok=True)

    def save(self, upload: UploadFile, category: str) -> StoredFile:
        if category not in CATEGORY_TO_DIR:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid upload category")
        extension = Path(upload.filename or "").suffix.lower()
        if category in {"team_photo", "insight_cover"} and extension not in IMAGE_EXTENSIONS:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Only image files are allowed")
        if category in {"team_resume", "research_file", "site_asset"} and extension not in (IMAGE_EXTENSIONS | PDF_EXTENSIONS):
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Only image or PDF files are allowed")

        body = upload.file.read()
        max_bytes = self.settings.max_upload_size_mb * 1024 * 1024
        if len(body) > max_bytes:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Uploaded file exceeds size limit")

        stem = slugify(Path(upload.filename or "file").stem)
        filename = f"{stem}-{secrets.token_hex(4)}{extension}"
        relative_dir = CATEGORY_TO_DIR[category]
        target_dir = self.root / relative_dir
        target_dir.mkdir(parents=True, exist_ok=True)
        target_path = target_dir / filename
        target_path.write_bytes(body)
        relative_path = f"{relative_dir}/{filename}"
        content_type = upload.content_type or mimetypes.guess_type(filename)[0] or "application/octet-stream"
        return StoredFile(
            name=filename,
            path=relative_path,
            url=f"{self.settings.upload_url_prefix}/{relative_path}",
            content_type=content_type,
            size=len(body),
        )

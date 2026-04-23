from typing import Literal

from fastapi import APIRouter, File, UploadFile

from app.core.dependencies import CurrentAdmin
from app.schemas.upload import UploadResponse
from app.services.storage import LocalStorageService


router = APIRouter()
storage = LocalStorageService()


@router.post("", response_model=UploadResponse)
def upload_file(
    _: CurrentAdmin,
    category: Literal["team_photo", "team_resume", "insight_cover", "research_file", "site_asset"],
    file: UploadFile = File(...),
):
    stored = storage.save(file, category)
    return UploadResponse(**stored.__dict__)

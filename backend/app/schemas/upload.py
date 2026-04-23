from pydantic import BaseModel


class UploadResponse(BaseModel):
    name: str
    path: str
    url: str
    content_type: str
    size: int

from dataclasses import dataclass
from functools import lru_cache
import os


def _to_bool(value: str | None, default: bool) -> bool:
    if value is None:
        return default
    return value.lower() in {"1", "true", "yes", "on"}


@dataclass(frozen=True)
class Settings:
    app_name: str
    api_prefix: str
    database_url: str
    secret_key: str
    access_token_ttl_hours: int
    upload_root: str
    upload_url_prefix: str
    public_site_url: str
    allowed_origins: list[str]
    admin_email: str
    admin_password: str
    auto_create_tables: bool
    auto_seed_data: bool
    max_upload_size_mb: int
    debug: bool


@lru_cache
def get_settings() -> Settings:
    allowed_origins = os.getenv("ALLOWED_ORIGINS", "http://127.0.0.1:3000")
    return Settings(
        app_name=os.getenv("APP_NAME", "Kanggao CMS API"),
        api_prefix=os.getenv("API_PREFIX", "/api"),
        database_url=os.getenv("DATABASE_URL", "sqlite:///./kanggao.db"),
        secret_key=os.getenv("SECRET_KEY", "change-me-in-production"),
        access_token_ttl_hours=int(os.getenv("ACCESS_TOKEN_TTL_HOURS", "12")),
        upload_root=os.getenv("UPLOAD_ROOT", "./uploads"),
        upload_url_prefix=os.getenv("UPLOAD_URL_PREFIX", "/uploads"),
        public_site_url=os.getenv("PUBLIC_SITE_URL", "http://127.0.0.1:3000"),
        allowed_origins=[origin.strip() for origin in allowed_origins.split(",") if origin.strip()],
        admin_email=os.getenv("ADMIN_EMAIL", "admin@kanggao.local"),
        admin_password=os.getenv("ADMIN_PASSWORD", "ChangeMe123!"),
        auto_create_tables=_to_bool(os.getenv("AUTO_CREATE_TABLES"), True),
        auto_seed_data=_to_bool(os.getenv("AUTO_SEED_DATA"), True),
        max_upload_size_mb=int(os.getenv("MAX_UPLOAD_SIZE_MB", "10")),
        debug=_to_bool(os.getenv("DEBUG"), True),
    )

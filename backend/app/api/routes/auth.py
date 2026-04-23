from fastapi import APIRouter, HTTPException, status
from sqlalchemy.orm import Session

from app.core.dependencies import CurrentAdmin, DbSession
from app.core.security import create_access_token, verify_password
from app.models.admin_user import AdminUser
from app.schemas.auth import AdminUserInfo, LoginRequest, TokenResponse
from app.schemas.common import MessageResponse


router = APIRouter()


@router.post("/login", response_model=TokenResponse)
def login(payload: LoginRequest, db: DbSession):
    admin = db.query(AdminUser).filter(AdminUser.email == payload.email, AdminUser.is_active.is_(True)).first()
    if not admin or not verify_password(payload.password, admin.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    token, expires_at = create_access_token(admin.email)
    return TokenResponse(
        access_token=token,
        expires_at=expires_at,
        user=AdminUserInfo(email=admin.email, display_name=admin.display_name),
    )


@router.post("/logout", response_model=MessageResponse)
def logout(_: CurrentAdmin):
    return MessageResponse(detail="Logged out")


@router.get("/me", response_model=AdminUserInfo)
def me(admin: CurrentAdmin):
    return AdminUserInfo(email=admin.email, display_name=admin.display_name)

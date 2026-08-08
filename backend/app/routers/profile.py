from fastapi import APIRouter, Depends
from app.core.dependencies import get_current_user
from app.schemas.profile_schema import UpdateProfile
from app.services.profile_service import ProfileService
router = APIRouter(
    prefix="/profile",
    tags=["Profile"]
)


@router.get("/")
async def get_profile(current_user=Depends(get_current_user)):
    return await ProfileService.get_profile(
        current_user["sub"]
    )
@router.put("/update")
async def update_profile(
    profile: UpdateProfile,
    current_user=Depends(get_current_user)
):
    return await ProfileService.update_profile(
        current_user["sub"],
        profile
    )
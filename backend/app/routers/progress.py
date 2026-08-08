from fastapi import APIRouter, Depends

from app.core.dependencies import get_current_user
from app.schemas.progress_schema import ProgressRequest
from app.services.progress_service import ProgressService

router = APIRouter(
    prefix="/progress",
    tags=["Progress"]
)


@router.post("/complete")
async def complete(
    request: ProgressRequest,
    current_user=Depends(get_current_user)
):
    return await ProgressService.complete_skill(
        current_user["sub"],
        request.skill
    )


@router.get("/")
async def progress(
    current_user=Depends(get_current_user)
):
    return await ProgressService.get_progress(
        current_user["sub"]
    )
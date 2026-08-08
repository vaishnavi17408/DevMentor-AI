from fastapi import APIRouter, Depends

from app.core.dependencies import get_current_user
from app.schemas.skill_gap_schema import SkillGapRequest
from app.services.skill_gap_service import SkillGapService

router = APIRouter(
    prefix="/career",
    tags=["Career"]
)


@router.post("/skill-gap")
async def skill_gap(
    request: SkillGapRequest,
    current_user=Depends(get_current_user)
):
    return await SkillGapService.analyze_skill_gap(
        email=current_user["sub"],
        target_role=request.target_role
    )
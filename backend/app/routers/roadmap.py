from fastapi import APIRouter, Depends

from app.core.dependencies import get_current_user
from app.schemas.roadmap_schema import RoadmapRequest
from app.services.roadmap_service import RoadmapService

router = APIRouter(
    prefix="/career",
    tags=["Career"]
)


@router.post("/roadmap")
async def generate_roadmap(
    request: RoadmapRequest,
    current_user=Depends(get_current_user)
):
    return await RoadmapService.generate_roadmap(
        email=current_user["sub"],
        target_role=request.target_role
    )
from fastapi import APIRouter, Depends

from app.core.dependencies import get_current_user
from app.services.dashboard_statistics_service import DashboardStatisticsService

router = APIRouter(
    prefix="/statistics",
    tags=["Statistics"]
)


@router.get("/")
async def statistics(
    current_user=Depends(get_current_user)
):
    return await DashboardStatisticsService.get_statistics(
        current_user["sub"]
    )
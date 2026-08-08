from fastapi import APIRouter, Depends

from app.core.dependencies import get_current_user
from app.services.ai_feedback_service import AIFeedbackService
from app.schemas.ai_chat_schema import ChatRequest
from app.services.ai_chat_service import AIChatService
router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)


@router.get("/resume-feedback")
async def resume_feedback(
    current_user=Depends(get_current_user)
):
    return await AIFeedbackService.generate_feedback(
        current_user["sub"]
    )
@router.post("/chat")
async def ai_chat(
    request: ChatRequest,
    current_user=Depends(get_current_user)
):
    return await AIChatService.chat(
        email=current_user["sub"],
        message=request.message
    )
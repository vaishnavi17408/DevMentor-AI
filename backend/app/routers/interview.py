from fastapi import APIRouter, Depends
from app.core.dependencies import get_current_user
from app.schemas.interview_schema import (
    InterviewRequest,
    EvaluateAnswerRequest
)
from app.services.interview_service import InterviewService

router = APIRouter(
    prefix="/interview",
    tags=["Interview"]
)


# ---------------------------------
# Generate Interview Questions
# ---------------------------------
@router.post("/generate")
async def generate_interview(
    request: InterviewRequest,
    current_user=Depends(get_current_user)
):
    return await InterviewService.generate_questions(
        request.role,
        request.difficulty
    )


# ---------------------------------
# Evaluate Answer
# ---------------------------------
@router.post("/evaluate")
async def evaluate_answer(
    request: EvaluateAnswerRequest,
    current_user=Depends(get_current_user)
):
    # Use authenticated user email securely
    user_email = current_user["sub"]
    return await InterviewService.evaluate_answer(
        user_email,
        request.role,
        request.difficulty,
        request.question,
        request.answer
    )


@router.get("/history")
async def interview_history(
    current_user=Depends(get_current_user)
):
    user_email = current_user["sub"]
    return await InterviewService.get_history(user_email)
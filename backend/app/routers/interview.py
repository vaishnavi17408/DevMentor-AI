from fastapi import APIRouter

from app.schemas.interview_schema import (
    InterviewRequest,
    EvaluateAnswerRequest
)
from app.services.interview_service import InterviewService
from fastapi import Query
router = APIRouter(
    prefix="/interview",
    tags=["Interview"]
)


# ---------------------------------
# Generate Interview Questions
# ---------------------------------
@router.post("/generate")
async def generate_interview(request: InterviewRequest):

    return await InterviewService.generate_questions(
        request.role,
        request.difficulty
    )


# ---------------------------------
# Evaluate Answer
# ---------------------------------
@router.post("/evaluate")
async def evaluate_answer(request: EvaluateAnswerRequest):

    return await InterviewService.evaluate_answer(
        request.email,
        request.role,
        request.difficulty,
        request.question,
        request.answer
    )
@router.get("/history")
async def interview_history(
    email: str = Query(...)
):

    return await InterviewService.get_history(email)
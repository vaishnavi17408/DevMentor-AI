from typing import Optional
from fastapi import APIRouter, Body, UploadFile, File, Depends

from app.core.dependencies import get_current_user
from app.schemas.resume_schema import AnalyzeResumeRequest, GenerateAIFeedbackRequest
from app.services.resume_service import ResumeService

router = APIRouter(
    prefix="/resume",
    tags=["Resume"]
)


@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...),
    current_user=Depends(get_current_user)
):
    return await ResumeService.upload_resume(
        current_user["sub"],
        file
    )


@router.post("/analyze")
async def analyze_resume(
    payload: Optional[AnalyzeResumeRequest] = Body(default=None),
    current_user=Depends(get_current_user)
):
    return await ResumeService.analyze_resume(
        current_user["sub"],
        job_description=payload.job_description if payload else None,
    )


# New API
@router.post("/generate-ai-feedback")
async def generate_ai_feedback(
    payload: Optional[GenerateAIFeedbackRequest] = Body(default=None),
    current_user=Depends(get_current_user)
):
    return await ResumeService.generate_ai_feedback(
        current_user["sub"],
        job_description=payload.job_description if payload else None,
    )
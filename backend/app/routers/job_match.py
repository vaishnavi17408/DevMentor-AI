from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.database.database import db
from app.core.dependencies import get_current_user
from app.services.job_match_service import JobMatchService

router = APIRouter(
    prefix="/job-match",
    tags=["Job Match"]
)


class JobDescription(BaseModel):
    job_description: str


@router.post("/")
async def match_job(
    data: JobDescription,
    current_user=Depends(get_current_user)
):
    try:
        email = current_user["sub"]

        # Get latest uploaded resume
        resume = await db.resumes.find_one(
            {"email": email},
            sort=[("uploaded_at", -1)]
        )

        if not resume:
            return {
                "success": False,
                "message": "Please upload your resume first."
            }

        # Check resume_text exists
        resume_text = resume.get("resume_text")

        if not resume_text:
            return {
                "success": False,
                "message": "Resume text not found. Please upload your resume again."
            }

        # Match with Job Description
        result = JobMatchService.match_resume_with_job(
            resume_text,
            data.job_description
        )

        return {
            "success": True,
            "data": result
        }

    except Exception as e:
        print("JOB MATCH ERROR:", e)

        return {
            "success": False,
            "message": str(e)
        }
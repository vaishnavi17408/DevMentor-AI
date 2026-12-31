from typing import Optional
from pydantic import BaseModel, Field


class AnalyzeResumeRequest(BaseModel):
    job_description: Optional[str] = Field(
        default=None,
        max_length=15000,
        description="Optional target job description for compatibility scoring."
    )


class GenerateAIFeedbackRequest(BaseModel):
    job_description: Optional[str] = Field(
        default=None,
        max_length=15000,
        description="Optional job description context for tailored AI recommendations."
    )

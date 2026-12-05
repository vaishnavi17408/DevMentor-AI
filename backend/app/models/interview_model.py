from datetime import datetime, timezone
from pydantic import BaseModel, Field


class InterviewInDB(BaseModel):
    email: str
    role: str
    difficulty: str
    question: str
    answer: str = ""
    score: int = 0
    feedback: str = ""
    correct_answer: str = ""
    improvement: str = ""
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
from typing import Optional
from pydantic import BaseModel


class InterviewRequest(BaseModel):
    role: str
    difficulty: str


class EvaluateAnswerRequest(BaseModel):
    email: Optional[str] = None
    role: str
    difficulty: str
    question: str
    answer: str
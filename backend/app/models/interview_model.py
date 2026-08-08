from datetime import datetime
from pydantic import BaseModel


class InterviewInDB(BaseModel):
    email: str
    role: str
    difficulty: str
    question: str
    answer: str = ""
    score: int = 0
    feedback: str = ""
    correct_answer: str = ""
    created_at: datetime = datetime.utcnow()
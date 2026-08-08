from pydantic import BaseModel


class InterviewRequest(BaseModel):
    role: str
    difficulty: str


class EvaluateAnswerRequest(BaseModel):
    email: str
    role: str
    difficulty: str
    question: str
    answer: str
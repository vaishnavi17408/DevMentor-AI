from pydantic import BaseModel


class ProgressRequest(BaseModel):
    skill: str
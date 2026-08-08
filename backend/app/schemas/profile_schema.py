from pydantic import BaseModel
from typing import List


class UpdateProfile(BaseModel):
    full_name: str
    college: str
    branch: str
    year: str
    bio: str
    career_goal: str
    skills: List[str]
from typing import List

from app.database.database import db


class InterviewRepository:

    @staticmethod
    async def save_interview(data: dict):

        await db.interviews.insert_one(data)

    @staticmethod
    async def get_history(email: str) -> List[dict]:

        cursor = (
            db.interviews
            .find({"email": email})
            .sort("created_at", -1)
        )

        history = []

        async for interview in cursor:
            interview["_id"] = str(interview["_id"])
            history.append(interview)

        return history
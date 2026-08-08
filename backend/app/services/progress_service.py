from datetime import datetime
from app.database.database import db


class ProgressService:

    @staticmethod
    async def complete_skill(email: str, skill: str):

        existing = await db.progress.find_one({
            "email": email,
            "skill": skill
        })

        if existing:
            return {
                "success": False,
                "message": "Skill already completed."
            }

        await db.progress.insert_one({
            "email": email,
            "skill": skill,
            "completed_at": datetime.utcnow()
        })

        return {
            "success": True,
            "message": "Skill marked as completed."
        }

    @staticmethod
    async def get_progress(email: str):

        completed = await db.progress.find(
            {"email": email}
        ).to_list(None)

        skills = []

        for item in completed:
            skills.append(item["skill"])

        return {
            "success": True,
            "completed_skills": skills,
            "total_completed": len(skills)
        }
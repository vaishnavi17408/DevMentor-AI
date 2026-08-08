from app.database.database import db
from app.services.resume_analyzer import ResumeAnalyzer


class DashboardStatisticsService:

    @staticmethod
    async def get_statistics(email: str):

        user = await db.users.find_one({"email": email})

        if not user:
            return {
                "success": False,
                "message": "User not found"
            }

        resume = await db.resumes.find_one(
            {"email": email},
            sort=[("uploaded_at", -1)]
        )

        resume_score = 0
        skills_found = []

        if resume:
            analysis = ResumeAnalyzer.analyze_resume(
                resume["resume_text"]
            )
            resume_score = analysis["resume_score"]
            skills_found = analysis["skills_found"]

        completed = await db.progress.count_documents(
            {"email": email}
        )

        profile_fields = [
            "full_name",
            "email",
            "bio",
            "college",
            "branch",
            "year",
            "career_goal"
        ]

        completed_fields = sum(
            1 for field in profile_fields
            if user.get(field)
        )

        profile_completion = round(
            completed_fields / len(profile_fields) * 100
        )

        return {
            "success": True,
            "statistics": {
                "resume_score": resume_score,
                "profile_completion": profile_completion,
                "skills_found": len(skills_found),
                "completed_skills": completed,
                "resume_uploaded": resume is not None
            }
        }
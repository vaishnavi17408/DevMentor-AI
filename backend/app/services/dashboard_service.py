from app.database.database import db
from app.services.resume_analyzer import ResumeAnalyzer


class DashboardService:

    @staticmethod
    async def get_dashboard(email: str):

        # User Profile
        user = await db.users.find_one({"email": email})

        if not user:
            return {
                "success": False,
                "message": "User not found"
            }

        # Latest Resume
        resume = await db.resumes.find_one(
            {"email": email},
            sort=[("uploaded_at", -1)]
        )

        resume_uploaded = resume is not None

        resume_score = 0
        skills_found = []

        if resume_uploaded:
            analysis = ResumeAnalyzer.analyze_resume(
                resume["resume_text"]
            )

            resume_score = analysis["resume_score"]
            skills_found = analysis["skills_found"]

        # Profile Completion
        profile_fields = [
            "full_name",
            "email",
            "bio",
            "college",
            "branch",
            "year",
            "career_goal"
        ]

        completed = 0

        for field in profile_fields:
            if user.get(field):
                completed += 1

        profile_completion = round(
            completed / len(profile_fields) * 100
        )

        return {
            "success": True,
            "dashboard": {
                "full_name": user["full_name"],
                "email": user["email"],
                "resume_uploaded": resume_uploaded,
                "resume_score": resume_score,
                "profile_completion": profile_completion,
                "skills_found": skills_found,
                "total_skills": len(skills_found)
            }
        }
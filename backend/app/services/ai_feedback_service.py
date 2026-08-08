from app.database.database import db
from app.services.resume_analyzer import ResumeAnalyzer


class AIFeedbackService:

    @staticmethod
    async def generate_feedback(email: str):

        resume = await db.resumes.find_one(
            {"email": email},
            sort=[("uploaded_at", -1)]
        )

        if not resume:
            return {
                "success": False,
                "message": "Resume not found"
            }

        analysis = ResumeAnalyzer.analyze_resume(
            resume["resume_text"]
        )

        feedback = analysis.get("ai_feedback", "")

        return {
            "success": True,
            "resume_score": analysis["resume_score"],
            "ai_feedback": feedback,
            "skills_found": analysis["skills_found"],
            "missing_skills": analysis["missing_skills"]
        }
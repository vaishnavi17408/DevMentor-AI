import os
import shutil
from datetime import datetime

from app.database.database import db
from app.utils.pdf_reader import extract_text_from_pdf
from app.services.resume_analyzer import ResumeAnalyzer
from app.services.gemini_service import GeminiService


class ResumeService:

    @staticmethod
    async def upload_resume(email: str, file):

        # Accept only PDF
        if not file.filename or not file.filename.lower().endswith(".pdf"):
            return {
                "success": False,
                "message": "Only PDF files are allowed"
            }

        upload_dir = "uploads/resumes"
        os.makedirs(upload_dir, exist_ok=True)

        safe_name = os.path.basename(file.filename)
        clean_name = "".join(c if c.isalnum() or c in "._-" else "_" for c in safe_name)
        filename = f"{email}_{clean_name}".replace("@", "_")

        file_path = os.path.join(upload_dir, filename)

        # Save PDF
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # Extract text from PDF
        resume_text = extract_text_from_pdf(file_path)

        # Save in MongoDB
        resume_data = {
            "email": email,
            "resume_name": file.filename,
            "resume_path": file_path,
            "resume_text": resume_text,
            "uploaded_at": datetime.utcnow(),
            "ai_feedback": None
        }

        await db.resumes.insert_one(resume_data)

        return {
            "success": True,
            "message": "Resume uploaded successfully",
            "resume_name": file.filename,
            "characters_extracted": len(resume_text)
        }

    @staticmethod
    async def analyze_resume(email: str):

        # Get latest uploaded resume
        resume = await db.resumes.find_one(
            {"email": email},
            sort=[("uploaded_at", -1)]
        )

        if not resume:
            return {
                "success": False,
                "message": "No resume found"
            }

        resume_text = resume.get("resume_text", "")

        analysis = ResumeAnalyzer.analyze_resume(resume_text)

        # Read stored AI Feedback if available
        analysis["ai_feedback"] = resume.get("ai_feedback")

        return {
            "success": True,
            "resume_name": resume["resume_name"],
            "analysis": analysis
        }

    @staticmethod
    async def generate_ai_feedback(email: str):

        # Get latest uploaded resume
        resume = await db.resumes.find_one(
            {"email": email},
            sort=[("uploaded_at", -1)]
        )

        if not resume:
            return {
                "success": False,
                "message": "No resume found"
            }

        # Already generated?
        if resume.get("ai_feedback") is not None:
            return {
                "success": True,
                "ai_feedback": resume["ai_feedback"],
                "message": "AI Feedback loaded from database."
            }

        # Generate using Gemini
        ai_feedback = GeminiService.analyze_resume(
            resume["resume_text"]
        )

        # Gemini returned error
        if ai_feedback.get("error"):
            return {
                "success": False,
                "message": ai_feedback["message"]
            }

        # Save only valid AI feedback
        await db.resumes.update_one(
            {"_id": resume["_id"]},
            {
                "$set": {
                    "ai_feedback": ai_feedback
                }
            }
        )

        return {
            "success": True,
            "ai_feedback": ai_feedback,
            "message": "AI Feedback generated successfully."
        }
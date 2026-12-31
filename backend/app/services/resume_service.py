import os
import shutil
from datetime import datetime, timezone
from typing import Optional

from app.database.database import db
from app.utils.pdf_reader import inspect_pdf
from app.services.resume_analyzer import ResumeAnalyzer
from app.services.gemini_service import GeminiService

MAX_PDF_BYTES = 10 * 1024 * 1024  # 10 MB


class ResumeService:

    @staticmethod
    async def upload_resume(email: str, file):

        # Accept only PDF
        if not file or not file.filename or not file.filename.lower().endswith(".pdf"):
            return {
                "success": False,
                "message": "Only PDF files are allowed."
            }

        upload_dir = "uploads/resumes"
        os.makedirs(upload_dir, exist_ok=True)

        safe_name = os.path.basename(file.filename)
        clean_name = "".join(c if c.isalnum() or c in "._-" else "_" for c in safe_name)
        filename = f"{email}_{clean_name}".replace("@", "_")

        file_path = os.path.join(upload_dir, filename)

        # Save PDF safely
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # Check size limits
        if os.path.getsize(file_path) > MAX_PDF_BYTES:
            os.remove(file_path)
            return {
                "success": False,
                "message": "PDF file exceeds the 10 MB size limit."
            }

        # Extract text & layout metadata safely (reject empty/corrupt/encrypted PDFs)
        try:
            pdf_info = inspect_pdf(file_path)
        except ValueError as exc:
            if os.path.exists(file_path):
                os.remove(file_path)
            return {
                "success": False,
                "message": str(exc)
            }

        resume_text = pdf_info["text"]
        pdf_metadata = pdf_info["metadata"]

        # Save in MongoDB
        resume_data = {
            "email": email,
            "resume_name": file.filename,
            "resume_path": file_path,
            "resume_text": resume_text,
            "pdf_metadata": pdf_metadata,
            "uploaded_at": datetime.now(timezone.utc),
            "ai_feedback": None
        }

        await db.resumes.insert_one(resume_data)

        warning = None
        if pdf_metadata.get("is_likely_scanned") or len(resume_text.strip()) < 30:
            warning = "Very little selectable text was extracted. This PDF may be scanned or image-based."

        response = {
            "success": True,
            "message": "Resume uploaded successfully",
            "resume_name": file.filename,
            "characters_extracted": len(resume_text),
            "pdf_metadata": pdf_metadata,
        }
        if warning:
            response["warning"] = warning
        return response

    @staticmethod
    async def analyze_resume(email: str, job_description: Optional[str] = None):

        # Fetch latest and optionally previous resume for comparison (read-only)
        resumes = await db.resumes.find(
            {"email": email}
        ).sort("uploaded_at", -1).to_list(length=2)

        if not resumes:
            return {
                "success": False,
                "message": "No resume found"
            }

        resume = resumes[0]
        resume_text = resume.get("resume_text", "")

        analysis = ResumeAnalyzer.analyze_resume(
            resume_text,
            pdf_metadata=resume.get("pdf_metadata"),
            job_description=job_description,
        )

        # Read stored AI Feedback if available
        analysis["ai_feedback"] = resume.get("ai_feedback")

        # Previous upload score comparison if supported by history
        previous_comparison = None
        if len(resumes) > 1:
            prev_resume = resumes[1]
            prev_analysis = ResumeAnalyzer.analyze_resume(
                prev_resume.get("resume_text", ""),
                pdf_metadata=prev_resume.get("pdf_metadata"),
            )
            prev_uploaded = prev_resume.get("uploaded_at")
            previous_comparison = {
                "previous_resume_name": prev_resume.get("resume_name", "Previous Resume"),
                "previous_uploaded_at": prev_uploaded.isoformat() if prev_uploaded else None,
                "previous_score": prev_analysis["ats_score"],
                "current_score": analysis["ats_score"],
                "score_delta": analysis["ats_score"] - prev_analysis["ats_score"],
            }

        analysis["previous_comparison"] = previous_comparison

        return {
            "success": True,
            "resume_name": resume["resume_name"],
            "analysis": analysis
        }

    @staticmethod
    async def generate_ai_feedback(email: str, job_description: Optional[str] = None):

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

        has_jd = bool(job_description and job_description.strip())

        # Return cached general feedback if no JD override is requested
        if not has_jd and resume.get("ai_feedback") is not None:
            return {
                "success": True,
                "ai_feedback": resume["ai_feedback"],
                "message": "AI Feedback loaded from database."
            }

        # Generate using Gemini
        ai_feedback = GeminiService.analyze_resume(
            resume.get("resume_text", ""),
            job_description=job_description if has_jd else None,
        )

        # Gemini returned error
        if ai_feedback.get("error"):
            return {
                "success": False,
                "message": ai_feedback["message"]
            }

        # Persist general feedback without overwriting cached general feedback during JD-specific queries
        if not has_jd:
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
import random
from datetime import datetime

from app.database.database import db
from app.constants.interview_questions import INTERVIEW_QUESTIONS
from app.services.gemini_interview_service import GeminiInterviewService
from app.repositories.interview_repository import InterviewRepository


class InterviewService:

    @staticmethod
    async def generate_questions(role: str, difficulty: str):

        # -------------------------
        # Try Gemini First
        # -------------------------

        gemini_result = GeminiInterviewService.generate_questions(
            role,
            difficulty
        )

        if (
            gemini_result
            and not gemini_result.get("error")
            and gemini_result.get("questions")
        ):
            return {
                "success": True,
                "source": "Gemini AI",
                "role": role,
                "difficulty": difficulty,
                "questions": gemini_result["questions"]
            }

        print("Gemini Failed. Using Local Questions...")

        # -------------------------
        # Local Fallback
        # -------------------------

        if role not in INTERVIEW_QUESTIONS:

            return {
                "success": False,
                "message": "Role not found."
            }

        data = INTERVIEW_QUESTIONS[role]

        questions = []

        # HR Questions
        questions.extend([
            {
                "type": "HR",
                "question": q
            }
            for q in random.sample(
                data["HR"],
                min(2, len(data["HR"]))
            )
        ])

        # Technical Questions
        questions.extend([
            {
                "type": "Technical",
                "question": q
            }
            for q in random.sample(
                data["Technical"],
                min(4, len(data["Technical"]))
            )
        ])

        # Coding Questions
        questions.extend([
            {
                "type": "Coding",
                "question": q
            }
            for q in random.sample(
                data["Coding"],
                min(2, len(data["Coding"]))
            )
        ])

        return {
            "success": True,
            "source": "Offline Database",
            "role": role,
            "difficulty": difficulty,
            "total_questions": len(questions),
            "questions": questions
        }

    @staticmethod
    async def evaluate_answer(
        email: str,
        role: str,
        difficulty: str,
        question: str,
        answer: str
    ):
        result = GeminiInterviewService.evaluate_answer(
            question,
            answer
        )

        # Gemini failed
        if result.get("error"):
            # Provide an offline heuristic evaluation fallback
            word_count = len(answer.strip().split())
            heuristic_score = min(max(round(word_count / 15 * 5) + 3, 3), 9) if word_count > 3 else 2
            fallback_feedback = (
                f"Your answer covers some key concepts. To improve, include more concrete technical details and code examples."
                if word_count > 10 else
                "Your answer is too brief. Provide a more detailed explanation covering principles and practical use cases."
            )
            result = {
                "score": heuristic_score,
                "feedback": fallback_feedback,
                "correct_answer": f"A comprehensive answer for '{question}' should explain the core concept, implementation details, and trade-offs.",
                "improvement": "Practice elaborating on technical terms and structuring your answer with examples."
            }

        interview_data = {
            "email": email,
            "role": role,
            "difficulty": difficulty,
            "question": question,
            "answer": answer,
            "score": result.get("score", 0),
            "feedback": result.get("feedback", ""),
            "correct_answer": result.get("correct_answer", ""),
            "improvement": result.get("improvement", ""),
            "created_at": datetime.utcnow()
        }

        await InterviewRepository.save_interview(interview_data)

        return {
            "success": True,
            "message": "Interview evaluated successfully.",
            "result": result
        }

    @staticmethod
    async def get_history(email: str):
        history = await InterviewRepository.get_history(email)
        return {
            "success": True,
            "total": len(history),
            "history": history
        }
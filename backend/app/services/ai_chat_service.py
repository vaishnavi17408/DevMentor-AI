from app.services.gemini_service import GeminiService


class AIChatService:

    @staticmethod
    async def chat(email: str, message: str):

        prompt = f"""
You are DevMentor AI.

You are an AI Career Coach for Engineering Students.

Rules:
- Give short and professional answers.
- Help students prepare for placements.
- Help in Python, Java, React, DSA, DBMS, OS, CN.
- Help in Resume, Interview and Career Guidance.
- Answer only career related and programming questions.

Student Question:
{message}
"""

        try:
            response = GeminiService._call_with_retry(prompt)

            return {
                "success": True,
                "reply": response.text
            }

        except Exception as e:
            print("AI Chat Error:", e)

            return {
                "success": False,
                "message": "Internal Server Error"
            }
import json
from google import genai

from app.config.setting import GEMINI_API_KEY

client = genai.Client(api_key=GEMINI_API_KEY)


class GeminiInterviewService:

    @staticmethod
    def generate_questions(role: str, difficulty: str):

        prompt = f"""
You are an expert technical interviewer.

Generate exactly 10 interview questions.

Role:
{role}

Difficulty:
{difficulty}

Return ONLY valid JSON.

Format:

{{
    "questions": [
        "...",
        "...",
        "...",
        "...",
        "...",
        "...",
        "...",
        "...",
        "...",
        "..."
    ]
}}

Return only JSON.
"""

        try:

            response = client.models.generate_content(
                model="gemini-3.5-flash",
                contents=prompt
            )

            result = response.text.strip()
            result = result.replace("```json", "")
            result = result.replace("```", "")
            result = result.strip()

            return json.loads(result)

        except Exception as e:

            print("Gemini Error:", e)

            return {
                "error": True,
                "message": str(e)
            }

    @staticmethod
    def evaluate_answer(question: str, answer: str):

        prompt = f"""
You are an expert technical interviewer.

Question:
{question}

Candidate Answer:
{answer}

Evaluate the answer.

Return ONLY valid JSON.

Format:

{{
    "score": 8,
    "feedback": "...",
    "correct_answer": "...",
    "improvement": "..."
}}

Return only JSON.
"""

        try:

            response = client.models.generate_content(
                model="gemini-3.5-flash",
                contents=prompt
            )

            result = response.text.strip()
            result = result.replace("```json", "")
            result = result.replace("```", "")
            result = result.strip()

            return json.loads(result)

        except Exception as e:

            print("Gemini Error:", e)

            return {
                "error": True,
                "message": str(e)
            }
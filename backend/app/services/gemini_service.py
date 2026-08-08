import json
import time
import random

from google import genai
from google.genai import errors as genai_errors
from app.config.setting import GEMINI_API_KEY

client = genai.Client(api_key=GEMINI_API_KEY)


class GeminiService:

    @staticmethod
    def _call_with_retry(prompt: str, model: str = "gemini-3.5-flash", max_retries: int = 3):
        """
        Calls Gemini and retries on transient 503 (UNAVAILABLE) / 429 (rate limit)
        errors using exponential backoff with jitter. Raises on the final failure
        so the caller can decide how to respond to the client.
        """
        last_error = None

        for attempt in range(max_retries):
            try:
                return client.models.generate_content(
                    model=model,
                    contents=prompt
                )
            except Exception as e:
                last_error = e
                error_str = str(e)

                is_retryable = "503" in error_str or "UNAVAILABLE" in error_str or "429" in error_str

                if is_retryable and attempt < max_retries - 1:
                    wait_time = (2 ** attempt) + random.uniform(0, 1)
                    print(f"Gemini call failed (attempt {attempt + 1}/{max_retries}): {error_str}")
                    print(f"Retrying in {wait_time:.1f}s...")
                    time.sleep(wait_time)
                    continue

                raise last_error

    @staticmethod
    def analyze_resume(resume_text: str):

        prompt = f"""
You are an ATS Resume Expert.

Analyze the following resume.

Resume:
{resume_text}

Return ONLY valid JSON.

Format:

{{
  "summary": "",
  "strengths": [],
  "weaknesses": [],
  "ats_suggestions": [],
  "interview_tips": []
}}

Rules:
- Return ONLY valid JSON.
- Do NOT use markdown.
- Do NOT use ```json.
- Do NOT write explanations outside JSON.
"""

        try:
            response = GeminiService._call_with_retry(prompt)

            result = response.text.strip()

            # Remove markdown if present
            result = result.replace("```json", "")
            result = result.replace("```", "")
            result = result.strip()

            return json.loads(result)

        except json.JSONDecodeError as e:
            print("JSON Decode Error:", e)
            print("Invalid JSON:", result)

            return {
                "error": True,
                "message": "Gemini returned invalid JSON."
            }

        except Exception as e:
            error_str = str(e)
            print("Gemini Error:", error_str)

            # Give the frontend a clean, actionable message instead of the raw
            # Gemini error blob, but keep the detail in server logs.
            if "503" in error_str or "UNAVAILABLE" in error_str:
                user_message = "The AI service is temporarily overloaded. Please try again in a moment."
            elif "429" in error_str:
                user_message = "Too many requests right now. Please wait a moment and try again."
            else:
                user_message = "Something went wrong while generating feedback. Please try again."

            return {
                "error": True,
                "message": user_message
            }
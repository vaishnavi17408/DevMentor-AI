import json
import time
import random
from typing import Optional

from google import genai
from app.config.setting import GEMINI_API_KEY

_client = None


def _get_client():
    global _client
    if _client is None and GEMINI_API_KEY:
        _client = genai.Client(api_key=GEMINI_API_KEY)
    return _client


def _clean_str_list(value, limit: int = 8) -> list[str]:
    if not isinstance(value, list):
        return []
    cleaned = []
    for item in value:
        if isinstance(item, str):
            text = item.strip()
            if text:
                cleaned.append(text)
        if len(cleaned) >= limit:
            break
    return cleaned


def validate_gemini_resume_feedback(raw) -> dict:
    """Validate and sanitize parsed Gemini JSON without inventing scores or fake achievements."""
    if not isinstance(raw, dict):
        return {
            "error": True,
            "message": "AI returned an invalid response structure."
        }

    summary = raw.get("summary")
    summary_text = summary.strip() if isinstance(summary, str) else ""

    sanitized = {
        "summary": summary_text,
        "strengths": _clean_str_list(raw.get("strengths")),
        "weaknesses": _clean_str_list(raw.get("weaknesses")),
        "ats_suggestions": _clean_str_list(raw.get("ats_suggestions")),
        "interview_tips": _clean_str_list(raw.get("interview_tips")),
        "job_fit_advice": _clean_str_list(raw.get("job_fit_advice")),
    }

    has_content = bool(
        sanitized["summary"]
        or sanitized["strengths"]
        or sanitized["weaknesses"]
        or sanitized["ats_suggestions"]
        or sanitized["interview_tips"]
        or sanitized["job_fit_advice"]
    )
    if not has_content:
        return {
            "error": True,
            "message": "AI returned empty feedback. Please try again."
        }

    return sanitized


class GeminiService:

    @staticmethod
    def _call_with_retry(prompt: str, model: str = "gemini-3.5-flash", max_retries: int = 3):
        """
        Calls Gemini and retries on transient 503 (UNAVAILABLE) / 429 (rate limit)
        errors using exponential backoff with jitter. Raises on the final failure
        so the caller can decide how to respond to the client.
        """
        client = _get_client()
        if client is None:
            raise RuntimeError("GEMINI_API_KEY is not configured.")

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
    def analyze_resume(resume_text: str, job_description: Optional[str] = None):
        if not resume_text or len(resume_text.strip()) < 20:
            return {
                "error": True,
                "message": "Not enough readable resume text to generate AI feedback."
            }

        jd_block = ""
        if job_description and job_description.strip():
            jd_block = f"""
Optional Target Job Description:
{job_description.strip()[:6000]}
"""

        prompt = f"""
You are an ATS Resume Expert.

Evaluate ONLY the evidence explicitly present in the provided resume text (and optional job description).
{jd_block}
Resume:
{resume_text[:12000]}

Return ONLY valid JSON matching this exact structure:

{{
  "summary": "",
  "strengths": [],
  "weaknesses": [],
  "ats_suggestions": [],
  "interview_tips": [],
  "job_fit_advice": []
}}

Strict Rules:
- Return ONLY valid JSON. Do NOT use markdown or ```json code fences.
- Do NOT invent numeric scores, percentages, skills, companies, dates, or achievements not present in the resume.
- Keep each list item concise, actionable, and grounded in the resume text.
- Populate "job_fit_advice" only if a job description was provided; otherwise leave it as [].
"""

        result = ""
        try:
            response = GeminiService._call_with_retry(prompt)

            raw_text = getattr(response, "text", None)
            if not isinstance(raw_text, str) or not raw_text.strip():
                return {
                    "error": True,
                    "message": "AI returned an empty response. Please try again."
                }

            result = raw_text.strip()
            result = result.replace("```json", "").replace("```", "").strip()

            parsed = json.loads(result)
            return validate_gemini_resume_feedback(parsed)

        except json.JSONDecodeError:
            return {
                "error": True,
                "message": "Gemini returned invalid JSON."
            }

        except Exception as e:
            error_str = str(e)
            print("Gemini Error:", error_str)

            if "GEMINI_API_KEY" in error_str:
                user_message = "AI feedback service is not configured."
            elif "503" in error_str or "UNAVAILABLE" in error_str:
                user_message = "The AI service is temporarily overloaded. Please try again in a moment."
            elif "429" in error_str:
                user_message = "Too many requests right now. Please wait a moment and try again."
            else:
                user_message = "Something went wrong while generating feedback. Please try again."

            return {
                "error": True,
                "message": user_message
            }
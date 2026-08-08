import re


class ResumeParser:

    @staticmethod
    def parse(text: str):

        lower_text = text.lower()

        return {
            "has_email": bool(re.search(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}", text)),
            "has_phone": bool(re.search(r"\+?\d[\d\s-]{8,}", text)),
            "has_github": "github" in lower_text,
            "has_linkedin": "linkedin" in lower_text,
            "has_projects": "project" in lower_text,
            "has_internship": "intern" in lower_text,
            "has_certification": "certification" in lower_text or "certificate" in lower_text,
            "has_education": any(word in lower_text for word in [
                "b.e", "b.tech", "computer engineering", "degree", "university"
            ])
        }
import re
from typing import Optional
from app.constants.skills import SKILLS
from app.utils.skill_matcher import find_skills_in_text

SECTION_HEADING_PATTERNS = {
    "Summary": r"(?:^|\n)\s*(?:professional\s+summary|summary|profile|objective|about\s+me)\s*(?::|\n|$)",
    "Skills": r"(?:^|\n)\s*(?:technical\s+skills|core\s+skills|skills|technologies|tech\s+stack)\s*(?::|\n|$)",
    "Experience": r"(?:^|\n)\s*(?:work\s+experience|experience|employment|internship|internships)\s*(?::|\n|$)",
    "Projects": r"(?:^|\n)\s*(?:projects|personal\s+projects|academic\s+projects|key\s+projects)\s*(?::|\n|$)",
    "Education": r"(?:^|\n)\s*(?:education|academic\s+background|academics|qualifications)\s*(?::|\n|$)",
    "Certifications": r"(?:^|\n)\s*(?:certifications|certificates|licenses|achievements)\s*(?::|\n|$)",
}

ACTION_VERBS = {
    "achieved", "architected", "automated", "built", "collaborated", "configured",
    "created", "debugged", "delivered", "deployed", "designed", "developed",
    "engineered", "enhanced", "established", "executed", "implemented", "improved",
    "integrated", "launched", "led", "maintained", "migrated", "optimized",
    "orchestrated", "reduced", "refactored", "resolved", "scaled", "spearheaded",
    "streamlined", "tested", "trained", "wrote",
}

DATE_PATTERN = re.compile(
    r"\b(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s+\d{4}"
    r"|\d{1,2}/\d{4}"
    r"|(?:19|20)\d{2}\s*[-–—to]+\s*(?:(?:19|20)\d{2}|present|current))\b",
    re.IGNORECASE,
)

METRIC_PATTERN = re.compile(
    r"(?:\b\d+(?:\.\d+)?%|\$\d+(?:,\d{3})*(?:\.\d+)?[kKmMbB]?\b|\b\d+(?:,\d{3})*\+\b|\b\d+x\b|\b\d+\s*(?:ms|sec|seconds|users|requests|clients|projects|apis|endpoints)\b)",
    re.IGNORECASE,
)

EMAIL_PATTERN = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
PHONE_PATTERN = re.compile(r"(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}|\d{10})")
EDUCATION_PATTERN = re.compile(
    r"\b(?:b\.?\s*e\.?|b\.?\s*tech|b\.?\s*s\.?|b\.?\s*sc|b\.?\s*c\.?a|m\.?\s*e\.?|m\.?\s*tech|m\.?\s*s\.?|m\.?\s*sc|m\.?\s*c\.?a|bachelor(?:'s)?|master(?:'s)?|ph\.?\s*d|diploma|university|college|cgpa|gpa)\b",
    re.IGNORECASE,
)


class ResumeParser:

    @staticmethod
    def parse(text: str):
        if not text:
            return {
                "has_email": False,
                "has_phone": False,
                "has_github": False,
                "has_linkedin": False,
                "has_projects": False,
                "has_internship": False,
                "has_experience": False,
                "has_certification": False,
                "has_education": False,
            }

        lower_text = text.lower()
        has_internship = bool(re.search(r"\bintern(?:ship)?s?\b", lower_text))
        has_experience_section = bool(
            re.search(r"\b(?:work\s+experience|experience|employment|software\s+engineer|developer)\b", lower_text)
        )

        return {
            "has_email": bool(EMAIL_PATTERN.search(text)),
            "has_phone": bool(PHONE_PATTERN.search(text)),
            "has_github": bool(re.search(r"\bgithub\b|github\.com/", lower_text)),
            "has_linkedin": bool(re.search(r"\blinkedin\b|linkedin\.com/", lower_text)),
            "has_projects": bool(re.search(r"\bprojects?\b", lower_text)),
            "has_internship": has_internship,
            "has_experience": has_internship or has_experience_section,
            "has_certification": bool(re.search(r"\b(?:certifications?|certificates?|certified)\b", lower_text)),
            "has_education": bool(EDUCATION_PATTERN.search(lower_text)),
        }

    @staticmethod
    def extract_signals(text: str, pdf_metadata: Optional[dict] = None) -> dict:
        """Extract deterministic structural, content, skill, and readability signals from resume text."""
        safe_text = text or ""
        stripped = safe_text.strip()
        lower_text = safe_text.lower()
        parsed = ResumeParser.parse(safe_text)

        words = re.findall(r"[A-Za-z0-9+#.\-/']+", stripped)
        lines = [line.strip() for line in safe_text.splitlines() if line.strip()]
        bullet_lines = [
            line for line in lines
            if re.match(r"^(?:[•●▪\-*]|\d+[.)])\s+", line)
        ]

        headings_found = [
            name for name, pat in SECTION_HEADING_PATTERNS.items()
            if re.search(pat, lower_text)
        ]
        # Fallback section detection if headings are inline rather than standalone lines
        if "Skills" not in headings_found and re.search(r"\bskills?\b\s*:", lower_text):
            headings_found.append("Skills")
        if "Education" not in headings_found and parsed["has_education"]:
            headings_found.append("Education")
        if "Projects" not in headings_found and parsed["has_projects"]:
            headings_found.append("Projects")
        if "Experience" not in headings_found and parsed["has_experience"]:
            headings_found.append("Experience")

        required_headings = ["Skills", "Experience", "Projects", "Education"]
        missing_headings = [h for h in required_headings if h not in headings_found]

        date_matches = DATE_PATTERN.findall(safe_text)
        metric_matches = METRIC_PATTERN.findall(safe_text)

        word_tokens_lower = set(re.findall(r"[a-z]+", lower_text))
        action_verbs_found = sorted(word_tokens_lower.intersection(ACTION_VERBS))

        technical_skills = find_skills_in_text(SKILLS, safe_text)

        # Readability and PDF metadata assessment (honest heuristics only)
        meta = pdf_metadata or {}
        page_count = meta.get("page_count")
        image_count = meta.get("image_count", 0)
        tabular_ratio = meta.get("tabular_block_ratio", 0.0)
        is_likely_scanned = bool(meta.get("is_likely_scanned", False)) or (
            len(stripped) > 0 and len(words) < 15 and image_count > 0
        )

        # Detect non-printable/garbled ratio
        non_ascii_or_control = sum(1 for ch in stripped if ord(ch) > 127 and ch not in "•–—•●▪✓✅❌")
        garbled_ratio = (non_ascii_or_control / max(len(stripped), 1)) if stripped else 0.0

        layout_warnings = []
        if not stripped:
            layout_warnings.append("No extractable text was found in the resume.")
        elif is_likely_scanned:
            layout_warnings.append(
                "Very little selectable text was detected alongside embedded images; this PDF may be scanned or image-based."
            )
        if page_count is not None and page_count > 3:
            layout_warnings.append(f"Resume spans {page_count} pages; 1–2 pages is typically preferred for ATS readability.")
        if tabular_ratio >= 0.45:
            layout_warnings.append(
                "High density of short fragmented text blocks detected, which may indicate multi-column layouts or tables."
            )
        if garbled_ratio > 0.08:
            layout_warnings.append("Unusual or non-standard characters detected in extracted text.")
        if not date_matches and stripped:
            layout_warnings.append("No clear employment or education date ranges (e.g., 2023–2025) were detected.")

        return {
            "parsed": parsed,
            "word_count": len(words),
            "char_count": len(stripped),
            "line_count": len(lines),
            "bullet_count": len(bullet_lines),
            "headings_found": headings_found,
            "missing_headings": missing_headings,
            "date_matches": date_matches,
            "has_dates": len(date_matches) > 0,
            "metric_matches": metric_matches,
            "action_verbs_found": action_verbs_found,
            "technical_skills": technical_skills,
            "readability": {
                "extractable_text": len(stripped) >= 50,
                "word_count": len(words),
                "char_count": len(stripped),
                "line_count": len(lines),
                "page_count": page_count,
                "is_likely_scanned": is_likely_scanned,
                "headings_found": headings_found,
                "missing_headings": missing_headings,
                "has_dates": len(date_matches) > 0,
                "date_examples": date_matches[:5],
                "contact_info": {
                    "email": parsed["has_email"],
                    "phone": parsed["has_phone"],
                    "github": parsed["has_github"],
                    "linkedin": parsed["has_linkedin"],
                },
                "layout_warnings": layout_warnings,
            },
        }
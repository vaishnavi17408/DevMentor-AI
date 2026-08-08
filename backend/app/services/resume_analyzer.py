import re

from app.utils.resume_parser import ResumeParser
from app.constants.job_role import JOB_ROLES
from app.constants.career_data import CAREER_DATA
from app.services.role_detector import RoleDetector
from app.services.career_match_service import CareerMatchService
from app.services.gemini_service import GeminiService

class ResumeAnalyzer:

    @staticmethod
    def analyze_resume(resume_text: str):

        text = resume_text.lower()

        # Detect Best Role
        detected_role = RoleDetector.detect_role(resume_text)

        # Career Match
        career_matches = CareerMatchService.calculate_match(resume_text)

        # Job Role Data
        role_data = JOB_ROLES.get(detected_role, {})

        core_skills = role_data.get("core", [])
        secondary_skills = role_data.get("secondary", [])
        bonus_skills = role_data.get("bonus", [])

        role_skills = core_skills + secondary_skills + bonus_skills

        # Career Data
        career = CAREER_DATA.get(detected_role, {})
        # AI Resume Feedback
        ai_feedback = None

        # Skills Found
        found_skills = []

        for skill in role_skills:

            pattern = r"\b" + re.escape(skill.lower()) + r"\b"

            if re.search(pattern, text):
                found_skills.append(skill)

        # Missing Skills
        missing_skills = [
            skill for skill in role_skills
            if skill not in found_skills
        ]

        # Parse Resume
        parsed = ResumeParser.parse(resume_text)

        # Resume Score
        score = 0

        if parsed["has_email"]:
            score += 5

        if parsed["has_phone"]:
            score += 5

        if parsed["has_education"]:
            score += 15

        if parsed["has_projects"]:
            score += 20

        if parsed["has_internship"]:
            score += 15

        if parsed["has_certification"]:
            score += 10

        if parsed["has_github"]:
            score += 3

        if parsed["has_linkedin"]:
            score += 2

        # -----------------------------
        # Weighted Skill Score
        # -----------------------------
        skill_score = 0
        max_skill_score = 0

        # Core Skills = 5 Marks
        for skill in core_skills:
            max_skill_score += 5
            if skill in found_skills:
                skill_score += 5

        # Secondary Skills = 3 Marks
        for skill in secondary_skills:
            max_skill_score += 3
            if skill in found_skills:
                skill_score += 3

        # Bonus Skills = 1 Mark
        for skill in bonus_skills:
            max_skill_score += 1
            if skill in found_skills:
                skill_score += 1

        if max_skill_score > 0:
            score += int((skill_score / max_skill_score) * 25)

        score = min(score, 100)

        ats_score = score

        job_readiness = min(score + 5, 100)

        # Suggestions
        suggestions = []

        if not parsed["has_github"]:
            suggestions.append("Add your GitHub profile.")

        if not parsed["has_linkedin"]:
            suggestions.append("Add your LinkedIn profile.")

        if not parsed["has_certification"]:
            suggestions.append("Include relevant certifications.")

        if not parsed["has_projects"]:
            suggestions.append("Add more real-world projects.")

        if not parsed["has_internship"]:
            suggestions.append("Mention internship or practical experience.")

        if missing_skills:
            suggestions.append(
                f"Learn the missing skills required for a {detected_role} role."
            )

        return {

            "detected_role": detected_role,

            "resume_score": score,

            "ats_score": ats_score,

            "job_readiness": job_readiness,

            "resume_sections": parsed,

            "skills_found": found_skills,

            "missing_skills": missing_skills,

            "recommended_courses": career.get("courses", []),

            "recommended_projects": career.get("projects", []),

            "recommended_certifications": career.get("certifications", []),

            "interview_topics": career.get("interview_topics", []),

            "roadmap": career.get("roadmap", []),

            "suggestions": suggestions,

            "career_matches": career_matches,

            "ai_feedback": None

        } 
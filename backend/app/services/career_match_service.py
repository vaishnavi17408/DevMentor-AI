import re
from app.constants.job_role import JOB_ROLES


class CareerMatchService:

    @staticmethod
    def calculate_match(resume_text: str):

        resume = resume_text.lower()

        career_match = []

        for role, data in JOB_ROLES.items():

            score = 0
            max_score = 0

            # Core Skills (5 Marks)
            for skill in data["core"]:
                max_score += 5
                pattern = r"\b" + re.escape(skill.lower()) + r"\b"
                if re.search(pattern, resume):
                    score += 5

            # Secondary Skills (3 Marks)
            for skill in data["secondary"]:
                max_score += 3
                pattern = r"\b" + re.escape(skill.lower()) + r"\b"
                if re.search(pattern, resume):
                    score += 3

            # Bonus Skills (1 Mark)
            for skill in data["bonus"]:
                max_score += 1
                pattern = r"\b" + re.escape(skill.lower()) + r"\b"
                if re.search(pattern, resume):
                    score += 1

            percentage = round((score / max_score) * 100) if max_score else 0

            career_match.append({
                "role": role,
                "match_percentage": percentage,
                "score": score,
                "max_score": max_score
            })

        career_match.sort(
            key=lambda x: x["match_percentage"],
            reverse=True
        )

        return career_match 
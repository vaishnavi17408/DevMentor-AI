from app.constants.job_role import JOB_ROLES
from app.utils.skill_matcher import skill_in_text


class RoleDetector:

    @staticmethod
    def detect_role(resume_text: str):
        if not resume_text or not resume_text.strip():
            return ""

        resume = resume_text.lower()

        best_role = ""
        highest_score = 0

        for role, data in JOB_ROLES.items():

            score = 0

            # Role Name appears in Resume
            if role.lower() in resume:
                score += 30

            # Core Skills
            for skill in data["core"]:
                if skill_in_text(skill, resume):
                    score += 5

            # Secondary Skills
            for skill in data["secondary"]:
                if skill_in_text(skill, resume):
                    score += 3

            # Bonus Skills
            for skill in data["bonus"]:
                if skill_in_text(skill, resume):
                    score += 1

            if score > highest_score:
                highest_score = score
                best_role = role

        return best_role
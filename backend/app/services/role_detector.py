import re

from app.constants.job_role import JOB_ROLES


class RoleDetector:

    @staticmethod
    def detect_role(resume_text: str):

        resume = resume_text.lower()

        best_role = ""
        highest_score = -1

        for role, data in JOB_ROLES.items():

            score = 0

            # ---------------------------------
            # Role Name appears in Resume
            # ---------------------------------

            if role.lower() in resume:
                score += 30

            # ---------------------------------
            # Core Skills
            # ---------------------------------

            for skill in data["core"]:

                pattern = r"\b" + re.escape(skill.lower()) + r"\b"

                if re.search(pattern, resume):
                    score += 5

            # ---------------------------------
            # Secondary Skills
            # ---------------------------------

            for skill in data["secondary"]:

                pattern = r"\b" + re.escape(skill.lower()) + r"\b"

                if re.search(pattern, resume):
                    score += 3

            # ---------------------------------
            # Bonus Skills
            # ---------------------------------

            for skill in data["bonus"]:

                pattern = r"\b" + re.escape(skill.lower()) + r"\b"

                if re.search(pattern, resume):
                    score += 1

            # ---------------------------------

            if score > highest_score:
                highest_score = score
                best_role = role

        return best_role
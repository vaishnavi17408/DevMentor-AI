import re

from app.constants.job_role import JOB_ROLES


class JobMatchService:

    @staticmethod
    def match_resume_with_job(resume_text, job_description):

        resume = resume_text.lower()
        jd = job_description.lower()

        skills = set()

        for _, data in JOB_ROLES.items():

            skills.update(data["core"])
            skills.update(data["secondary"])
            skills.update(data["bonus"])

        matched = []
        missing = []

        for skill in skills:

            pattern = r"\b" + re.escape(skill.lower()) + r"\b"

            if re.search(pattern, jd):

                if re.search(pattern, resume):
                    matched.append(skill)
                else:
                    missing.append(skill)

        total = len(matched) + len(missing)

        percentage = round((len(matched) / total) * 100) if total else 0

        return {
            "match_percentage": percentage,
            "matched_skills": matched,
            "missing_skills": missing
        }
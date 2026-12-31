from app.constants.job_role import JOB_ROLES
from app.database.database import db
from app.utils.skill_matcher import find_skills_in_text


class SkillGapService:

    CORE_WEIGHT = 70
    SECONDARY_WEIGHT = 20
    BONUS_WEIGHT = 10

    @staticmethod
    async def analyze_skill_gap(email: str, target_role: str):

        resume = await db.resumes.find_one(
            {"email": email},
            sort=[("uploaded_at", -1)]
        )

        if not resume:
            return {
                "success": False,
                "message": "Resume not found"
            }

        role_lookup = {
            role.lower(): role
            for role in JOB_ROLES.keys()
        }

        role_key = role_lookup.get(target_role.strip().lower())

        if role_key is None:
            return {
                "success": False,
                "message": "Invalid target role"
            }

        role = JOB_ROLES[role_key]
        resume_text = resume.get("resume_text", "") or ""
        target_role_skills = role["core"] + role["secondary"] + role["bonus"]
        found_skills = {
            skill.strip().lower()
            for skill in find_skills_in_text(target_role_skills, resume_text)
        }

        core = [s.lower() for s in role["core"]]
        secondary = [s.lower() for s in role["secondary"]]
        bonus = [s.lower() for s in role["bonus"]]

        matched_core = [s for s in core if s in found_skills]
        matched_secondary = [s for s in secondary if s in found_skills]
        matched_bonus = [s for s in bonus if s in found_skills]

        missing_core = [s for s in core if s not in found_skills]
        missing_secondary = [s for s in secondary if s not in found_skills]
        missing_bonus = [s for s in bonus if s not in found_skills]

        core_score = (
            len(matched_core) / len(core)
            if len(core) > 0 else 0
        ) * SkillGapService.CORE_WEIGHT

        secondary_score = (
            len(matched_secondary) / len(secondary)
            if len(secondary) > 0 else 0
        ) * SkillGapService.SECONDARY_WEIGHT

        bonus_score = (
            len(matched_bonus) / len(bonus)
            if len(bonus) > 0 else 0
        ) * SkillGapService.BONUS_WEIGHT

        final_score = round(
            core_score +
            secondary_score +
            bonus_score,
            2
        )

        return {
            "success": True,
            "target_role": role_key,

            "match_percentage": final_score,

            "matching_skills": (
                matched_core +
                matched_secondary +
                matched_bonus
            ),

            "missing_skills": (
                missing_core +
                missing_secondary +
                missing_bonus
            ),

            "core_skills": {
                "matched": matched_core,
                "missing": missing_core
            },

            "secondary_skills": {
                "matched": matched_secondary,
                "missing": missing_secondary
            },

            "bonus_skills": {
                "matched": matched_bonus,
                "missing": missing_bonus
            },

            "statistics": {
                "matched_core": len(matched_core),
                "matched_secondary": len(matched_secondary),
                "matched_bonus": len(matched_bonus),

                "total_core": len(core),
                "total_secondary": len(secondary),
                "total_bonus": len(bonus)
            }
        }
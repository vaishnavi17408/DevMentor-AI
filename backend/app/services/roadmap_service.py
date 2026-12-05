from app.constants.learning_roadmap import LEARNING_ROADMAP
from app.services.skill_gap_service import SkillGapService


class RoadmapService:

    @staticmethod
    async def generate_roadmap(email: str, target_role: str):

        result = await SkillGapService.analyze_skill_gap(
            email=email,
            target_role=target_role
        )

        if not result["success"]:
            return result

        roadmap = []
        normalized_roadmap = {
            k.strip().lower(): v for k, v in LEARNING_ROADMAP.items()
        }

        week = 1

        for skill in result["missing_skills"]:
            skill_clean = skill.strip().lower()
            skill_display = skill.title()

            topics = normalized_roadmap.get(
                skill_clean,
                [
                    f"Introduction and core fundamentals of {skill_display}",
                    f"Core syntax, configuration, and environment setup",
                    f"Practical project implementation using {skill_display}",
                    f"Testing, optimization, and interview preparation"
                ]
            )

            roadmap.append({
                "week": week,
                "skill": skill_display,
                "topics": topics
            })

            week += 1

        return {
            "success": True,
            "target_role": target_role,
            "match_percentage": result["match_percentage"],
            "estimated_duration": f"{len(roadmap)} Weeks",
            "roadmap": roadmap
        }
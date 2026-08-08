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

        week = 1

        for skill in result["missing_skills"]:

            roadmap.append({
                "week": week,
                "skill": skill,
                "topics": LEARNING_ROADMAP.get(
                    skill,
                    ["Learn the fundamentals"]
                )
            })

            week += 1

        return {
            "success": True,
            "target_role": target_role,
            "match_percentage": result["match_percentage"],
            "estimated_duration": f"{len(roadmap)} Weeks",
            "roadmap": roadmap
        }
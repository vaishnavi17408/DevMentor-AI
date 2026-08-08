from datetime import datetime

from app.database.database import db


class ProfileService:

    @staticmethod
    async def update_profile(email: str, profile):

        profile_data = profile.model_dump()

        profile_data["updated_at"] = datetime.utcnow()

        result = await db.users.update_one(
            {"email": email},
            {
                "$set": profile_data
            }
        )

        if result.modified_count == 0:
            return {
                "success": False,
                "message": "Profile not updated"
            }

        return {
            "success": True,
            "message": "Profile updated successfully"
        }
    @staticmethod
    async def get_profile(email: str):

        user = await db.users.find_one(
            {"email": email},
            {"password": 0}   # Exclude password
        )

        if not user:
            return {
                "success": False,
                "message": "User not found"
            }

        # Convert ObjectId to string
        user["_id"] = str(user["_id"])

        return {
            "success": True,
            "user": user
        }
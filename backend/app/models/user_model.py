from datetime import datetime, timezone


class UserModel:
    @staticmethod
    def create_user(user_data: dict):
        now = datetime.now(timezone.utc)
        return {
            "full_name": user_data.get("full_name", ""),
            "email": user_data["email"],
            "password": user_data["password"],
            "role": "student",
            "created_at": now,
            "updated_at": now
        }
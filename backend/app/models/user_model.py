from datetime import datetime


class UserModel:
    @staticmethod
    def create_user(user_data: dict):
        return {
            "full_name": user_data["full_name"],
            "email": user_data["email"],
            "password": user_data["password"],
            "role": "student",
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
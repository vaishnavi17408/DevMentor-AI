from passlib.context import CryptContext
from app.core.security import create_access_token
from app.database.database import db
from app.models.user_model import UserModel

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class AuthService:

    @staticmethod
    async def register_user(user):

        # Check if email already exists
        existing_user = await db.users.find_one({"email": user.email})

        if existing_user:
            return {
                "success": False,
                "message": "Email already registered"
            }

        # Hash password
        hashed_password = pwd_context.hash(user.password)

        # Convert request data to dictionary
        user_data = user.model_dump()

        # Replace plain password with hashed password
        user_data["password"] = hashed_password

        # Create MongoDB document
        new_user = UserModel.create_user(user_data)

        # Save user in MongoDB
        result = await db.users.insert_one(new_user)

        return {
            "success": True,
            "message": "User Registered Successfully",
            "user_id": str(result.inserted_id)
        }

    @staticmethod
    async def login_user(user):

        # Find user by email (OAuth2PasswordRequestForm uses username)
        db_user = await db.users.find_one({"email": user.username})

        if not db_user:
            return {
                "success": False,
                "message": "User not found"
            }

        # Verify password
        if not pwd_context.verify(user.password, db_user["password"]):
            return {
                "success": False,
                "message": "Invalid password"
            }

        # Generate JWT
        access_token = create_access_token(
            data={
                "sub": db_user["email"],
                "role": db_user["role"]
            }
        )

        return {
            "success": True,
            "message": "Login Successful",
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "full_name": db_user["full_name"],
                "email": db_user["email"],
                "role": db_user["role"]
            }
        }
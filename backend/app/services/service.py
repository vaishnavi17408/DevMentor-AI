from fastapi import HTTPException, status
from passlib.context import CryptContext
from pymongo.errors import DuplicateKeyError
from app.core.security import create_access_token
from app.database.database import db
from app.models.user_model import UserModel

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
DUPLICATE_EMAIL_MESSAGE = "This email is already registered. Please log in instead."


class AuthService:

    @staticmethod
    async def register_user(user):
        email = user.email.strip().lower()

        # Check if email already exists
        existing_user = await db.users.find_one({"email": email})

        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=DUPLICATE_EMAIL_MESSAGE
            )

        # Hash password
        hashed_password = pwd_context.hash(user.password)

        # Convert request data to dictionary
        user_data = user.model_dump()
        user_data["email"] = email
        user_data["password"] = hashed_password

        # Create MongoDB document
        new_user = UserModel.create_user(user_data)

        # Save user in MongoDB (handle race-condition DuplicateKeyError)
        try:
            result = await db.users.insert_one(new_user)
        except DuplicateKeyError:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=DUPLICATE_EMAIL_MESSAGE
            )

        return {
            "success": True,
            "message": "User Registered Successfully",
            "user_id": str(result.inserted_id)
        }

    @staticmethod
    async def login_user(user):
        email = user.username.strip().lower()
        db_user = await db.users.find_one({"email": email})
        if not db_user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )
        if not pwd_context.verify(user.password, db_user["password"]):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )
        access_token = create_access_token(
            data={"sub": db_user["email"], "role": db_user.get("role", "student")}
        )
        return {
            "success": True,
            "message": "Login Successful",
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "full_name": db_user.get("full_name", ""),
                "email": db_user["email"],
                "role": db_user.get("role", "student")
            }
        }

    

    
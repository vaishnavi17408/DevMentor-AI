from dotenv import load_dotenv
import os

load_dotenv()

# ==========================
# Database
# ==========================
MONGODB_URL = os.getenv("MONGODB_URL")
DATABASE_NAME = os.getenv("DATABASE_NAME")

# ==========================
# JWT
# ==========================
SECRET_KEY = os.getenv(
    "SECRET_KEY",
    "devmentor_ai_secret_key_2026"
)

ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# ==========================
# Gemini AI
# ==========================
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
from motor.motor_asyncio import AsyncIOMotorClient
from app.config.setting import MONGODB_URL, DATABASE_NAME

client = AsyncIOMotorClient(MONGODB_URL)

db = client[DATABASE_NAME]   

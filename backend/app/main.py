import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database.database import db
from app.exceptions.handlers import register_exception_handlers
from app.routers import (
    health,
    auth,
    profile,
    resume,
    career,
    roadmap,
    dashboard,
    ai,
    interview,
    progress,
    statistics,
    job_match,
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: verify unique email index exists without recreating duplicates
    try:
        indexes = await db.users.index_information()
        has_unique_email = any(
            idx.get("key") == [("email", 1)] and idx.get("unique") is True
            for idx in indexes.values()
        )
        if not has_unique_email:
            await db.users.create_index("email", unique=True)
    except Exception as exc:
        print(f"Warning: could not verify users.email unique index: {exc}")
    print("DevMentor AI Backend Started")
    yield
    # Shutdown


app = FastAPI(
    title="DevMentor AI API",
    description="AI-Powered Developer Career Coach",
    version="1.0.0",
    lifespan=lifespan,
)

allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

frontend_url = os.getenv("FRONTEND_URL")
if frontend_url:
    for origin in frontend_url.split(","):
        cleaned_origin = origin.strip().rstrip("/")
        if cleaned_origin and cleaned_origin != "*" and cleaned_origin not in allowed_origins:
            allowed_origins.append(cleaned_origin)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

register_exception_handlers(app)

app.include_router(health.router)
app.include_router(auth.router)
app.include_router(profile.router)
app.include_router(resume.router)
app.include_router(career.router)
app.include_router(roadmap.router)
app.include_router(dashboard.router)
app.include_router(ai.router)
app.include_router(interview.router)
app.include_router(progress.router)
app.include_router(statistics.router)
app.include_router(job_match.router)


@app.get("/")
def home():
    return {
        "message": "Welcome to DevMentor AI"
    }
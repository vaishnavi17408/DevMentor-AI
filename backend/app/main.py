from fastapi import FastAPI
from app.routers import health
from app.routers import auth
from app.routers import profile 
from app.routers import resume
from app.routers import career
from app.routers import roadmap
from app.routers import dashboard
from app.routers import ai
from app.routers import interview
from app.routers import progress
from app.routers import statistics
from app.routers import job_match
from fastapi.middleware.cors import CORSMiddleware
from app.exceptions.handlers import register_exception_handlers
app = FastAPI(
    title="DevMonitor AI API",
    description="AI-Powered Developer Career Coach",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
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
@app.on_event("startup")
async def startup():
    print("Connect to mongoDb")

@app.get("/")
def home():
    return {
        "message": "Welcome to DevMonitor AI"
    }
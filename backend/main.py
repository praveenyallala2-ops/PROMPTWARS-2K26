from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from backend.app.core.config import settings
from backend.app.database.session import engine, Base, SessionLocal
from backend.app.models.models import Reel, User, UserInterestProfile
from backend.app.database.seed_data import SEED_REELS
from backend.app.api.router import api_router

def init_db():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        # Check if seed reels exist
        existing_count = db.query(Reel).count()
        if existing_count == 0:
            for r in SEED_REELS:
                reel = Reel(
                    reel_id=r["reel_id"],
                    title=r["title"],
                    caption=r["caption"],
                    transcript=r["transcript"],
                    description=r["description"],
                    category=r["category"],
                    topics=r["topics"],
                    skills=r["skills"],
                    difficulty=r["difficulty"],
                    educational_value=r["educational_value"],
                    hype_risk=r["hype_risk"],
                    duration=r["duration"],
                    creator_type=r["creator_type"],
                    video_url=r["video_url"],
                    thumbnail_url=r["thumbnail_url"],
                    engagement_metadata=r["engagement_metadata"],
                    is_technology=r["is_technology"],
                )
                db.add(reel)
            db.commit()

        # Check default user
        demo_user = db.query(User).filter(User.email == "student@university.edu").first()
        if not demo_user:
            demo_user = User(
                email="student@university.edu",
                display_name="Alex Rivera"
            )
            db.add(demo_user)
            db.commit()
            db.refresh(demo_user)

            profile = UserInterestProfile(
                user_id=demo_user.id,
                interest_vector={
                    "Software Engineering": 0.88,
                    "Programming": 0.82,
                    "Hardware": 0.60,
                    "AI": 0.45
                },
                confidence_level="Medium",
                abstraction_trail=[]
            )
            db.add(profile)
            db.commit()
    finally:
        db.close()

@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield

app = FastAPI(
    title=settings.app_name,
    description="AI-Powered Technology Reel Recommendation Agent API",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router)

@app.get("/")
def root():
    return {
        "status": "online",
        "service": settings.app_name,
        "api_docs": "/docs",
        "version": "1.0.0"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="127.0.0.1", port=8000, reload=True)

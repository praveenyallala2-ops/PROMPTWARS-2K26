from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from typing import List

from backend.app.database.session import get_db
from backend.app.models.models import User, Reel, UserInteraction, UserInterestProfile
from backend.app.schemas.schemas import InteractionCreate, InteractionResponse
from backend.app.api.auth import get_current_user
from backend.app.recommendation.pipeline import RecommendationPipeline

router = APIRouter(prefix="/interactions", tags=["interactions"])
pipeline = RecommendationPipeline()

@router.post("", response_model=InteractionResponse)
def record_interaction(
    payload: InteractionCreate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    reel = db.query(Reel).filter((Reel.id == payload.reel_id) | (Reel.reel_id == payload.reel_id)).first()
    if not reel:
        raise HTTPException(status_code=404, detail="Reel not found")

    interaction = UserInteraction(
        user_id=user.id,
        reel_id=reel.id,
        interaction_type=payload.interaction_type,
        watch_duration=payload.watch_duration,
        completion_rate=payload.completion_rate,
        is_replay=payload.is_replay,
        timestamp=datetime.utcnow()
    )
    db.add(interaction)
    db.commit()
    db.refresh(interaction)

    # Automatically re-calculate dynamic user interest profile in the background
    all_interactions = db.query(UserInteraction).filter(UserInteraction.user_id == user.id).all()
    all_reels = db.query(Reel).all()
    
    dict_reels = [
        {
            "id": r.id,
            "reel_id": r.reel_id,
            "title": r.title,
            "caption": r.caption,
            "transcript": r.transcript,
            "description": r.description,
            "category": r.category,
            "topics": r.topics or [],
            "skills": r.skills or [],
            "difficulty": r.difficulty,
            "educational_value": r.educational_value,
            "hype_risk": r.hype_risk,
            "duration": r.duration,
            "creator_type": r.creator_type,
            "engagement_metadata": r.engagement_metadata or {},
            "is_technology": r.is_technology,
        }
        for r in all_reels
    ]

    dict_interactions = [
        {
            "reel_id": i.reel.reel_id if i.reel else i.reel_id,
            "interaction_type": i.interaction_type,
            "watch_duration": i.watch_duration,
            "completion_rate": i.completion_rate,
            "is_replay": i.is_replay,
        }
        for i in all_interactions
    ]

    rec_result = pipeline.run(dict_interactions, dict_reels)

    profile = db.query(UserInterestProfile).filter(UserInterestProfile.user_id == user.id).first()
    if not profile:
        profile = UserInterestProfile(user_id=user.id)
        db.add(profile)

    profile.interest_vector = rec_result["inferred_profile"]
    profile.confidence_level = rec_result["confidence"]
    profile.abstraction_trail = rec_result["abstraction_trail"]
    profile.updated_at = datetime.utcnow()
    db.commit()

    return interaction

@router.get("/history", response_model=List[InteractionResponse])
def get_interaction_history(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return db.query(UserInteraction).filter(UserInteraction.user_id == user.id).order_by(UserInteraction.timestamp.desc()).all()

@router.delete("/history")
def reset_interaction_history(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    db.query(UserInteraction).filter(UserInteraction.user_id == user.id).delete()
    profile = db.query(UserInterestProfile).filter(UserInterestProfile.user_id == user.id).first()
    if profile:
        profile.interest_vector = {}
        profile.confidence_level = "Low"
        profile.abstraction_trail = []
        profile.updated_at = datetime.utcnow()
    db.commit()
    return {"status": "cleared"}

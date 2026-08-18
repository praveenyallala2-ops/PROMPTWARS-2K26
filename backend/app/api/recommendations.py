from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from typing import Dict, Any

from backend.app.database.session import get_db
from backend.app.models.models import (
    User, Reel, UserInteraction, UserInterestProfile,
    Recommendation, RecommendationScore, RecommendationFeedback
)
from backend.app.schemas.schemas import (
    RecommendationBatchResponse, RecommendationResponse,
    FeedbackCreate
)
from backend.app.api.auth import get_current_user
from backend.app.recommendation.pipeline import RecommendationPipeline
from backend.app.core.config import settings

router = APIRouter(prefix="/recommendations", tags=["recommendations"])

@router.post("/generate", response_model=RecommendationBatchResponse)
def generate_recommendations(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    all_reels = db.query(Reel).all()
    interactions = db.query(UserInteraction).filter(UserInteraction.user_id == user.id).all()
    feedbacks = db.query(RecommendationFeedback).filter(RecommendationFeedback.user_id == user.id).all()
    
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
            "video_url": r.video_url,
            "thumbnail_url": r.thumbnail_url,
            "engagement_metadata": r.engagement_metadata or {},
            "is_technology": r.is_technology,
            "created_at": r.created_at,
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
        for i in interactions
    ]

    recent_feedback = {fb.recommendation_id: fb.feedback_type for fb in feedbacks}

    pipeline = RecommendationPipeline(settings.scoring_weights)
    rec_result = pipeline.run(dict_interactions, dict_reels, recent_feedback)

    # Persist profile
    profile = db.query(UserInterestProfile).filter(UserInterestProfile.user_id == user.id).first()
    if not profile:
        profile = UserInterestProfile(user_id=user.id)
        db.add(profile)
    profile.interest_vector = rec_result["inferred_profile"]
    profile.confidence_level = rec_result["confidence"]
    profile.abstraction_trail = rec_result["abstraction_trail"]
    profile.updated_at = datetime.utcnow()
    db.commit()

    # Persist Best Next Reel if present
    best_next = rec_result.get("best_next_reel")
    if best_next:
        reel_entity = db.query(Reel).filter(Reel.reel_id == best_next["recommended_reel"]["reel_id"]).first()
        if reel_entity:
            rec_db = Recommendation(
                user_id=user.id,
                recommended_reel_id=reel_entity.id,
                trigger_context=best_next["trigger_context"],
                primary_interest_detected=best_next["primary_interest_detected"],
                why_explanation=best_next["why_explanation"],
                difficulty=best_next["difficulty"],
                confidence=best_next["confidence"],
                overall_score=best_next["overall_score"],
                generated_at=datetime.utcnow()
            )
            db.add(rec_db)
            db.commit()
            db.refresh(rec_db)

            # Persist score components
            comps = best_next["component_scores"]
            score_db = RecommendationScore(
                recommendation_id=rec_db.id,
                interest_match=comps.interest_match,
                semantic_relevance=comps.semantic_relevance,
                engagement_prediction=comps.engagement_prediction,
                educational_value=comps.educational_value,
                content_quality=comps.content_quality,
                feedback_signal=comps.feedback_signal,
                career_relevance=comps.career_relevance,
                hype_penalty=comps.hype_penalty,
                final_score=comps.final_score
            )
            db.add(score_db)
            db.commit()
            best_next["id"] = rec_db.id

    return {
        "best_next_reel": best_next,
        "alternatives": rec_result.get("alternatives", []),
        "inferred_profile": rec_result["inferred_profile"],
        "confidence": rec_result["confidence"]
    }

@router.post("/{recommendation_id}/feedback")
def submit_recommendation_feedback(
    recommendation_id: str,
    payload: FeedbackCreate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    feedback = RecommendationFeedback(
        recommendation_id=recommendation_id,
        user_id=user.id,
        feedback_type=payload.feedback_type,
        created_at=datetime.utcnow()
    )
    db.add(feedback)
    db.commit()
    return {"status": "success", "feedback_recorded": payload.feedback_type}

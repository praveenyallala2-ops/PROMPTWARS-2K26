from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import datetime

from backend.app.database.session import get_db
from backend.app.models.models import User, UserInterestProfile
from backend.app.schemas.schemas import InterestProfileResponse
from backend.app.api.auth import get_current_user

router = APIRouter(prefix="/interests", tags=["interests"])

@router.get("/profile", response_model=InterestProfileResponse)
def get_user_interest_profile(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    profile = db.query(UserInterestProfile).filter(UserInterestProfile.user_id == user.id).first()
    if not profile:
        profile = UserInterestProfile(
            user_id=user.id,
            interest_vector={},
            confidence_level="Low",
            abstraction_trail=[],
            updated_at=datetime.utcnow()
        )
        db.add(profile)
        db.commit()
        db.refresh(profile)

    return profile

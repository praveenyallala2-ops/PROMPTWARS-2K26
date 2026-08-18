from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from datetime import datetime
from typing import Optional

from backend.app.database.session import get_db
from backend.app.models.models import User, UserInterestProfile
from backend.app.schemas.schemas import UserCreate, UserResponse

router = APIRouter(prefix="/auth", tags=["auth"])

def get_current_user(x_user_email: Optional[str] = Header(None, alias="X-User-Email"), db: Session = Depends(get_db)) -> User:
    if not x_user_email:
        # Default anonymous demo session
        email = "demo.student@university.edu"
    else:
        email = x_user_email.strip().lower()

    user = db.query(User).filter(User.email == email).first()
    if not user:
        user = User(email=email, display_name=email.split("@")[0].title())
        db.add(user)
        db.commit()
        db.refresh(user)

        # Initialize default empty interest profile
        profile = UserInterestProfile(
            user_id=user.id,
            interest_vector={"Software Engineering": 0.5, "Technology": 0.5},
            confidence_level="Low",
            abstraction_trail=[]
        )
        db.add(profile)
        db.commit()

    user.last_active_at = datetime.utcnow()
    db.commit()
    return user

@router.post("/session", response_model=UserResponse)
def create_or_resume_session(payload: UserCreate, db: Session = Depends(get_db)):
    email = payload.email.strip().lower()
    if not email or "@" not in email:
        raise HTTPException(status_code=400, detail="Please provide a valid email address.")

    user = db.query(User).filter(User.email == email).first()
    if not user:
        user = User(
            email=email,
            display_name=payload.display_name or email.split("@")[0].replace(".", " ").title()
        )
        db.add(user)
        db.commit()
        db.refresh(user)

        # Initialize profile
        profile = UserInterestProfile(
            user_id=user.id,
            interest_vector={},
            confidence_level="Low",
            abstraction_trail=[]
        )
        db.add(profile)
        db.commit()
    else:
        user.last_active_at = datetime.utcnow()
        db.commit()
        db.refresh(user)

    return user

@router.get("/me", response_model=UserResponse)
def get_current_session(user: User = Depends(get_current_user)):
    return user

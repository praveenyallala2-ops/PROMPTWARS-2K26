from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from typing import List

from backend.app.database.session import get_db
from backend.app.models.models import User, Reel, SavedReel
from backend.app.schemas.schemas import ReelSchema
from backend.app.api.auth import get_current_user

router = APIRouter(prefix="/saved-reels", tags=["saved-reels"])

@router.get("", response_model=List[ReelSchema])
def get_saved_reels(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    saved = db.query(SavedReel).filter(SavedReel.user_id == user.id).all()
    return [s.reel for s in saved if s.reel]

@router.post("/{reel_id}")
def save_reel(
    reel_id: str,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    reel = db.query(Reel).filter((Reel.id == reel_id) | (Reel.reel_id == reel_id)).first()
    if not reel:
        raise HTTPException(status_code=404, detail="Reel not found")

    existing = db.query(SavedReel).filter(SavedReel.user_id == user.id, SavedReel.reel_id == reel.id).first()
    if not existing:
        saved = SavedReel(user_id=user.id, reel_id=reel.id, saved_at=datetime.utcnow())
        db.add(saved)
        db.commit()

    return {"status": "saved", "reel_id": reel.id}

@router.delete("/{reel_id}")
def unsave_reel(
    reel_id: str,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    reel = db.query(Reel).filter((Reel.id == reel_id) | (Reel.reel_id == reel_id)).first()
    if not reel:
        raise HTTPException(status_code=404, detail="Reel not found")

    db.query(SavedReel).filter(SavedReel.user_id == user.id, SavedReel.reel_id == reel.id).delete()
    db.commit()
    return {"status": "removed"}

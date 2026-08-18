from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from backend.app.database.session import get_db
from backend.app.models.models import Reel
from backend.app.schemas.schemas import ReelSchema

router = APIRouter(prefix="/reels", tags=["reels"])

@router.get("", response_model=List[ReelSchema])
def list_reels(
    category: Optional[str] = None,
    difficulty: Optional[str] = None,
    is_tech: Optional[bool] = None,
    limit: int = Query(20, ge=1, le=100),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_db)
):
    query = db.query(Reel)
    if category:
        query = query.filter(Reel.category == category)
    if difficulty:
        query = query.filter(Reel.difficulty == difficulty)
    if is_tech is not None:
        query = query.filter(Reel.is_technology == is_tech)

    return query.offset(offset).limit(limit).all()

@router.get("/{reel_id}", response_model=ReelSchema)
def get_reel(reel_id: str, db: Session = Depends(get_db)):
    reel = db.query(Reel).filter((Reel.id == reel_id) | (Reel.reel_id == reel_id)).first()
    if not reel:
        raise HTTPException(status_code=404, detail="Reel not found")
    return reel

from fastapi import APIRouter
from backend.app.api.auth import router as auth_router
from backend.app.api.reels import router as reels_router
from backend.app.api.interactions import router as interactions_router
from backend.app.api.interests import router as interests_router
from backend.app.api.recommendations import router as recs_router
from backend.app.api.saved_reels import router as saved_router
from backend.app.api.admin import router as admin_router

api_router = APIRouter(prefix="/api/v1")

api_router.include_router(auth_router)
api_router.include_router(reels_router)
api_router.include_router(interactions_router)
api_router.include_router(interests_router)
api_router.include_router(recs_router)
api_router.include_router(saved_router)
api_router.include_router(admin_router)

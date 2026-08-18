from pydantic import BaseModel
from typing import Dict

class ScoringWeights(BaseModel):
    interest_match: float = 0.25
    semantic_relevance: float = 0.20
    engagement_prediction: float = 0.15
    educational_value: float = 0.15
    content_quality: float = 0.10
    feedback_signal: float = 0.10
    career_relevance: float = 0.05
    hype_penalty_factor: float = 0.40

class Settings(BaseModel):
    app_name: str = "NexusReel AI Recommender"
    api_v1_prefix: str = "/api/v1"
    database_url: str = "sqlite:///./nexus_reels.db"
    scoring_weights: ScoringWeights = ScoringWeights()

settings = Settings()

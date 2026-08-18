from pydantic import BaseModel, Field, ConfigDict
from typing import List, Dict, Optional, Any
from datetime import datetime

class UserBase(BaseModel):
    email: str

class UserCreate(UserBase):
    display_name: Optional[str] = "Tech Learner"

class UserResponse(UserBase):
    id: str
    display_name: str
    created_at: datetime
    last_active_at: datetime

    model_config = ConfigDict(from_attributes=True)

class ReelSchema(BaseModel):
    id: str
    reel_id: str
    title: str
    caption: str
    transcript: str
    description: str
    category: str
    topics: List[str]
    skills: List[str]
    difficulty: str
    educational_value: float
    hype_risk: float
    duration: int
    creator_type: str
    video_url: str
    thumbnail_url: str
    engagement_metadata: Dict[str, Any]
    is_technology: bool
    created_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)

class InteractionCreate(BaseModel):
    reel_id: str
    interaction_type: str  # watch, like, save, skip, replay, dislike, not_interested
    watch_duration: float = 0.0
    completion_rate: float = 0.0
    is_replay: bool = False

class InteractionResponse(BaseModel):
    id: str
    user_id: str
    reel_id: str
    interaction_type: str
    watch_duration: float
    completion_rate: float
    is_replay: bool
    timestamp: datetime

    model_config = ConfigDict(from_attributes=True)

class InterestProfileResponse(BaseModel):
    user_id: str
    interest_vector: Dict[str, float]
    confidence_level: str
    abstraction_trail: List[Dict[str, Any]]
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)

class ComponentScores(BaseModel):
    interest_match: float
    semantic_relevance: float
    engagement_prediction: float
    educational_value: float
    content_quality: float
    feedback_signal: float
    career_relevance: float
    hype_penalty: float
    final_score: float

class RecommendationResponse(BaseModel):
    id: str
    recommended_reel: ReelSchema
    trigger_context: str
    primary_interest_detected: str
    why_explanation: str
    difficulty: str
    confidence: str
    overall_score: float
    component_scores: ComponentScores
    generated_at: datetime

class RecommendationBatchResponse(BaseModel):
    best_next_reel: Optional[RecommendationResponse]
    alternatives: List[RecommendationResponse]
    inferred_profile: Dict[str, float]
    confidence: str

class FeedbackCreate(BaseModel):
    feedback_type: str  # like, dislike, save, skip, not_interested

class ScoringWeightsUpdate(BaseModel):
    interest_match: float = 0.25
    semantic_relevance: float = 0.20
    engagement_prediction: float = 0.15
    educational_value: float = 0.15
    content_quality: float = 0.10
    feedback_signal: float = 0.10
    career_relevance: float = 0.05
    hype_penalty_factor: float = 0.40

class BenchmarkResult(BaseModel):
    test_name: str
    status: str
    expected: str
    actual: str
    passed: bool
    details: Dict[str, Any]

class AdminAnalyticsResponse(BaseModel):
    total_users: int
    active_users: int
    reels_analyzed: int
    recommendations_generated: int
    average_recommendation_score: float
    like_rate: float
    save_rate: float
    dislike_rate: float
    skip_rate: float
    recommendation_acceptance_rate: float
    hype_filter_rate: float
    category_distribution: Dict[str, int]

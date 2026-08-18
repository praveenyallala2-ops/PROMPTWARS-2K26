import uuid
from datetime import datetime
from sqlalchemy import Column, String, Float, Integer, Boolean, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from backend.app.database.session import Base

def generate_uuid():
    return str(uuid.uuid4())

class User(Base):
    __tablename__ = "users"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    email = Column(String(255), unique=True, index=True, nullable=False)
    display_name = Column(String(100), default="Tech Learner")
    created_at = Column(DateTime, default=datetime.utcnow)
    last_active_at = Column(DateTime, default=datetime.utcnow)

    interactions = relationship("UserInteraction", back_populates="user", cascade="all, delete-orphan")
    interest_profile = relationship("UserInterestProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    recommendations = relationship("Recommendation", back_populates="user", cascade="all, delete-orphan")
    saved_reels = relationship("SavedReel", back_populates="user", cascade="all, delete-orphan")

class Reel(Base):
    __tablename__ = "reels"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    reel_id = Column(String(50), unique=True, index=True, nullable=False)
    title = Column(String(255), nullable=False)
    caption = Column(Text, default="")
    transcript = Column(Text, default="")
    description = Column(Text, default="")
    category = Column(String(100), nullable=False)  # e.g. Software Engineering, AI, Gaming, Memes
    topics = Column(JSON, default=list)  # list of surface/sub topics
    skills = Column(JSON, default=list)  # list of related skills
    difficulty = Column(String(50), default="Beginner")  # Beginner, Intermediate, Advanced
    educational_value = Column(Float, default=0.5)  # 0.0 - 1.0
    hype_risk = Column(Float, default=0.0)  # 0.0 - 1.0
    duration = Column(Integer, default=45)  # in seconds
    creator_type = Column(String(100), default="Engineer")
    video_url = Column(String(500), default="")
    thumbnail_url = Column(String(500), default="")
    engagement_metadata = Column(JSON, default=dict)  # likes, views, base rate
    is_technology = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    interactions = relationship("UserInteraction", back_populates="reel")
    saved_by = relationship("SavedReel", back_populates="reel")

class UserInteraction(Base):
    __tablename__ = "user_interactions"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False)
    reel_id = Column(String(36), ForeignKey("reels.id", ondelete="CASCADE"), index=True, nullable=False)
    interaction_type = Column(String(50), nullable=False)  # watch, like, save, skip, replay, dislike, not_interested
    watch_duration = Column(Float, default=0.0)  # seconds
    completion_rate = Column(Float, default=0.0)  # 0.0 to 1.0+
    is_replay = Column(Boolean, default=False)
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)

    user = relationship("User", back_populates="interactions")
    reel = relationship("Reel", back_populates="interactions")

class UserInterestProfile(Base):
    __tablename__ = "user_interest_profiles"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), unique=True, index=True, nullable=False)
    interest_vector = Column(JSON, default=dict)  # e.g. {"software_engineering": 0.91, "programming": 0.86, ...}
    confidence_level = Column(String(50), default="Low")  # Low, Medium, High
    abstraction_trail = Column(JSON, default=list)  # explainability breadcrumbs
    updated_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="interest_profile")

class Recommendation(Base):
    __tablename__ = "recommendations"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False)
    recommended_reel_id = Column(String(36), ForeignKey("reels.id"), nullable=False)
    trigger_context = Column(Text, default="")
    primary_interest_detected = Column(String(100), default="")
    why_explanation = Column(Text, default="")
    difficulty = Column(String(50), default="Intermediate")
    confidence = Column(String(50), default="Medium")
    overall_score = Column(Float, default=0.0)
    generated_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="recommendations")
    recommended_reel = relationship("Reel")
    scores = relationship("RecommendationScore", back_populates="recommendation", uselist=False, cascade="all, delete-orphan")
    feedback = relationship("RecommendationFeedback", back_populates="recommendation", cascade="all, delete-orphan")

class RecommendationScore(Base):
    __tablename__ = "recommendation_scores"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    recommendation_id = Column(String(36), ForeignKey("recommendations.id", ondelete="CASCADE"), unique=True, nullable=False)
    interest_match = Column(Float, default=0.0)
    semantic_relevance = Column(Float, default=0.0)
    engagement_prediction = Column(Float, default=0.0)
    educational_value = Column(Float, default=0.0)
    content_quality = Column(Float, default=0.0)
    feedback_signal = Column(Float, default=0.0)
    career_relevance = Column(Float, default=0.0)
    hype_penalty = Column(Float, default=0.0)
    final_score = Column(Float, default=0.0)

    recommendation = relationship("Recommendation", back_populates="scores")

class RecommendationFeedback(Base):
    __tablename__ = "recommendation_feedback"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    recommendation_id = Column(String(36), ForeignKey("recommendations.id", ondelete="CASCADE"), nullable=False)
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    feedback_type = Column(String(50), nullable=False)  # like, save, dislike, skip, not_interested
    created_at = Column(DateTime, default=datetime.utcnow)

    recommendation = relationship("Recommendation", back_populates="feedback")

class SavedReel(Base):
    __tablename__ = "saved_reels"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False)
    reel_id = Column(String(36), ForeignKey("reels.id", ondelete="CASCADE"), nullable=False)
    saved_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="saved_reels")
    reel = relationship("Reel", back_populates="saved_by")

class AdminUser(Base):
    __tablename__ = "admin_users"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    email = Column(String(255), unique=True, nullable=False)
    role = Column(String(50), default="admin")
    created_at = Column(DateTime, default=datetime.utcnow)

class AdminActivity(Base):
    __tablename__ = "admin_activity"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    action = Column(String(100), nullable=False)
    details = Column(JSON, default=dict)
    timestamp = Column(DateTime, default=datetime.utcnow)

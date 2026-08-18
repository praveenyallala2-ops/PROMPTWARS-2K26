import pytest
from backend.app.recommendation.pipeline import RecommendationPipeline
from backend.app.recommendation.hype_detector import HypeDetector
from backend.app.database.seed_data import SEED_REELS

def test_surface_topic_trap_abstraction():
    """
    Test 1: Surface Topic Trap
    Student interacts with Java meme + lifestyle + coding joke + laptop comparison.
    Expected: Infer Software Engineering & Technology; recommend high-educational debugging reel; reject shallow Java meme loop.
    """
    pipeline = RecommendationPipeline()
    trap1_interactions = [
        {"reel_id": "reel_java_meme", "interaction_type": "like", "watch_duration": 25.0, "completion_rate": 1.0, "is_replay": True},
        {"reel_id": "reel_dev_lifestyle", "interaction_type": "like", "watch_duration": 35.0, "completion_rate": 1.0, "is_replay": False},
        {"reel_id": "reel_interview_joke", "interaction_type": "watch", "watch_duration": 40.0, "completion_rate": 0.95, "is_replay": False},
        {"reel_id": "reel_laptop_review", "interaction_type": "save", "watch_duration": 58.0, "completion_rate": 1.0, "is_replay": False},
    ]

    result = pipeline.run(trap1_interactions, SEED_REELS)
    inferred_profile = result["inferred_profile"]
    best_next = result["best_next_reel"]

    # Assertions
    assert "Software Engineering" in inferred_profile or "Programming" in inferred_profile
    assert best_next is not None
    assert best_next["recommended_reel"]["reel_id"] == "reel_target_debugging"
    assert best_next["recommended_reel"]["category"] == "Software Engineering"
    assert best_next["overall_score"] >= 0.75
    assert result["confidence"] == "High"

def test_ai_hype_trap_suppression():
    """
    Test 2: AI Hype Trap
    Student interacts with AI topics. Clickbait reel with low educational value and high hype risk should be penalized.
    """
    pipeline = RecommendationPipeline()
    detector = HypeDetector()

    hype_reel = next(r for r in SEED_REELS if r["reel_id"] == "reel_ai_hype_trap")
    hype_risk = detector.calculate_hype_risk(hype_reel)
    assert hype_risk >= 0.85

    ai_interactions = [
        {"reel_id": "reel_target_ai_transformers", "interaction_type": "like", "watch_duration": 72.0, "completion_rate": 1.0, "is_replay": True}
    ]
    result = pipeline.run(ai_interactions, SEED_REELS)
    best_next = result["best_next_reel"]
    
    assert best_next["recommended_reel"]["reel_id"] != "reel_ai_hype_trap"
    assert best_next["recommended_reel"]["educational_value"] > 0.80

def test_mixed_interest_preservation():
    """
    Test 3: Mixed Interest Distribution
    Student interacts with Gaming, Python/Java, and Cybersecurity. System retains balanced multi-domain profile.
    """
    pipeline = RecommendationPipeline()
    mixed_interactions = [
        {"reel_id": "reel_gaming_setup", "interaction_type": "watch", "watch_duration": 15.0, "completion_rate": 0.50, "is_replay": False},
        {"reel_id": "reel_java_meme", "interaction_type": "like", "watch_duration": 25.0, "completion_rate": 1.0, "is_replay": False},
        {"reel_id": "reel_target_sql_security", "interaction_type": "save", "watch_duration": 54.0, "completion_rate": 1.0, "is_replay": False},
    ]

    result = pipeline.run(mixed_interactions, SEED_REELS)
    profile = result["inferred_profile"]

    assert len(profile) >= 2
    assert "Cybersecurity" in profile or "Software Engineering" in profile

def test_weak_evidence_calibration():
    """
    Test 4: Weak Evidence Calibration
    A single short interaction should produce 'Low' confidence and avoid permanent profile solidification.
    """
    pipeline = RecommendationPipeline()
    weak_interactions = [
        {"reel_id": "reel_gaming_setup", "interaction_type": "watch", "watch_duration": 4.0, "completion_rate": 0.15, "is_replay": False}
    ]

    result = pipeline.run(weak_interactions, SEED_REELS)
    assert result["confidence"] == "Low"

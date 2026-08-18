from typing import Dict, Any, Tuple
from backend.app.core.config import ScoringWeights, settings
from backend.app.schemas.schemas import ComponentScores

class RecommendationScorer:
    """Executes multi-criteria decision scoring with transparent component breakdown."""

    def __init__(self, weights: ScoringWeights = None):
        self.weights = weights or settings.scoring_weights

    def compute_scores(
        self,
        candidate_reel: Dict[str, Any],
        user_inferred_profile: Dict[str, float],
        semantic_relevance: float,
        engagement_pred: float,
        educational_val: float,
        feedback_signal: float,
        hype_risk: float
    ) -> Tuple[float, ComponentScores]:
        # 1. Interest Match (25%): Strength of candidate's category/topics in inferred profile
        category = candidate_reel.get("category", "")
        interest_match = user_inferred_profile.get(category, 0.50)
        
        # Check topic overlaps if direct category isn't in profile or if topics have higher affinity
        for topic in candidate_reel.get("topics", []):
            for prof_k, prof_v in user_inferred_profile.items():
                if topic.lower() in prof_k.lower() or prof_k.lower() in topic.lower():
                    interest_match = max(interest_match, prof_v)

        # 2. Content Quality (10%)
        creator = candidate_reel.get("creator_type", "")
        if creator in ["Senior Engineer", "Staff Architect", "Tech Educator"]:
            content_quality = 0.95
        elif creator == "Engineer":
            content_quality = 0.85
        else:
            content_quality = 0.65

        # 3. Career / Technology Relevance (5%)
        career_relevance = 0.95 if candidate_reel.get("is_technology", True) else 0.10

        # Raw weighted sum as specified in Section 10 & 16
        w = self.weights
        raw_score = (
            w.interest_match * interest_match +
            w.semantic_relevance * semantic_relevance +
            w.engagement_prediction * engagement_pred +
            w.educational_value * educational_val +
            w.content_quality * content_quality +
            w.feedback_signal * feedback_signal +
            w.career_relevance * career_relevance
        )

        # Subtract hype risk penalty
        hype_penalty = w.hype_penalty_factor * hype_risk
        final_score = max(0.0, min(1.0, raw_score - hype_penalty))

        component_scores = ComponentScores(
            interest_match=round(interest_match, 3),
            semantic_relevance=round(semantic_relevance, 3),
            engagement_prediction=round(engagement_pred, 3),
            educational_value=round(educational_val, 3),
            content_quality=round(content_quality, 3),
            feedback_signal=round(feedback_signal, 3),
            career_relevance=round(career_relevance, 3),
            hype_penalty=round(hype_penalty, 3),
            final_score=round(final_score, 3)
        )

        return round(final_score, 3), component_scores

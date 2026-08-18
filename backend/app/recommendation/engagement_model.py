from typing import Dict, Any

class EngagementPredictor:
    """Predicts user engagement probability based on duration preference, historical engagement, and content type."""

    def predict_engagement(self, candidate_reel: Dict[str, Any], user_features: Dict[str, float]) -> float:
        # Baseline probability from reel quality & creator
        base = 0.50

        # Duration affinity: short-form learners typically prefer 30s-75s
        duration = candidate_reel.get("duration", 45)
        if 30 <= duration <= 90:
            base += 0.20
        elif duration > 120:
            base -= 0.10

        # User positive ratio boost
        user_pos_ratio = user_features.get("positive_ratio", 0.5)
        base += (user_pos_ratio - 0.5) * 0.3

        # High completion rate tendency
        avg_comp = user_features.get("avg_completion_rate", 0.5)
        if avg_comp > 0.70:
            base += 0.15

        # Creator type credibility
        creator = candidate_reel.get("creator_type", "")
        if creator in ["Senior Engineer", "Staff Architect", "Tech Educator"]:
            base += 0.10

        return round(min(1.0, max(0.10, base)), 3)

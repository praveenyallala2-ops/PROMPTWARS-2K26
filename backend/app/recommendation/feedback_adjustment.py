from typing import Dict, Any

class FeedbackAdjustmentEngine:
    """Modifies user interest vectors and candidate reranking signals based on explicit feedback."""

    FEEDBACK_DELTAS = {
        "like": 0.15,
        "save": 0.25,
        "replay": 0.15,
        "watch": 0.05,
        "dislike": -0.30,
        "not_interested": -0.45,
        "skip": -0.20,
    }

    def adjust_interest_profile(
        self,
        current_profile: Dict[str, float],
        reel_data: Dict[str, Any],
        feedback_type: str
    ) -> Dict[str, float]:
        delta = self.FEEDBACK_DELTAS.get(feedback_type.lower(), 0.0)
        updated = dict(current_profile)

        category = reel_data.get("category")
        if category:
            current_val = updated.get(category, 0.50)
            new_val = min(0.99, max(0.01, current_val + delta))
            updated[category] = round(new_val, 2)

        for topic in reel_data.get("topics", []):
            if topic in updated:
                updated[topic] = round(min(0.99, max(0.01, updated[topic] + (delta * 0.5))), 2)

        # Re-sort descending
        return dict(sorted(updated.items(), key=lambda x: x[1], reverse=True))

    def calculate_feedback_signal(
        self, candidate_reel: Dict[str, Any], recent_feedback: Dict[str, str]
    ) -> float:
        """Calculates candidate-specific feedback affinity from prior interaction tags."""
        category = candidate_reel.get("category", "")
        # If user disliked a reel in this category recently
        negative_types = ["dislike", "not_interested"]
        for reel_id, fb_type in recent_feedback.items():
            if fb_type in negative_types and category.lower() in reel_id.lower():
                return 0.20
            elif fb_type in ["like", "save"] and category.lower() in reel_id.lower():
                return 0.95

        return 0.85

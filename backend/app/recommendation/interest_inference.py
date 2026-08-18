from typing import List, Dict, Any, Tuple
from collections import defaultdict
from backend.app.recommendation.content_analyzer import ContentAnalyzer, TAXONOMY_MAP

INTERACTION_WEIGHTS = {
    "save": 0.35,
    "like": 0.25,
    "replay": 0.25,
    "watch": 0.15,
    "details": 0.10,
    "skip": -0.30,
    "dislike": -0.40,
    "not_interested": -0.50,
}

class InterestInferenceEngine:
    """Infers broader user interests from multi-signal interaction streams and builds abstraction graphs."""

    def __init__(self):
        self.analyzer = ContentAnalyzer()

    def calculate_interaction_strength(self, interaction: Dict[str, Any]) -> float:
        itype = interaction.get("interaction_type", "watch").lower()
        base_weight = INTERACTION_WEIGHTS.get(itype, 0.1)

        # Modulate watch weight by duration and completion rate
        if itype == "watch":
            completion = interaction.get("completion_rate", 0.5)
            duration = interaction.get("watch_duration", 10.0)
            if completion >= 0.85:
                base_weight += 0.15
            elif completion <= 0.20 and duration < 5:
                # Treated as immediate skip
                base_weight = INTERACTION_WEIGHTS["skip"]
            elif completion >= 0.50:
                base_weight += 0.05

        if interaction.get("is_replay", False):
            base_weight += 0.20

        return base_weight

    def infer_profile_from_interactions(
        self, interactions: List[Dict[str, Any]], reels_map: Dict[str, Dict[str, Any]]
    ) -> Tuple[Dict[str, float], str, List[Dict[str, Any]]]:
        """
        Translates a sequence of user interactions into a normalized interest profile,
        confidence rating, and explainable abstraction trail.
        """
        if not interactions:
            return {}, "Low", []

        raw_scores = defaultdict(float)
        domain_counts = defaultdict(int)
        abstraction_trail = []
        positive_interaction_count = 0
        total_weight_sum = 0.0

        for interaction in interactions:
            reel_id = interaction.get("reel_id")
            reel_data = reels_map.get(reel_id)
            if not reel_data:
                continue

            strength = self.calculate_interaction_strength(interaction)
            total_weight_sum += abs(strength)
            if strength > 0:
                positive_interaction_count += 1

            analysis = self.analyzer.analyze_reel(reel_data)
            inferred_domains = analysis["inferred_domains"]
            surface_topics = analysis["surface_topics"]

            trail_entry = {
                "surface_reel": reel_data.get("title", "Untitled Reel"),
                "surface_topics": surface_topics,
                "inferred_domains": inferred_domains,
                "interaction_type": interaction.get("interaction_type"),
                "strength": round(strength, 2),
            }
            abstraction_trail.append(trail_entry)

            # Distribute strength to inferred broader domains
            for domain in inferred_domains:
                raw_scores[domain] += strength
                if strength > 0:
                    domain_counts[domain] += 1

        # Normalize scores to 0.0 - 1.0 range
        profile = {}
        if raw_scores:
            max_val = max(max(raw_scores.values()), 1.0)
            for domain, score in raw_scores.items():
                if score > 0:
                    # Apply smooth sigmoid-like compression
                    normalized = min(0.98, max(0.10, score / max_val))
                    # Reward consistency across multiple reels
                    if domain_counts[domain] >= 2:
                        normalized = min(0.98, normalized * 1.15)
                    profile[domain] = round(normalized, 2)

        # Sort profile by strength
        sorted_profile = dict(sorted(profile.items(), key=lambda x: x[1], reverse=True))

        # Confidence Calibration (Section 20 & 38)
        # High: Multiple reels and strong consistent signals
        # Medium: Some evidence but mixed or moderate count
        # Low: Very limited or conflicting evidence / single short interaction
        if positive_interaction_count >= 3 and len(sorted_profile) > 0 and list(sorted_profile.values())[0] >= 0.70:
            confidence = "High"
        elif positive_interaction_count >= 2:
            confidence = "Medium"
        else:
            confidence = "Low"

        return sorted_profile, confidence, abstraction_trail

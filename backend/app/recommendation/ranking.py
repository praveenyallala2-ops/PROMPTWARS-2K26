from typing import List, Dict, Any, Tuple
from backend.app.schemas.schemas import ComponentScores

class CandidateRanker:
    """Ranks scored candidate items and separates the Best Next Reel from secondary alternatives."""

    def rank_candidates(
        self, scored_items: List[Tuple[Dict[str, Any], float, ComponentScores]], top_k: int = 5
    ) -> Tuple[Dict[str, Any], List[Dict[str, Any]]]:
        if not scored_items:
            return None, []

        # Sort descending by final score
        sorted_items = sorted(scored_items, key=lambda x: x[1], reverse=True)

        best_item, best_score, best_comps = sorted_items[0]
        best_candidate = {
            "reel": best_item,
            "overall_score": best_score,
            "component_scores": best_comps
        }

        alternatives = []
        for item, score, comps in sorted_items[1:top_k]:
            alternatives.append({
                "reel": item,
                "overall_score": score,
                "component_scores": comps
            })

        return best_candidate, alternatives

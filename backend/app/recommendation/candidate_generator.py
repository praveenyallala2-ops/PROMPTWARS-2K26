from typing import List, Dict, Any, Set

class CandidateGenerator:
    """Generates candidate pools with mandatory technology filtering and exclusion of already-watched/skipped content."""

    def filter_and_generate_candidates(
        self,
        all_reels: List[Dict[str, Any]],
        watched_reel_ids: Set[str],
        inferred_interests: Dict[str, float],
        min_educational_threshold: float = 0.30
    ) -> List[Dict[str, Any]]:
        candidates = []

        for reel in all_reels:
            # 1. Technology constraint (Section 12: final recommendations must be technology-related)
            if not reel.get("is_technology", True):
                continue

            # 2. Exclude currently watched reels unless replay / feedback explicitly requests
            if reel.get("id") in watched_reel_ids or reel.get("reel_id") in watched_reel_ids:
                continue

            # 3. Minimum baseline educational filter
            if reel.get("educational_value", 0.0) < min_educational_threshold:
                continue

            candidates.append(reel)

        # If pool is empty because of over-filtering, fallback to general tech catalog
        if not candidates:
            candidates = [r for r in all_reels if r.get("is_technology", True)]

        return candidates

from typing import Dict, List, Any
import math
from datetime import datetime

class FeatureEngineering:
    """Extracts and normalizes feature vectors from user history and candidate reels."""

    def extract_user_features(self, interactions: List[Dict[str, Any]]) -> Dict[str, float]:
        if not interactions:
            return {
                "total_watch_time": 0.0,
                "avg_completion_rate": 0.0,
                "positive_ratio": 0.0,
                "replay_rate": 0.0,
                "interaction_velocity": 0.0
            }

        total_duration = sum(i.get("watch_duration", 0.0) for i in interactions)
        completions = [i.get("completion_rate", 0.0) for i in interactions]
        avg_completion = sum(completions) / len(completions) if completions else 0.0
        
        positives = [i for i in interactions if i.get("interaction_type") in ["like", "save", "replay"] or i.get("completion_rate", 0) > 0.8]
        positive_ratio = len(positives) / len(interactions) if interactions else 0.0
        
        replays = [i for i in interactions if i.get("is_replay", False)]
        replay_rate = len(replays) / len(interactions) if interactions else 0.0

        return {
            "total_watch_time": total_duration,
            "avg_completion_rate": avg_completion,
            "positive_ratio": positive_ratio,
            "replay_rate": replay_rate,
            "interaction_velocity": len(interactions) / max(1.0, math.sqrt(total_duration + 1.0))
        }

    def extract_reel_features(self, reel_data: Dict[str, Any]) -> Dict[str, float]:
        meta = reel_data.get("engagement_metadata", {})
        likes = meta.get("likes", 1000)
        views = meta.get("views", 10000)
        baseline_rate = (likes / max(views, 1)) if views > 0 else 0.1

        return {
            "duration": float(reel_data.get("duration", 45)),
            "educational_value": float(reel_data.get("educational_value", 0.5)),
            "hype_risk": float(reel_data.get("hype_risk", 0.0)),
            "baseline_engagement": min(1.0, baseline_rate * 5.0),
            "is_technology": 1.0 if reel_data.get("is_technology", True) else 0.0,
        }

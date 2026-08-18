from typing import List, Dict, Any, Tuple, Optional
from datetime import datetime

from backend.app.recommendation.content_analyzer import ContentAnalyzer
from backend.app.recommendation.interest_inference import InterestInferenceEngine
from backend.app.recommendation.feature_engineering import FeatureEngineering
from backend.app.recommendation.candidate_generator import CandidateGenerator
from backend.app.recommendation.semantic_matcher import SemanticMatcher
from backend.app.recommendation.engagement_model import EngagementPredictor
from backend.app.recommendation.educational_value import EducationalValueScorer
from backend.app.recommendation.hype_detector import HypeDetector
from backend.app.recommendation.scoring import RecommendationScorer
from backend.app.recommendation.ranking import CandidateRanker
from backend.app.recommendation.feedback_adjustment import FeedbackAdjustmentEngine
from backend.app.recommendation.explanation import ExplanationGenerator
from backend.app.core.config import ScoringWeights, settings

class RecommendationPipeline:
    """Orchestrates the complete 8-stage Recommendation & Explainability Pipeline."""

    def __init__(self, weights: Optional[ScoringWeights] = None):
        self.analyzer = ContentAnalyzer()
        self.interest_engine = InterestInferenceEngine()
        self.feature_eng = FeatureEngineering()
        self.candidate_gen = CandidateGenerator()
        self.semantic_matcher = SemanticMatcher()
        self.engagement_model = EngagementPredictor()
        self.edu_scorer = EducationalValueScorer()
        self.hype_detector = HypeDetector()
        self.scorer = RecommendationScorer(weights or settings.scoring_weights)
        self.ranker = CandidateRanker()
        self.feedback_engine = FeedbackAdjustmentEngine()
        self.explanation_gen = ExplanationGenerator()

    def run(
        self,
        user_interactions: List[Dict[str, Any]],
        all_reels: List[Dict[str, Any]],
        recent_feedback: Optional[Dict[str, str]] = None,
        top_k_alternatives: int = 4
    ) -> Dict[str, Any]:
        reels_map = {r.get("id", r.get("reel_id")): r for r in all_reels}
        for r in all_reels:
            if "reel_id" in r:
                reels_map[r["reel_id"]] = r

        # Stage 1 & 2: Multi-signal Interest Inference & Abstraction Trail
        inferred_profile, confidence, abstraction_trail = self.interest_engine.infer_profile_from_interactions(
            user_interactions, reels_map
        )

        # Stage 3: Extract User Features
        user_features = self.feature_eng.extract_user_features(user_interactions)
        watched_ids = {i.get("reel_id") for i in user_interactions}

        # Stage 4: Technology Filtering & Candidate Generation
        candidate_pool = self.candidate_gen.filter_and_generate_candidates(
            all_reels=all_reels,
            watched_reel_ids=watched_ids,
            inferred_interests=inferred_profile
        )

        # Determine primary domain
        primary_domain = list(inferred_profile.keys())[0] if inferred_profile else "Software Engineering"

        # Stage 5, 6, 7: Semantic Matching, Hype Detection & Scoring
        scored_candidates = []
        for candidate in candidate_pool:
            sem_relevance = self.semantic_matcher.calculate_semantic_relevance(candidate, inferred_profile)
            eng_pred = self.engagement_model.predict_engagement(candidate, user_features)
            edu_val = self.edu_scorer.score_educational_value(candidate)
            hype_risk = self.hype_detector.calculate_hype_risk(candidate)
            feedback_sig = self.feedback_engine.calculate_feedback_signal(candidate, recent_feedback or {})

            final_score, comp_scores = self.scorer.compute_scores(
                candidate_reel=candidate,
                user_inferred_profile=inferred_profile,
                semantic_relevance=sem_relevance,
                engagement_pred=eng_pred,
                educational_val=edu_val,
                feedback_signal=feedback_sig,
                hype_risk=hype_risk
            )

            scored_candidates.append((candidate, final_score, comp_scores))

        # Stage 8: Ranking & Best Selection
        best_cand, alt_cands = self.ranker.rank_candidates(scored_candidates, top_k=top_k_alternatives + 1)

        result = {
            "inferred_profile": inferred_profile,
            "confidence": confidence,
            "abstraction_trail": abstraction_trail,
            "best_next_reel": None,
            "alternatives": []
        }

        if best_cand:
            best_reel = best_cand["reel"]
            why_text = self.explanation_gen.generate_explanation(
                recommended_reel=best_reel,
                inferred_profile=inferred_profile,
                interaction_history=abstraction_trail,
                primary_domain=primary_domain
            )

            result["best_next_reel"] = {
                "id": f"rec_{best_reel.get('reel_id')}",
                "recommended_reel": best_reel,
                "trigger_context": f"Inferred {primary_domain} ({inferred_profile.get(primary_domain, 0.9):.0%}) from {len(user_interactions)} interactions",
                "primary_interest_detected": primary_domain,
                "why_explanation": why_text,
                "difficulty": best_reel.get("difficulty", "Intermediate"),
                "confidence": confidence,
                "overall_score": best_cand["overall_score"],
                "component_scores": best_cand["component_scores"],
                "generated_at": datetime.utcnow().isoformat()
            }

            for alt in alt_cands:
                alt_reel = alt["reel"]
                alt_why = self.explanation_gen.generate_explanation(
                    recommended_reel=alt_reel,
                    inferred_profile=inferred_profile,
                    interaction_history=abstraction_trail,
                    primary_domain=alt_reel.get("category", primary_domain)
                )
                result["alternatives"].append({
                    "id": f"rec_{alt_reel.get('reel_id')}",
                    "recommended_reel": alt_reel,
                    "trigger_context": f"Matched with {alt_reel.get('category')}",
                    "primary_interest_detected": alt_reel.get("category", primary_domain),
                    "why_explanation": alt_why,
                    "difficulty": alt_reel.get("difficulty", "Intermediate"),
                    "confidence": confidence,
                    "overall_score": alt["overall_score"],
                    "component_scores": alt["component_scores"],
                    "generated_at": datetime.utcnow().isoformat()
                })

        return result

import math
from typing import Dict, List, Any
from collections import Counter

class SemanticMatcher:
    """Computes semantic similarity across conceptual representations using TF-IDF and domain embedding vectors."""

    def __init__(self):
        # Dense domain embedding centroids for technology disciplines
        self.domain_anchors = {
            "Software Engineering": {"code": 0.8, "bug": 0.7, "system": 0.9, "architecture": 0.85, "debug": 0.9, "engineering": 0.95, "scale": 0.8},
            "Programming": {"code": 0.95, "syntax": 0.8, "function": 0.85, "variable": 0.8, "algorithm": 0.75, "developer": 0.7},
            "Developer Career": {"interview": 0.9, "salary": 0.6, "career": 0.95, "lifestyle": 0.75, "job": 0.8, "hiring": 0.85},
            "DSA": {"algorithm": 0.95, "tree": 0.9, "graph": 0.9, "complexity": 0.85, "leetcode": 0.9, "binary": 0.85},
            "Artificial Intelligence": {"ai": 0.95, "neural": 0.9, "transformer": 0.95, "model": 0.85, "learning": 0.8, "math": 0.75},
            "Hardware": {"chip": 0.9, "cpu": 0.95, "arm": 0.85, "hardware": 0.95, "transistor": 0.8, "architecture": 0.75},
            "Cybersecurity": {"security": 0.95, "vulnerability": 0.9, "injection": 0.9, "defense": 0.85, "crypto": 0.8},
            "DevOps": {"docker": 0.9, "kubernetes": 0.9, "production": 0.85, "ci/cd": 0.9, "infrastructure": 0.85},
        }

    def _tokenize(self, text: str) -> List[str]:
        import re
        tokens = re.findall(r'\b[a-z0-9+#/.-]{2,}\b', text.lower())
        return tokens

    def compute_cosine_similarity(self, text1: str, text2: str) -> float:
        tokens1 = self._tokenize(text1)
        tokens2 = self._tokenize(text2)
        if not tokens1 or not tokens2:
            return 0.0

        vec1 = Counter(tokens1)
        vec2 = Counter(tokens2)

        intersection = set(vec1.keys()) & set(vec2.keys())
        numerator = sum([vec1[x] * vec2[x] for x in intersection])

        sum1 = sum([vec1[x]**2 for x in vec1.keys()])
        sum2 = sum([vec2[x]**2 for x in vec2.keys()])
        denominator = math.sqrt(sum1) * math.sqrt(sum2)

        if not denominator:
            return 0.0
        return float(numerator) / denominator

    def calculate_semantic_relevance(self, candidate_reel: Dict[str, Any], user_inferred_profile: Dict[str, float]) -> float:
        if not user_inferred_profile:
            return 0.50

        cand_text = f"{candidate_reel.get('title', '')} {candidate_reel.get('description', '')} {' '.join(candidate_reel.get('topics', []))} {candidate_reel.get('category', '')}"
        
        relevance_score = 0.0
        total_weight = 0.0

        for domain, strength in user_inferred_profile.items():
            domain_score = 0.0
            # Direct category alignment
            if domain.lower() in candidate_reel.get('category', '').lower() or candidate_reel.get('category', '').lower() in domain.lower():
                domain_score = 0.90
            elif any(domain.lower() in t.lower() for t in candidate_reel.get('topics', [])):
                domain_score = 0.80
            else:
                # Textual semantic overlap
                sim = self.compute_cosine_similarity(cand_text, domain)
                domain_score = min(0.95, sim * 2.5)

            relevance_score += domain_score * strength
            total_weight += strength

        if total_weight > 0:
            final_relevance = min(1.0, max(0.05, relevance_score / total_weight))
        else:
            final_relevance = 0.40

        return round(final_relevance, 3)

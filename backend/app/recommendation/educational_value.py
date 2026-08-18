from typing import Dict, Any

class EducationalValueScorer:
    """Estimates pedagogical value and technical depth of candidate content."""

    HIGH_VALUE_INDICATORS = [
        "explained", "from scratch", "architecture", "internals",
        "how it works", "real life", "debugging", "system design",
        "proof", "math", "in-depth", "security", "step by step"
    ]

    LOW_VALUE_INDICATORS = [
        "secret", "millionaire", "fastest way", "make 10k",
        "don't learn coding", "get rich", "magic"
    ]

    def score_educational_value(self, reel_data: Dict[str, Any]) -> float:
        # Base score from curated metadata
        base_val = reel_data.get("educational_value", 0.50)

        combined_text = f"{reel_data.get('title', '')} {reel_data.get('caption', '')} {reel_data.get('transcript', '')} {reel_data.get('description', '')}".lower()

        # Boost for engineering depth keywords
        for indicator in self.HIGH_VALUE_INDICATORS:
            if indicator in combined_text:
                base_val += 0.04

        # Penalty for superficial phrases
        for indicator in self.LOW_VALUE_INDICATORS:
            if indicator in combined_text:
                base_val -= 0.15

        # Difficulty bonus: Intermediate and Advanced topics represent richer learning
        diff = reel_data.get("difficulty", "Beginner")
        if diff == "Intermediate":
            base_val += 0.05
        elif diff == "Advanced":
            base_val += 0.08

        return round(min(1.0, max(0.05, base_val)), 3)

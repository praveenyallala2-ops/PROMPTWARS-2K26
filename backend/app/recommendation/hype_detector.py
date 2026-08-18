import re
from typing import Dict, Any, List

class HypeDetector:
    """Detects exaggerated, clickbait, and fear-mongering patterns to calculate a Hype Risk Score."""

    HYPE_PATTERNS = [
        r'\bguaranteed job\b',
        r'\bmake you (a )?millionaire\b',
        r'\bget rich\b',
        r'\bone skill will make you\b',
        r'\b100k salary in \d+ (days|weeks|months)\b',
        r'\b\d+ ai tools that will\b',
        r'\bcoding is dead\b',
        r'\bsoftware engineering is over\b',
        r'\byou must learn this now\b',
        r'\bsecret roadmap\b',
        r'\bno effort\b',
        r'\bpassive income\b',
        r'\bguaranteed\b',
    ]

    def calculate_hype_risk(self, reel_data: Dict[str, Any]) -> float:
        # Start with designated baseline if provided
        base_hype = reel_data.get("hype_risk", 0.0)

        combined_text = f"{reel_data.get('title', '')} {reel_data.get('caption', '')} {reel_data.get('transcript', '')}".lower()

        detected_patterns = []
        for pattern in self.HYPE_PATTERNS:
            if re.search(pattern, combined_text):
                detected_patterns.append(pattern)

        # Increment risk per detected hype trigger
        pattern_risk = len(detected_patterns) * 0.35
        total_risk = max(base_hype, pattern_risk)

        # All-caps title penalty
        title = reel_data.get("title", "")
        if title and sum(1 for c in title if c.isupper()) / len(title) > 0.40:
            total_risk += 0.15

        return round(min(1.0, max(0.0, total_risk)), 3)

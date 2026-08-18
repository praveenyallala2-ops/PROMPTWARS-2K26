import re
from typing import Dict, List, Any

# Conceptual domain taxonomy mapping surface tokens/concepts to higher-order domains
TAXONOMY_MAP = {
    # Software Engineering & Programming
    "java": ["Software Engineering", "Programming", "OOP", "Enterprise Systems"],
    "python": ["Software Engineering", "Programming", "Data Science", "Scripting"],
    "c++": ["Software Engineering", "Systems Programming", "Memory Management", "Performance"],
    "bug": ["Software Engineering", "Debugging", "Engineering Culture", "SRE", "DevOps"],
    "production": ["Software Engineering", "System Design", "DevOps", "Reliability"],
    "interview": ["Developer Career", "Algorithms", "DSA", "Problem Solving"],
    "leetcode": ["Algorithms", "DSA", "Problem Solving", "Software Engineering"],
    "binary tree": ["DSA", "Computer Science", "Algorithms", "Software Engineering"],
    "debugging": ["Software Engineering", "Problem Solving", "DevOps", "Developer Lifestyle"],
    "lifestyle": ["Developer Career", "Engineering Culture", "Tech Industry"],
    "code": ["Programming", "Software Engineering"],
    "git": ["Software Engineering", "DevOps", "Collaboration"],
    "sql": ["Databases", "Backend Development", "Data Engineering"],
    "database": ["Databases", "System Design", "Backend Development"],
    
    # Systems & Hardware
    "laptop": ["Hardware", "Computing", "Technology", "Consumer Tech"],
    "m3": ["Hardware", "Computer Architecture", "Semiconductors", "Computing"],
    "snapdragon": ["Hardware", "Computer Architecture", "Mobile SoC", "Computing"],
    "cpu": ["Hardware", "Computer Architecture", "Computing"],
    "architecture": ["System Design", "Computer Architecture", "Software Engineering"],
    
    # AI & Machine Learning
    "ai": ["Artificial Intelligence", "Machine Learning", "Deep Learning"],
    "llm": ["Artificial Intelligence", "Natural Language Processing", "Machine Learning"],
    "transformer": ["Artificial Intelligence", "Deep Learning", "Machine Learning"],
    "pytorch": ["Machine Learning", "Deep Learning", "Artificial Intelligence", "Programming"],
    "neural network": ["Artificial Intelligence", "Deep Learning", "Machine Learning"],
    
    # Security
    "security": ["Cybersecurity", "Information Security", "Defensive Security"],
    "injection": ["Cybersecurity", "Web Development", "Software Engineering"],
    "vulnerability": ["Cybersecurity", "Systems Engineering"],
    
    # Cloud & DevOps
    "cloud": ["Cloud Computing", "Infrastructure", "DevOps"],
    "docker": ["DevOps", "Cloud Computing", "Software Engineering"],
    "kubernetes": ["DevOps", "Cloud Computing", "System Design"],
}

class ContentAnalyzer:
    """Extracts surface concepts, intents, and taxonomy connections from Reel metadata."""

    def analyze_reel(self, reel_data: Dict[str, Any]) -> Dict[str, Any]:
        title = reel_data.get("title", "").lower()
        caption = reel_data.get("caption", "").lower()
        transcript = reel_data.get("transcript", "").lower()
        description = reel_data.get("description", "").lower()
        category = reel_data.get("category", "")
        existing_topics = [t.lower() for t in reel_data.get("topics", [])]

        combined_text = f"{title} {caption} {transcript} {description} {' '.join(existing_topics)}"
        
        # 1. Extract surface topics
        surface_topics = list(set(existing_topics))
        for key in TAXONOMY_MAP.keys():
            if re.search(r'\b' + re.escape(key) + r'\b', combined_text):
                if key not in surface_topics:
                    surface_topics.append(key)

        # 2. Infer technology domains via taxonomy expansion
        inferred_domains = set()
        if reel_data.get("is_technology", False) and category:
            inferred_domains.add(category)

        for topic in surface_topics:
            for key, domains in TAXONOMY_MAP.items():
                if key in topic:
                    for d in domains:
                        inferred_domains.add(d)

        # 3. Classify intent
        intent = "Educational"
        if any(w in combined_text for w in ["meme", "pov", "joke", "funny", "relatable"]):
            intent = "Entertainment / Humor"
        elif any(w in combined_text for w in ["vs", "review", "comparison", "teardown"]):
            intent = "Product / Architecture Analysis"
        elif any(w in combined_text for w in ["explained", "deep dive", "tutorial", "how to", "from scratch"]):
            intent = "Deep Technical Education"
        elif any(w in combined_text for w in ["millionaire", "rich", "guaranteed job", "secret"]):
            intent = "Hype / Clickbait"

        return {
            "surface_topics": surface_topics,
            "inferred_domains": list(inferred_domains),
            "intent": intent,
            "category": category,
            "difficulty": reel_data.get("difficulty", "Beginner"),
            "educational_value": reel_data.get("educational_value", 0.5),
            "hype_risk": reel_data.get("hype_risk", 0.0),
            "is_technology": reel_data.get("is_technology", True),
        }

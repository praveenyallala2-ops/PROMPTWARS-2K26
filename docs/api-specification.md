# API Specification

Base URL: `/api/v1`

## 1. Authentication & Session
- `POST /auth/session`
  - Body: `{"email": "student@university.edu"}`
  - Response: `{"user": {"id": "...", "email": "...", "created_at": "..."}, "token": "session_token_..."}`
- `GET /auth/me`
  - Headers: `Authorization: Bearer <token>`
  - Response: `{"user": {...}, "stats": {"total_watched": 4, "saved_count": 2}}`

## 2. Reels Catalog & Interaction
- `GET /reels`
  - Query params: `category`, `difficulty`, `is_tech`, `limit`, `offset`
  - Response: `{"items": [ReelSchema, ...], "total": 12}`
- `GET /reels/{reel_id}`
  - Response: `ReelDetailSchema`
- `POST /interactions`
  - Body:
    ```json
    {
      "reel_id": "reel_01",
      "interaction_type": "watch",
      "watch_duration": 42.5,
      "completion_rate": 0.95,
      "is_replay": false
    }
    ```
  - Response: `{"status": "recorded", "inferred_profile_updated": true}`
- `GET /interactions/history`
  - Response: `{"interactions": [...]}`

## 3. Inferred Interests
- `GET /interests/profile`
  - Response:
    ```json
    {
      "profile": {
        "software_engineering": 0.91,
        "programming": 0.86,
        "artificial_intelligence": 0.63,
        "hardware": 0.57,
        "cybersecurity": 0.22
      },
      "confidence": "High",
      "abstraction_trail": [
        {
          "surface_reel": "POV: Production bug at 2 AM",
          "extracted_topics": ["bug", "debugging", "stress"],
          "inferred_domains": ["Software Engineering", "System Design", "DevOps"]
        }
      ]
    }
    ```

## 4. Recommendations
- `POST /recommendations/generate`
  - Response:
    ```json
    {
      "best_next_reel": {
        "id": "rec_123",
        "reel": {
          "id": "reel_06",
          "title": "How Software Engineers Actually Debug Production Systems",
          "category": "Software Engineering",
          "difficulty": "Intermediate"
        },
        "overall_score": 0.94,
        "confidence": "High",
        "primary_interest": "Software Engineering",
        "why_explanation": "You interacted with several programming and developer-career Reels. Rather than recommending another Java meme, we inferred a broader interest in software engineering and selected content that develops that interest.",
        "component_scores": {
          "interest_match": 0.95,
          "semantic_relevance": 0.92,
          "engagement_prediction": 0.88,
          "educational_value": 0.94,
          "content_quality": 0.90,
          "feedback_signal": 0.85,
          "career_relevance": 0.92,
          "hype_penalty": 0.02
        }
      },
      "alternatives": [...]
    }
    ```
- `POST /recommendations/{id}/feedback`
  - Body: `{"feedback_type": "like" | "dislike" | "save" | "skip" | "not_interested"}`
  - Response: `{"status": "applied", "recalculated_profile": true}`

## 5. Admin & Benchmarks
- `GET /admin/analytics`
  - Returns: telemetry metrics, category distributions, hype filter stats.
- `GET /admin/config` & `POST /admin/config`
  - View / dynamically adjust scoring weights ($w_1 \dots w_7$) and hype risk factor ($\gamma$).
- `POST /admin/benchmarks/run`
  - Executes benchmark test cases (Surface Topic Trap, AI Hype Trap, Mixed Interest, Weak Evidence) and returns test assertions report.

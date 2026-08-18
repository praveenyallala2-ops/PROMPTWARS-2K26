# Data Model Specification

## 1. Relational Entities
The system defines 10 core tables managed via SQLAlchemy ORM:

### 1. `users`
- `id` (VARCHAR 36, PK): UUID
- `email` (VARCHAR 255, UNIQUE, Indexed): User email identifier
- `display_name` (VARCHAR 100): Derived or user-selected name
- `created_at` (DATETIME): Timestamp of initial session
- `last_active_at` (DATETIME): Timestamp of last activity

### 2. `reels`
- `id` (VARCHAR 36, PK): Reel UUID
- `reel_id` (VARCHAR 50, UNIQUE, Indexed): Human-readable handle (e.g. `reel_java_meme_01`)
- `title` (VARCHAR 255): Reel title
- `caption` (TEXT): Social media caption
- `transcript` (TEXT): Full spoken/written transcript
- `description` (TEXT): Conceptual description
- `category` (VARCHAR 100): Main category (e.g. Software Engineering, AI, Hardware, Gaming)
- `topics` (JSON): List of surface & conceptual topics
- `skills` (JSON): Technical skills demonstrated/discussed
- `difficulty` (VARCHAR 50): Beginner, Intermediate, Advanced
- `educational_value` (FLOAT): 0.0 - 1.0 score
- `hype_risk` (FLOAT): 0.0 - 1.0 hype/clickbait risk score
- `duration` (INT): Video length in seconds
- `creator_type` (VARCHAR 100): Engineer, Educator, Meme Creator, Influencer
- `video_url` (VARCHAR 500): Video source/stream URL
- `thumbnail_url` (VARCHAR 500): Cover image URL
- `engagement_metadata` (JSON): Global baseline likes, views, shares
- `is_technology` (BOOLEAN): Flag for technology category filter
- `created_at` (DATETIME): Creation timestamp

### 3. `user_interactions`
- `id` (VARCHAR 36, PK): UUID
- `user_id` (VARCHAR 36, FK -> `users.id`, Indexed)
- `reel_id` (VARCHAR 36, FK -> `reels.id`, Indexed)
- `interaction_type` (VARCHAR 50): `watch`, `like`, `save`, `skip`, `replay`, `dislike`, `not_interested`
- `watch_duration` (FLOAT): Seconds watched
- `completion_rate` (FLOAT): Percentage (0.0 to 1.0+) of video watched
- `is_replay` (BOOLEAN): Replayed video flag
- `timestamp` (DATETIME, Indexed): Event occurrence timestamp

### 4. `user_interest_profiles`
- `id` (VARCHAR 36, PK): UUID
- `user_id` (VARCHAR 36, FK -> `users.id`, UNIQUE, Indexed)
- `interest_vector` (JSON): Key-value pairs of domain to score (e.g. `{"software_engineering": 0.91, "programming": 0.86}`)
- `confidence_level` (VARCHAR 50): `Low`, `Medium`, `High`
- `updated_at` (DATETIME): Last update timestamp

### 5. `recommendations`
- `id` (VARCHAR 36, PK): UUID
- `user_id` (VARCHAR 36, FK -> `users.id`, Indexed)
- `recommended_reel_id` (VARCHAR 36, FK -> `reels.id`)
- `trigger_context` (TEXT): Summary of interactions triggering this recommendation
- `primary_interest_detected` (VARCHAR 100): Inferred primary domain
- `why_explanation` (TEXT): Natural language explanation
- `difficulty` (VARCHAR 50): Difficulty tier
- `confidence` (VARCHAR 50): High / Medium / Low
- `overall_score` (FLOAT): Composite recommendation score (0.0 - 1.0)
- `generated_at` (DATETIME): Timestamp

### 6. `recommendation_scores`
- `id` (VARCHAR 36, PK): UUID
- `recommendation_id` (VARCHAR 36, FK -> `recommendations.id`, UNIQUE)
- `interest_match` (FLOAT)
- `semantic_relevance` (FLOAT)
- `engagement_prediction` (FLOAT)
- `educational_value` (FLOAT)
- `content_quality` (FLOAT)
- `feedback_signal` (FLOAT)
- `career_relevance` (FLOAT)
- `hype_penalty` (FLOAT)
- `final_score` (FLOAT)

### 7. `recommendation_feedback`
- `id` (VARCHAR 36, PK): UUID
- `recommendation_id` (VARCHAR 36, FK -> `recommendations.id`)
- `user_id` (VARCHAR 36, FK -> `users.id`)
- `feedback_type` (VARCHAR 50): `like`, `save`, `dislike`, `skip`, `not_interested`
- `created_at` (DATETIME)

### 8. `saved_reels`
- `id` (VARCHAR 36, PK): UUID
- `user_id` (VARCHAR 36, FK -> `users.id`)
- `reel_id` (VARCHAR 36, FK -> `reels.id`)
- `saved_at` (DATETIME)

### 9. `admin_users` & 10. `admin_activity`
- System administration credentials and telemetry logging tables.

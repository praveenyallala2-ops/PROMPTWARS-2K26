export interface Reel {
  id: string;
  reel_id: string;
  title: string;
  caption: string;
  transcript: string;
  description: string;
  category: string;
  topics: string[];
  skills: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  educational_value: number;
  hype_risk: number;
  duration: number;
  creator_type: string;
  video_url: string;
  thumbnail_url: string;
  engagement_metadata: {
    likes?: number;
    views?: number;
    shares?: number;
  };
  is_technology: boolean;
}

export interface UserInteraction {
  id?: string;
  reel_id: string;
  interaction_type: 'watch' | 'like' | 'save' | 'skip' | 'replay' | 'dislike' | 'not_interested';
  watch_duration: number;
  completion_rate: number;
  is_replay: boolean;
  timestamp?: string;
}

export interface AbstractionTrailEntry {
  surface_reel: string;
  surface_topics: string[];
  inferred_domains: string[];
  interaction_type?: string;
  strength?: number;
}

export interface UserInterestProfile {
  user_id?: string;
  interest_vector: Record<string, number>;
  confidence_level: 'Low' | 'Medium' | 'High';
  abstraction_trail: AbstractionTrailEntry[];
  updated_at?: string;
}

export interface ComponentScores {
  interest_match: number;
  semantic_relevance: number;
  engagement_prediction: number;
  educational_value: number;
  content_quality: number;
  feedback_signal: number;
  career_relevance: number;
  hype_penalty: number;
  final_score: number;
}

export interface RecommendationItem {
  id: string;
  recommended_reel: Reel;
  trigger_context: string;
  primary_interest_detected: string;
  why_explanation: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  confidence: 'Low' | 'Medium' | 'High';
  overall_score: number;
  component_scores: ComponentScores;
  generated_at: string;
}

export interface RecommendationBatch {
  best_next_reel: RecommendationItem | null;
  alternatives: RecommendationItem[];
  inferred_profile: Record<string, number>;
  confidence: 'Low' | 'Medium' | 'High';
}

export interface UserSession {
  id: string;
  email: string;
  display_name: string;
  created_at: string;
}

export interface ScoringWeights {
  interest_match: number;
  semantic_relevance: number;
  engagement_prediction: number;
  educational_value: number;
  content_quality: number;
  feedback_signal: number;
  career_relevance: number;
  hype_penalty_factor: number;
}

export interface BenchmarkResult {
  test_name: string;
  status: 'Passed' | 'Failed';
  expected: string;
  actual: string;
  passed: boolean;
  details: Record<string, any>;
}

export interface AdminAnalytics {
  total_users: number;
  active_users: number;
  reels_analyzed: number;
  recommendations_generated: number;
  average_recommendation_score: number;
  like_rate: number;
  save_rate: number;
  dislike_rate: number;
  skip_rate: number;
  recommendation_acceptance_rate: number;
  hype_filter_rate: number;
  category_distribution: Record<string, number>;
}

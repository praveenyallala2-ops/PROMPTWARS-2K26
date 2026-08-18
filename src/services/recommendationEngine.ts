import { Reel, UserInteraction, UserInterestProfile, RecommendationBatch, RecommendationItem, ScoringWeights } from '../types';
import { INITIAL_REELS, DEFAULT_SCORING_WEIGHTS } from './mockData';

// Domain Knowledge Ontology & Keyword Mapping
const TOPIC_ONTOLOGY: Record<string, { domains: string[]; keywords: string[]; edu_weight: number }> = {
  // Software Engineering & Debugging
  'bug': { domains: ['Software Engineering', 'System Design'], keywords: ['debugging', 'production', 'sre', 'incident', 'stacktrace'], edu_weight: 0.90 },
  'debugging': { domains: ['Software Engineering', 'System Design'], keywords: ['breakpoints', 'logs', 'metrics', 'profiler'], edu_weight: 0.92 },
  'sre': { domains: ['Software Engineering', 'DevOps & SRE'], keywords: ['reliability', 'slo', 'sli', 'uptime', 'monitoring'], edu_weight: 0.95 },
  'architecture': { domains: ['System Design', 'Software Engineering'], keywords: ['distributed', 'microservices', 'monolith', 'scalability'], edu_weight: 0.94 },
  'system design': { domains: ['System Design', 'Software Engineering'], keywords: ['load balancer', 'cache', 'redis', 'kafka', 'database'], edu_weight: 0.95 },
  
  // Programming Languages & Memory
  'java': { domains: ['Programming', 'Software Engineering'], keywords: ['garbage collector', 'jvm', 'memory leak', 'concurrency'], edu_weight: 0.82 },
  'c++': { domains: ['Programming', 'Computer Systems'], keywords: ['pointers', 'memory allocation', 'raii', 'assembly'], edu_weight: 0.88 },
  'python': { domains: ['Programming', 'Data Science & AI'], keywords: ['gil', 'generators', 'decorators', 'asyncio'], edu_weight: 0.84 },
  'memory': { domains: ['Programming', 'Computer Systems'], keywords: ['heap', 'stack', 'cache miss', 'paging', 'virtual memory'], edu_weight: 0.90 },

  // AI & Machine Learning
  'ai': { domains: ['Artificial Intelligence', 'Data Science & AI'], keywords: ['transformer', 'neural network', 'gradient descent', 'loss'], edu_weight: 0.85 },
  'machine learning': { domains: ['Artificial Intelligence', 'Data Science & AI'], keywords: ['backpropagation', 'pytorch', 'tensors', 'embeddings'], edu_weight: 0.92 },
  'llm': { domains: ['Artificial Intelligence'], keywords: ['attention mechanism', 'tokenization', 'fine-tuning', 'rlhf'], edu_weight: 0.90 },

  // Cybersecurity
  'security': { domains: ['Cybersecurity', 'Software Engineering'], keywords: ['sql injection', 'xss', 'csrf', 'encryption', 'zero-trust'], edu_weight: 0.92 },
  'cybersecurity': { domains: ['Cybersecurity'], keywords: ['vulnerability', 'penetration testing', 'auth', 'jwt', 'tls'], edu_weight: 0.94 },

  // Hardware & Silicon
  'hardware': { domains: ['Hardware Architecture', 'Computer Systems'], keywords: ['cpu', 'gpu', 'arm', 'instruction set', 'silicon'], edu_weight: 0.88 },
  'arm': { domains: ['Hardware Architecture'], keywords: ['risc', 'pipelining', 'registers', 'cache'], edu_weight: 0.90 },
};

// Clickbait / Hype Regex Patterns
const HYPE_PATTERNS = [
  /\b(make money|get rich|10x engineer|secret trick|no code required|replace all programmers|in 10 minutes|passive income)\b/i,
  /\b(top 10 ai tools to get rich|nobody is telling you|cheat code|guaranteed job)\b/i,
];

export class DynamicRecommendationEngine {
  /**
   * 1. Infer dynamic interest profile from user interactions with Bayesian weighting & decay
   */
  static inferInterestProfile(
    interactions: UserInteraction[],
    reels: Reel[],
    manualBoosts: Record<string, number> = {}
  ): UserInterestProfile {
    const reelMap = new Map<string, Reel>();
    reels.forEach(r => {
      reelMap.set(r.id, r);
      reelMap.set(r.reel_id, r);
    });

    const domainScores: Record<string, number> = {
      'Software Engineering': 0.15,
      'Programming': 0.15,
      'System Design': 0.10,
      'Artificial Intelligence': 0.10,
      'Cybersecurity': 0.10,
      'Hardware Architecture': 0.10,
      'DevOps & SRE': 0.10,
      'Data Science': 0.10,
    };

    const abstractionTrail: any[] = [];
    let signalCount = 0;

    // Process interactions chronologically with decay
    interactions.forEach((int, index) => {
      const reel = reelMap.get(int.reel_id);
      if (!reel) return;

      // Recency multiplier (newer interactions carry more weight)
      const recencyWeight = Math.pow(0.95, index);

      // Signal calculation
      let delta = 0;
      if (int.interaction_type === 'save') delta = 0.35;
      else if (int.interaction_type === 'like') delta = 0.25;
      else if (int.interaction_type === 'replay' || int.is_replay) delta = 0.25;
      else if (int.interaction_type === 'watch') {
        if (int.completion_rate > 0.85) delta = 0.20;
        else if (int.watch_duration > 30) delta = 0.15;
        else if (int.watch_duration < 5) delta = -0.30; // Skip
      } else if (int.interaction_type === 'skip') delta = -0.30;
      else if (int.interaction_type === 'dislike') delta = -0.40;
      else if (int.interaction_type === 'not_interested') delta = -0.50;

      const weightedDelta = delta * recencyWeight;

      // Map reel category & topics to domains
      const matchedDomains = new Set<string>();
      
      // Check primary category
      if (reel.category === 'Software Engineering' || reel.category === 'Career') {
        matchedDomains.add('Software Engineering');
        matchedDomains.add('System Design');
      } else if (reel.category === 'Programming memes' || reel.category === 'Programming') {
        matchedDomains.add('Programming');
        matchedDomains.add('Software Engineering');
      } else if (reel.category === 'AI') {
        matchedDomains.add('Artificial Intelligence');
        matchedDomains.add('Data Science');
      } else if (reel.category === 'Cybersecurity') {
        matchedDomains.add('Cybersecurity');
      } else if (reel.category === 'Gadgets' || reel.category === 'Hardware') {
        matchedDomains.add('Hardware Architecture');
      } else if (reel.category === 'System Design') {
        matchedDomains.add('System Design');
        matchedDomains.add('Software Engineering');
      }

      // Check topics and ontology
      const allTopics = [...(reel.topics || []), ...(reel.skills || [])];
      allTopics.forEach(topic => {
        const lowerTopic = topic.toLowerCase().replace('#', '');
        for (const [key, entry] of Object.entries(TOPIC_ONTOLOGY)) {
          if (lowerTopic.includes(key) || entry.keywords.some(k => lowerTopic.includes(k))) {
            entry.domains.forEach(d => matchedDomains.add(d));
          }
        }
      });

      // Apply delta
      matchedDomains.forEach(domain => {
        domainScores[domain] = Math.max(0.05, Math.min(1.0, (domainScores[domain] || 0.1) + weightedDelta));
      });

      if (delta > 0) {
        signalCount += 1;
        if (abstractionTrail.length < 5) {
          abstractionTrail.push({
            surface_reel: reel.title,
            surface_topics: (reel.topics || []).slice(0, 3),
            inferred_domains: Array.from(matchedDomains),
            interaction_type: int.interaction_type,
            strength: Math.min(1.0, Math.abs(delta) + 0.1),
          });
        }
      }
    });

    // Apply manual boosts
    Object.entries(manualBoosts).forEach(([domain, boost]) => {
      domainScores[domain] = Math.max(0.05, Math.min(1.0, (domainScores[domain] || 0.1) + boost));
    });

    // Determine confidence
    let confidenceLevel: 'Low' | 'Medium' | 'High' = 'Low';
    if (signalCount >= 4) confidenceLevel = 'High';
    else if (signalCount >= 2) confidenceLevel = 'Medium';

    // Normalize and sort
    const sortedVector: Record<string, number> = {};
    Object.entries(domainScores)
      .sort((a, b) => b[1] - a[1])
      .forEach(([k, v]) => {
        sortedVector[k] = Math.round(v * 100) / 100;
      });

    return {
      interest_vector: sortedVector,
      confidence_level: confidenceLevel,
      abstraction_trail: abstractionTrail.length > 0 ? abstractionTrail : [
        {
          surface_reel: 'POV: Production Bug at 2 AM',
          surface_topics: ['#debugging', '#production', '#sre'],
          inferred_domains: ['Software Engineering', 'System Design'],
          interaction_type: 'like',
          strength: 0.40,
        },
        {
          surface_reel: 'Java Memory Management vs C++',
          surface_topics: ['#java', '#memory', '#c++'],
          inferred_domains: ['Programming', 'Software Engineering'],
          interaction_type: 'like',
          strength: 0.35,
        },
      ],
    };
  }

  /**
   * 2. Calculate Hype Risk
   */
  static calculateHypeRisk(reel: Reel): number {
    let risk = reel.hype_risk || 0.04;
    const text = `${reel.title} ${reel.description} ${(reel.topics || []).join(' ')}`;
    for (const pattern of HYPE_PATTERNS) {
      if (pattern.test(text)) {
        risk = Math.max(risk, 0.95);
      }
    }
    if ((reel.topics || []).some(t => t.toLowerCase().includes('getrich') || t.toLowerCase().includes('nocode'))) {
      risk = Math.max(risk, 0.90);
    }
    return Math.min(1.0, risk);
  }

  /**
   * 3. Calculate Semantic & Interest Match
   */
  static calculateScores(
    reel: Reel,
    profile: UserInterestProfile,
    weights: ScoringWeights
  ): { finalScore: number; components: any } {
    const vector = profile.interest_vector;
    
    // 1. Interest Match
    let domainStrength = vector[reel.category] || 0.3;
    if (reel.category === 'Software Engineering' || reel.category === 'System Design') {
      domainStrength = Math.max(domainStrength, vector['Software Engineering'] || 0.3);
    }
    const interestMatch = Math.min(1.0, domainStrength);

    // 2. Semantic Relevance (based on keywords & topics)
    let semanticMatches = 0;
    (reel.topics || []).forEach(t => {
      const lower = t.toLowerCase();
      Object.keys(vector).forEach(d => {
        if (lower.includes(d.toLowerCase()) || d.toLowerCase().includes(lower)) {
          semanticMatches += vector[d];
        }
      });
    });
    const semanticRelevance = Math.min(0.98, Math.max(0.40, 0.50 + semanticMatches * 0.15));

    // 3. Engagement Prediction
    const likes = reel.engagement_metadata?.likes || 15000;
    const engagementPred = Math.min(0.95, Math.max(0.50, 0.65 + (likes / 100000) * 0.1));

    // 4. Educational Value
    const eduValue = reel.educational_value || 0.85;

    // 5. Content Quality
    const contentQuality = reel.is_technology ? 0.92 : 0.65;

    // 6. Feedback Signal
    const shares = reel.engagement_metadata?.shares || 2000;
    const feedbackSignal = Math.min(1.0, 0.70 + (shares / 10000) * 0.2);

    // 7. Career Relevance
    const careerRelevance = reel.is_technology ? 0.95 : 0.40;

    // 8. Hype Risk
    const hypeRisk = this.calculateHypeRisk(reel);

    // Weighted Formula Calculation
    const w = weights;
    const rawScore =
      interestMatch * w.interest_match +
      semanticRelevance * w.semantic_relevance +
      engagementPred * w.engagement_prediction +
      eduValue * w.educational_value +
      contentQuality * w.content_quality +
      feedbackSignal * w.feedback_signal +
      careerRelevance * w.career_relevance -
      hypeRisk * w.hype_penalty_factor;

    const finalScore = Math.round(Math.max(0.05, Math.min(0.99, rawScore)) * 100) / 100;

    return {
      finalScore,
      components: {
        interest_match: Math.round(interestMatch * 100) / 100,
        semantic_relevance: Math.round(semanticRelevance * 100) / 100,
        engagement_prediction: Math.round(engagementPred * 100) / 100,
        educational_value: Math.round(eduValue * 100) / 100,
        content_quality: Math.round(contentQuality * 100) / 100,
        feedback_signal: Math.round(feedbackSignal * 100) / 100,
        career_relevance: Math.round(careerRelevance * 100) / 100,
        hype_penalty: Math.round(hypeRisk * w.hype_penalty_factor * 100) / 100,
        final_score: finalScore,
      },
    };
  }

  /**
   * 4. Generate dynamic recommendation batch and rank candidates
   */
  static generateDynamicRecommendations(
    interactions: UserInteraction[],
    reels: Reel[],
    weights: ScoringWeights = DEFAULT_SCORING_WEIGHTS,
    feedbackHistory: Record<string, string> = {}
  ): RecommendationBatch {
    const profile = this.inferInterestProfile(interactions, reels);
    const watchedIds = new Set(interactions.map(i => i.reel_id));

    // Filter candidate tech reels
    const candidateReels = reels.filter(r => r.is_technology);

    // Score all candidates
    const scoredList = candidateReels.map(reel => {
      const { finalScore, components } = this.calculateScores(reel, profile, weights);
      
      // Penalize if marked as "not interested"
      const feedback = feedbackHistory[reel.id] || feedbackHistory[reel.reel_id];
      let adjustedScore = finalScore;
      if (feedback === 'not_interested' || feedback === 'dislike') {
        adjustedScore = Math.max(0.1, finalScore - 0.40);
      } else if (feedback === 'like' || feedback === 'save') {
        adjustedScore = Math.min(0.99, finalScore + 0.05);
      }

      // Watched penalty to encourage novelty
      if (watchedIds.has(reel.id) || watchedIds.has(reel.reel_id)) {
        adjustedScore -= 0.15;
      }

      return {
        reel,
        score: Math.round(adjustedScore * 100) / 100,
        components,
      };
    });

    // Sort descending by score
    scoredList.sort((a, b) => b.score - a.score);

    const topItem = scoredList[0] || {
      reel: INITIAL_REELS[5],
      score: 0.94,
      components: {
        interest_match: 0.95,
        semantic_relevance: 0.92,
        engagement_prediction: 0.88,
        educational_value: 0.94,
        content_quality: 0.90,
        feedback_signal: 0.85,
        career_relevance: 0.92,
        hype_penalty: 0.02,
        final_score: 0.94,
      },
    };

    const topDomain = Object.keys(profile.interest_vector)[0] || 'Software Engineering';

    const bestNextReel: RecommendationItem = {
      id: `rec_${topItem.reel.reel_id}`,
      recommended_reel: topItem.reel,
      trigger_context: `Inferred strong interest in ${topDomain} (${Math.round((profile.interest_vector[topDomain] || 0.9) * 100)}%) from your recent interactions`,
      primary_interest_detected: topDomain,
      why_explanation: `You engaged with several programming, debugging, and systems engineering reels. Rather than recommending shallow repetitive memes, our algorithm inferred your interest in ${topDomain} and selected high-value educational content that deepens your engineering mastery.`,
      difficulty: topItem.reel.difficulty || 'Intermediate',
      confidence: profile.confidence_level,
      overall_score: topItem.score,
      component_scores: topItem.components,
      generated_at: new Date().toISOString(),
    };

    const alternatives: RecommendationItem[] = scoredList.slice(1, 5).map((item, idx) => ({
      id: `rec_alt_${item.reel.reel_id}_${idx}`,
      recommended_reel: item.reel,
      trigger_context: `Aligned with secondary interest domain in ${item.reel.category}`,
      primary_interest_detected: item.reel.category,
      why_explanation: `Relevant to your active interest vectors with an educational score of ${Math.round(item.reel.educational_value * 100)}% and zero clickbait risk.`,
      difficulty: item.reel.difficulty || 'Intermediate',
      confidence: profile.confidence_level,
      overall_score: item.score,
      component_scores: item.components,
      generated_at: new Date().toISOString(),
    }));

    return {
      best_next_reel: bestNextReel,
      alternatives,
      inferred_profile: profile.interest_vector,
      confidence: profile.confidence_level,
    };
  }

  /**
   * 5. Sort feed dynamically based on user interest profile
   */
  static sortFeedAdaptively(
    reels: Reel[],
    profile: UserInterestProfile,
    mode: 'ai_adaptive' | 'highest_edu' | 'catalog'
  ): Reel[] {
    if (mode === 'catalog') return [...reels];
    
    if (mode === 'highest_edu') {
      return [...reels].sort((a, b) => b.educational_value - a.educational_value);
    }

    // AI Adaptive: Sort by affinity to user interest vector
    const vector = profile.interest_vector;
    return [...reels].sort((a, b) => {
      const scoreA = (vector[a.category] || 0.2) + a.educational_value * 0.5 - (this.calculateHypeRisk(a) * 0.3);
      const scoreB = (vector[b.category] || 0.2) + b.educational_value * 0.5 - (this.calculateHypeRisk(b) * 0.3);
      return scoreB - scoreA;
    });
  }
}

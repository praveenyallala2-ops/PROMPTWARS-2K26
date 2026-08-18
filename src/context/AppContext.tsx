import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  UserSession,
  Reel,
  UserInterestProfile,
  RecommendationBatch,
  RecommendationItem,
  ScoringWeights,
  UserInteraction
} from '../types';
import { apiService } from '../services/api';
import { INITIAL_REELS, DEFAULT_SCORING_WEIGHTS } from '../services/mockData';
import { DynamicRecommendationEngine } from '../services/recommendationEngine';

export type FeedSortMode = 'ai_adaptive' | 'highest_edu' | 'catalog';

interface AppContextType {
  session: UserSession | null;
  reels: Reel[];
  savedReels: Reel[];
  interactionHistory: UserInteraction[];
  interestProfile: UserInterestProfile | null;
  recommendations: RecommendationBatch | null;
  scoringWeights: ScoringWeights;
  isLoadingRecs: boolean;
  selectedRecommendation: RecommendationItem | null;
  feedSortMode: FeedSortMode;
  recentAlgorithmDelta: { domain: string; delta: string } | null;
  setSelectedRecommendation: (rec: RecommendationItem | null) => void;
  setFeedSortMode: (mode: FeedSortMode) => void;
  login: (email: string, displayName?: string) => Promise<void>;
  logout: () => void;
  recordInteraction: (
    reelId: string,
    type: 'watch' | 'like' | 'save' | 'skip' | 'replay' | 'dislike' | 'not_interested',
    watchDuration: number,
    completionRate: number,
    isReplay?: boolean
  ) => Promise<void>;
  generateRecommendations: () => Promise<void>;
  saveReel: (reelId: string) => Promise<void>;
  unsaveReel: (reelId: string) => Promise<void>;
  submitFeedback: (recId: string, feedbackType: string) => Promise<void>;
  updateWeights: (weights: ScoringWeights) => Promise<void>;
  boostDomain: (domain: string, amount?: number) => void;
  suppressDomain: (domain: string, amount?: number) => void;
  refreshProfile: () => Promise<void>;
  clearHistory: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<UserSession | null>(null);
  const [reels, setReels] = useState<Reel[]>(INITIAL_REELS);
  const [savedReels, setSavedReels] = useState<Reel[]>([]);
  const [interactionHistory, setInteractionHistory] = useState<UserInteraction[]>([]);
  const [interestProfile, setInterestProfile] = useState<UserInterestProfile | null>(null);
  const [recommendations, setRecommendations] = useState<RecommendationBatch | null>(null);
  const [scoringWeights, setScoringWeights] = useState<ScoringWeights>(DEFAULT_SCORING_WEIGHTS);
  const [isLoadingRecs, setIsLoadingRecs] = useState<boolean>(false);
  const [selectedRecommendation, setSelectedRecommendation] = useState<RecommendationItem | null>(null);
  const [feedSortMode, setFeedSortMode] = useState<FeedSortMode>('ai_adaptive');
  const [feedbackMap, setFeedbackMap] = useState<Record<string, string>>({});
  const [manualBoosts, setManualBoosts] = useState<Record<string, number>>({});
  const [recentAlgorithmDelta, setRecentAlgorithmDelta] = useState<{ domain: string; delta: string } | null>(null);

  // Core Dynamic Recalculation Engine
  const recalculateAlgorithmicState = useCallback((
    history: UserInteraction[],
    catalog: Reel[],
    weights: ScoringWeights,
    feedbacks: Record<string, string>,
    boosts: Record<string, number>
  ) => {
    // 1. Inferred Profile
    const profile = DynamicRecommendationEngine.inferInterestProfile(history, catalog, boosts);
    setInterestProfile(profile);

    // 2. Recommendations
    const recs = DynamicRecommendationEngine.generateDynamicRecommendations(history, catalog, weights, feedbacks);
    setRecommendations(recs);
    if (recs.best_next_reel) {
      setSelectedRecommendation(recs.best_next_reel);
    }
  }, []);

  // Initial boot
  useEffect(() => {
    const initApp = async () => {
      const currentEmail = apiService.getUserEmail();
      if (currentEmail) {
        const user = await apiService.getSession();
        setSession(user);
      }
      const loadedReels = await apiService.getReels();
      setReels(loadedReels);
      
      const saved = await apiService.getSavedReels();
      setSavedReels(saved);

      const weights = await apiService.getScoringWeights();
      setScoringWeights(weights);

      // Run dynamic algorithm on initial load
      recalculateAlgorithmicState([], loadedReels, weights, {}, {});
    };
    initApp();
  }, [recalculateAlgorithmicState]);

  const login = async (email: string, displayName?: string) => {
    const user = await apiService.login(email, displayName);
    setSession(user);
    await refreshProfile();
    await generateRecommendations();
  };

  const logout = () => {
    localStorage.removeItem('nexus_user_email');
    setSession(null);
  };

  const recordInteraction = async (
    reelId: string,
    type: 'watch' | 'like' | 'save' | 'skip' | 'replay' | 'dislike' | 'not_interested',
    watchDuration: number,
    completionRate: number,
    isReplay: boolean = false
  ) => {
    const newInt: UserInteraction = {
      reel_id: reelId,
      interaction_type: type,
      watch_duration: watchDuration,
      completion_rate: completionRate,
      is_replay: isReplay,
      timestamp: new Date().toISOString(),
    };
    
    const updatedHistory = [newInt, ...interactionHistory];
    setInteractionHistory(updatedHistory);

    // Determine algorithmic delta notification
    const targetReel = reels.find(r => r.id === reelId || r.reel_id === reelId);
    if (targetReel) {
      let deltaSign = '+';
      let deltaVal = '0.25';
      if (type === 'save') deltaVal = '0.35';
      if (type === 'skip') { deltaSign = '-'; deltaVal = '0.30'; }
      if (type === 'dislike') { deltaSign = '-'; deltaVal = '0.40'; }
      if (type === 'not_interested') { deltaSign = '-'; deltaVal = '0.50'; }
      
      setRecentAlgorithmDelta({
        domain: targetReel.category,
        delta: `${deltaSign}${deltaVal}`
      });
      setTimeout(() => setRecentAlgorithmDelta(null), 3500);
    }

    // Trigger API async if available
    apiService.recordInteraction(reelId, type, watchDuration, completionRate, isReplay).catch(() => {});

    if (type === 'save') {
      await saveReel(reelId);
    }

    // Dynamically recalculate interest profile, ranking, and next recommendation instantly
    recalculateAlgorithmicState(updatedHistory, reels, scoringWeights, feedbackMap, manualBoosts);
  };

  const generateRecommendations = async () => {
    setIsLoadingRecs(true);
    try {
      recalculateAlgorithmicState(interactionHistory, reels, scoringWeights, feedbackMap, manualBoosts);
    } finally {
      setIsLoadingRecs(false);
    }
  };

  const saveReel = async (reelId: string) => {
    await apiService.saveReel(reelId);
    const target = reels.find(r => r.id === reelId || r.reel_id === reelId);
    if (target && !savedReels.some(s => s.id === target.id || s.reel_id === target.reel_id)) {
      setSavedReels(prev => [target, ...prev]);
    }
  };

  const unsaveReel = async (reelId: string) => {
    await apiService.unsaveReel(reelId);
    setSavedReels(prev => prev.filter(r => r.id !== reelId && r.reel_id !== reelId));
  };

  const submitFeedback = async (recId: string, feedbackType: string) => {
    const updatedFeedback = { ...feedbackMap, [recId]: feedbackType };
    setFeedbackMap(updatedFeedback);
    apiService.submitFeedback(recId, feedbackType).catch(() => {});
    
    // Dynamically re-score and re-rank with feedback applied
    recalculateAlgorithmicState(interactionHistory, reels, scoringWeights, updatedFeedback, manualBoosts);
  };

  const updateWeights = async (weights: ScoringWeights) => {
    setScoringWeights(weights);
    apiService.updateScoringWeights(weights).catch(() => {});
    recalculateAlgorithmicState(interactionHistory, reels, weights, feedbackMap, manualBoosts);
  };

  const boostDomain = (domain: string, amount: number = 0.20) => {
    const updated = { ...manualBoosts, [domain]: (manualBoosts[domain] || 0) + amount };
    setManualBoosts(updated);
    recalculateAlgorithmicState(interactionHistory, reels, scoringWeights, feedbackMap, updated);
  };

  const suppressDomain = (domain: string, amount: number = 0.25) => {
    const updated = { ...manualBoosts, [domain]: (manualBoosts[domain] || 0) - amount };
    setManualBoosts(updated);
    recalculateAlgorithmicState(interactionHistory, reels, scoringWeights, feedbackMap, updated);
  };

  const refreshProfile = async () => {
    recalculateAlgorithmicState(interactionHistory, reels, scoringWeights, feedbackMap, manualBoosts);
  };

  const clearHistory = async () => {
    setInteractionHistory([]);
    setFeedbackMap({});
    setManualBoosts({});
    recalculateAlgorithmicState([], reels, scoringWeights, {}, {});
  };

  return (
    <AppContext.Provider
      value={{
        session,
        reels,
        savedReels,
        interactionHistory,
        interestProfile,
        recommendations,
        scoringWeights,
        isLoadingRecs,
        selectedRecommendation,
        feedSortMode,
        recentAlgorithmDelta,
        setSelectedRecommendation,
        setFeedSortMode,
        login,
        logout,
        recordInteraction,
        generateRecommendations,
        saveReel,
        unsaveReel,
        submitFeedback,
        updateWeights,
        boostDomain,
        suppressDomain,
        refreshProfile,
        clearHistory,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

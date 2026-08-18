import React, { createContext, useContext, useState, useEffect } from 'react';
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
  setSelectedRecommendation: (rec: RecommendationItem | null) => void;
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
      
      const profile = await apiService.getInterestProfile();
      setInterestProfile(profile);

      const saved = await apiService.getSavedReels();
      setSavedReels(saved);

      const weights = await apiService.getScoringWeights();
      setScoringWeights(weights);

      // Preload initial recommendation
      const recs = await apiService.generateRecommendations();
      setRecommendations(recs);
      if (recs.best_next_reel) {
        setSelectedRecommendation(recs.best_next_reel);
      }
    };
    initApp();
  }, []);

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
    setInteractionHistory(prev => [newInt, ...prev]);

    await apiService.recordInteraction(reelId, type, watchDuration, completionRate, isReplay);
    
    if (type === 'save') {
      await saveReel(reelId);
    }

    // Refresh profile and trigger dynamic re-ranking
    await refreshProfile();
  };

  const generateRecommendations = async () => {
    setIsLoadingRecs(true);
    try {
      const recs = await apiService.generateRecommendations();
      setRecommendations(recs);
      if (recs.best_next_reel) {
        setSelectedRecommendation(recs.best_next_reel);
      }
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
    await apiService.submitFeedback(recId, feedbackType);
    await refreshProfile();
    await generateRecommendations();
  };

  const updateWeights = async (weights: ScoringWeights) => {
    const updated = await apiService.updateScoringWeights(weights);
    setScoringWeights(updated);
    await generateRecommendations();
  };

  const refreshProfile = async () => {
    const profile = await apiService.getInterestProfile();
    setInterestProfile(profile);
  };

  const clearHistory = async () => {
    setInteractionHistory([]);
    try {
      await fetch('/api/v1/interactions/history', { method: 'DELETE' });
    } catch (e) {
      console.warn('Cleared history', e);
    }
    await refreshProfile();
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
        setSelectedRecommendation,
        login,
        logout,
        recordInteraction,
        generateRecommendations,
        saveReel,
        unsaveReel,
        submitFeedback,
        updateWeights,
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

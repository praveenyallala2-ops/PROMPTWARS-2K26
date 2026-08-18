import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Trophy,
  Play,
  HelpCircle,
  ThumbsDown,
  Bookmark,
  ArrowRight,
  TrendingUp,
  GraduationCap,
  Layers,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ExplainModal } from '../components/ExplainModal';
import { LoadingProgress } from '../components/LoadingProgress';

export const RecommendationsPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    recommendations,
    isLoadingRecs,
    generateRecommendations,
    saveReel,
    savedReels,
    submitFeedback,
    setSelectedRecommendation
  } = useApp();

  const [explainModalRec, setExplainModalRec] = useState<any | null>(null);
  const [activeFeedbackToast, setActiveFeedbackToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setActiveFeedbackToast(msg);
    setTimeout(() => setActiveFeedbackToast(null), 3000);
  };

  const bestNext = recommendations?.best_next_reel;
  const alternatives = recommendations?.alternatives || [];

  const handleWatch = (reelId: string) => {
    navigate('/feed');
  };

  const handleWhy = (rec: any) => {
    setExplainModalRec(rec);
  };

  const handleNotInterested = async (recId: string) => {
    await submitFeedback(recId, 'not_interested');
    showToast('Feedback applied: Suppressing candidate category & re-ranking!');
  };

  const handleSave = async (reelId: string) => {
    await saveReel(reelId);
    showToast('Saved to your Tech Knowledge Base!');
  };

  if (isLoadingRecs) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24">
        <LoadingProgress />
      </div>
    );
  }

  if (!bestNext) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="glass-panel p-8 rounded-3xl border border-slate-800">
          <Sparkles className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h2 className="text-lg font-bold text-white">No Recommendation Generated Yet</h2>
          <p className="text-xs text-slate-400 mt-2">
            Interact with a few reels in the Discover Feed to generate your first high-value technology recommendation.
          </p>
          <div className="mt-6 flex flex-col gap-2">
            <Link
              to="/feed"
              className="px-5 py-2.5 rounded-xl bg-cyan-500 text-white text-xs font-semibold hover:bg-cyan-400 transition-all"
            >
              Start Scrolling Feed
            </Link>
            <button
              onClick={() => generateRecommendations()}
              className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 text-xs font-semibold hover:text-white"
            >
              Synthesize Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  const bestReel = bestNext.recommended_reel;
  const isBestSaved = savedReels.some(s => s.id === bestReel.id || s.reel_id === bestReel.reel_id);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Toast Feedback Alert */}
      {activeFeedbackToast && (
        <div className="fixed top-20 right-8 z-50 bg-cyan-950 border border-cyan-500/60 px-4 py-3 rounded-2xl text-xs text-cyan-200 shadow-2xl flex items-center space-x-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
          <span>{activeFeedbackToast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-500/30 text-amber-300 text-xs font-mono mb-2">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>AI Recommendation Engine Output</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Personalized Tech Recommendations
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Grounded in your inferred interest profile and filtered against hype & clickbait.
          </p>
        </div>

        <button
          onClick={() => generateRecommendations()}
          className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 text-xs font-semibold hover:bg-slate-800 hover:text-white flex items-center space-x-1.5 transition-all"
        >
          <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
          <span>Re-Generate Pipeline</span>
        </button>
      </div>

      {/* HERO: BEST NEXT REEL (Section 18) */}
      <div className="relative glass-card p-6 sm:p-8 rounded-3xl border-2 border-cyan-500/40 shadow-2xl bg-gradient-to-br from-[#0e1628] via-[#0b101c] to-[#070b14] overflow-hidden">
        {/* Glow effect in corner */}
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Thumbnail Preview Card */}
          <div className="w-full md:w-64 aspect-[9/16] max-h-[340px] rounded-2xl overflow-hidden relative shadow-lg border border-slate-700/60 flex-shrink-0 group">
            <img
              src={bestReel.thumbnail_url || 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80'}
              alt={bestReel.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-between p-3">
              <span className="self-start px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-[10px] font-mono text-cyan-300 border border-cyan-500/30">
                {bestReel.duration}s
              </span>
              <button
                onClick={() => handleWatch(bestReel.reel_id)}
                className="w-12 h-12 rounded-full bg-cyan-500/90 text-white flex items-center justify-center self-center shadow-lg hover:scale-110 transition-transform"
              >
                <Play className="w-6 h-6 ml-0.5" />
              </button>
              <span className="text-[10px] font-mono text-slate-300">
                @{bestReel.creator_type}
              </span>
            </div>
          </div>

          {/* Details & Actions */}
          <div className="flex-1 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-extrabold uppercase bg-amber-400/10 text-amber-400 border border-amber-400/30">
                ★ BEST NEXT REEL
              </span>
              <div className="flex items-center space-x-2 font-mono text-xs">
                <span className="text-slate-400">Match Score:</span>
                <span className="text-cyan-400 font-extrabold text-sm px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800">
                  {Math.round(bestNext.overall_score * 100)}% Match
                </span>
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              "{bestReel.title}"
            </h2>

            {/* Metadata Pills */}
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 text-cyan-300 border border-slate-700">
                Category: <b>{bestReel.category}</b>
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 text-indigo-300 border border-slate-700">
                Difficulty: <b>{bestReel.difficulty}</b>
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 text-emerald-300 border border-slate-700">
                Edu Value: <b>{Math.round((bestReel.educational_value || 0.5) * 100)}%</b>
              </span>
            </div>

            {/* Explainability Highlight Box */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
              <div className="flex items-center space-x-1.5 text-xs font-mono font-bold text-cyan-400 uppercase mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Why this recommendation?</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
                "{bestNext.why_explanation}"
              </p>
            </div>

            {/* 4 Mandatory Buttons from Section 18 */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {/* [Watch Reel] */}
              <button
                onClick={() => handleWatch(bestReel.reel_id)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold text-xs hover:opacity-90 shadow-lg shadow-cyan-500/20 flex items-center space-x-2 transition-all"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Watch Reel</span>
              </button>

              {/* [Why?] */}
              <button
                onClick={() => handleWhy(bestNext)}
                className="px-5 py-3 rounded-xl bg-slate-900 border border-cyan-500/40 text-cyan-300 font-semibold text-xs hover:bg-slate-800 hover:text-white flex items-center space-x-1.5 transition-all"
              >
                <HelpCircle className="w-4 h-4 text-cyan-400" />
                <span>Why?</span>
              </button>

              {/* [Not Interested] */}
              <button
                onClick={() => handleNotInterested(bestNext.id)}
                className="px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 font-semibold text-xs hover:bg-rose-950/60 hover:text-rose-300 hover:border-rose-800 flex items-center space-x-1.5 transition-all"
              >
                <ThumbsDown className="w-4 h-4" />
                <span>Not Interested</span>
              </button>

              {/* [Save] */}
              <button
                onClick={() => handleSave(bestReel.reel_id)}
                className={`px-4 py-3 rounded-xl border text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                  isBestSaved
                    ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-cyan-400'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isBestSaved ? 'fill-cyan-400' : ''}`} />
                <span>{isBestSaved ? 'Saved' : 'Save'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Alternative Recommendations Section (Section 18) */}
      {alternatives.length > 0 && (
        <div className="mt-14">
          <div className="flex items-center space-x-2 mb-6">
            <Layers className="w-5 h-5 text-indigo-400" />
            <h3 className="text-lg font-bold text-white tracking-tight">Alternative Ranked Tech Reels</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {alternatives.map((alt) => {
              const altReel = alt.recommended_reel;
              const isAltSaved = savedReels.some(s => s.id === altReel.id || s.reel_id === altReel.reel_id);

              return (
                <div key={alt.id} className="glass-card p-5 rounded-2xl flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                        {altReel.category}
                      </span>
                      <span className="text-xs font-mono font-bold text-cyan-400">
                        {Math.round(alt.overall_score * 100)}% Match
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-white mb-2 line-clamp-2">
                      {altReel.title}
                    </h4>

                    <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed mb-4">
                      {alt.why_explanation}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                    <button
                      onClick={() => handleWhy(alt)}
                      className="text-xs text-cyan-400 hover:underline flex items-center space-x-1 font-mono"
                    >
                      <HelpCircle className="w-3 h-3" />
                      <span>Score Audit</span>
                    </button>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleSave(altReel.reel_id)}
                        className={`p-2 rounded-lg border text-xs ${
                          isAltSaved ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400' : 'bg-slate-900 border-slate-700 text-slate-300'
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isAltSaved ? 'fill-cyan-400' : ''}`} />
                      </button>
                      <button
                        onClick={() => handleWatch(altReel.reel_id)}
                        className="p-2 rounded-lg bg-cyan-500 text-white hover:bg-cyan-400 transition-colors"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* XAI Explainability Modal */}
      {explainModalRec && (
        <ExplainModal
          recommendation={explainModalRec}
          onClose={() => setExplainModalRec(null)}
        />
      )}
    </div>
  );
};

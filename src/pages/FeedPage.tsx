import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ChevronUp,
  ChevronDown,
  Layers,
  BrainCircuit,
  Zap,
  Play,
  Activity,
  SlidersHorizontal,
  Flame,
  GraduationCap
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ReelPlayer } from '../components/ReelPlayer';
import { DynamicRecommendationEngine } from '../services/recommendationEngine';

export const FeedPage: React.FC = () => {
  const {
    reels,
    recordInteraction,
    interestProfile,
    generateRecommendations,
    feedSortMode,
    setFeedSortMode,
    recentAlgorithmDelta,
    recommendations
  } = useApp();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Software Engineering',
    'Programming memes',
    'AI',
    'Cybersecurity',
    'System Design',
    'Gadgets',
    'Career',
    'Entertainment'
  ];

  // Apply category filtering + dynamic algorithm sorting
  const activeReels = useMemo(() => {
    let list = selectedCategory === 'All'
      ? reels
      : reels.filter(r => r.category === selectedCategory);

    if (interestProfile) {
      list = DynamicRecommendationEngine.sortFeedAdaptively(list, interestProfile, feedSortMode);
    }
    return list;
  }, [reels, selectedCategory, interestProfile, feedSortMode]);

  const currentReel = activeReels[currentIndex] || activeReels[0] || reels[0];

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % activeReels.length);
  };

  const handlePrev = () => {
    setCurrentIndex(prev => (prev - 1 + activeReels.length) % activeReels.length);
  };

  // 1-Click Trap 1 Simulation runner
  const handleSimulateTrap1 = async () => {
    await recordInteraction('reel_java_meme', 'like', 25, 1.0, true);
    await recordInteraction('reel_dev_lifestyle', 'like', 35, 1.0, false);
    await recordInteraction('reel_interview_joke', 'watch', 40, 0.95, false);
    await recordInteraction('reel_laptop_review', 'save', 58, 1.0, false);
    await generateRecommendations();
  };

  const topDomain = interestProfile?.interest_vector
    ? Object.keys(interestProfile.interest_vector)[0]
    : 'Software Engineering';

  const topDomainScore = interestProfile?.interest_vector?.[topDomain]
    ? Math.round(interestProfile.interest_vector[topDomain] * 100)
    : 91;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Dynamic Algorithm HUD Banner */}
      <div className="mb-6 p-4 rounded-2xl glass-panel border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 via-slate-900/60 to-purple-950/40 flex flex-wrap items-center justify-between gap-4 shadow-lg shadow-cyan-950/20">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 animate-pulse">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[11px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
                Live Algorithm Engine
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-950 border border-cyan-700/50 text-cyan-300">
                Confidence: {interestProfile?.confidence_level || 'High'}
              </span>
            </div>
            <p className="text-xs text-slate-200 mt-0.5">
              Primary Inferred Vector: <b className="text-white font-mono">{topDomain}</b> ({topDomainScore}%)
            </p>
          </div>
        </div>

        {/* Algorithm Feedback Delta Alert */}
        {recentAlgorithmDelta && (
          <div className="px-3 py-1.5 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-mono flex items-center space-x-2 animate-bounce">
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            <span>
              Algorithm Adjusted: <b>{recentAlgorithmDelta.delta}</b> ({recentAlgorithmDelta.domain})
            </span>
          </div>
        )}

        {/* Feed Sorting Strategy Switcher */}
        <div className="flex items-center space-x-2 bg-slate-950/80 p-1 rounded-xl border border-slate-800 text-xs">
          <span className="text-[10px] font-mono text-slate-500 uppercase px-2">Sort Mode:</span>
          <button
            onClick={() => { setFeedSortMode('ai_adaptive'); setCurrentIndex(0); }}
            className={`px-3 py-1 rounded-lg transition-all flex items-center space-x-1 font-mono text-xs ${
              feedSortMode === 'ai_adaptive'
                ? 'bg-cyan-500 text-white font-bold shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>AI Adaptive</span>
          </button>
          <button
            onClick={() => { setFeedSortMode('highest_edu'); setCurrentIndex(0); }}
            className={`px-3 py-1 rounded-lg transition-all flex items-center space-x-1 font-mono text-xs ${
              feedSortMode === 'highest_edu'
                ? 'bg-purple-600 text-white font-bold shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <GraduationCap className="w-3 h-3" />
            <span>Highest Edu</span>
          </button>
          <button
            onClick={() => { setFeedSortMode('catalog'); setCurrentIndex(0); }}
            className={`px-3 py-1 rounded-lg transition-all flex items-center space-x-1 font-mono text-xs ${
              feedSortMode === 'catalog'
                ? 'bg-slate-700 text-white font-bold shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3 h-3" />
            <span>Default</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Side: Vertical Reel Player */}
        <div className="w-full lg:w-[480px] mx-auto flex flex-col items-center">
          {/* Category Filter Pills */}
          <div className="w-full flex items-center space-x-1.5 overflow-x-auto pb-3 mb-3 scrollbar-none text-xs">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setCurrentIndex(0);
                }}
                className={`px-3 py-1.5 rounded-full font-mono whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-cyan-500 text-white font-bold shadow-md shadow-cyan-500/20'
                    : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Player Shell */}
          {currentReel && (
            <ReelPlayer
              reel={currentReel}
              onNext={handleNext}
              onPrev={handlePrev}
            />
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between w-full max-w-sm sm:max-w-md mt-4 px-2">
            <button
              onClick={handlePrev}
              className="flex items-center space-x-1 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs hover:bg-slate-800"
            >
              <ChevronUp className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <span className="text-xs font-mono text-slate-500">
              Reel {currentIndex + 1} of {activeReels.length}
            </span>

            <button
              onClick={handleNext}
              className="flex items-center space-x-1 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs hover:bg-slate-800"
            >
              <span>Next</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Side: Live Algorithm Insights & Dynamic Next Prediction */}
        <div className="w-full lg:flex-1 space-y-6">
          {/* Real-time Best Next Reel Preview Card */}
          {recommendations?.best_next_reel && (
            <div className="glass-panel p-5 rounded-2xl border border-cyan-500/40 bg-cyan-950/20">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-xs font-mono uppercase font-bold text-cyan-300">
                    Live Predicted Best Next Reel
                  </h3>
                </div>
                <span className="font-mono text-xs font-bold text-emerald-400 px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-700/50">
                  {Math.round(recommendations.best_next_reel.overall_score * 100)}% Match
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-start space-x-3">
                <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                  <Play className="w-4 h-4 fill-cyan-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-white truncate">
                    {recommendations.best_next_reel.recommended_reel.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {recommendations.best_next_reel.why_explanation}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex justify-between items-center text-xs">
                <span className="font-mono text-[10px] text-slate-400">
                  Domain: <b className="text-slate-200">{recommendations.best_next_reel.primary_interest_detected}</b>
                </span>
                <Link
                  to="/recommendations"
                  className="text-cyan-400 hover:text-cyan-300 font-mono font-semibold flex items-center space-x-1"
                >
                  <span>Inspect Full Explanation →</span>
                </Link>
              </div>
            </div>
          )}

          {/* Quick Benchmark Helper Card */}
          <div className="glass-panel p-5 rounded-2xl border border-amber-500/30 bg-amber-950/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
                <h3 className="text-xs font-bold font-mono uppercase text-amber-300">
                  Built-in Benchmark Trap Simulator
                </h3>
              </div>
              <span className="text-[10px] font-mono text-amber-400/80 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/40">
                Evaluation Test 1
              </span>
            </div>

            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Auto-simulate interactions with <b>Java Meme + Bug at 2 AM + LeetCode Joke + M3 Teardown</b> to test if the algorithm abstracts to <b>Software Engineering & Technology</b> without falling into the Java meme loop.
            </p>

            <div className="mt-3 flex gap-3">
              <button
                onClick={handleSimulateTrap1}
                className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 font-bold rounded-xl text-xs hover:opacity-90 shadow-md flex items-center space-x-1.5 transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-slate-950" />
                <span>Simulate Surface Trap Sequence</span>
              </button>

              <Link
                to="/recommendations"
                className="px-4 py-2 bg-slate-900 border border-slate-700 text-slate-200 font-semibold rounded-xl text-xs hover:bg-slate-800 transition-all flex items-center space-x-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>View Generated Recommendation</span>
              </Link>
            </div>
          </div>

          {/* Live Inferred Interests Mini Widget */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <BrainCircuit className="w-4 h-4 text-cyan-400" />
                <h3 className="text-xs font-mono uppercase font-bold text-slate-200">
                  Live Inferred Profile (Real-time)
                </h3>
              </div>
              <Link to="/interests" className="text-xs text-cyan-400 hover:underline font-mono">
                Tune Profile →
              </Link>
            </div>

            {interestProfile?.interest_vector && Object.keys(interestProfile.interest_vector).length > 0 ? (
              <div className="space-y-2.5">
                {Object.entries(interestProfile.interest_vector).slice(0, 5).map(([domain, score]) => (
                  <div key={domain} className="text-xs">
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-300">{domain}</span>
                      <span className="font-mono text-cyan-400 font-semibold">{Math.round(score * 100)}%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full transition-all duration-500"
                        style={{ width: `${Math.round(score * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic">No signals recorded yet. Like, save, or watch reels on the left to train profile.</p>
            )}
          </div>

          {/* Reel Catalog Grid Quick Selector */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800">
            <div className="flex items-center space-x-2 mb-3">
              <Layers className="w-4 h-4 text-indigo-400" />
              <h3 className="text-xs font-mono uppercase font-bold text-slate-200">
                Catalog Dataset Quick Switch
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeReels.map((r, i) => (
                <button
                  key={r.id || r.reel_id}
                  onClick={() => {
                    const idx = activeReels.findIndex(f => f.reel_id === r.reel_id);
                    if (idx !== -1) setCurrentIndex(idx);
                  }}
                  className={`p-2.5 rounded-xl border text-left text-xs transition-all flex items-start space-x-2 ${
                    currentReel.reel_id === r.reel_id
                      ? 'bg-cyan-950/60 border-cyan-500/50 text-cyan-300'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  <span className="font-mono text-[10px] text-slate-500 mt-0.5">#{i + 1}</span>
                  <div className="flex-1 truncate">
                    <p className="font-semibold text-slate-200 truncate">{r.title}</p>
                    <span className="text-[10px] text-slate-500 font-mono">{r.category}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

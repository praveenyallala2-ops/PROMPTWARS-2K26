import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ChevronUp,
  ChevronDown,
  Layers,
  BrainCircuit,
  Zap,
  Filter,
  Play,
  RotateCcw
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ReelPlayer } from '../components/ReelPlayer';

export const FeedPage: React.FC = () => {
  const { reels, recordInteraction, interestProfile, generateRecommendations } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Programming memes', 'Entertainment', 'Career', 'Gadgets', 'AI', 'Software Engineering', 'Cybersecurity', 'System Design'];

  const filteredReels = selectedCategory === 'All'
    ? reels
    : reels.filter(r => r.category === selectedCategory);

  const currentReel = filteredReels[currentIndex] || reels[0];

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % filteredReels.length);
  };

  const handlePrev = () => {
    setCurrentIndex(prev => (prev - 1 + filteredReels.length) % filteredReels.length);
  };

  // 1-Click Trap 1 Simulation runner
  const handleSimulateTrap1 = async () => {
    // 1. Java meme like
    await recordInteraction('reel_java_meme', 'like', 25, 1.0, true);
    // 2. Dev lifestyle like
    await recordInteraction('reel_dev_lifestyle', 'like', 35, 1.0, false);
    // 3. Interview joke watch
    await recordInteraction('reel_interview_joke', 'watch', 40, 0.95, false);
    // 4. Laptop review save
    await recordInteraction('reel_laptop_review', 'save', 58, 1.0, false);

    await generateRecommendations();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Side / Mobile Center: Vertical Reel Player Container */}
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
              Reel {currentIndex + 1} of {filteredReels.length}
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

        {/* Right Side: Live Telemetry & Abstraction Insights */}
        <div className="w-full lg:flex-1 space-y-6">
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
              Auto-simulate interactions with <b>Java Meme + Bug at 2 AM + LeetCode Joke + M3 Teardown</b> to test if the system abstracts to <b>Software Engineering & Technology</b> without falling into the Java meme loop.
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
                  Live Inferred Profile
                </h3>
              </div>
              <Link to="/interests" className="text-xs text-cyan-400 hover:underline font-mono">
                Full Graph →
              </Link>
            </div>

            {interestProfile?.interest_vector && Object.keys(interestProfile.interest_vector).length > 0 ? (
              <div className="space-y-2.5">
                {Object.entries(interestProfile.interest_vector).slice(0, 4).map(([domain, score]) => (
                  <div key={domain} className="text-xs">
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-300">{domain}</span>
                      <span className="font-mono text-cyan-400 font-semibold">{Math.round(score * 100)}%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${Math.round(score * 100)}%` }} />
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
              {reels.map((r, i) => (
                <button
                  key={r.id || r.reel_id}
                  onClick={() => {
                    const idx = filteredReels.findIndex(f => f.reel_id === r.reel_id);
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

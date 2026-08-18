import React, { useState } from 'react';
import { Settings as SettingsIcon, Sliders, CheckCircle2, RotateCcw, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScoringWeights } from '../types';
import { DEFAULT_SCORING_WEIGHTS } from '../services/mockData';

export const SettingsPage: React.FC = () => {
  const { scoringWeights, updateWeights } = useApp();
  const [weights, setWeights] = useState<ScoringWeights>(scoringWeights);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSliderChange = (key: keyof ScoringWeights, value: number) => {
    setWeights(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = async () => {
    await updateWeights(weights);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleReset = async () => {
    setWeights(DEFAULT_SCORING_WEIGHTS);
    await updateWeights(DEFAULT_SCORING_WEIGHTS);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const weightSliders: { key: keyof ScoringWeights; label: string; desc: string }[] = [
    { key: 'interest_match', label: 'Interest Match Weight', desc: 'Alignment with user inferred broader conceptual vector' },
    { key: 'semantic_relevance', label: 'Semantic Relevance Weight', desc: 'Cosine similarity across domain ontology representations' },
    { key: 'engagement_prediction', label: 'Engagement Prediction Weight', desc: 'Estimated watch-through affinity & creator affinity' },
    { key: 'educational_value', label: 'Educational Value Weight', desc: 'Technical depth, rigor, and Bloom taxonomy rating' },
    { key: 'content_quality', label: 'Content Quality Weight', desc: 'Verified creator credibility & technical validity' },
    { key: 'feedback_signal', label: 'Feedback Signal Weight', desc: 'Recency boost from likes, saves, and historical actions' },
    { key: 'career_relevance', label: 'Career / Tech Relevance Weight', desc: 'Focus on technology disciplines and professional growth' },
    { key: 'hype_penalty_factor', label: 'Hype Risk Penalty Factor (γ)', desc: 'Multiplicative penalty subtracted for clickbait claims' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-2">
            <Sliders className="w-3.5 h-3.5" />
            <span>Configurable Scoring Architecture</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Scoring Framework Settings</h1>
          <p className="text-xs text-slate-400 mt-1">
            Centrally stored algorithm weights (Section 10 & 16 of specification).
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 text-xs font-semibold hover:bg-slate-800 transition-all flex items-center space-x-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
            <span>Reset Defaults</span>
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-semibold hover:opacity-90 shadow-md shadow-cyan-500/20"
          >
            Apply Scoring Changes
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-3 bg-emerald-950/80 border border-emerald-500/50 rounded-xl text-emerald-300 text-xs font-mono flex items-center space-x-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Scoring weights updated and live recommendations recomputed!</span>
        </div>
      )}

      {/* Sliders Grid */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-6">
        {weightSliders.map(s => {
          const val = weights[s.key];
          const isPenalty = s.key === 'hype_penalty_factor';

          return (
            <div key={s.key} className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800">
              <div className="flex justify-between items-center mb-1 text-xs">
                <span className="font-semibold text-slate-200">{s.label}</span>
                <span className={`font-mono font-bold ${isPenalty ? 'text-rose-400' : 'text-cyan-400'}`}>
                  {val.toFixed(2)} ({Math.round(val * 100)}%)
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mb-3">{s.desc}</p>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={val}
                onChange={(e) => handleSliderChange(s.key, parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

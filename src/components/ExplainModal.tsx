import React from 'react';
import { Sparkles, X, CheckCircle2, ShieldCheck, Cpu, ArrowRight } from 'lucide-react';
import { RecommendationItem } from '../types';
import { ScoreBreakdownCard } from './ScoreBreakdownCard';

interface ExplainModalProps {
  recommendation: RecommendationItem | null;
  onClose: () => void;
}

export const ExplainModal: React.FC<ExplainModalProps> = ({ recommendation, onClose }) => {
  if (!recommendation) return null;

  const reel = recommendation.recommended_reel;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0d1322] border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl my-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/40">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">Explainable AI (XAI) Inspector</h3>
              <p className="text-xs text-slate-400 font-mono">Why did the agent recommend this specific Reel?</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Inferred Context & Evidence */}
        <div className="my-6 space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl">
            <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold block mb-1">
              Natural Language Recommendation Rationale
            </span>
            <p className="text-sm text-slate-100 leading-relaxed font-normal">
              "{recommendation.why_explanation}"
            </p>
          </div>

          {/* Evidence Chain */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
            <div className="bg-slate-900/70 p-3 rounded-xl border border-slate-800/80">
              <span className="text-[10px] text-slate-400 block mb-0.5 uppercase">Primary Inferred Domain</span>
              <span className="font-bold text-cyan-300">{recommendation.primary_interest_detected}</span>
            </div>
            <div className="bg-slate-900/70 p-3 rounded-xl border border-slate-800/80">
              <span className="text-[10px] text-slate-400 block mb-0.5 uppercase">Confidence Level</span>
              <span className={`font-bold ${
                recommendation.confidence === 'High' ? 'text-emerald-400' : 'text-indigo-400'
              }`}>{recommendation.confidence}</span>
            </div>
            <div className="bg-slate-900/70 p-3 rounded-xl border border-slate-800/80">
              <span className="text-[10px] text-slate-400 block mb-0.5 uppercase">Educational Depth</span>
              <span className="font-bold text-emerald-400">
                {Math.round((reel.educational_value || 0.5) * 100)}% Rigor
              </span>
            </div>
          </div>

          {/* Component Score Equation Breakdown */}
          {recommendation.component_scores && (
            <ScoreBreakdownCard
              scores={recommendation.component_scores}
              overallScore={recommendation.overall_score}
            />
          )}
        </div>

        {/* Footer Action */}
        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-indigo-600 text-white hover:opacity-95 shadow-md shadow-cyan-500/20"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
};

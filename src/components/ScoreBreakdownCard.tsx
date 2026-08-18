import React from 'react';
import { ComponentScores } from '../types';
import { Cpu, Zap, GraduationCap, Award, ThumbsUp, Briefcase, AlertTriangle, Layers } from 'lucide-react';

interface ScoreBreakdownCardProps {
  scores: ComponentScores;
  overallScore: number;
}

export const ScoreBreakdownCard: React.FC<ScoreBreakdownCardProps> = ({ scores, overallScore }) => {
  const components = [
    { label: 'Interest Profile Match', weight: '25%', value: scores.interest_match, icon: Cpu, color: 'text-cyan-400', bar: 'bg-cyan-500' },
    { label: 'Semantic Relevance', weight: '20%', value: scores.semantic_relevance, icon: Layers, color: 'text-indigo-400', bar: 'bg-indigo-500' },
    { label: 'Engagement Prediction', weight: '15%', value: scores.engagement_prediction, icon: Zap, color: 'text-amber-400', bar: 'bg-amber-500' },
    { label: 'Educational Value', weight: '15%', value: scores.educational_value, icon: GraduationCap, color: 'text-emerald-400', bar: 'bg-emerald-500' },
    { label: 'Content Quality', weight: '10%', value: scores.content_quality, icon: Award, color: 'text-purple-400', bar: 'bg-purple-500' },
    { label: 'Feedback Signal', weight: '10%', value: scores.feedback_signal, icon: ThumbsUp, color: 'text-blue-400', bar: 'bg-blue-500' },
    { label: 'Career / Tech Relevance', weight: '5%', value: scores.career_relevance, icon: Briefcase, color: 'text-teal-400', bar: 'bg-teal-500' },
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-800">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h4 className="text-xs font-mono uppercase font-bold text-slate-300">Composite Scoring Formula Breakdown</h4>
          <p className="text-[11px] text-slate-400">Multi-criteria decision equation with hype penalty subtraction</p>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-mono uppercase text-slate-400 block">Overall Match</span>
          <span className="text-lg font-mono font-bold text-cyan-400">{Math.round(overallScore * 100)}%</span>
        </div>
      </div>

      <div className="space-y-3 mt-4">
        {components.map((c, i) => {
          const Icon = c.icon;
          const percentage = Math.round(c.value * 100);
          return (
            <div key={i} className="text-xs">
              <div className="flex justify-between items-center mb-1">
                <span className="text-slate-300 flex items-center space-x-1.5">
                  <Icon className={`w-3.5 h-3.5 ${c.color}`} />
                  <span>{c.label}</span>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-800/80 px-1 py-0.2 rounded">
                    w={c.weight}
                  </span>
                </span>
                <span className="font-mono text-slate-200 font-semibold">{percentage}%</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className={`h-full ${c.bar}`} style={{ width: `${percentage}%` }} />
              </div>
            </div>
          );
        })}

        {/* Subtracted Hype Risk Penalty */}
        <div className="pt-2 border-t border-slate-800 text-xs">
          <div className="flex justify-between items-center mb-1 text-rose-400 font-semibold">
            <span className="flex items-center space-x-1.5">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Hype Risk Penalty (Subtracted)</span>
              <span className="text-[10px] font-mono text-rose-400/80 bg-rose-950/60 px-1 py-0.2 rounded border border-rose-800/50">
                γ=0.40
              </span>
            </span>
            <span className="font-mono">-{Math.round(scores.hype_penalty * 100)}%</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-rose-500" style={{ width: `${Math.min(100, scores.hype_penalty * 100 * 2)}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
};

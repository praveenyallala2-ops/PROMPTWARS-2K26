import React from 'react';
import { BrainCircuit, Sparkles, ArrowRight, Plus, Minus, Sliders } from 'lucide-react';
import { UserInterestProfile } from '../types';
import { useApp } from '../context/AppContext';

interface InterestRadarChartProps {
  profile: UserInterestProfile | null;
}

export const InterestRadarChart: React.FC<InterestRadarChartProps> = ({ profile }) => {
  const { boostDomain, suppressDomain } = useApp();

  if (!profile || !profile.interest_vector || Object.keys(profile.interest_vector).length === 0) {
    return (
      <div className="glass-panel p-8 rounded-2xl text-center border border-slate-800">
        <BrainCircuit className="w-12 h-12 text-slate-600 mx-auto mb-3 animate-pulse" />
        <h3 className="text-base font-semibold text-slate-300">No Interactions Analyzed Yet</h3>
        <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
          Start watching and interacting with reels in the Discover Feed to see your AI interest profile generate in real-time.
        </p>
      </div>
    );
  }

  const sortedVector = Object.entries(profile.interest_vector).sort((a, b) => b[1] - a[1]);
  const confidence = profile.confidence_level || 'Medium';

  return (
    <div className="space-y-6">
      {/* Top Header & Confidence Calibration */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800/80 bg-gradient-to-b from-slate-900/60 to-slate-950/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/60">
          <div>
            <div className="flex items-center space-x-2">
              <BrainCircuit className="w-5 h-5 text-cyan-400" />
              <h2 className="text-lg font-bold text-white tracking-tight">Dynamic Inferred Interest Profile</h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Abstracted conceptual strength vector calculated from multi-signal interactions. You can fine-tune or steer the algorithm below.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono text-slate-400">Confidence Calibration:</span>
            <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider border ${
              confidence === 'High' ? 'bg-emerald-950 text-emerald-400 border-emerald-700/60 shadow-sm shadow-emerald-900/50' :
              confidence === 'Medium' ? 'bg-indigo-950 text-indigo-300 border-indigo-700/60' :
              'bg-slate-900 text-slate-400 border-slate-700'
            }`}>
              {confidence}
            </span>
          </div>
        </div>

        {/* Vector Bar Visualizer with Real-time Tuning Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
          {sortedVector.map(([domain, score], index) => {
            const percentage = Math.round(score * 100);
            return (
              <div key={domain} className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800/90 hover:border-cyan-500/40 transition-colors">
                <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
                  <span className="text-slate-200 flex items-center space-x-2">
                    <span className="w-5 h-5 rounded-md bg-slate-800 text-cyan-400 text-[10px] font-mono flex items-center justify-center font-bold">
                      {index + 1}
                    </span>
                    <span>{domain}</span>
                  </span>
                  
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-cyan-400 font-bold">{percentage}%</span>
                    {/* Interactive Boost / Suppress Steerers */}
                    <button
                      onClick={() => boostDomain(domain, 0.15)}
                      title={`Boost ${domain} (+15%)`}
                      className="p-1 rounded bg-slate-800 hover:bg-emerald-900/60 text-slate-400 hover:text-emerald-300 border border-slate-700/50 transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => suppressDomain(domain, 0.20)}
                      title={`Suppress ${domain} (-20%)`}
                      className="p-1 rounded bg-slate-800 hover:bg-rose-900/60 text-slate-400 hover:text-rose-300 border border-slate-700/50 transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <div className="w-full bg-slate-800/90 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-700/40">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      index === 0 ? 'bg-gradient-to-r from-cyan-500 to-indigo-500 shadow-sm shadow-cyan-500/50' :
                      index === 1 ? 'bg-gradient-to-r from-indigo-500 to-purple-500' :
                      index === 2 ? 'bg-gradient-to-r from-purple-500 to-pink-500' :
                      'bg-gradient-to-r from-slate-500 to-cyan-600'
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Signature Abstraction Flow (How we inferred this) */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800/80">
        <div className="flex items-center space-x-2 mb-4">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-200">
            How We Inferred This (Abstraction Trail)
          </h3>
        </div>

        <p className="text-xs text-slate-400 mb-4 leading-relaxed">
          The system translates surface-level entertainment, memes, and lifestyle consumption into foundational engineering and technology concepts without literal keyword matching.
        </p>

        <div className="space-y-3">
          {profile.abstraction_trail?.map((item, idx) => (
            <div key={idx} className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
              <div className="flex-1">
                <span className="text-[10px] font-mono text-slate-400 uppercase block">Surface Interaction:</span>
                <span className="font-semibold text-slate-100">{item.surface_reel}</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {item.surface_topics?.map((t: string, i: number) => (
                    <span key={i} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="hidden md:flex items-center text-slate-500">
                <ArrowRight className="w-4 h-4 text-cyan-400 animate-pulse" />
              </div>

              <div className="flex-1 md:text-right">
                <span className="text-[10px] font-mono text-cyan-400 uppercase block">Inferred Domain Concept:</span>
                <div className="flex md:justify-end flex-wrap gap-1 mt-1">
                  {item.inferred_domains?.map((d: string, i: number) => (
                    <span key={i} className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800/60">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

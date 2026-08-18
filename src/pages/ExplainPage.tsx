import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Sparkles, ArrowLeft, BrainCircuit, ShieldCheck, Cpu, Layers, Download, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScoreBreakdownCard } from '../components/ScoreBreakdownCard';

export const ExplainPage: React.FC = () => {
  const { id } = useParams();
  const { recommendations } = useApp();
  const [downloaded, setDownloaded] = useState(false);

  const currentRec = recommendations?.best_next_reel?.id === id
    ? recommendations?.best_next_reel
    : recommendations?.alternatives?.find(a => a.id === id) || recommendations?.best_next_reel;

  const handleExportXAI = () => {
    if (!currentRec) return;
    const exportData = {
      recommendation_id: currentRec.id,
      timestamp: currentRec.generated_at,
      target_reel: currentRec.recommended_reel,
      inferred_primary_interest: currentRec.primary_interest_detected,
      confidence: currentRec.confidence,
      overall_match_score: currentRec.overall_score,
      why_explanation: currentRec.why_explanation,
      component_scores: currentRec.component_scores,
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `nexusreel_xai_audit_${currentRec.recommended_reel.reel_id}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  if (!currentRec) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-white">Recommendation Details Not Found</h2>
        <Link to="/recommendations" className="text-cyan-400 text-sm mt-3 inline-block hover:underline">
          ← Return to Recommendations
        </Link>
      </div>
    );
  }

  const reel = currentRec.recommended_reel;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <Link
          to="/recommendations"
          className="inline-flex items-center space-x-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Recommendations</span>
        </Link>

        <button
          onClick={handleExportXAI}
          className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 text-xs font-semibold hover:bg-slate-800 hover:text-white flex items-center space-x-1.5 transition-all"
        >
          {downloaded ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Download className="w-3.5 h-3.5 text-cyan-400" />}
          <span>{downloaded ? 'Audit Exported!' : 'Export XAI Audit (JSON)'}</span>
        </button>
      </div>

      <div className="glass-panel p-8 rounded-3xl border border-cyan-500/30 shadow-2xl space-y-6">
        <div className="flex items-center space-x-3 pb-4 border-b border-slate-800">
          <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/40">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">Full Explainability (XAI) Report</h1>
            <p className="text-xs text-slate-400 font-mono">
              Audit trail for candidate "{reel.title}"
            </p>
          </div>
        </div>

        {/* Causal Narrative */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800">
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold block mb-1">
            System Inference Narrative
          </span>
          <p className="text-sm text-slate-100 leading-relaxed font-normal">
            "{currentRec.why_explanation}"
          </p>
        </div>

        {/* Evidence Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
          <div className="p-4 bg-slate-900/70 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 block mb-1 uppercase">Inferred Target</span>
            <span className="text-sm font-bold text-cyan-300">{currentRec.primary_interest_detected}</span>
          </div>
          <div className="p-4 bg-slate-900/70 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 block mb-1 uppercase">Evidence Strength</span>
            <span className="text-sm font-bold text-emerald-400">{currentRec.confidence} Confidence</span>
          </div>
          <div className="p-4 bg-slate-900/70 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 block mb-1 uppercase">Bloom Taxonomy Depth</span>
            <span className="text-sm font-bold text-indigo-300">Level 4 — Analysis</span>
          </div>
        </div>

        {/* Component Score Equation Breakdown */}
        {currentRec.component_scores && (
          <ScoreBreakdownCard
            scores={currentRec.component_scores}
            overallScore={currentRec.overall_score}
          />
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BrainCircuit, Sparkles, RefreshCw, Layers, ArrowRight, Info, Download, Check, Play, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { InterestRadarChart } from '../components/InterestRadarChart';

export const InterestsPage: React.FC = () => {
  const { interestProfile, refreshProfile, generateRecommendations, recordInteraction } = useApp();
  const [downloaded, setDownloaded] = useState(false);
  const [activePreset, setActivePreset] = useState<string | null>(null);

  const handleRefresh = async () => {
    await refreshProfile();
    await generateRecommendations();
  };

  const handleExportJSON = () => {
    if (!interestProfile) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(interestProfile, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `nexusreel_inferred_profile_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  // Quick Preset Profiles for immediate testing
  const handleApplyPreset = async (presetName: string) => {
    setActivePreset(presetName);
    if (presetName === 'sre_devops') {
      await recordInteraction('reel_dev_lifestyle', 'like', 35, 1.0, true);
      await recordInteraction('reel_java_meme', 'like', 25, 1.0, false);
      await recordInteraction('reel_target_debugging', 'save', 65, 1.0, false);
    } else if (presetName === 'ai_research') {
      await recordInteraction('reel_target_ai_transformers', 'like', 72, 1.0, true);
      await recordInteraction('reel_ai_hype_trap', 'skip', 3, 0.05, false); // Quick skip on hype
    } else if (presetName === 'cyber_appsec') {
      await recordInteraction('reel_target_sql_security', 'save', 54, 1.0, true);
      await recordInteraction('reel_interview_joke', 'like', 40, 1.0, false);
    } else if (presetName === 'hardware_silicon') {
      await recordInteraction('reel_laptop_review', 'save', 58, 1.0, true);
      await recordInteraction('reel_gaming_setup', 'watch', 20, 0.6, false);
    }
    await refreshProfile();
    await generateRecommendations();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-2">
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>Signature Feature: Multi-Layer Interest Abstraction</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Interest Analysis & Taxonomy Graph
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            Inspect the AI agent's internal abstraction pipeline mapping your surface entertainment clicks into higher-order software engineering and computing vectors.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleExportJSON}
            className="px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 text-xs font-semibold hover:bg-slate-800 hover:text-white flex items-center space-x-1.5 transition-all"
            title="Download Inferred Vector JSON"
          >
            {downloaded ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Download className="w-3.5 h-3.5 text-cyan-400" />}
            <span>{downloaded ? 'Exported!' : 'Export JSON'}</span>
          </button>

          <button
            onClick={handleRefresh}
            className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 text-xs font-semibold hover:bg-slate-800 hover:text-white flex items-center space-x-1.5 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
            <span>Re-Analyze</span>
          </button>

          <Link
            to="/recommendations"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-semibold hover:opacity-90 shadow-lg shadow-cyan-500/20 flex items-center space-x-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>View Best Next Reel</span>
          </Link>
        </div>
      </div>

      {/* Interactive Quick Persona Presets */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 bg-slate-950/40">
        <div className="flex items-center space-x-2 mb-3">
          <Zap className="w-4 h-4 text-amber-400" />
          <h3 className="text-xs font-mono font-bold uppercase text-slate-300">
            Simulate Learner Profile Presets (1-Click Test)
          </h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <button
            onClick={() => handleApplyPreset('sre_devops')}
            className={`p-3 rounded-xl border text-left transition-all ${
              activePreset === 'sre_devops'
                ? 'bg-cyan-950/80 border-cyan-500 text-cyan-200'
                : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
          >
            <span className="font-bold text-white block mb-0.5">🛠️ SRE & Debugging</span>
            <span className="text-[10px] text-slate-400 font-mono">Trap 1 Sequence</span>
          </button>

          <button
            onClick={() => handleApplyPreset('ai_research')}
            className={`p-3 rounded-xl border text-left transition-all ${
              activePreset === 'ai_research'
                ? 'bg-cyan-950/80 border-cyan-500 text-cyan-200'
                : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
          >
            <span className="font-bold text-white block mb-0.5">🧠 AI & Transformers</span>
            <span className="text-[10px] text-slate-400 font-mono">Hype-filtered Math</span>
          </button>

          <button
            onClick={() => handleApplyPreset('cyber_appsec')}
            className={`p-3 rounded-xl border text-left transition-all ${
              activePreset === 'cyber_appsec'
                ? 'bg-cyan-950/80 border-cyan-500 text-cyan-200'
                : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
          >
            <span className="font-bold text-white block mb-0.5">🛡️ Cybersecurity</span>
            <span className="text-[10px] text-slate-400 font-mono">SQLi & Defensive</span>
          </button>

          <button
            onClick={() => handleApplyPreset('hardware_silicon')}
            className={`p-3 rounded-xl border text-left transition-all ${
              activePreset === 'hardware_silicon'
                ? 'bg-cyan-950/80 border-cyan-500 text-cyan-200'
                : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
          >
            <span className="font-bold text-white block mb-0.5">💻 Hardware & Silicon</span>
            <span className="text-[10px] text-slate-400 font-mono">ARM vs Snapdragon</span>
          </button>
        </div>
      </div>

      {/* Main Radar / Vector Visualizer */}
      <InterestRadarChart profile={interestProfile} />

      {/* Educational Taxonomy Reference Card */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800">
        <div className="flex items-center space-x-2 mb-3">
          <Info className="w-4 h-4 text-cyan-400" />
          <h3 className="text-xs font-bold font-mono uppercase text-slate-300">
            Abstraction Rules & Knowledge Graph Taxonomy
          </h3>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          The ontology graph maps literal surface triggers (e.g. <code>#java</code>, <code>#bug</code>, <code>#laptop</code>, <code>#interview</code>) through intermediate sub-branches (Memory Management, SRE Debugging, Computer Architecture) to parent knowledge domains (<b>Software Engineering, Hardware Architecture, Algorithms</b>).
        </p>
      </div>
    </div>
  );
};

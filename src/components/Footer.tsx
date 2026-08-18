import React from 'react';
import { Sparkles, Terminal, ShieldCheck, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-[#060911] text-slate-400 py-10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-bold text-white tracking-tight">NexusReel AI</span>
            </div>
            <p className="text-xs text-slate-400 max-w-md leading-relaxed">
              An AI-powered technology recommendation agent converting idle short-form scrolling into structured software engineering and computing knowledge.
            </p>
            <div className="flex items-center space-x-4 mt-4 text-[11px] font-mono text-cyan-400/80">
              <span className="flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Hype-Filter Active</span>
              </span>
              <span className="flex items-center space-x-1">
                <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                <span>Explainable AI (XAI)</span>
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3 font-mono">Platform</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/feed" className="hover:text-cyan-400 transition-colors">Reel Interaction Feed</Link></li>
              <li><Link to="/interests" className="hover:text-cyan-400 transition-colors">Interest Abstraction Graph</Link></li>
              <li><Link to="/recommendations" className="hover:text-cyan-400 transition-colors">Best Next Reel</Link></li>
              <li><Link to="/saved" className="hover:text-cyan-400 transition-colors">Saved Bookmarks</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3 font-mono">Evaluation & Core</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/admin" className="hover:text-cyan-400 transition-colors">Admin & Trap Benchmarks</Link></li>
              <li><Link to="/settings" className="hover:text-cyan-400 transition-colors">Scoring Weights Config</Link></li>
              <li><a href="/docs" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors flex items-center space-x-1">
                <Terminal className="w-3 h-3 text-amber-400" />
                <span>FastAPI Docs (Swagger)</span>
              </a></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© 2026 NexusReel AI. Built strictly as per Master AI/ML & UX Prompt Specification.</p>
          <div className="flex space-x-6 mt-3 sm:mt-0 font-mono text-[11px]">
            <span>FastAPI + SQLAlchemy</span>
            <span>React + TypeScript</span>
            <span>Zero Hallucination</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

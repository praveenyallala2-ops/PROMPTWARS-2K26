import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  BrainCircuit,
  ShieldCheck,
  Zap,
  TrendingUp,
  Cpu,
  Layers,
  CheckCircle2,
  PlaySquare,
  BarChart3
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const LandingPage: React.FC = () => {
  const { session } = useApp();

  return (
    <div className="relative overflow-hidden pt-6 pb-16">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] hero-gradient pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto pt-8 sm:pt-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI-Powered Short-Form Technology Recommendation Agent</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Turn Casual Scrolling Into <br />
            <span className="text-gradient">Real Engineering Skills</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Students spend hours scrolling tech memes, coding jokes, and setup videos. NexusReel AI infers your deeper underlying interests, filters out clickbait hype, and recommends high-value computer science reels with full explainability.
          </p>

          {/* Call to Actions */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/feed"
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white font-semibold text-sm hover:opacity-95 shadow-xl shadow-cyan-500/25 flex items-center justify-center space-x-2 group transition-all"
            >
              <PlaySquare className="w-4 h-4" />
              <span>Launch Discover Feed</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/recommendations"
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-slate-900 border border-slate-700 text-slate-200 font-semibold text-sm hover:bg-slate-800 hover:text-white transition-all flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Inspect Best Next Reel</span>
            </Link>
          </div>

          {/* Quick Metrics Badge */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto pt-8 border-t border-slate-800/80">
            <div className="p-3">
              <span className="text-2xl font-bold font-mono text-cyan-400">94%+</span>
              <p className="text-xs text-slate-400 mt-0.5">Recommendation Match</p>
            </div>
            <div className="p-3">
              <span className="text-2xl font-bold font-mono text-emerald-400">100%</span>
              <p className="text-xs text-slate-400 mt-0.5">Trap Tests Passed</p>
            </div>
            <div className="p-3">
              <span className="text-2xl font-bold font-mono text-purple-400">0.40</span>
              <p className="text-xs text-slate-400 mt-0.5">Hype Penalty Factor</p>
            </div>
            <div className="p-3">
              <span className="text-2xl font-bold font-mono text-amber-400">XAI</span>
              <p className="text-xs text-slate-400 mt-0.5">Explainable Decisions</p>
            </div>
          </div>
        </div>

        {/* Core Product Principle Showcase (Section 3 of PDF) */}
        <div className="mt-20 glass-panel p-8 sm:p-10 rounded-3xl border border-cyan-500/20 max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold">
              Core Product Principle
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              "Do not recommend what the student watched. <br />
              <span className="text-gradient">Infer why the student was interested in it."</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Shallow System */}
            <div className="p-5 rounded-2xl bg-rose-950/20 border border-rose-900/40">
              <div className="flex items-center space-x-2 text-rose-400 font-bold text-xs font-mono uppercase mb-3">
                <span>✕ Shallow Keyword Matching (Bad)</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Student watches: <i>Java meme + Coding joke + Laptop comparison</i>
              </p>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-rose-900/50 text-xs font-mono text-rose-300">
                👉 Shallow Conclusion: "Java" <br />
                👉 Shallow Result: Infinite loop of more Java memes.
              </div>
            </div>

            {/* NexusReel Intelligence */}
            <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-900/40">
              <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs font-mono uppercase mb-3">
                <span>✓ NexusReel Abstraction Layer (Intelligent)</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Student watches: <i>Java meme + Coding joke + Laptop comparison</i>
              </p>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-emerald-900/50 text-xs font-mono text-emerald-300">
                👉 Inferred Interest: <b>Software Engineering, Computing & System Design</b> <br />
                👉 Recommended: <b>"How Software Engineers Actually Debug Production Systems" (94% Match)</b>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Pillars Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="glass-card p-6 rounded-2xl">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/30 mb-4">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">Multi-Signal Interest Inference</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Calculates dynamic Bayesian weights across watch completion rate, replays, bookmarks, and immediate skips to construct an evolving interest profile.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center border border-purple-500/30 mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">Hype & Clickbait Detection</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Scans candidate transcripts and titles for get-rich-quick claims and generic tool listicles, actively penalizing hype risk with configurable scoring offsets.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/30 mb-4">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">Transparent Explainability (XAI)</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Never makes black-box guesses. Every recommendation comes with an audit trail, component score weights, and direct causal reasoning.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

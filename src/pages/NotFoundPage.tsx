import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, PlaySquare, Sliders, ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      <div className="glass-panel p-8 rounded-3xl border border-cyan-500/20 shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mx-auto mb-4 border border-cyan-500/30">
          <Compass className="w-8 h-8 animate-spin" style={{ animationDuration: '8s' }} />
        </div>

        <h1 className="text-2xl font-bold text-white mb-2">Recommendation Path Not Found</h1>
        <p className="text-xs text-slate-400 leading-relaxed mb-6">
          "We couldn't find a strong technology recommendation or page matching this route."
        </p>

        {/* 2 Mandatory Action Buttons from Section 35 */}
        <div className="space-y-3">
          <Link
            to="/feed"
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-cyan-500/20 hover:opacity-90 transition-all"
          >
            <PlaySquare className="w-4 h-4" />
            <span>[Analyze More Reels]</span>
          </Link>

          <Link
            to="/interests"
            className="w-full py-3 px-4 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center space-x-2 hover:bg-slate-800 transition-all"
          >
            <Sliders className="w-4 h-4 text-cyan-400" />
            <span>[Adjust Interests]</span>
          </Link>

          <Link
            to="/"
            className="block text-xs font-mono text-slate-500 hover:text-slate-300 pt-2"
          >
            ← Return to Landing Page
          </Link>
        </div>
      </div>
    </div>
  );
};

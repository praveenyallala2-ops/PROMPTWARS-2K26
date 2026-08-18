import React, { useState, useEffect } from 'react';
import { Sparkles, BrainCircuit, Cpu, Filter, Trophy } from 'lucide-react';

const PROGRESS_STEPS = [
  'Analyzing your Reel history & interactions...',
  'Extracting surface topics & taxonomies...',
  'Inferring broader computer science interests...',
  'Scanning technology catalog & candidate pool...',
  'Evaluating educational depth & Bloom taxonomy...',
  'Filtering out low-value hype & clickbait...',
  'Executing 7-attribute multi-criteria scoring...',
  'Synthesizing Explainable AI rationale...',
  'Preparing your personalized Best Next Reel!',
];

export const LoadingProgress: React.FC = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStepIndex(prev => (prev + 1) % PROGRESS_STEPS.length);
    }, 450);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel max-w-md mx-auto p-8 rounded-3xl text-center border border-cyan-500/30 shadow-2xl">
      <div className="relative w-16 h-16 mx-auto mb-6 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20 border-t-cyan-400 animate-spin" />
        <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center">
          <BrainCircuit className="w-5 h-5 text-cyan-400 animate-pulse" />
        </div>
      </div>

      <h3 className="text-base font-bold text-white mb-2">AI Recommendation Pipeline Running</h3>
      <p className="text-xs text-cyan-300 font-mono h-8 flex items-center justify-center transition-all duration-300">
        {PROGRESS_STEPS[currentStepIndex]}
      </p>

      {/* Progress Bar */}
      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-4">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-emerald-400 transition-all duration-300"
          style={{ width: `${((currentStepIndex + 1) / PROGRESS_STEPS.length) * 100}%` }}
        />
      </div>
    </div>
  );
};

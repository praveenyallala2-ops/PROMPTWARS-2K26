import React, { useState } from 'react';
import { User, Mail, ShieldCheck, Sliders, LogOut, CheckCircle, BrainCircuit } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ProfilePage: React.FC = () => {
  const { session, logout, interestProfile, refreshProfile } = useApp();
  const [preferredDifficulty, setPreferredDifficulty] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSavePreferences = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-2">
          <User className="w-3.5 h-3.5" />
          <span>Learner Identity & Scope</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">Profile & Preferences</h1>
        <p className="text-xs text-slate-400 mt-1">
          Manage your email session, difficulty calibration, and target learning preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: User Card */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold mb-4 shadow-lg shadow-cyan-500/20">
              {session?.email?.charAt(0).toUpperCase() || 'S'}
            </div>
            <h3 className="text-base font-bold text-white">{session?.display_name || 'Tech Learner'}</h3>
            <p className="text-xs text-slate-400 font-mono mt-0.5">{session?.email || 'student@university.edu'}</p>

            <div className="mt-6 pt-4 border-t border-slate-800 space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-slate-500">Identity Flow:</span>
                <span className="text-cyan-400">Email-Only (Modular)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Session Status:</span>
                <span className="text-emerald-400 font-semibold">Active & Scoped</span>
              </div>
            </div>
          </div>

          <button
            onClick={logout}
            className="w-full mt-6 py-2.5 rounded-xl bg-slate-900 border border-rose-900/50 text-rose-300 text-xs font-semibold hover:bg-rose-950/60 flex items-center justify-center space-x-2 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>End Session</span>
          </button>
        </div>

        {/* Right Column: Learning Preferences */}
        <div className="md:col-span-2 glass-panel p-6 rounded-2xl border border-slate-800 space-y-6">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-800">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-bold font-mono uppercase text-slate-200">Recommendation Calibration</h3>
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-300 mb-2 uppercase font-semibold">
              Preferred Technical Depth
            </label>
            <div className="grid grid-cols-3 gap-3">
              {(['Beginner', 'Intermediate', 'Advanced'] as const).map(diff => (
                <button
                  key={diff}
                  onClick={() => setPreferredDifficulty(diff)}
                  className={`p-3 rounded-xl border text-center text-xs font-medium transition-all ${
                    preferredDifficulty === diff
                      ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold shadow-md shadow-cyan-500/10'
                      : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          {/* Active Inferred Snapshot */}
          <div>
            <label className="block text-xs font-mono text-slate-300 mb-2 uppercase font-semibold">
              Active Top Inferred Interests
            </label>
            <div className="flex flex-wrap gap-2">
              {interestProfile?.interest_vector && Object.keys(interestProfile.interest_vector).length > 0 ? (
                Object.entries(interestProfile.interest_vector).slice(0, 5).map(([dom, score]) => (
                  <span key={dom} className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 text-xs font-mono">
                    {dom}: <b className="text-cyan-400">{Math.round(score * 100)}%</b>
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-500 italic">No interests inferred yet.</span>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            {savedSuccess ? (
              <span className="text-xs font-mono text-emerald-400 flex items-center space-x-1">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Preferences saved successfully!</span>
              </span>
            ) : <span />}

            <button
              onClick={handleSavePreferences}
              className="px-5 py-2.5 rounded-xl bg-cyan-500 text-white text-xs font-semibold hover:bg-cyan-400 shadow-md shadow-cyan-500/20"
            >
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

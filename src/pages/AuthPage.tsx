import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Sparkles, Shield, ArrowRight, UserCheck, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AuthPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, session } = useApp();
  const [email, setEmail] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      await login(email, displayName || undefined);
      navigate('/feed');
    } catch (err: any) {
      setError(err.message || 'Session initialization failed.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickDemo = async () => {
    setIsLoading(true);
    await login('student@university.edu', 'Alex Rivera');
    navigate('/feed');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="glass-panel p-8 rounded-3xl border border-cyan-500/20 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mx-auto mb-3 border border-cyan-500/30">
            <Mail className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Instant Email Access</h2>
          <p className="text-xs text-slate-400 mt-1">
            Zero friction. No passwords or OTP codes required.
          </p>
        </div>

        {error && (
          <div className="p-3 mb-4 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5 font-semibold">
              Student / Learner Email *
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. alex.cs@university.edu"
                className="w-full px-4 py-3 bg-slate-900/90 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5 font-semibold">
              Display Name (Optional)
            </label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="e.g. Alex Rivera"
              className="w-full px-4 py-3 bg-slate-900/90 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold text-sm hover:opacity-90 shadow-lg shadow-cyan-500/20 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
          >
            <UserCheck className="w-4 h-4" />
            <span>{isLoading ? 'Creating Session...' : 'Start Recommendation Session'}</span>
          </button>
        </form>

        {/* Quick Demo Pre-fill Button */}
        <div className="mt-4 pt-4 border-t border-slate-800 text-center">
          <button
            onClick={handleQuickDemo}
            className="text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors flex items-center justify-center space-x-1 mx-auto"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>One-Click Preloaded Student Demo</span>
          </button>
        </div>

        {/* Security Policy Alert (Section 28) */}
        <div className="mt-6 p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 space-y-1">
          <div className="flex items-center space-x-1.5 text-slate-300 font-semibold font-mono">
            <Info className="w-3.5 h-3.5 text-cyan-400" />
            <span>Security Policy Note:</span>
          </div>
          <p className="leading-relaxed">
            Per the modular identity specification, sessions are isolated. Personal recommendation history and saved bookmarks are scoped securely to your session token.
          </p>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  BarChart3,
  CheckCircle2,
  XCircle,
  Play,
  Layers,
  Users,
  Film,
  Zap,
  TrendingUp,
  Cpu,
  RefreshCw,
  AlertTriangle
} from 'lucide-react';
import { apiService } from '../services/api';
import { AdminAnalytics, BenchmarkResult } from '../types';

export const AdminPage: React.FC = () => {
  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null);
  const [benchmarks, setBenchmarks] = useState<BenchmarkResult[]>([]);
  const [isRunningBenchmarks, setIsRunningBenchmarks] = useState(false);
  const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(true);

  const fetchAnalytics = async () => {
    setIsLoadingAnalytics(true);
    try {
      const data = await apiService.getAdminAnalytics();
      setAnalytics(data);
    } finally {
      setIsLoadingAnalytics(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const handleRunBenchmarks = async () => {
    setIsRunningBenchmarks(true);
    try {
      const results = await apiService.runBenchmarks();
      setBenchmarks(results);
    } finally {
      setIsRunningBenchmarks(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-2">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Platform Telemetry & Benchmark Suite</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Admin & Evaluation Console</h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time analytics telemetry, multi-signal acceptance rates, and automated benchmark trap testing.
          </p>
        </div>

        <button
          onClick={handleRunBenchmarks}
          disabled={isRunningBenchmarks}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-semibold hover:opacity-90 shadow-lg shadow-cyan-500/20 flex items-center space-x-2 transition-all disabled:opacity-50"
        >
          <Play className="w-3.5 h-3.5 fill-white" />
          <span>{isRunningBenchmarks ? 'Executing Trap Tests...' : 'Run All Benchmark Tests'}</span>
        </button>
      </div>

      {/* 12 Metric KPI Cards from Section 29 & 39 */}
      {analytics && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="glass-panel p-4 rounded-xl border border-slate-800">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Total Users</span>
            <span className="text-xl font-bold font-mono text-white">{analytics.total_users}</span>
          </div>
          <div className="glass-panel p-4 rounded-xl border border-slate-800">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Active Users</span>
            <span className="text-xl font-bold font-mono text-cyan-400">{analytics.active_users}</span>
          </div>
          <div className="glass-panel p-4 rounded-xl border border-slate-800">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Reels Analyzed</span>
            <span className="text-xl font-bold font-mono text-indigo-400">{analytics.reels_analyzed}</span>
          </div>
          <div className="glass-panel p-4 rounded-xl border border-slate-800">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Recs Generated</span>
            <span className="text-xl font-bold font-mono text-purple-400">{analytics.recommendations_generated}</span>
          </div>
          <div className="glass-panel p-4 rounded-xl border border-slate-800">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Avg Rec Score</span>
            <span className="text-xl font-bold font-mono text-emerald-400">{Math.round(analytics.average_recommendation_score * 100)}%</span>
          </div>
          <div className="glass-panel p-4 rounded-xl border border-slate-800">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Acceptance Rate</span>
            <span className="text-xl font-bold font-mono text-amber-400">{Math.round(analytics.recommendation_acceptance_rate * 100)}%</span>
          </div>
        </div>
      )}

      {/* Engagement Rates Row */}
      {analytics && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="glass-card p-4 rounded-xl">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Like Rate</span>
            <span className="text-lg font-bold font-mono text-rose-400">{Math.round(analytics.like_rate * 100)}%</span>
          </div>
          <div className="glass-card p-4 rounded-xl">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Save / Bookmark Rate</span>
            <span className="text-lg font-bold font-mono text-cyan-400">{Math.round(analytics.save_rate * 100)}%</span>
          </div>
          <div className="glass-card p-4 rounded-xl">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Dislike / Skip Rate</span>
            <span className="text-lg font-bold font-mono text-slate-400">
              {Math.round((analytics.dislike_rate + analytics.skip_rate) * 100)}%
            </span>
          </div>
          <div className="glass-card p-4 rounded-xl border-emerald-900/60 bg-emerald-950/20">
            <span className="text-[10px] font-mono text-emerald-400 uppercase block">Hype-Filter Rejection Rate</span>
            <span className="text-lg font-bold font-mono text-emerald-400">{Math.round(analytics.hype_filter_rate * 100)}% Active</span>
          </div>
        </div>
      )}

      {/* AUTOMATED BENCHMARK EVALUATION TEST CASES (Section 6 & 38) */}
      <div className="glass-panel p-6 rounded-3xl border border-cyan-500/30 shadow-2xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold text-white tracking-tight">Automated Recommendation Evaluation Benchmarks</h2>
          </div>
          <span className="text-xs font-mono text-slate-400">Section 38 Trap Tests</span>
        </div>

        {benchmarks.length === 0 ? (
          <div className="py-8 text-center">
            <p className="text-xs text-slate-400 mb-3">Click below to trigger the automated 4-trap evaluation suite.</p>
            <button
              onClick={handleRunBenchmarks}
              className="px-4 py-2 rounded-xl bg-cyan-500 text-white text-xs font-semibold hover:bg-cyan-400"
            >
              Run Benchmark Suite
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {benchmarks.map((res, i) => (
              <div
                key={i}
                className={`p-4 rounded-2xl border transition-all ${
                  res.passed
                    ? 'bg-emerald-950/20 border-emerald-800/60'
                    : 'bg-rose-950/20 border-rose-800/60'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    {res.passed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-400" />
                    )}
                    <span className="text-xs font-bold text-white font-mono">{res.test_name}</span>
                  </div>
                  <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                    res.passed ? 'bg-emerald-950 text-emerald-300 border border-emerald-700' : 'bg-rose-950 text-rose-300'
                  }`}>
                    {res.status}
                  </span>
                </div>

                <div className="text-xs font-mono space-y-1 text-slate-300">
                  <div>
                    <span className="text-slate-500">Expected: </span>
                    <span>{res.expected}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Actual: </span>
                    <span className={res.passed ? 'text-emerald-300' : 'text-rose-300'}>{res.actual}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Category Distribution Grid */}
      {analytics?.category_distribution && (
        <div className="glass-panel p-6 rounded-2xl border border-slate-800">
          <h3 className="text-xs font-mono uppercase font-bold text-slate-200 mb-4 flex items-center space-x-2">
            <Layers className="w-4 h-4 text-indigo-400" />
            <span>Candidate Catalog Category Distribution</span>
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {Object.entries(analytics.category_distribution).map(([cat, count]) => (
              <div key={cat} className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 text-xs">
                <span className="text-slate-400 block truncate">{cat}</span>
                <span className="font-mono text-cyan-400 font-bold text-sm">{count} items</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

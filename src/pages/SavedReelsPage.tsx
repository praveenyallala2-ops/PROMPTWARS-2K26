import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bookmark, Trash2, Play, GraduationCap, Tag, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SavedReelsPage: React.FC = () => {
  const navigate = useNavigate();
  const { savedReels, unsaveReel } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(savedReels.map(r => r.category)))];

  const filtered = selectedCategory === 'All'
    ? savedReels
    : savedReels.filter(r => r.category === selectedCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-2">
            <Bookmark className="w-3.5 h-3.5" />
            <span>Tech Knowledge Base</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Saved Reels ({savedReels.length})</h1>
          <p className="text-xs text-slate-400 mt-1">
            Curated high-value engineering explanations saved for future review and revision.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none text-xs">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full font-mono transition-all ${
                selectedCategory === cat
                  ? 'bg-cyan-500 text-white font-semibold'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-panel p-12 rounded-3xl text-center border border-slate-800 max-w-md mx-auto">
          <Bookmark className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-white">No Saved Reels Yet</h3>
          <p className="text-xs text-slate-400 mt-1">
            Bookmark reels while scrolling the Discover Feed or from the Recommendation page.
          </p>
          <Link
            to="/feed"
            className="mt-5 inline-block px-5 py-2.5 rounded-xl bg-cyan-500 text-white text-xs font-semibold hover:bg-cyan-400"
          >
            Explore Discover Feed
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(reel => (
            <div key={reel.id || reel.reel_id} className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group">
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={reel.thumbnail_url || 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80'}
                  alt={reel.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end justify-between p-3">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                    {reel.category}
                  </span>
                  <span className="text-[10px] font-mono text-slate-300">
                    {reel.duration}s
                  </span>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white line-clamp-2 mb-2">
                    {reel.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {reel.description || reel.caption}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-emerald-400 flex items-center">
                    <GraduationCap className="w-3.5 h-3.5 mr-1" />
                    Edu: {Math.round((reel.educational_value || 0.5) * 100)}%
                  </span>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => unsaveReel(reel.reel_id || reel.id)}
                      className="p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-400 hover:text-rose-400 transition-colors"
                      title="Remove from saved"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => navigate('/feed')}
                      className="p-2 rounded-lg bg-cyan-500 text-white hover:bg-cyan-400 transition-colors"
                      title="Play in Feed"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

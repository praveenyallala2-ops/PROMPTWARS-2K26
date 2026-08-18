import React from 'react';
import { History as HistoryIcon, Trash2, Heart, Bookmark, RotateCcw, Play, ThumbsDown, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const HistoryPage: React.FC = () => {
  const { interactionHistory, clearHistory, reels } = useApp();

  const getReelTitle = (reelId: string) => {
    const reel = reels.find(r => r.id === reelId || r.reel_id === reelId);
    return reel ? reel.title : reelId;
  };

  const getInteractionBadge = (type: string) => {
    switch (type) {
      case 'like':
        return <span className="flex items-center space-x-1 text-rose-400 bg-rose-950/60 px-2 py-0.5 rounded border border-rose-800/60"><Heart className="w-3 h-3 fill-rose-400" /><span>Like</span></span>;
      case 'save':
        return <span className="flex items-center space-x-1 text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/60"><Bookmark className="w-3 h-3 fill-cyan-400" /><span>Save</span></span>;
      case 'replay':
        return <span className="flex items-center space-x-1 text-indigo-400 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-800/60"><RotateCcw className="w-3 h-3" /><span>Replay</span></span>;
      case 'dislike':
        return <span className="flex items-center space-x-1 text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/60"><ThumbsDown className="w-3 h-3" /><span>Dislike</span></span>;
      default:
        return <span className="flex items-center space-x-1 text-slate-400 bg-slate-800 px-2 py-0.5 rounded"><Play className="w-3 h-3" /><span>Watch</span></span>;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-2">
            <HistoryIcon className="w-3.5 h-3.5" />
            <span>Interaction Audit Trail</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Interaction History</h1>
          <p className="text-xs text-slate-400 mt-1">
            Raw stream of recorded events feeding the Bayesian interest inference engine.
          </p>
        </div>

        {interactionHistory.length > 0 && (
          <button
            onClick={clearHistory}
            className="px-3.5 py-2 rounded-xl bg-slate-900 border border-rose-900/50 text-rose-300 text-xs hover:bg-rose-950/60 transition-all flex items-center space-x-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {interactionHistory.length === 0 ? (
        <div className="glass-panel p-12 rounded-3xl text-center border border-slate-800">
          <Clock className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-white">No Interactions Recorded Yet</h3>
          <p className="text-xs text-slate-400 mt-1">
            As you interact with videos in the Discover Feed, events and completion rates will stream here.
          </p>
        </div>
      ) : (
        <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden divide-y divide-slate-800/80">
          {interactionHistory.map((item, idx) => (
            <div key={idx} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs hover:bg-slate-900/40 transition-colors">
              <div className="flex items-center space-x-3">
                <span className="font-mono text-slate-500 text-[10px]">#{idx + 1}</span>
                <div>
                  <h4 className="font-semibold text-slate-100 text-sm">{getReelTitle(item.reel_id)}</h4>
                  <div className="flex items-center space-x-3 mt-1 text-slate-400 font-mono text-[11px]">
                    <span>Duration: {item.watch_duration}s</span>
                    <span>•</span>
                    <span>Completion: {Math.round((item.completion_rate || 0) * 100)}%</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                {getInteractionBadge(item.interaction_type)}
                <span className="text-[10px] font-mono text-slate-500">
                  {item.timestamp ? new Date(item.timestamp).toLocaleTimeString() : 'Just now'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

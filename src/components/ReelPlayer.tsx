import React, { useState, useEffect, useRef } from 'react';
import {
  Heart,
  Bookmark,
  Share2,
  RotateCcw,
  SkipForward,
  ThumbsDown,
  Info,
  Play,
  Pause,
  Sparkles,
  AlertTriangle,
  GraduationCap,
  Tag,
  CheckCircle
} from 'lucide-react';
import { Reel } from '../types';
import { useApp } from '../context/AppContext';

interface ReelPlayerProps {
  reel: Reel;
  onNext?: () => void;
  onPrev?: () => void;
}

export const ReelPlayer: React.FC<ReelPlayerProps> = ({ reel, onNext, onPrev }) => {
  const { recordInteraction, savedReels } = useApp();
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [actionToast, setActionToast] = useState<string | null>(null);

  const duration = reel.duration || 45;
  const isSaved = savedReels.some(s => s.id === reel.id || s.reel_id === reel.reel_id);

  // Playback timer simulation
  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            return duration;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, duration]);

  // Reset states when switching reels
  useEffect(() => {
    setCurrentTime(0);
    setIsLiked(false);
    setIsDisliked(false);
    setIsPlaying(true);
  }, [reel.reel_id]);

  const completionRate = Math.min(1.0, currentTime / duration);

  const showToast = (msg: string) => {
    setActionToast(msg);
    setTimeout(() => setActionToast(null), 2500);
  };

  const handleLike = async () => {
    const nextVal = !isLiked;
    setIsLiked(nextVal);
    if (nextVal) {
      setIsDisliked(false);
      await recordInteraction(reel.reel_id, 'like', currentTime, completionRate);
      showToast('Liked! Inferred interest profile updated.');
    }
  };

  const handleDislike = async () => {
    const nextVal = !isDisliked;
    setIsDisliked(nextVal);
    if (nextVal) {
      setIsLiked(false);
      await recordInteraction(reel.reel_id, 'dislike', currentTime, completionRate);
      showToast('Disliked! Suppressing similar surface themes.');
    }
  };

  const handleSave = async () => {
    await recordInteraction(reel.reel_id, 'save', currentTime, completionRate);
    showToast(isSaved ? 'Removed from saved' : 'Saved to your Tech Knowledge Base!');
  };

  const handleReplay = async () => {
    setCurrentTime(0);
    setIsPlaying(true);
    await recordInteraction(reel.reel_id, 'replay', duration, 1.0, true);
    showToast('Replayed! +0.25 Engagement Signal recorded.');
  };

  const handleSkip = async () => {
    await recordInteraction(reel.reel_id, 'skip', currentTime, completionRate);
    showToast(currentTime < 5 ? 'Immediate Skip (<5s) penalizes topic.' : 'Skipped reel.');
    if (onNext) onNext();
  };

  return (
    <div className="relative w-full max-w-sm sm:max-w-md mx-auto bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 flex flex-col justify-between" style={{ minHeight: '680px', maxHeight: '85vh' }}>
      {/* Background Image / Thumbnail with dark gradient overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={reel.thumbnail_url || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop&q=80'}
          alt={reel.title}
          className="w-full h-full object-cover opacity-35 filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080c14] via-transparent to-[#080c14]/80" />
      </div>

      {/* Action Toast Alert */}
      {actionToast && (
        <div className="absolute top-16 left-4 right-4 z-40 bg-cyan-950/90 border border-cyan-500/50 backdrop-blur-md px-3 py-2 rounded-xl text-center text-xs text-cyan-200 shadow-lg animate-bounce">
          {actionToast}
        </div>
      )}

      {/* Top Header Controls */}
      <div className="relative z-10 p-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            {reel.category}
          </span>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase ${
            reel.difficulty === 'Advanced' ? 'bg-purple-950 text-purple-300 border border-purple-800' :
            reel.difficulty === 'Intermediate' ? 'bg-indigo-950 text-indigo-300 border border-indigo-800' :
            'bg-slate-800 text-slate-300'
          }`}>
            {reel.difficulty}
          </span>
        </div>

        <button
          onClick={() => setShowInfoModal(true)}
          className="w-8 h-8 rounded-full bg-slate-900/80 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:border-cyan-500 transition-colors"
          title="Inspect Content Metadata"
        >
          <Info className="w-4 h-4" />
        </button>
      </div>

      {/* Center Video Simulation Indicator */}
      <div className="relative z-10 flex-1 flex items-center justify-center cursor-pointer" onClick={() => setIsPlaying(!isPlaying)}>
        <div className={`w-16 h-16 rounded-full bg-black/40 border border-white/20 flex items-center justify-center text-white backdrop-blur-sm transition-opacity duration-300 ${isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}>
          {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
        </div>
      </div>

      {/* Bottom Content Information & Action Bar */}
      <div className="relative z-10 p-5 pt-0">
        {/* Right Side Interaction Vertical Action Column */}
        <div className="absolute right-4 bottom-24 flex flex-col items-center space-y-4">
          <button
            onClick={handleLike}
            className={`w-11 h-11 rounded-full flex flex-col items-center justify-center border transition-all ${
              isLiked ? 'bg-rose-500/20 border-rose-500 text-rose-400 scale-110' : 'bg-slate-900/80 border-slate-700/80 text-slate-200 hover:text-rose-400'
            }`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-rose-500' : ''}`} />
            <span className="text-[9px] font-mono mt-0.5">{(reel.engagement_metadata?.likes || 1200) + (isLiked ? 1 : 0)}</span>
          </button>

          <button
            onClick={handleDislike}
            className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all ${
              isDisliked ? 'bg-amber-500/20 border-amber-500 text-amber-400 scale-110' : 'bg-slate-900/80 border-slate-700/80 text-slate-200 hover:text-amber-400'
            }`}
            title="Dislike"
          >
            <ThumbsDown className={`w-5 h-5 ${isDisliked ? 'fill-amber-500' : ''}`} />
          </button>

          <button
            onClick={handleSave}
            className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all ${
              isSaved ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400 scale-110' : 'bg-slate-900/80 border-slate-700/80 text-slate-200 hover:text-cyan-400'
            }`}
            title="Save to Knowledge Base"
          >
            <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-cyan-400' : ''}`} />
          </button>

          <button
            onClick={handleReplay}
            className="w-11 h-11 rounded-full bg-slate-900/80 border border-slate-700/80 text-slate-200 hover:text-indigo-400 flex items-center justify-center transition-all"
            title="Replay video"
          >
            <RotateCcw className="w-5 h-5" />
          </button>

          <button
            onClick={handleSkip}
            className="w-11 h-11 rounded-full bg-slate-900/80 border border-slate-700/80 text-slate-200 hover:text-amber-400 flex items-center justify-center transition-all"
            title="Skip to next"
          >
            <SkipForward className="w-5 h-5" />
          </button>
        </div>

        {/* Content Title & Description */}
        <div className="pr-16 mb-4">
          <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 mb-1">
            <span>@{reel.creator_type || 'Creator'}</span>
            <span>•</span>
            <span className="flex items-center">
              <GraduationCap className="w-3.5 h-3.5 mr-1 text-emerald-400" />
              Edu: {Math.round((reel.educational_value || 0.5) * 100)}%
            </span>
            {reel.hype_risk > 0.4 && (
              <span className="flex items-center text-rose-400 font-semibold">
                <AlertTriangle className="w-3 h-3 mr-0.5" />
                Hype: {Math.round(reel.hype_risk * 100)}%
              </span>
            )}
          </div>

          <h3 className="text-base font-bold text-white leading-snug line-clamp-2 drop-shadow-md">
            {reel.title}
          </h3>

          <p className="text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed drop-shadow">
            {reel.caption || reel.description}
          </p>

          {/* Topic Tags */}
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {reel.topics?.map((topic, i) => (
              <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-900/80 text-slate-300 border border-slate-700/60">
                #{topic}
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Watch Progress Bar Slider (Tests watch time & skip dynamics) */}
        <div className="bg-slate-900/90 border border-slate-800 p-2.5 rounded-xl">
          <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-1">
            <span>Watch Simulator: {currentTime}s / {duration}s</span>
            <span className={completionRate > 0.8 ? 'text-emerald-400 font-semibold' : 'text-slate-400'}>
              {Math.round(completionRate * 100)}% Completed
            </span>
          </div>
          <input
            type="range"
            min="0"
            max={duration}
            value={currentTime}
            onChange={(e) => setCurrentTime(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <div className="flex justify-between items-center mt-1 text-[9px] text-slate-500 font-mono">
            <span>&lt;5s = Immediate Skip</span>
            <span>&gt;85% = High Affinity</span>
          </div>
        </div>
      </div>

      {/* Reel Metadata Modal */}
      {showInfoModal && (
        <div className="absolute inset-0 z-50 bg-black/85 backdrop-blur-md p-6 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex justify-between items-start mb-4">
              <h4 className="text-sm font-bold uppercase font-mono text-cyan-400">Reel Content Understanding</h4>
              <button onClick={() => setShowInfoModal(false)} className="text-slate-400 hover:text-white text-xs px-2 py-1 bg-slate-800 rounded">
                Close
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-400 block font-mono text-[10px]">Title:</span>
                <p className="text-slate-100 font-medium">{reel.title}</p>
              </div>

              <div>
                <span className="text-slate-400 block font-mono text-[10px]">Full Transcript:</span>
                <p className="text-slate-300 italic bg-slate-900/90 p-2 rounded border border-slate-800 text-[11px] leading-relaxed">
                  "{reel.transcript}"
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 font-mono text-[11px]">
                <div>
                  <span className="text-slate-400 text-[10px]">Educational Value:</span>
                  <p className="text-emerald-400 font-bold">{Math.round((reel.educational_value || 0.5) * 100)}%</p>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px]">Hype Risk:</span>
                  <p className={reel.hype_risk > 0.5 ? 'text-rose-400 font-bold' : 'text-slate-300'}>
                    {Math.round((reel.hype_risk || 0) * 100)}%
                  </p>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px]">Technology Flag:</span>
                  <p className={reel.is_technology ? 'text-cyan-400' : 'text-amber-400'}>
                    {reel.is_technology ? 'Verified Tech' : 'Entertainment'}
                  </p>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px]">Difficulty Tier:</span>
                  <p className="text-indigo-400 font-bold">{reel.difficulty}</p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowInfoModal(false)}
            className="w-full py-2 bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-xl text-xs font-semibold hover:bg-cyan-500/30 transition-all mt-4"
          >
            Back to Reel
          </button>
        </div>
      )}
    </div>
  );
};

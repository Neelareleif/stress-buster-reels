import React, { useRef, useState, useEffect } from 'react';
import { Bookmark, Share2, Download, Volume2, VolumeX, Play } from 'lucide-react';
import { VideoStatus } from '../types';

interface ReelCardProps {
  video: VideoStatus;
  isActive: boolean;
  isFavorite: boolean;
  isOwner: boolean;
  onToggleFavorite: (video: VideoStatus) => void;
  onShare: (video: VideoStatus) => void;
  onDownload: (video: VideoStatus) => void;
  onDeleteOwner?: (id: string) => void;
}

export const ReelCard: React.FC<ReelCardProps> = ({
  video,
  isActive,
  isFavorite,
  onToggleFavorite,
  onShare,
  onDownload,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [sharesCount, setSharesCount] = useState(video.sharesCount);
  const [downloadsCount, setDownloadsCount] = useState(video.downloadsCount);
  const [showPlayPauseNotice, setShowPlayPauseNotice] = useState(false);
  const [progress, setProgress] = useState(0);

  // Sync state with video prop
  useEffect(() => {
    setSharesCount(video.sharesCount);
    setDownloadsCount(video.downloadsCount);
  }, [video]);

  // Auto play/pause when Reel becomes active/inactive
  useEffect(() => {
    let isMounted = true;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const playVideo = async () => {
      try {
        videoEl.currentTime = 0;
        await videoEl.play();
        if (isMounted) {
          setIsPlaying(true);
          fetch(`/api/videos/${video.id}/view`, { method: 'POST' }).catch(() => {});
        }
      } catch (err: unknown) {
        if (!isMounted) return;
        // Ignore AbortError when play is interrupted by pause or unmount
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        // If autoplay policy blocked audio, retry with muted
        try {
          videoEl.muted = true;
          setIsMuted(true);
          await videoEl.play();
          if (isMounted) setIsPlaying(true);
        } catch {
          if (isMounted) setIsPlaying(false);
        }
      }
    };

    if (isActive) {
      playVideo();
    } else {
      try {
        videoEl.pause();
      } catch {
        // ignore pause errors
      }
      setIsPlaying(false);
    }

    return () => {
      isMounted = false;
      if (videoEl) {
        try {
          videoEl.pause();
        } catch {
          // ignore pause errors
        }
      }
    };
  }, [isActive, video.id]);

  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.duration) {
      const current = videoRef.current.currentTime;
      const dur = videoRef.current.duration;
      setProgress((current / dur) * 100);
    }
  };

  const handleVideoTap = async () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (isPlaying) {
      try {
        videoEl.pause();
      } catch {
        // ignore
      }
      setIsPlaying(false);
    } else {
      try {
        await videoEl.play();
        setIsPlaying(true);
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        setIsPlaying(false);
      }
    }
    setShowPlayPauseNotice(true);
    setTimeout(() => setShowPlayPauseNotice(false), 800);
  };

  const handleMuteToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <div
      className="relative w-full h-full bg-[#121212] overflow-hidden select-none flex items-center justify-center snap-start rounded-[20px] shadow-2xl border border-[#4A4A4A]/20"
      onClick={handleVideoTap}
    >
      {/* Background Video Player */}
      <video
        ref={videoRef}
        src={video.videoUrl}
        poster={video.thumbnailUrl}
        loop
        playsInline
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        className="w-full h-full object-cover"
      />

      {/* Very Subtle Ambient Vignette Top & Bottom (Extremely minimal to maximize video clarity) */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-[#121212]/40 to-transparent pointer-events-none z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#121212]/50 to-transparent pointer-events-none z-10" />

      {/* Top-Left Category Badge (Netflix Style) */}
      <div className="absolute top-4 left-4 z-20 pointer-events-none">
        <span className="px-2.5 py-1 rounded bg-[#E50914] text-white text-[10px] font-black uppercase tracking-wider shadow-lg">
          {video.category}
        </span>
      </div>

      {/* Play/Pause Indicator Notice */}
      {showPlayPauseNotice && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          <div className="p-4 rounded-full bg-black/60 backdrop-blur-md border border-neutral-700 text-white shadow-2xl animate-fade-in">
            {isPlaying ? <Play className="w-8 h-8 fill-white text-white" /> : <Play className="w-8 h-8 opacity-50 text-white" />}
          </div>
        </div>
      )}

      {/* Right Floating Controls Column: Only Favorite and Mute/Volume icons */}
      <div className="absolute right-3.5 bottom-16 z-20 flex flex-col items-center gap-4">
        {/* Favorite Icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(video);
          }}
          className="group p-3 rounded-full bg-black/50 backdrop-blur-md border border-neutral-700 text-white hover:bg-[#E50914]/20 hover:border-[#E50914] transition-all shadow-md active:scale-90"
          title="Save to Favorites"
        >
          <Bookmark className={`w-5 h-5 transition-transform group-hover:scale-110 ${isFavorite ? 'fill-[#E50914] text-[#E50914]' : 'text-white'}`} />
        </button>

        {/* Mute / Volume Icon */}
        <button
          onClick={handleMuteToggle}
          className="p-3 rounded-full bg-black/50 backdrop-blur-md border border-neutral-700 text-white hover:bg-neutral-800 transition-all shadow-md active:scale-90"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <VolumeX className="w-5 h-5 text-[#E50914]" /> : <Volume2 className="w-5 h-5 text-white" />}
        </button>
      </div>

      {/* Bottom Floating Glassmorphism Bar: Share & Download Buttons */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 p-1.5 rounded-full bg-black/70 backdrop-blur-md border border-neutral-800 shadow-2xl">
        {/* Share Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setSharesCount((prev) => prev + 1);
            onShare(video);
          }}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-800/80 hover:bg-neutral-700 text-white text-xs font-semibold transition-all active:scale-95"
        >
          <Share2 className="w-4 h-4 text-white" />
          <span>Share</span>
          {sharesCount > 0 && <span className="text-[10px] text-neutral-400">({formatNumber(sharesCount)})</span>}
        </button>

        <div className="w-[1px] h-4 bg-neutral-800" />

        {/* Download Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setDownloadsCount((prev) => prev + 1);
            onDownload(video);
          }}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E50914] hover:bg-[#b90710] text-white text-xs font-bold transition-all active:scale-95 shadow-md"
        >
          <Download className="w-4 h-4 text-white" />
          <span>Save MP4</span>
        </button>
      </div>

      {/* Minimal Bottom Progress Line in Netflix Red */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-neutral-900 z-30">
        <div
          className="h-full bg-[#E50914] shadow-[0_0_8px_rgba(229,9,20,0.8)] transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

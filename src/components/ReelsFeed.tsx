import React, { useState, useEffect, useRef } from 'react';
import { ReelCard } from './ReelCard';
import { VideoStatus } from '../types';
import { RefreshCw, Film } from 'lucide-react';

interface ReelsFeedProps {
  videos: VideoStatus[];
  favorites: string[];
  isOwner: boolean;
  onToggleFavorite: (video: VideoStatus) => void;
  onShare: (video: VideoStatus) => void;
  onDownload: (video: VideoStatus) => void;
  onDeleteOwner?: (id: string) => void;
  onOpenUpload?: () => void;
  onOpenOwnerLogin?: () => void;
}

export const ReelsFeed: React.FC<ReelsFeedProps> = ({
  videos,
  favorites,
  isOwner,
  onToggleFavorite,
  onShare,
  onDownload,
  onDeleteOwner,
  onOpenUpload,
  onOpenOwnerLogin,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => Math.min(videos.length - 1, prev + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [videos.length]);

  // Scroll active video into view smoothly when activeIndex changes
  useEffect(() => {
    if (!containerRef.current) return;
    const children = containerRef.current.children;
    if (children[activeIndex]) {
      children[activeIndex].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [activeIndex]);

  // Handle scroll snap index detection
  const handleScroll = () => {
    if (!containerRef.current) return;
    const height = containerRef.current.clientHeight;
    if (height === 0) return;
    const scrollTop = containerRef.current.scrollTop;
    const newIndex = Math.round(scrollTop / height);
    if (newIndex !== activeIndex && newIndex >= 0 && newIndex < videos.length) {
      setActiveIndex(newIndex);
    }
  };

  if (videos.length === 0) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 bg-[#121212] text-[#FFFFE3]">
        <div className="p-4 rounded-full bg-[#1A1D20] border border-[#6D8196]/30 mb-4 shadow-lg">
          <Film className="w-12 h-12 text-[#6D8196]" />
        </div>
        <h3 className="text-lg font-bold text-[#FFFFE3] mb-1">No Status Videos Uploaded Yet</h3>
        <p className="text-xs text-[#CBCBCB] max-w-xs mb-5 leading-relaxed">
          The video feed is currently clean and empty. Upload your first Tamil status video to store it in cloud storage and display it here!
        </p>
        {isOwner ? (
          <button
            onClick={onOpenUpload}
            className="px-6 py-3 rounded-full bg-[#6D8196] text-[#FFFFE3] text-xs font-bold border border-[#FFFFE3]/40 shadow-lg hover:bg-[#4A5D70] active:scale-95 transition-all"
          >
            Upload Tamil Video
          </button>
        ) : (
          <button
            onClick={onOpenOwnerLogin}
            className="px-6 py-3 rounded-full bg-[#1A1D20] text-[#FFFFE3] text-xs font-bold border border-[#6D8196]/40 shadow-lg hover:bg-[#252a30] active:scale-95 transition-all"
          >
            Secret Owner Login
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      className="w-full h-full overflow-y-scroll snap-y snap-mandatory scroll-smooth no-scrollbar relative bg-[#121212]"
      style={{ scrollSnapType: 'y mandatory' }}
    >
      {videos.map((video, idx) => {
        const isFavorite = favorites.includes(video.id);
        const isActive = idx === activeIndex;

        return (
          <div key={video.id} className="w-full h-full snap-start shrink-0 p-0">
            <ReelCard
              video={video}
              isActive={isActive}
              isFavorite={isFavorite}
              isOwner={isOwner}
              onToggleFavorite={onToggleFavorite}
              onShare={onShare}
              onDownload={onDownload}
              onDeleteOwner={onDeleteOwner}
            />
          </div>
        );
      })}
    </div>
  );
};

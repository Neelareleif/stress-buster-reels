import React from 'react';
import { VideoStatus } from '../types';
import { Bookmark, Play, Heart, Share2, Trash2 } from 'lucide-react';

interface FavoritesViewProps {
  favoriteVideos: VideoStatus[];
  onSelectVideo: (video: VideoStatus) => void;
  onRemoveFavorite: (video: VideoStatus) => void;
  onGoHome: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  favoriteVideos,
  onSelectVideo,
  onRemoveFavorite,
  onGoHome,
}) => {
  if (favoriteVideos.length === 0) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#141414] text-white">
        <div className="p-5 rounded-full bg-[#1f1f1f] border border-neutral-800 mb-4 shadow-xl">
          <Bookmark className="w-12 h-12 text-[#E50914]" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">No Saved Favorites</h3>
        <p className="text-xs text-neutral-400 max-w-xs mb-6 leading-relaxed">
          Bookmark Tamil reels in your feed to save them here in your Netflix watchlist.
        </p>
        <button
          onClick={onGoHome}
          className="px-6 py-3 rounded-md bg-[#E50914] hover:bg-[#b90710] text-white text-sm font-bold transition-all shadow-lg active:scale-95"
        >
          Explore Stress Buster Reels
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-full overflow-y-auto px-4 pt-3 pb-24 no-scrollbar bg-[#141414] text-white">
      <div className="flex items-center justify-between mb-4 p-4 rounded-xl bg-[#1f1f1f] border border-neutral-800 shadow-xl">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-wide flex items-center gap-2">
            <span className="text-[#E50914]">My</span> Watchlist
          </h2>
          <p className="text-xs text-neutral-400">
            {favoriteVideos.length} Tamil status videos saved
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3.5">
        {favoriteVideos.map((video) => (
          <div
            key={video.id}
            className="group relative h-64 rounded-lg overflow-hidden bg-[#1f1f1f] border border-neutral-800 shadow-lg cursor-pointer hover:border-[#E50914] transition-all duration-300"
            onClick={() => onSelectVideo(video)}
          >
            {/* Thumbnail */}
            <img
              src={video.thumbnailUrl}
              alt={video.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Dark Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
              <div className="p-3 rounded-full bg-[#E50914] text-white shadow-xl group-hover:scale-110 transition-transform">
                <Play className="w-5 h-5 fill-white text-white" />
              </div>
            </div>

            {/* Remove Favorite Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemoveFavorite(video);
              }}
              className="absolute top-2.5 right-2.5 p-2 rounded-full bg-black/80 border border-neutral-700 text-neutral-300 hover:text-white hover:bg-[#E50914] transition-all"
              title="Remove from favorites"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            {/* Metadata Bottom */}
            <div className="absolute bottom-3 left-3 right-3 z-10">
              <span className="px-2 py-0.5 rounded bg-[#E50914] text-white text-[10px] font-black uppercase mb-1 inline-block">
                {video.category}
              </span>
              <h4 className="text-xs font-bold text-white line-clamp-1">
                {video.title}
              </h4>
              <p className="text-[10px] text-neutral-400 line-clamp-1 mt-0.5">
                {video.movieName || video.songName || 'Tamil Status'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

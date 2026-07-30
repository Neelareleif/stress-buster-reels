import React, { useState, useEffect, useCallback } from 'react';
import { VideoStatus, OwnerAnalytics } from '../types';
import {
  Crown,
  Upload,
  Eye,
  Heart,
  Share2,
  Download,
  Bookmark,
  Video,
  Trash2,
  RefreshCw,
  Sparkles,
  ShieldCheck,
  Film,
  KeyRound,
  ExternalLink
} from 'lucide-react';

interface OwnerProfileProps {
  isOwner: boolean;
  ownerToken?: string;
  onOpenUpload: () => void;
  onOpenLogin: () => void;
  onDeleteVideo: (id: string) => void;
}

export const OwnerProfile: React.FC<OwnerProfileProps> = ({
  isOwner,
  ownerToken,
  onOpenUpload,
  onOpenLogin,
  onDeleteVideo,
}) => {
  const [analytics, setAnalytics] = useState<OwnerAnalytics | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState<string>('');

  const fetchAnalytics = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/owner/analytics');
      const data = await res.json();
      if (data.success) {
        setAnalytics({
          totalUploaded: data.totalUploaded || 0,
          totalViews: data.totalViews || 0,
          totalLikes: data.totalLikes || 0,
          totalShares: data.totalShares || 0,
          totalDownloads: data.totalDownloads || 0,
          totalFavorites: data.totalFavorites || 0,
          recentVideos: data.recentVideos || [],
        });
        setLastRefreshed(new Date().toLocaleTimeString());
      }
    } catch (err) {
      console.error('Failed to fetch owner analytics:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnalytics();
    // Auto refresh live stats every 10 seconds
    const interval = setInterval(() => {
      fetchAnalytics();
    }, 10000);
    return () => clearInterval(interval);
  }, [fetchAnalytics]);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toLocaleString();
  };

  if (!isOwner) {
    return (
      <div className="w-full h-full overflow-y-auto px-4 pt-6 pb-24 no-scrollbar bg-[#141414] text-white">
        <div className="max-w-md mx-auto text-center py-10 flex flex-col items-center">
          <div className="p-5 rounded-full bg-[#1f1f1f] border border-neutral-800 mb-4 shadow-xl">
            <Crown className="w-12 h-12 text-[#E50914]" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Owner Profile & Analytics</h2>
          <p className="text-xs text-neutral-400 max-w-xs mb-6 leading-relaxed">
            Please log in with Secret Owner Authentication credentials to view live profile analytics and manage uploaded status videos.
          </p>
          <button
            onClick={onOpenLogin}
            className="px-6 py-3 rounded-md bg-[#E50914] hover:bg-[#b90710] text-white text-xs font-bold transition-all shadow-lg border border-[#E50914] flex items-center gap-2 active:scale-95"
          >
            <KeyRound className="w-4 h-4" />
            <span>Secret Owner Login</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full overflow-y-auto px-4 pt-3 pb-24 no-scrollbar bg-[#141414] text-white">
      {/* Profile Header Card */}
      <div className="p-4 rounded-xl bg-[#1f1f1f] border border-neutral-800 shadow-xl mb-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#E50914]/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between mb-3 z-10 relative">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-[#E50914] text-white shadow-md border border-white/20">
              <Crown className="w-6 h-6 fill-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-base font-extrabold text-white">Secret Owner Profile</h2>
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-[11px] text-neutral-400">owner@stressbuster.com</p>
            </div>
          </div>

          <button
            onClick={fetchAnalytics}
            disabled={isLoading}
            className="p-2 rounded-lg bg-black/80 border border-neutral-800 text-neutral-400 hover:text-white active:scale-90 transition-all"
            title="Refresh Live Real-time Stats"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-[#E50914]' : ''}`} />
          </button>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-neutral-800 text-[10px] text-neutral-400">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Live Server Database Connected</span>
          </span>
          {lastRefreshed && <span>Auto-refreshed: {lastRefreshed}</span>}
        </div>
      </div>

      {/* Upload New Video Action Banner */}
      <div className="mb-5 flex items-center justify-between p-3.5 rounded-[22px] bg-[#22262B]/80 backdrop-blur-2xl border border-white/15 shadow-lg">
        <div>
          <h3 className="text-xs font-bold text-[#FFFFE3]">Publish New Tamil Status</h3>
          <p className="text-[10px] text-[#CBCBCB]">Direct upload to Cloud storage and live feed</p>
        </div>
        <button
          onClick={onOpenUpload}
          className="px-4 py-2 rounded-full bg-[#6D8196] text-[#FFFFE3] text-xs font-bold border border-[#FFFFE3]/40 shadow-md hover:bg-[#4A5D70] active:scale-95 transition-all flex items-center gap-1.5 shrink-0"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Upload Video</span>
        </button>
      </div>

      {/* Real-Time Live Statistics Grid */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-sm font-bold text-[#FFFFE3] tracking-wide flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#6D8196]" />
            <span>Real-Time Statistics</span>
          </h3>
          <span className="text-[10px] text-[#CBCBCB] bg-[#22262B]/80 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/15">
            Live Counters
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {/* Total Videos Uploaded */}
          <div className="p-3.5 rounded-[18px] bg-[#22262B]/80 backdrop-blur-xl border border-white/10 shadow-md">
            <div className="flex items-center justify-between text-[#6D8196] mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#CBCBCB]">Videos</span>
              <Video className="w-4 h-4 text-[#FFFFE3]" />
            </div>
            <p className="text-xl font-extrabold text-[#FFFFE3]">
              {analytics ? analytics.totalUploaded : 0}
            </p>
            <p className="text-[10px] text-[#CBCBCB] mt-0.5">Total Uploaded</p>
          </div>

          {/* Total Views */}
          <div className="p-3.5 rounded-[18px] bg-[#22262B]/80 backdrop-blur-xl border border-white/10 shadow-md">
            <div className="flex items-center justify-between text-[#6D8196] mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#CBCBCB]">Views</span>
              <Eye className="w-4 h-4 text-sky-400" />
            </div>
            <p className="text-xl font-extrabold text-[#FFFFE3]">
              {analytics ? formatNumber(analytics.totalViews) : 0}
            </p>
            <p className="text-[10px] text-[#CBCBCB] mt-0.5">Total Watch Views</p>
          </div>

          {/* Total Likes */}
          <div className="p-3.5 rounded-[18px] bg-[#22262B]/80 backdrop-blur-xl border border-white/10 shadow-md">
            <div className="flex items-center justify-between text-[#6D8196] mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#CBCBCB]">Likes</span>
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            </div>
            <p className="text-xl font-extrabold text-[#FFFFE3]">
              {analytics ? formatNumber(analytics.totalLikes) : 0}
            </p>
            <p className="text-[10px] text-[#CBCBCB] mt-0.5">Total Reel Likes</p>
          </div>

          {/* Total Shares */}
          <div className="p-3.5 rounded-[18px] bg-[#22262B]/80 backdrop-blur-xl border border-white/10 shadow-md">
            <div className="flex items-center justify-between text-[#6D8196] mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#CBCBCB]">Shares</span>
              <Share2 className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-xl font-extrabold text-[#FFFFE3]">
              {analytics ? formatNumber(analytics.totalShares) : 0}
            </p>
            <p className="text-[10px] text-[#CBCBCB] mt-0.5">Total WhatsApp Shares</p>
          </div>

          {/* Total Downloads */}
          <div className="p-3.5 rounded-[18px] bg-[#22262B]/80 backdrop-blur-xl border border-white/10 shadow-md">
            <div className="flex items-center justify-between text-[#6D8196] mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#CBCBCB]">Downloads</span>
              <Download className="w-4 h-4 text-purple-400" />
            </div>
            <p className="text-xl font-extrabold text-[#FFFFE3]">
              {analytics ? formatNumber(analytics.totalDownloads) : 0}
            </p>
            <p className="text-[10px] text-[#CBCBCB] mt-0.5">Total MP4 Saved</p>
          </div>

          {/* Total Favorites */}
          <div className="p-3.5 rounded-[18px] bg-[#22262B]/80 backdrop-blur-xl border border-white/10 shadow-md">
            <div className="flex items-center justify-between text-[#6D8196] mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#CBCBCB]">Favorites</span>
              <Bookmark className="w-4 h-4 text-amber-400 fill-amber-400" />
            </div>
            <p className="text-xl font-extrabold text-[#FFFFE3]">
              {analytics ? formatNumber(analytics.totalFavorites) : 0}
            </p>
            <p className="text-[10px] text-[#CBCBCB] mt-0.5">Total Bookmarks</p>
          </div>
        </div>
      </div>

      {/* Recently Uploaded Videos Section */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-[#FFFFE3] tracking-wide flex items-center gap-1.5">
            <Film className="w-4 h-4 text-[#6D8196]" />
            <span>Uploaded Videos ({analytics?.recentVideos.length || 0})</span>
          </h3>
        </div>

        {!analytics || analytics.recentVideos.length === 0 ? (
          <div className="p-8 rounded-[20px] bg-[#1A1D20] border border-[#6D8196]/30 text-center flex flex-col items-center">
            <Film className="w-10 h-10 text-[#6D8196] mb-2 opacity-60" />
            <p className="text-xs font-bold text-[#FFFFE3] mb-1">No Videos Uploaded Yet</p>
            <p className="text-[11px] text-[#CBCBCB] max-w-xs mb-4">
              Upload your first Tamil video status to publish it to the app feed and start tracking live real-time views, likes, downloads, and shares!
            </p>
            <button
              onClick={onOpenUpload}
              className="px-5 py-2.5 rounded-full bg-[#6D8196] text-[#FFFFE3] text-xs font-bold hover:bg-[#4A5D70] transition-all shadow-md active:scale-95"
            >
              Upload First Tamil Video
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {analytics.recentVideos.map((video) => (
              <div
                key={video.id}
                className="p-3 rounded-[18px] bg-[#1A1D20] border border-[#6D8196]/30 flex items-center gap-3 shadow-md hover:border-[#FFFFE3]/30 transition-all"
              >
                {/* Video Thumbnail */}
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  className="w-16 h-20 object-cover rounded-xl shrink-0 border border-[#6D8196]/30"
                />

                {/* Video Meta Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="px-2 py-0.5 rounded-full bg-[#6D8196]/40 text-[#FFFFE3] text-[9px] font-bold uppercase">
                      {video.category}
                    </span>
                    <span className="text-[10px] text-[#CBCBCB] truncate">
                      {new Date(video.uploadedAt).toLocaleDateString()}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-[#FFFFE3] truncate mb-1">
                    {video.title}
                  </h4>

                  {/* Live Stats Badges Row */}
                  <div className="flex items-center gap-3 text-[10px] text-[#CBCBCB] flex-wrap">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3 text-sky-400" />
                      <span>{video.viewsCount}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
                      <span>{video.likesCount}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Share2 className="w-3 h-3 text-emerald-400" />
                      <span>{video.sharesCount}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Download className="w-3 h-3 text-purple-400" />
                      <span>{video.downloadsCount}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Bookmark className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span>{video.favoritesCount || 0}</span>
                    </span>
                  </div>
                </div>

                {/* Delete Action */}
                <button
                  onClick={() => {
                    if (confirm(`Delete status video "${video.title}" permanently?`)) {
                      onDeleteVideo(video.id);
                    }
                  }}
                  className="p-2.5 rounded-xl bg-red-950/40 border border-red-500/30 text-red-400 hover:bg-red-900/60 transition-all shrink-0 active:scale-90"
                  title="Delete Video"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

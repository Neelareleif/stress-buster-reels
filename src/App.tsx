import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'motion/react';
import { TabType, VideoStatus, CategoryType, DownloadedVideo, OwnerAuth } from './types';
import { HeaderBar } from './components/HeaderBar';
import { BottomNavigation } from './components/BottomNavigation';
import { SearchBar } from './components/SearchBar';
import { ReelsFeed } from './components/ReelsFeed';
import { FavoritesView } from './components/FavoritesView';
import { OwnerProfile } from './components/OwnerProfile';
import { SettingsView } from './components/SettingsView';
import { SecretOwnerModal } from './components/SecretOwnerModal';
import { UploadModal } from './components/UploadModal';
import { ShareModal } from './components/ShareModal';
import { DownloadToast } from './components/DownloadToast';
import { PrivacyModal } from './components/PrivacyModal';
import { RateAppModal } from './components/RateAppModal';
import { SplashScreen } from './components/SplashScreen';
import { Smartphone, Monitor } from 'lucide-react';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentTab, setCurrentTab] = useState<TabType>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const [videos, setVideos] = useState<VideoStatus[]>([]);
  const [isLoadingVideos, setIsLoadingVideos] = useState(true);

  // Favorites state (starts empty)
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('vidstatus_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Downloads state
  const [downloadedVideos, setDownloadedVideos] = useState<DownloadedVideo[]>(() => {
    try {
      const saved = localStorage.getItem('vidstatus_downloads');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Owner Auth state
  const [ownerAuth, setOwnerAuth] = useState<OwnerAuth>(() => {
    const savedToken = localStorage.getItem('vidstatus_owner_token');
    return {
      isAuthenticated: Boolean(savedToken),
      token: savedToken || undefined,
      email: savedToken ? 'owner@vidstatustamil.com' : undefined,
    };
  });

  // Android View Frame mode for desktop showcase
  const [isMobileFrameMode, setIsMobileFrameMode] = useState(true);

  // Modals
  const [isSecretOwnerModalOpen, setIsSecretOwnerModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [activeShareVideo, setActiveShareVideo] = useState<VideoStatus | null>(null);
  const [downloadingTitle, setDownloadingTitle] = useState<string | null>(null);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [isRateModalOpen, setIsRateModalOpen] = useState(false);

  // Fetch videos from backend server API
  const fetchVideos = useCallback(async () => {
    setIsLoadingVideos(true);
    try {
      const params = new URLSearchParams();
      if (selectedCategory && selectedCategory !== 'All') {
        params.append('category', selectedCategory);
      }
      if (searchQuery.trim()) {
        params.append('search', searchQuery.trim());
      }

      const res = await fetch(`/api/videos?${params.toString()}`);
      const data = await res.json();
      if (data.success && Array.isArray(data.videos)) {
        setVideos(data.videos);
      }
    } catch (err) {
      console.error('Failed to load videos:', err);
    } finally {
      setIsLoadingVideos(false);
    }
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    fetchVideos();
  }, [fetchVideos]);

  // Persist favorites
  useEffect(() => {
    localStorage.setItem('vidstatus_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Persist downloads
  useEffect(() => {
    localStorage.setItem('vidstatus_downloads', JSON.stringify(downloadedVideos));
  }, [downloadedVideos]);

  const handleToggleFavorite = (video: VideoStatus) => {
    const isFav = favorites.includes(video.id);
    setFavorites((prev) => {
      if (isFav) {
        return prev.filter((id) => id !== video.id);
      } else {
        return [...prev, video.id];
      }
    });

    // Sync real-time favorite counter to server
    fetch(`/api/videos/${video.id}/favorite`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ unfavorite: isFav }),
    }).catch(() => {});
  };

  const handleShareVideo = (video: VideoStatus) => {
    setActiveShareVideo(video);
    // Sync real-time share counter to server
    fetch(`/api/videos/${video.id}/share`, { method: 'POST' }).catch(() => {});
  };

  const handleDownloadVideo = (video: VideoStatus) => {
    setDownloadingTitle(video.title);

    // Call API download counter
    fetch(`/api/videos/${video.id}/download`, { method: 'POST' }).catch(() => {});

    // Save to downloaded list if not present
    setDownloadedVideos((prev) => {
      if (prev.some((d) => d.id === video.id)) return prev;
      return [
        ...prev,
        {
          id: video.id,
          video,
          downloadedAt: new Date().toISOString(),
          fileSizeMb: Math.floor(Math.random() * 8) + 4,
          localPath: `/VidStatusTamil/Downloads/${video.category}/${video.id}.mp4`,
        },
      ];
    });
  };

  const handleCategorySelect = (categoryName: CategoryType) => {
    setSelectedCategory(categoryName);
    setSearchQuery('');
    setCurrentTab('home');
  };

  const handleOwnerDeleteVideo = async (id: string) => {
    if (!ownerAuth.token) return;
    try {
      const res = await fetch(`/api/videos/${id}`, {
        method: 'DELETE',
        headers: {
          'x-owner-token': ownerAuth.token,
        },
      });
      const data = await res.json();
      if (data.success) {
        setVideos((prev) => prev.filter((v) => v.id !== id));
      } else {
        alert(data.error || 'Failed to delete video.');
      }
    } catch {
      alert('Server error deleting video.');
    }
  };

  const favoriteVideoList = videos.filter((v) => favorites.includes(v.id));

  return (
    <div className="w-screen h-screen bg-[#141414] text-white font-sans overflow-hidden flex flex-col items-center justify-center relative">
      {/* Premium Launch Splash Screen */}
      <AnimatePresence>
        {showSplash && (
          <SplashScreen key="splash" onFinish={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      {/* Frame Mode Toggle (Desktop View Bar) */}
      <div className="hidden sm:flex absolute top-3 right-4 z-50 items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1f1f1f]/90 backdrop-blur-md border border-neutral-800 text-xs font-semibold text-neutral-400">
        <button
          onClick={() => setIsMobileFrameMode(true)}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full transition-all ${
            isMobileFrameMode ? 'bg-[#E50914] text-white' : 'hover:text-white'
          }`}
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span>Android Frame</span>
        </button>
        <button
          onClick={() => setIsMobileFrameMode(false)}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full transition-all ${
            !isMobileFrameMode ? 'bg-[#E50914] text-white' : 'hover:text-white'
          }`}
        >
          <Monitor className="w-3.5 h-3.5" />
          <span>Full Width</span>
        </button>
      </div>

      {/* Main Container Layout */}
      <div
        className={`w-full h-full flex flex-col bg-[#141414] relative overflow-hidden transition-all duration-300 ${
          isMobileFrameMode
            ? 'sm:max-w-[420px] sm:max-h-[860px] sm:rounded-[38px] sm:border-[8px] sm:border-[#1f1f1f] sm:shadow-[0_0_60px_rgba(0,0,0,0.95)]'
            : 'max-w-full'
        }`}
      >
        {/* Top Header */}
        <HeaderBar
          isOwner={ownerAuth.isAuthenticated}
          onSecretTrigger={() => setIsSecretOwnerModalOpen(true)}
          onOpenUpload={() => setIsUploadModalOpen(true)}
        />

        {/* Top Search Bar */}
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={(q) => {
            setSearchQuery(q);
            if (q && currentTab !== 'home') {
              setCurrentTab('home');
            }
          }}
          onSecretTrigger={() => setIsSecretOwnerModalOpen(true)}
        />

        {/* Selected Category Pill Filter indicator if active */}
        {selectedCategory !== 'All' && (
          <div className="px-3 py-1 bg-[#1f1f1f] flex items-center justify-between text-xs text-neutral-300 border-b border-neutral-800 shrink-0">
            <span>
              Category Filter: <strong className="text-[#E50914] font-bold">{selectedCategory}</strong>
            </span>
            <button
              onClick={() => setSelectedCategory('All')}
              className="text-xs text-[#E50914] hover:underline"
            >
              Clear Filter
            </button>
          </div>
        )}

        {/* View Router */}
        <div className="flex-1 w-full h-full overflow-hidden relative bg-[#141414]">
          {currentTab === 'home' && (
            <ReelsFeed
              videos={videos}
              favorites={favorites}
              isOwner={ownerAuth.isAuthenticated}
              onToggleFavorite={handleToggleFavorite}
              onShare={handleShareVideo}
              onDownload={handleDownloadVideo}
              onDeleteOwner={handleOwnerDeleteVideo}
              onOpenUpload={() => setIsUploadModalOpen(true)}
              onOpenOwnerLogin={() => setIsSecretOwnerModalOpen(true)}
            />
          )}

          {currentTab === 'favorites' && (
            <FavoritesView
              favoriteVideos={favoriteVideoList}
              onSelectVideo={(v) => {
                setCurrentTab('home');
              }}
              onRemoveFavorite={handleToggleFavorite}
              onGoHome={() => setCurrentTab('home')}
            />
          )}

          {currentTab === 'profile' && (
            <OwnerProfile
              isOwner={ownerAuth.isAuthenticated}
              ownerToken={ownerAuth.token}
              onOpenUpload={() => setIsUploadModalOpen(true)}
              onOpenLogin={() => setIsSecretOwnerModalOpen(true)}
              onDeleteVideo={handleOwnerDeleteVideo}
            />
          )}

          {currentTab === 'settings' && (
            <SettingsView
              downloadedVideos={downloadedVideos}
              isOwner={ownerAuth.isAuthenticated}
              onOpenOwnerLogin={() => setIsSecretOwnerModalOpen(true)}
              onOpenPrivacyPolicy={() => setIsPrivacyModalOpen(true)}
              onOpenRateApp={() => setIsRateModalOpen(true)}
              onOpenShareApp={async () => {
                if (navigator.share) {
                  try {
                    await navigator.share({
                      title: 'VidStatus Tamil',
                      text: 'Download the best Tamil WhatsApp video status app!',
                      url: window.location.href,
                    });
                  } catch (err) {
                    // Gracefully ignore cancellation / AbortError
                  }
                } else {
                  if (navigator.clipboard) {
                    navigator.clipboard.writeText(window.location.href);
                  }
                  alert('Share link copied to clipboard!');
                }
              }}
            />
          )}
        </div>

        {/* Bottom Navigation */}
        <BottomNavigation
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
          isOwner={ownerAuth.isAuthenticated}
          onOpenUpload={() => setIsUploadModalOpen(true)}
        />
      </div>

      {/* Secret Owner Login Modal */}
      <SecretOwnerModal
        isOpen={isSecretOwnerModalOpen}
        onClose={() => setIsSecretOwnerModalOpen(false)}
        onSuccessLogin={(auth) => {
          setOwnerAuth(auth);
          setIsUploadModalOpen(true);
        }}
      />

      {/* Upload Video Modal (Owner only) */}
      <UploadModal
        isOpen={isUploadModalOpen}
        ownerToken={ownerAuth.token || ''}
        onClose={() => setIsUploadModalOpen(false)}
        onUploadSuccess={(newVid) => {
          setVideos((prev) => [newVid, ...prev]);
          setCurrentTab('home');
        }}
      />

      {/* Share Modal */}
      <ShareModal
        video={activeShareVideo}
        onClose={() => setActiveShareVideo(null)}
        onDownload={handleDownloadVideo}
      />

      {/* Download Toast Notification */}
      {downloadingTitle && (
        <DownloadToast
          videoTitle={downloadingTitle}
          onFinished={() => setDownloadingTitle(null)}
        />
      )}

      {/* Privacy Policy Modal */}
      <PrivacyModal
        isOpen={isPrivacyModalOpen}
        onClose={() => setIsPrivacyModalOpen(false)}
      />

      {/* Rate App Modal */}
      <RateAppModal
        isOpen={isRateModalOpen}
        onClose={() => setIsRateModalOpen(false)}
      />
    </div>
  );
}

import React, { useState } from 'react';
import { DownloadedVideo } from '../types';
import {
  Moon,
  Trash2,
  Share2,
  Star,
  Shield,
  FolderDown,
  Info,
  CheckCircle2,
  KeyRound,
  ExternalLink,
  Smartphone,
  HardDrive
} from 'lucide-react';

interface SettingsViewProps {
  downloadedVideos: DownloadedVideo[];
  isOwner: boolean;
  onOpenOwnerLogin: () => void;
  onOpenPrivacyPolicy: () => void;
  onOpenRateApp: () => void;
  onOpenShareApp: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  downloadedVideos,
  isOwner,
  onOpenOwnerLogin,
  onOpenPrivacyPolicy,
  onOpenRateApp,
  onOpenShareApp,
}) => {
  const [cacheSizeMb, setCacheSizeMb] = useState(48.2);
  const [cacheClearedToast, setCacheClearedToast] = useState(false);
  const [showDownloadsModal, setShowDownloadsModal] = useState(false);

  const handleClearCache = () => {
    setCacheSizeMb(0);
    setCacheClearedToast(true);
    setTimeout(() => setCacheClearedToast(false), 3000);
  };

  return (
    <div className="w-full h-full overflow-y-auto px-4 pt-3 pb-24 no-scrollbar bg-[#141414] text-white">
      <div className="mb-4 p-4 rounded-xl bg-[#1f1f1f] border border-neutral-800 shadow-xl">
        <h2 className="text-xl font-black text-white uppercase tracking-wide">Settings & Storage</h2>
        <p className="text-xs text-neutral-400">Manage app preferences, cache & status downloads</p>
      </div>

      {/* Secret Owner Badge if logged in */}
      {isOwner && (
        <div className="mb-4 p-3.5 rounded-xl bg-[#E50914]/15 border border-[#E50914]/50 flex items-center justify-between text-white shadow-md">
          <div className="flex items-center gap-2.5">
            <KeyRound className="w-5 h-5 text-[#E50914]" />
            <div>
              <p className="text-xs font-bold text-white">Owner Mode Active</p>
              <p className="text-[11px] text-neutral-400">You have full video upload and management permissions.</p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded bg-[#E50914] text-white text-[10px] font-black">
            ADMIN
          </span>
        </div>
      )}

      {/* Cache Cleared Toast */}
      {cacheClearedToast && (
        <div className="mb-4 p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-xs flex items-center gap-2 shadow-lg animate-fade-in backdrop-blur-md">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Cache cleared! Released temporary storage space successfully.</span>
        </div>
      )}

      <div className="flex flex-col gap-3">
        {/* Storage / Downloads */}
        <div className="p-4 rounded-xl bg-[#1f1f1f] border border-neutral-800 shadow-md">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-black/60 text-[#E50914]">
                <HardDrive className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Storage & Cache</h4>
                <p className="text-xs text-neutral-400">
                  Temporary cache: {cacheSizeMb > 0 ? `${cacheSizeMb} MB` : '0 MB (Clean)'}
                </p>
              </div>
            </div>
            <button
              onClick={handleClearCache}
              disabled={cacheSizeMb === 0}
              className="px-3.5 py-1.5 rounded-md bg-[#E50914] disabled:opacity-40 text-white text-xs font-bold hover:bg-[#b90710] transition-all"
            >
              Clear Cache
            </button>
          </div>

          <div
            onClick={() => setShowDownloadsModal(true)}
            className="flex items-center justify-between pt-3 border-t border-neutral-800 cursor-pointer hover:opacity-80"
          >
            <div className="flex items-center gap-2.5 text-xs text-neutral-300">
              <FolderDown className="w-4 h-4 text-[#E50914]" />
              <span>Offline Download Folder</span>
            </div>
            <span className="text-xs font-bold text-white">
              {downloadedVideos.length} Saved Videos
            </span>
          </div>
        </div>

        {/* General Actions Group */}
        <div className="p-4 rounded-xl bg-[#1f1f1f] border border-neutral-800 shadow-md flex flex-col gap-3">
          <div
            onClick={onOpenShareApp}
            className="flex items-center justify-between py-1.5 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div className="flex items-center gap-3">
              <Share2 className="w-4 h-4 text-[#E50914]" />
              <span className="text-xs font-semibold text-white">Share App with Friends</span>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-neutral-500" />
          </div>

          <div
            onClick={onOpenRateApp}
            className="flex items-center justify-between py-1.5 border-t border-neutral-800 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div className="flex items-center gap-3">
              <Star className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold text-white">Rate 5 Stars on Play Store</span>
            </div>
            <span className="text-[11px] text-neutral-500">v3.0.0</span>
          </div>

          <div
            onClick={onOpenPrivacyPolicy}
            className="flex items-center justify-between py-1.5 border-t border-neutral-800 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div className="flex items-center gap-3">
              <Shield className="w-4 h-4 text-neutral-400" />
              <span className="text-xs font-semibold text-white">Privacy Policy & Terms</span>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-neutral-500" />
          </div>
        </div>

        {/* Hidden Owner Portal Section */}
        {!isOwner && (
          <div className="p-4 rounded-xl bg-[#1f1f1f] border border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <Smartphone className="w-4 h-4" />
              <span>Publisher Portal</span>
            </div>
            <button
              onClick={onOpenOwnerLogin}
              className="text-[11px] text-[#E50914] hover:underline transition-colors font-semibold"
            >
              Secret Owner Login
            </button>
          </div>
        )}

        {/* App Version Branding Footer */}
        <div className="text-center pt-4 pb-2 text-neutral-500 text-[11px]">
          <p className="font-bold text-neutral-400">Stress Buster Reels Pro • Netflix Edition</p>
          <p className="mt-0.5">Ultra HD Smooth Video Engine</p>
        </div>
      </div>

      {/* Offline Download Folder Modal */}
      {showDownloadsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121212]/90 backdrop-blur-xl animate-fade-in">
          <div className="w-full max-w-md bg-[#1A1D20] border border-[#6D8196]/40 rounded-[20px] p-5 text-[#FFFFE3] shadow-2xl">
            <div className="flex items-center justify-between mb-4 border-b border-[#6D8196]/30 pb-3">
              <div className="flex items-center gap-2">
                <FolderDown className="w-5 h-5 text-[#FFFFE3]" />
                <h3 className="text-base font-bold text-[#FFFFE3]">Downloaded MP4 Status Folder</h3>
              </div>
              <button
                onClick={() => setShowDownloadsModal(false)}
                className="px-2 py-1 text-xs text-[#CBCBCB] hover:text-[#FFFFE3]"
              >
                Close
              </button>
            </div>

            {downloadedVideos.length === 0 ? (
              <div className="text-center py-8 text-xs text-[#CBCBCB]">
                No status videos downloaded yet. Tap "Save MP4" on any reel video to store it offline.
              </div>
            ) : (
              <div className="max-h-72 overflow-y-auto space-y-2.5 pr-1 no-scrollbar">
                {downloadedVideos.map((item) => (
                  <div
                    key={item.id}
                    className="p-2.5 rounded-xl bg-[#121212] border border-[#6D8196]/30 flex items-center gap-3"
                  >
                    <img
                      src={item.video.thumbnailUrl}
                      alt={item.video.title}
                      className="w-12 h-12 object-cover rounded-lg shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-[#FFFFE3] truncate">{item.video.title}</p>
                      <p className="text-[10px] text-[#CBCBCB]">
                        {item.fileSizeMb} MB • Saved to /VidStatusTamil/{item.video.category}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

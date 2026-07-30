import React, { useRef } from 'react';
import { Sparkles, Film } from 'lucide-react';
import titleCardImg from '../assets/images/stress_buster_reels_title_1785353507208.jpg';

interface HeaderBarProps {
  isOwner: boolean;
  onSecretTrigger: () => void;
  onOpenUpload: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  isOwner,
  onSecretTrigger,
  onOpenUpload,
}) => {
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<any>(null);

  // Secret triple tap on logo trigger
  const handleLogoClick = () => {
    tapCountRef.current += 1;
    if (tapCountRef.current >= 3) {
      tapCountRef.current = 0;
      onSecretTrigger();
    } else {
      if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
      tapTimerRef.current = setTimeout(() => {
        tapCountRef.current = 0;
      }, 1000);
    }
  };

  return (
    <header className="w-full h-14 bg-[#141414]/90 backdrop-blur-2xl border-b border-neutral-800/80 px-4 flex items-center justify-between shrink-0 z-30 select-none shadow-lg">
      {/* Netflix Style Brand Header with Secret Triple-Tap */}
      <div
        onClick={handleLogoClick}
        className="flex items-center gap-3 cursor-pointer active:scale-95 transition-all group"
        title="Triple tap for owner access"
      >
        {/* Emblem Avatar with Netflix Red Ring */}
        <div className="relative w-8 h-8 rounded-md overflow-hidden border-2 border-[#E50914] bg-black shrink-0 shadow-[0_0_12px_rgba(229,9,20,0.4)] transition-transform group-hover:scale-105">
          <img
            src={titleCardImg}
            alt="Stress Buster Reels"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Netflix Typography */}
        <div className="flex flex-col justify-center">
          <h1 className="text-sm font-black tracking-tight text-white drop-shadow-md flex items-center gap-1.5 leading-none uppercase">
            <span className="text-[#E50914] font-black text-base tracking-tighter">N</span>
            <span className="font-extrabold text-white">Stress Buster</span>
            <span className="bg-[#E50914] text-white text-[10px] font-black px-1.5 py-0.5 rounded tracking-wider ml-0.5">
              REELS
            </span>
          </h1>
          <p className="text-[9px] text-neutral-400 tracking-widest uppercase font-semibold mt-1 leading-none">
            Tamil Status • Netflix Edition
          </p>
        </div>
      </div>

      {/* Owner Secret Action / Upload */}
      {isOwner ? (
        <button
          onClick={onOpenUpload}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#E50914] hover:bg-[#b90710] text-white text-xs font-bold shadow-[0_0_12px_rgba(229,9,20,0.5)] active:scale-95 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5 text-white" />
          <span>Upload</span>
        </button>
      ) : null}
    </header>
  );
};



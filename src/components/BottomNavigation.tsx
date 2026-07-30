import React from 'react';
import { TabType } from '../types';
import { Home, Bookmark, User, Settings, Sparkles } from 'lucide-react';

interface BottomNavigationProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
  isOwner?: boolean;
  onOpenUpload?: () => void;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  currentTab,
  onSelectTab,
  isOwner,
  onOpenUpload,
}) => {
  const tabs = [
    { id: 'home' as TabType, label: 'Home', icon: Home },
    { id: 'favorites' as TabType, label: 'Favorites', icon: Bookmark },
    { id: 'profile' as TabType, label: 'Profile', icon: User },
    { id: 'settings' as TabType, label: 'Settings', icon: Settings },
  ];

  return (
    <div className="w-full h-16 bg-[#141414]/95 backdrop-blur-2xl border-t border-neutral-800/80 px-3 flex items-center justify-around shrink-0 z-40 relative shadow-2xl">
      {tabs.map((tab) => {
        const IconComponent = tab.icon;
        const isActive = currentTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onSelectTab(tab.id)}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-300 relative ${
              isActive
                ? 'text-[#E50914] scale-105'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            {/* Active Pill Glow */}
            {isActive && (
              <span className="absolute inset-0 bg-[#E50914]/15 border border-[#E50914]/40 rounded-xl -z-10 shadow-[0_0_12px_rgba(229,9,20,0.3)]" />
            )}
            <IconComponent className={`w-5 h-5 ${isActive ? 'stroke-[2.5px] text-[#E50914]' : 'stroke-2'}`} />
            <span className={`text-[10px] font-bold mt-0.5 tracking-wide ${isActive ? 'text-white' : 'text-neutral-400'}`}>
              {tab.label}
            </span>
          </button>
        );
      })}

      {/* Floating Owner Upload Button Badge if Owner Logged In */}
      {isOwner && onOpenUpload && (
        <button
          onClick={onOpenUpload}
          className="absolute -top-6 right-5 p-3.5 rounded-full bg-[#E50914] border-2 border-white text-white shadow-[0_0_20px_rgba(229,9,20,0.8)] active:scale-90 transition-transform"
          title="Owner Direct Upload"
        >
          <Sparkles className="w-5 h-5 fill-white" />
        </button>
      )}
    </div>
  );
};

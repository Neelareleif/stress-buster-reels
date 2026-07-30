import React, { useState } from 'react';
import { Search, X, Film, Music, User, Tag } from 'lucide-react';

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSecretTrigger?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  onSearchChange,
  onSecretTrigger,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const QUICK_SEARCH_CHIPS = [
    { label: 'Vijay', icon: User, type: 'Actor' },
    { label: 'Anirudh', icon: Music, type: 'Song' },
    { label: 'Rajinikanth', icon: User, type: 'Actor' },
    { label: 'Leo', icon: Film, type: 'Movie' },
    { label: 'Jailer', icon: Film, type: 'Movie' },
    { label: 'Love Status', icon: Tag, type: 'Category' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    onSearchChange(val);

    // Secret trigger code check
    if (val.trim() === '*7777#' || val.trim().toLowerCase() === 'owner:admin') {
      if (onSecretTrigger) {
        onSecretTrigger();
        onSearchChange(''); // Reset search
      }
    }
  };

  return (
    <div className="w-full relative z-30 px-3 pt-3 pb-1 bg-[#141414]">
      <div className="relative flex items-center w-full bg-[#1f1f1f] backdrop-blur-2xl border border-neutral-800 rounded-lg px-3.5 py-2.5 shadow-xl transition-all focus-within:border-[#E50914] focus-within:shadow-[0_0_15px_rgba(229,9,20,0.25)]">
        <Search className="w-5 h-5 text-neutral-400 shrink-0 mr-2.5" />
        <input
          type="text"
          value={searchQuery}
          onChange={handleInputChange}
          onFocus={() => setIsExpanded(true)}
          placeholder="Search Tamil status by Movie, Song, Actor, Category..."
          className="w-full bg-transparent text-white placeholder-neutral-500 text-sm font-medium outline-none"
        />
        {searchQuery ? (
          <button
            onClick={() => onSearchChange('')}
            className="p-1 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        ) : null}
      </div>

      {/* Quick Search Chips when active or typing */}
      {(isExpanded || searchQuery) && (
        <div className="flex items-center gap-1.5 mt-2 overflow-x-auto pb-1 no-scrollbar animate-fade-in">
          {QUICK_SEARCH_CHIPS.map((chip) => {
            const IconComponent = chip.icon;
            const isSelected = searchQuery.toLowerCase() === chip.label.toLowerCase();
            return (
              <button
                key={chip.label}
                onClick={() => {
                  onSearchChange(chip.label);
                  setIsExpanded(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-all border ${
                  isSelected
                    ? 'bg-[#E50914] text-white border-[#E50914] shadow-sm'
                    : 'bg-[#1f1f1f] text-neutral-300 border-neutral-800 hover:border-neutral-600 hover:text-white'
                }`}
              >
                <IconComponent className="w-3 h-3 text-[#E50914]" />
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

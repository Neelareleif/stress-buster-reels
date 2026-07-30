import React from 'react';
import { ShieldCheck, X } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121212]/90 backdrop-blur-xl animate-fade-in">
      <div className="w-full max-w-md bg-[#1A1D20] border border-[#6D8196]/40 rounded-[20px] p-5 text-[#FFFFE3] shadow-2xl relative max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between pb-3 border-b border-[#6D8196]/30">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#6D8196]" />
            <h3 className="text-base font-bold text-[#FFFFE3]">Privacy Policy & Terms</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full bg-[#121212] text-[#CBCBCB] hover:text-[#FFFFE3]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto space-y-3 py-3 text-xs text-[#CBCBCB] leading-relaxed no-scrollbar flex-1">
          <p>
            <strong className="text-[#FFFFE3]">VidStatus Tamil</strong> respects your privacy. This application provides high definition Tamil video status content for personal sharing and entertainment.
          </p>
          <h4 className="font-bold text-[#FFFFE3] text-xs pt-1">1. User Permissions</h4>
          <p>
            No personal account or registration is required for viewing, searching, or downloading status videos. All downloads are stored locally on your device storage.
          </p>
          <h4 className="font-bold text-[#FFFFE3] text-xs pt-1">2. Single Owner Content Upload</h4>
          <p>
            Video uploading is restricted exclusively to authenticated app administrators via server-side security checks. Unauthorized uploads or modified user clients are strictly prevented.
          </p>
          <h4 className="font-bold text-[#FFFFE3] text-xs pt-1">3. Content Copyright</h4>
          <p>
            All Tamil video snippets, movie music clips, and dialogues remain the intellectual property of their respective creators and music labels.
          </p>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 mt-2 rounded-full bg-[#6D8196] text-[#FFFFE3] font-bold text-xs hover:bg-[#4A5D70] transition-colors"
        >
          I Accept
        </button>
      </div>
    </div>
  );
};

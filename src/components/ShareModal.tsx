import React, { useState } from 'react';
import { VideoStatus } from '../types';
import { Share2, Copy, Check, MessageCircle, Send, Instagram, X } from 'lucide-react';

interface ShareModalProps {
  video: VideoStatus | null;
  onClose: () => void;
  onDownload: (video: VideoStatus) => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ video, onClose, onDownload }) => {
  const [copied, setCopied] = useState(false);

  if (!video) return null;

  const shareText = `Watch "${video.title}" Tamil WhatsApp status video on VidStatus Tamil! 🔥`;
  const shareUrl = window.location.href;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(`${shareText}\n${shareUrl}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleTelegramShare = () => {
    const text = encodeURIComponent(shareText);
    const url = encodeURIComponent(shareUrl);
    window.open(`https://t.me/share/url?url=${url}&text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#121212]/80 backdrop-blur-xl animate-fade-in">
      <div className="w-full max-w-sm bg-[#1A1D20] border-t sm:border border-[#6D8196]/40 rounded-t-[24px] sm:rounded-[24px] p-5 text-[#FFFFE3] shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-[#121212] text-[#CBCBCB] hover:text-[#FFFFE3]"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            className="w-14 h-14 object-cover rounded-xl border border-[#6D8196]/40 shrink-0"
          />
          <div>
            <span className="px-2 py-0.5 rounded-full bg-[#6D8196]/80 text-[10px] font-bold uppercase text-[#FFFFE3]">
              {video.category}
            </span>
            <h4 className="text-xs font-bold text-[#FFFFE3] line-clamp-1 mt-0.5">{video.title}</h4>
            <p className="text-[10px] text-[#CBCBCB]">Share to WhatsApp Status</p>
          </div>
        </div>

        {/* Action Grid */}
        <div className="grid grid-cols-4 gap-3 mb-4">
          <button
            onClick={handleWhatsAppShare}
            className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-900/80 transition-all active:scale-95"
          >
            <MessageCircle className="w-6 h-6 fill-emerald-500/20" />
            <span className="text-[10px] font-semibold text-[#FFFFE3]">WhatsApp</span>
          </button>

          <button
            onClick={handleTelegramShare}
            className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-sky-950/60 border border-sky-500/40 text-sky-400 hover:bg-sky-900/80 transition-all active:scale-95"
          >
            <Send className="w-6 h-6" />
            <span className="text-[10px] font-semibold text-[#FFFFE3]">Telegram</span>
          </button>

          <button
            onClick={handleCopyLink}
            className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-[#6D8196]/20 border border-[#6D8196]/40 text-[#FFFFE3] hover:bg-[#6D8196]/40 transition-all active:scale-95"
          >
            {copied ? <Check className="w-6 h-6 text-emerald-400" /> : <Copy className="w-6 h-6 text-[#FFFFE3]" />}
            <span className="text-[10px] font-semibold text-[#FFFFE3]">{copied ? 'Copied' : 'Copy Link'}</span>
          </button>

          <button
            onClick={() => {
              onDownload(video);
              onClose();
            }}
            className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-[#6D8196] text-[#FFFFE3] hover:bg-[#4A5D70] transition-all active:scale-95"
          >
            <Share2 className="w-6 h-6" />
            <span className="text-[10px] font-semibold text-[#FFFFE3]">Save MP4</span>
          </button>
        </div>
      </div>
    </div>
  );
};

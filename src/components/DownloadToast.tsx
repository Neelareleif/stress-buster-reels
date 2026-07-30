import React, { useEffect, useState } from 'react';
import { Download, CheckCircle, FolderDown, X } from 'lucide-react';

interface DownloadToastProps {
  videoTitle: string;
  onFinished: () => void;
}

export const DownloadToast: React.FC<DownloadToastProps> = ({ videoTitle, onFinished }) => {
  const [progress, setProgress] = useState(10);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsDone(true);
          setTimeout(() => {
            onFinished();
          }, 3500);
          return 100;
        }
        return prev + 25;
      });
    }, 250);

    return () => clearInterval(timer);
  }, [onFinished]);

  return (
    <div className="fixed top-16 left-4 right-4 z-50 max-w-sm mx-auto p-3.5 rounded-[20px] bg-[#1A1D20]/95 backdrop-blur-xl border border-[#6D8196]/50 text-[#FFFFE3] shadow-[0_10px_30px_rgba(0,0,0,0.8)] animate-slide-down">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-xl bg-[#6D8196]/30 text-[#FFFFE3] shrink-0">
          {isDone ? <CheckCircle className="w-5 h-5 text-emerald-400" /> : <Download className="w-5 h-5 text-[#FFFFE3] animate-bounce" />}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-xs font-bold text-[#FFFFE3] truncate">
            {isDone ? 'Download Completed!' : 'Downloading Tamil Status MP4'}
          </h4>
          <p className="text-[10px] text-[#CBCBCB] truncate">{videoTitle}</p>
        </div>
      </div>

      {!isDone ? (
        <div className="w-full bg-stone-800 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-[#FFFFE3] h-full transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      ) : (
        <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium pt-1">
          <FolderDown className="w-3.5 h-3.5" />
          <span>Saved to /VidStatusTamil/Downloads (HD Quality)</span>
        </div>
      )}
    </div>
  );
};

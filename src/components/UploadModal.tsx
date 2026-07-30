import React, { useState } from 'react';
import { CategoryType, VideoStatus } from '../types';
import { Upload, X, CheckCircle, AlertCircle, Film, Image as ImageIcon, Sparkles } from 'lucide-react';

interface UploadModalProps {
  isOpen: boolean;
  ownerToken: string;
  onClose: () => void;
  onUploadSuccess: (newVideo: VideoStatus) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({
  isOpen,
  ownerToken,
  onClose,
  onUploadSuccess,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<CategoryType>('Cinema');
  const [movieName, setMovieName] = useState('');
  const [songName, setSongName] = useState('');
  const [actor, setActor] = useState('');
  const [actress, setActress] = useState('');
  const [tags, setTags] = useState('');
  const [videoUrlInput, setVideoUrlInput] = useState('');
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);

  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [statusStep, setStatusStep] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('Please enter a video title');
      return;
    }

    setErrorMsg('');
    setIsUploading(true);
    setUploadProgress(5);
    setStatusStep('Transferring file payload to server...');

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('category', category);
    formData.append('movieName', movieName);
    formData.append('songName', songName);
    formData.append('actor', actor);
    formData.append('actress', actress);
    formData.append('tags', tags);
    if (videoUrlInput) formData.append('videoUrlInput', videoUrlInput);
    if (videoFile) formData.append('videoFile', videoFile);
    if (thumbnailFile) formData.append('thumbnailFile', thumbnailFile);

    try {
      // 1. Upload transfer promise
      const uploadResponse = await new Promise<{ success: boolean; video: VideoStatus; validationDetails?: any }>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', '/api/upload', true);
        xhr.setRequestHeader('x-owner-token', ownerToken);

        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) {
            const percent = Math.min(95, Math.round((event.loaded / event.total) * 95));
            setUploadProgress(percent);
          }
        };

        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            try {
              const data = JSON.parse(xhr.responseText);
              if (data.success && data.video) {
                resolve(data);
              } else {
                reject(new Error(data.error || 'Server rejected video upload.'));
              }
            } catch {
              reject(new Error('Invalid response payload from server.'));
            }
          } else {
            try {
              const data = JSON.parse(xhr.responseText);
              reject(new Error(data.error || `Upload failed with status ${xhr.status}`));
            } catch {
              reject(new Error(`Upload failed with status ${xhr.status}`));
            }
          }
        };

        xhr.onerror = () => {
          reject(new Error('Network connection error during file upload.'));
        };

        xhr.send(formData);
      });

      // 2. Explicit 100% completion state & validation logging
      setUploadProgress(100);
      setStatusStep('Cloud storage bucket transfer & checksum verified!');
      console.log('[UploadModal Validation Log] File transfer verified:', uploadResponse);

      // 3. UI waits for 100% completion promise delay before closing modal or triggering success
      await new Promise((resolve) => setTimeout(resolve, 1200));

      setIsUploading(false);
      setUploadProgress(0);
      setStatusStep('');
      onUploadSuccess(uploadResponse.video);
      onClose();
    } catch (err: any) {
      setIsUploading(false);
      setUploadProgress(0);
      setStatusStep('');
      setErrorMsg(err.message || 'Upload failed.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#121212]/90 backdrop-blur-2xl overflow-y-auto">
      <div className="w-full max-w-md bg-[#1A1D20] border border-[#6D8196]/50 rounded-[20px] p-5 text-[#FFFFE3] shadow-2xl relative my-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#6D8196]/30">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#6D8196]/30 text-[#FFFFE3]">
              <Upload className="w-5 h-5 text-[#FFFFE3]" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#FFFFE3]">Publish Tamil Video Status</h3>
              <p className="text-[11px] text-[#CBCBCB]">Owner Only Direct Cloud Stream Upload</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-[#121212] text-[#CBCBCB] hover:text-[#FFFFE3]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Error Notification */}
        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-950/80 border border-red-500/50 text-red-200 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Upload Progress Bar */}
        {isUploading && (
          <div className="mb-4 p-3.5 rounded-xl bg-[#121212] border border-[#6D8196]/40">
            <div className="flex justify-between items-center text-xs font-bold mb-1.5 text-[#FFFFE3]">
              <span className="flex items-center gap-1.5">
                {uploadProgress === 100 ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">100% Upload Completed!</span>
                  </>
                ) : (
                  <span>Uploading to Cloud Storage...</span>
                )}
              </span>
              <span className={uploadProgress === 100 ? 'text-emerald-400 font-extrabold' : 'text-[#FFFFE3]'}>
                {uploadProgress}%
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-stone-800 overflow-hidden mb-1.5">
              <div
                className={`h-full transition-all duration-300 ${
                  uploadProgress === 100 ? 'bg-emerald-400' : 'bg-[#FFFFE3]'
                }`}
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            {statusStep && (
              <p className="text-[10px] text-[#6D8196] font-medium tracking-wide">
                {statusStep}
              </p>
            )}
          </div>
        )}

        {/* Upload Form */}
        <form onSubmit={handleFormSubmit} className="space-y-3">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-[#CBCBCB] mb-1">
              Video Title (Tamil / English) *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Leo Badass Entry BGM"
              className="w-full px-3 py-2 rounded-xl bg-[#121212] border border-[#6D8196]/40 text-[#FFFFE3] text-xs outline-none focus:border-[#FFFFE3]/60"
            />
          </div>

          {/* Category & Movie */}
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-[#CBCBCB] mb-1">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryType)}
                className="w-full px-3 py-2 rounded-xl bg-[#121212] border border-[#6D8196]/40 text-[#FFFFE3] text-xs outline-none focus:border-[#FFFFE3]/60"
              >
                <option value="Cinema">Cinema</option>
                <option value="Love">Love</option>
                <option value="Sad">Sad</option>
                <option value="Devotional">Devotional</option>
                <option value="Motivation">Motivation</option>
                <option value="Friendship">Friendship</option>
                <option value="Birthday">Birthday</option>
                <option value="Trending">Trending</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#CBCBCB] mb-1">Movie Name</label>
              <input
                type="text"
                value={movieName}
                onChange={(e) => setMovieName(e.target.value)}
                placeholder="e.g. Jailer"
                className="w-full px-3 py-2 rounded-xl bg-[#121212] border border-[#6D8196]/40 text-[#FFFFE3] text-xs outline-none focus:border-[#FFFFE3]/60"
              />
            </div>
          </div>

          {/* Song Name & Actor */}
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-[#CBCBCB] mb-1">Song / BGM</label>
              <input
                type="text"
                value={songName}
                onChange={(e) => setSongName(e.target.value)}
                placeholder="e.g. Hukum Theme"
                className="w-full px-3 py-2 rounded-xl bg-[#121212] border border-[#6D8196]/40 text-[#FFFFE3] text-xs outline-none focus:border-[#FFFFE3]/60"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#CBCBCB] mb-1">Actor / Hero</label>
              <input
                type="text"
                value={actor}
                onChange={(e) => setActor(e.target.value)}
                placeholder="e.g. Rajinikanth"
                className="w-full px-3 py-2 rounded-xl bg-[#121212] border border-[#6D8196]/40 text-[#FFFFE3] text-xs outline-none focus:border-[#FFFFE3]/60"
              />
            </div>
          </div>

          {/* Video Input Source */}
          <div>
            <label className="block text-xs font-semibold text-[#CBCBCB] mb-1">
              Select Video MP4 File or Stream URL
            </label>
            <div className="flex gap-2">
              <label className="flex-1 px-3 py-2 rounded-xl bg-[#121212] border border-[#6D8196]/40 text-[#CBCBCB] hover:text-[#FFFFE3] text-xs flex items-center justify-center gap-1.5 cursor-pointer">
                <Film className="w-4 h-4 text-[#6D8196]" />
                <span className="truncate">{videoFile ? videoFile.name : 'Choose Video File'}</span>
                <input
                  type="file"
                  accept="video/*"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files?.[0]) setVideoFile(e.target.files[0]);
                  }}
                />
              </label>
            </div>
            <input
              type="text"
              value={videoUrlInput}
              onChange={(e) => setVideoUrlInput(e.target.value)}
              placeholder="Or paste direct .mp4 streaming URL..."
              className="w-full mt-1.5 px-3 py-2 rounded-xl bg-[#121212] border border-[#6D8196]/40 text-[#FFFFE3] text-xs outline-none focus:border-[#FFFFE3]/60"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-[#CBCBCB] mb-1">Description & Hashtags</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tamil WhatsApp status description..."
              className="w-full px-3 py-2 rounded-xl bg-[#121212] border border-[#6D8196]/40 text-[#FFFFE3] text-xs outline-none focus:border-[#FFFFE3]/60 resize-none"
            />
          </div>

          {/* Publish Action Button */}
          <button
            type="submit"
            disabled={isUploading}
            className="w-full py-3 rounded-full bg-[#6D8196] hover:bg-[#4A5D70] disabled:opacity-50 text-[#FFFFE3] text-xs font-bold shadow-lg transition-all active:scale-95 border border-[#FFFFE3]/30 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#FFFFE3]" />
            <span>Publish Tamil Status Now</span>
          </button>
        </form>
      </div>
    </div>
  );
};

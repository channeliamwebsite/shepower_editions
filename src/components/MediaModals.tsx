import React, { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { ArchiveVideo, GalleryPhoto } from '../types/archive';

interface VideoModalProps {
  video: ArchiveVideo | null;
  onClose: () => void;
}

export const VideoPlayerModal: React.FC<VideoModalProps> = ({ video, onClose }) => {
  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-[#173B68] border border-white/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-[#A9C5DF]">
              {video.channel}
            </p>
            <h3 className="text-sm sm:text-base font-medium text-white truncate">
              {video.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#E8F1F8]/90 hover:text-white border border-white/20 hover:border-white/40 transition-colors whitespace-nowrap"
            >
              <span>Open on YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video player"
              className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-[#E8F1F8]/85 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="aspect-video w-full bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
};

interface LightboxModalProps {
  photo: GalleryPhoto | null;
  onClose: () => void;
}

export const PhotoLightboxModal: React.FC<LightboxModalProps> = ({ photo, onClose }) => {
  useEffect(() => {
    if (!photo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-[#FAFCFE] border border-[#A9C5DF]/40 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-[#A9C5DF]/40">
          <p className="text-xs sm:text-sm text-[#173B68]/85 font-medium">{photo.caption}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-[#173B68]/75 hover:text-[#173B68] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="bg-[#E8F1F8] flex items-center justify-center max-h-[78vh] overflow-hidden">
          <img
            src={photo.src}
            alt={photo.alt}
            className="max-h-[78vh] w-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
};

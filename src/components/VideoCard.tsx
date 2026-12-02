import React from 'react';
import { ExternalLink, Play } from 'lucide-react';
import type { ArchiveVideo } from '../types/archive';

interface VideoCardProps {
  video: ArchiveVideo;
  onPlay: (video: ArchiveVideo) => void;
  variant?: 'default' | 'featured';
}

export const VideoCard: React.FC<VideoCardProps> = ({
  video,
  onPlay,
  variant = 'default'
}) => {
  const isFeatured = variant === 'featured';

  return (
    <article className="group h-full flex flex-col">
      <button
        type="button"
        onClick={() => onPlay(video)}
        aria-label={`Play video: ${video.title}`}
        className="relative w-full aspect-video bg-[#A9C5DF]/25 overflow-hidden cursor-pointer text-left"
      >
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#173B68]/50 via-[#173B68]/10 to-transparent transition-opacity duration-300"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={`${
              isFeatured ? 'w-14 h-14' : 'w-11 h-11'
            } bg-[#FAFCFE] text-[#173B68] flex items-center justify-center transition-transform duration-200 group-hover:scale-105`}
          >
            <Play className={`${isFeatured ? 'w-5 h-5' : 'w-4 h-4'} fill-current ml-0.5`} />
          </span>
        </div>
      </button>

      <div className="pt-4 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#285A91]">
            {video.channel}
          </p>
          <h3
            className={`mt-1.5 font-medium text-[#173B68] leading-snug ${
              isFeatured ? 'font-serif text-xl sm:text-2xl font-semibold' : 'text-sm line-clamp-2'
            }`}
          >
            {video.title}
          </h3>
          {video.contextNote && (
            <p className="mt-2 text-xs text-[#668BAF] leading-relaxed">{video.contextNote}</p>
          )}
        </div>

        <div className="pt-3 border-t border-[#A9C5DF]/40 flex items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => onPlay(video)}
            className="font-semibold text-[#285A91] hover:text-[#173B68] cursor-pointer whitespace-nowrap transition-colors"
          >
            Watch Recording
          </button>
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#668BAF] hover:text-[#173B68] transition-colors whitespace-nowrap"
          >
            <span>YouTube</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </article>
  );
};

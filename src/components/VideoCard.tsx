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
    <article className="group h-full bg-white border border-slate-200 hover:border-[#002BFE] transition-colors flex flex-col">
      <button
        type="button"
        onClick={() => onPlay(video)}
        aria-label={`Play video: ${video.title}`}
        className="relative w-full aspect-video bg-black overflow-hidden cursor-pointer text-left"
      >
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-black/25 group-hover:bg-black/45 transition-colors flex items-center justify-center">
          <span
            className={`${
              isFeatured ? 'w-14 h-14' : 'w-11 h-11'
            } bg-[#002BFE] text-white flex items-center justify-center shadow-md transition-transform duration-200 group-hover:scale-105`}
          >
            <Play className={`${isFeatured ? 'w-5 h-5' : 'w-4 h-4'} fill-current ml-0.5`} />
          </span>
        </div>
      </button>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-wider text-[#002BFE]">
            {video.channel}
          </p>
          <h3
            className={`mt-1.5 font-medium text-[#121212] leading-snug ${
              isFeatured ? 'font-serif text-xl sm:text-2xl font-semibold' : 'text-sm line-clamp-2'
            }`}
          >
            {video.title}
          </h3>
          {video.contextNote && (
            <p className="mt-2 text-xs text-slate-500 leading-relaxed">{video.contextNote}</p>
          )}
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => onPlay(video)}
            className="font-semibold text-[#002BFE] hover:underline cursor-pointer whitespace-nowrap"
          >
            Watch Recording
          </button>
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-slate-500 hover:text-black transition-colors whitespace-nowrap"
          >
            <span>YouTube</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </article>
  );
};

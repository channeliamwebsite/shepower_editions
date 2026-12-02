import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { SHE_POWER_EDITIONS } from '../data/editions';
import type { EditionSlug } from '../types/archive';
import { searchArchiveSpeakers } from '../utils/archive';

interface ArchiveSearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectEdition: (slug: EditionSlug) => void;
}

export const ArchiveSearchModal: React.FC<ArchiveSearchModalProps> = ({
  open,
  onClose,
  onSelectEdition
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const speakerResults = searchArchiveSpeakers(SHE_POWER_EDITIONS, query);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search She Power Legacy Archive"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FAFCFE] border border-[#A9C5DF]/40 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#A9C5DF]/40">
          <Search className="w-5 h-5 text-[#285A91] shrink-0" />
          <label htmlFor="archive-search-input" className="sr-only">
            Search speakers, organizations, or editions
          </label>
          <input
            ref={inputRef}
            id="archive-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 58 speakers, organizations, or editions (e.g. Shailaja, Balagopal, TCS)..."
            className="w-full text-sm sm:text-base text-[#173B68] placeholder:text-[#668BAF] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-[#668BAF] hover:text-[#173B68] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#A9C5DF]/30">
          {!query.trim() ? (
            <div className="p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#668BAF] mb-3">
                Jump Directly to an Edition
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SHE_POWER_EDITIONS.map((edition) => (
                  <button
                    key={edition.slug}
                    type="button"
                    onClick={() => {
                      onSelectEdition(edition.slug);
                      onClose();
                    }}
                    className="text-left p-3.5 border border-[#A9C5DF]/40 hover:border-[#173B68] hover:bg-[#173B68]/[0.03] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-xs text-[#285A91]">
                      <span>EDITION {edition.editionNumber}</span>
                      <span>{edition.year}</span>
                    </div>
                    <div className="mt-1 font-semibold text-sm text-[#173B68]">
                      {edition.title}
                    </div>
                    <div className="text-xs text-[#668BAF] mt-0.5">{edition.subtitle}</div>
                  </button>
                ))}
              </div>
            </div>
          ) : speakerResults.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#668BAF]">
              No speakers or sessions matched “{query}”. Try a speaker name, organization, or year.
            </div>
          ) : (
            speakerResults.slice(0, 16).map((item) => (
              <button
                key={`${item.editionSlug}-${item.speaker.id}`}
                type="button"
                onClick={() => {
                  onSelectEdition(item.editionSlug);
                  onClose();
                }}
                className="w-full text-left px-5 py-3.5 flex items-center gap-4 hover:bg-[#E8F1F8] transition-colors cursor-pointer"
              >
                <img
                  src={item.speaker.portrait}
                  alt={item.speaker.name}
                  className="w-11 h-11 object-cover object-top bg-[#E8F1F8] shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-sm text-[#173B68] truncate">
                    {item.speaker.name}
                  </div>
                  <div className="text-xs text-[#173B68]/75 truncate">
                    {item.speaker.designation} · {item.speaker.organization}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0 text-xs text-[#285A91]">
                  <span>
                    {item.editionTitle} ({item.editionYear})
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

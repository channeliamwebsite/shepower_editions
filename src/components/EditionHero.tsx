import React from 'react';
import { Calendar, MapPin } from 'lucide-react';
import type { EditionRecord } from '../types/archive';

interface EditionHeroProps {
  edition: EditionRecord;
}

// Standardized hero — shared by all four editions. Layout, typography, spacing,
// and responsive behaviour are the She Power 3.0 "Immersive Full-Bleed Live
// Stage Hero" as-is; only the bound `edition` fields change per page. Do not
// restyle this component without the same change intentionally applying to
// every edition.
export const EditionHero: React.FC<EditionHeroProps> = ({ edition }) => {
  return (
    <section className="relative bg-[#173B68] text-white overflow-hidden">
      <div className="relative min-h-[520px] lg:min-h-[600px] flex items-end">
        <img
          src={edition.heroImage}
          alt={edition.heroImageAlt}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/25"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#A9C5DF]">
            <span>Chapter {edition.editionNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{edition.heroChapterLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{edition.year}</span>
          </div>

          <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[64px] font-semibold text-white leading-[1.04] max-w-4xl text-balance">
            {edition.title}: {edition.subtitle}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#E8F1F8]/90 max-w-2xl leading-relaxed">
            {edition.shortDescription}
          </p>

          <div className="mt-8 pt-6 border-t border-white/20 flex flex-wrap items-center justify-between gap-6 text-sm text-[#E8F1F8]/90">
            <div className="flex flex-wrap items-center gap-6">
              <span className="inline-flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#A9C5DF]" />
                <span>{edition.dates}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#A9C5DF]" />
                <span>{edition.venue}</span>
              </span>
            </div>
            {edition.heroTag && (
              <span className="text-xs uppercase tracking-widest text-[#A9C5DF]">
                {edition.heroTag}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

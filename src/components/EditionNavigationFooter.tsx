import React from 'react';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { SHE_POWER_EDITIONS } from '../data/editions';
import type { EditionSlug } from '../types/archive';
import { getAdjacentEditions } from '../utils/archive';

interface EditionNavigationFooterProps {
  currentSlug: EditionSlug;
  onNavigateEdition: (slug: EditionSlug) => void;
}

export const EditionNavigationFooter: React.FC<EditionNavigationFooterProps> = ({
  currentSlug,
  onNavigateEdition
}) => {
  const { previous, next, others } = getAdjacentEditions(SHE_POWER_EDITIONS, currentSlug);

  return (
    <section
      aria-labelledby="explore-heading"
      className="py-16 lg:py-20 border-t border-slate-200 bg-[#F8FAFC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Previous / Next Edition Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-12 border-b border-slate-200">
          <div>
            {previous ? (
              <button
                type="button"
                onClick={() => onNavigateEdition(previous.slug)}
                className="w-full text-left p-5 bg-white border border-slate-200 hover:border-[#002BFE] transition-colors flex items-center gap-4 cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5 text-[#002BFE] shrink-0" />
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    Previous Edition
                  </span>
                  <div className="mt-1 font-serif text-xl font-semibold text-black">
                    {previous.title} ({previous.year})
                  </div>
                </div>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigateEdition('she-power-2025')}
                className="w-full text-left p-5 bg-white border border-slate-200 hover:border-[#002BFE] transition-colors flex items-center justify-between gap-4 cursor-pointer"
              >
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    Jump to Latest Chapter
                  </span>
                  <div className="mt-1 font-serif text-xl font-semibold text-black">
                    She Power 2025 (2025)
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#002BFE] shrink-0" />
              </button>
            )}
          </div>

          <div>
            {next ? (
              <button
                type="button"
                onClick={() => onNavigateEdition(next.slug)}
                className="w-full text-right p-5 bg-white border border-slate-200 hover:border-[#002BFE] transition-colors flex items-center justify-end gap-4 cursor-pointer"
              >
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    Next Edition
                  </span>
                  <div className="mt-1 font-serif text-xl font-semibold text-black">
                    {next.title} ({next.year})
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#002BFE] shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigateEdition('she-power-1-0')}
                className="w-full text-right p-5 bg-white border border-slate-200 hover:border-[#002BFE] transition-colors flex items-center justify-end gap-4 cursor-pointer"
              >
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    Return to First Edition
                  </span>
                  <div className="mt-1 font-serif text-xl font-semibold text-black">
                    She Power 1.0 (2020)
                  </div>
                </div>
                <ArrowLeft className="w-5 h-5 text-[#002BFE] shrink-0" />
              </button>
            )}
          </div>
        </div>

        {/* Remaining Three Editions */}
        <div className="pt-12">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#002BFE]">
            Explore Other Editions
          </p>
          <h2
            id="explore-heading"
            className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-black"
          >
            Continue the She Power Chronicle
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {others.map((other) => (
              <article
                key={other.slug}
                className="group bg-white border border-slate-200 hover:border-[#002BFE] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-video bg-slate-100 overflow-hidden border-b border-slate-200">
                    <img
                      src={other.cardImage}
                      alt={other.title}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                      <span className="text-[#002BFE] font-semibold">
                        EDITION {other.editionNumber}
                      </span>
                      <span className="tabular-nums">{other.year}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-black group-hover:text-[#002BFE] transition-colors">
                      {other.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">{other.subtitle}</p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onNavigateEdition(other.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#002BFE] hover:text-[#0005A4] cursor-pointer"
                  >
                    <span>Explore {other.title}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

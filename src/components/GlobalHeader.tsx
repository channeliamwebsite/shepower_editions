import React, { useState, useEffect } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { SHE_POWER_EDITIONS } from '../data/editions';
import type { EditionSlug } from '../types/archive';

interface GlobalHeaderProps {
  activeSlug: EditionSlug;
  onNavigateEdition: (slug: EditionSlug) => void;
  onOpenSearch: () => void;
}

const NAV_LABELS: Record<EditionSlug, string> = {
  'she-power-1-0': '1.0 · 2020',
  'she-power-2-0': '2.0 · 2021',
  'she-power-3-0': '3.0 · 2022',
  'she-power-2025': '2025 Summit'
};

export const GlobalHeader: React.FC<GlobalHeaderProps> = ({
  activeSlug,
  onNavigateEdition,
  onOpenSearch
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  const handleSelectEdition = (slug: EditionSlug) => {
    setMobileMenuOpen(false);
    onNavigateEdition(slug);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#A9C5DF]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[80px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/she-power-1-0"
          onClick={(e) => {
            e.preventDefault();
            handleSelectEdition('she-power-1-0');
          }}
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#285A91]"
          aria-label="She Power Editions — Go to She Power 1.0 (2020)"
        >
          <img
            src="https://soft-limegreen-bee-31.hostingersite.com/wp-content/uploads/2026/12/she-power-logo.webp"
            alt="SHE POWER"
            className="h-9 md:h-11 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Four Editions Direct Chapter Navigation */}
        <nav
          aria-label="Historical Editions Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-[14px] font-medium"
        >
          {SHE_POWER_EDITIONS.map((edition) => {
            const isActive = edition.slug === activeSlug;
            return (
              <a
                key={edition.slug}
                href={`/${edition.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectEdition(edition.slug);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-[#173B68] text-[#285A91] font-semibold'
                    : 'border-transparent text-[#173B68]/85 hover:text-[#285A91]'
                }`}
              >
                {NAV_LABELS[edition.slug]}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Search Action + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search archive speakers and editions"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center gap-2 px-2 sm:px-3 text-[#173B68]/85 hover:text-[#285A91] transition-colors focus-visible:outline-2 focus-visible:outline-[#285A91] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Search className="w-4 h-4" />
            <span className="hidden lg:inline text-xs uppercase tracking-wider">
              Speakers
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#173B68] hover:text-[#285A91] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#A9C5DF]/40 bg-[#FAFCFE] px-4 py-4 space-y-1.5">
          <p className="text-[11px] uppercase tracking-widest text-[#668BAF] px-2 pb-1">
            Select Edition
          </p>
          {SHE_POWER_EDITIONS.map((edition) => {
            const isActive = edition.slug === activeSlug;
            return (
              <button
                key={edition.slug}
                type="button"
                onClick={() => handleSelectEdition(edition.slug)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-left px-3 py-2.5 flex items-center justify-between transition-colors ${
                  isActive
                    ? 'bg-[#173B68]/5 text-[#285A91] font-semibold'
                    : 'text-[#173B68]/85 hover:bg-[#E8F1F8]'
                }`}
              >
                <div>
                  <span className="text-sm block">
                    {edition.editionNumber}. {edition.title}
                  </span>
                  <span className="text-xs text-[#668BAF] block">{edition.subtitle}</span>
                </div>
                <span className="text-xs text-[#668BAF] tabular-nums shrink-0">
                  {edition.year}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};

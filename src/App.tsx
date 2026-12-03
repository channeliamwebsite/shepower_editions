import { useState, useEffect, useCallback } from 'react';
import { ArchiveSearchModal } from './components/ArchiveSearchModal';
import { ShePowerAIWidget } from './components/chatbot/ShePowerAIWidget';
import { EditionFourPage } from './components/editions/EditionFourPage';
import { EditionOnePage } from './components/editions/EditionOnePage';
import { EditionThreePage } from './components/editions/EditionThreePage';
import { EditionTwoPage } from './components/editions/EditionTwoPage';
import { GlobalFooter } from './components/GlobalFooter';
import { GlobalHeader } from './components/GlobalHeader';
import { SHE_POWER_EDITIONS } from './data/editions';
import type { EditionSlug } from './types/archive';
import { getEditionBySlug, resolveEditionRouteSlug } from './utils/archive';

export default function App() {
  const [activeSlug, setActiveSlug] = useState<EditionSlug>(() => {
    if (typeof window === 'undefined') return 'she-power-1-0';
    return resolveEditionRouteSlug(window.location.pathname);
  });
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    if (window.location.pathname === '/') {
      window.history.replaceState({}, '', '/she-power-1-0');
    }
    const handlePopState = () => {
      setActiveSlug(resolveEditionRouteSlug(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateEdition = useCallback((slug: EditionSlug) => {
    const targetPath = `/${slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setActiveSlug(slug);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const activeEdition = getEditionBySlug(SHE_POWER_EDITIONS, activeSlug) ?? SHE_POWER_EDITIONS[0];

  useEffect(() => {
    document.title = `${activeEdition.title} (${activeEdition.year}) – She Power`;
  }, [activeEdition]);

  const renderEditionPage = () => {
    switch (activeEdition.slug) {
      case 'she-power-1-0':
        return <EditionOnePage edition={activeEdition} onNavigateEdition={navigateEdition} />;
      case 'she-power-2-0':
        return <EditionTwoPage edition={activeEdition} onNavigateEdition={navigateEdition} />;
      case 'she-power-3-0':
        return <EditionThreePage edition={activeEdition} onNavigateEdition={navigateEdition} />;
      case 'she-power-2025':
        return <EditionFourPage edition={activeEdition} onNavigateEdition={navigateEdition} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFCFE] text-[#173B68]">
      <GlobalHeader
        activeSlug={activeEdition.slug}
        onNavigateEdition={navigateEdition}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main id="content" className="flex-1">
        {renderEditionPage()}
      </main>

      <GlobalFooter onNavigateEdition={navigateEdition} />

      <ArchiveSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectEdition={navigateEdition}
      />

      <ShePowerAIWidget />
    </div>
  );
}

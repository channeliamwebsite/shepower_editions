import type { EditionRecord, EditionSlug, SpeakerProfile } from '../types/archive';

export interface SpeakerSearchResult {
  editionSlug: EditionSlug;
  editionTitle: string;
  editionYear: string;
  speaker: SpeakerProfile;
}

export interface EditionInventorySummary {
  slug: EditionSlug;
  editionNumber: string;
  title: string;
  year: string;
  speakersCount: number;
  sessionsCount: number;
  videosCount: number;
  photosCount: number;
  partnersCount: number;
  achievementsCount: number;
}

export function getEditionBySlug(
  editions: EditionRecord[],
  slug: string | null | undefined
): EditionRecord | undefined {
  if (!slug) return undefined;
  return editions.find((item) => item.slug === slug);
}

export function getAdjacentEditions(
  editions: EditionRecord[],
  slug: EditionSlug
): { previous: EditionRecord | null; next: EditionRecord | null; others: EditionRecord[] } {
  const index = editions.findIndex((item) => item.slug === slug);
  if (index === -1) {
    return { previous: null, next: null, others: editions };
  }
  return {
    previous: index > 0 ? editions[index - 1] : null,
    next: index < editions.length - 1 ? editions[index + 1] : null,
    others: editions.filter((item) => item.slug !== slug)
  };
}

export function flattenEditionSpeakers(edition: EditionRecord): SpeakerProfile[] {
  return edition.speakerGroups.flatMap((group) => group.speakers);
}

export function chunkBalancedGrid<T>(items: T[], columns = 4): {
  fullRows: T[];
  remainderRow: T[];
} {
  if (columns <= 1 || items.length === 0) {
    return { fullRows: items, remainderRow: [] };
  }
  const remainderCount = items.length % columns;
  if (remainderCount === 0) {
    return { fullRows: items, remainderRow: [] };
  }
  const splitIndex = items.length - remainderCount;
  return {
    fullRows: items.slice(0, splitIndex),
    remainderRow: items.slice(splitIndex)
  };
}

export function searchArchiveSpeakers(
  editions: EditionRecord[],
  query: string
): SpeakerSearchResult[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];
  const results: SpeakerSearchResult[] = [];
  for (const edition of editions) {
    for (const speaker of flattenEditionSpeakers(edition)) {
      const haystack = `${speaker.name} ${speaker.designation} ${speaker.organization} ${speaker.sessionTitle ?? ''} ${edition.title} ${edition.year}`.toLowerCase();
      if (haystack.includes(normalized)) {
        results.push({
          editionSlug: edition.slug,
          editionTitle: edition.title,
          editionYear: edition.year,
          speaker
        });
      }
    }
  }
  return results;
}

export function computeArchiveInventory(editions: EditionRecord[]): {
  perEdition: EditionInventorySummary[];
  totals: {
    editions: number;
    speakers: number;
    videos: number;
    photos: number;
    partners: number;
  };
} {
  const perEdition = editions.map((edition) => {
    const speakersCount = flattenEditionSpeakers(edition).length;
    return {
      slug: edition.slug,
      editionNumber: edition.editionNumber,
      title: edition.title,
      year: edition.year,
      speakersCount,
      sessionsCount: edition.activities.length,
      videosCount: edition.videos.length,
      photosCount: edition.photos.length,
      partnersCount: edition.partners.length,
      achievementsCount: edition.achievements?.length ?? 0
    };
  });

  const totals = perEdition.reduce(
    (acc, item) => ({
      editions: acc.editions + 1,
      speakers: acc.speakers + item.speakersCount,
      videos: acc.videos + item.videosCount,
      photos: acc.photos + item.photosCount,
      partners: acc.partners + item.partnersCount
    }),
    { editions: 0, speakers: 0, videos: 0, photos: 0, partners: 0 }
  );

  return { perEdition, totals };
}

export function parseRouteSlugFromPath(pathname: string): EditionSlug | null {
  const cleaned = pathname.replace(/^\/+|\/+$/g, '');
  if (
    cleaned === 'she-power-1-0' ||
    cleaned === 'she-power-2-0' ||
    cleaned === 'she-power-3-0' ||
    cleaned === 'she-power-2025'
  ) {
    return cleaned;
  }
  return null;
}

export function resolveEditionRouteSlug(pathname: string): EditionSlug {
  return parseRouteSlugFromPath(pathname) ?? 'she-power-1-0';
}

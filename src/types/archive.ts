export type EditionSlug =
  | 'she-power-1-0'
  | 'she-power-2-0'
  | 'she-power-3-0'
  | 'she-power-2025';

export interface SpeakerProfile {
  id: string;
  name: string;
  designation: string;
  organization: string;
  portrait: string;
  sessionTitle?: string;
  verificationNote?: string;
}

export interface SpeakerGroup {
  id: string;
  sessionTitle: string;
  scheduleLabel?: string;
  speakers: SpeakerProfile[];
}

export interface EventHighlightStat {
  value: string;
  label: string;
  note?: string;
}

export interface SessionActivity {
  id: string;
  number: string;
  title: string;
  timeOrFormat?: string;
  phase?: 'morning' | 'afternoon' | 'closing';
  description: string;
  speakersLabel?: string;
}

export interface TrainingCityStop {
  id: string;
  stopNumber: string;
  date: string;
  city: string;
  format: string;
  focus: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspect?: 'landscape' | 'portrait' | 'wide';
}

export interface ArchiveVideo {
  id: string;
  youtubeId: string;
  url: string;
  title: string;
  channel: string;
  thumbnail: string;
  contextNote?: string;
}

export interface AchievementItem {
  id: string;
  rank: string;
  recipient: string;
  detail: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  role?: string;
  logo: string;
}

export interface EditionRecord {
  slug: EditionSlug;
  editionNumber: string;
  year: string;
  title: string;
  subtitle: string;
  archiveCardTagline: string;
  theme: string;
  heroChapterLabel: string;
  heroTag?: string;
  dates: string;
  venue: string;
  shortDescription: string;
  heroImage: string;
  heroImageAlt: string;
  cardImage: string;
  storyTitle: string;
  storyParagraphs: string[];
  storyImage: string;
  storyImageCaption: string;
  highlights: EventHighlightStat[];
  speakerCount: number;
  speakerGroups: SpeakerGroup[];
  speakerSectionNote?: string;
  activitiesHeading: string;
  activities: SessionActivity[];
  trainingCityStops?: TrainingCityStop[];
  photos: GalleryPhoto[];
  videos: ArchiveVideo[];
  videoSectionNote?: string;
  achievementsSectionTitle?: string;
  achievementsSummary?: string;
  achievementsImage?: string;
  achievements?: AchievementItem[];
  partners: PartnerItem[];
  supportLogos?: PartnerItem[];
  historicalNote?: string;
}

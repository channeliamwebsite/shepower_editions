import { SHE_POWER_EDITIONS } from './editions';
import type { EditionRecord } from '../types/archive';
import type { QuickAction } from '../types/chatbot';

export const SHE_POWER_OVERVIEW =
  'She Power is a women’s leadership and entrepreneurship summit series hosted by Channeliam.com. ' +
  'Across four editions it has brought together founders, policymakers, bankers, and industry leaders to ' +
  'equip women with practical skills in business, technology, finance, and safety.';

export const CONTACT_URL = 'https://shepower.in/contact/';
export const SPONSORSHIP_URL = 'https://shepower.in/sponsorships-tariffs/';

export const QUICK_ACTIONS: QuickAction[] = [
  { id: 'discover', label: 'Discover She Power', prompt: 'What is She Power?' },
  { id: 'editions', label: 'Explore Editions', prompt: 'Tell me about all four editions.' },
  { id: 'speakers', label: 'Meet Our Speakers', prompt: 'Who are the speakers?' },
  { id: 'event-info', label: 'Event Information', prompt: 'What are the event dates and venue?' },
  { id: 'partner', label: 'Become a Partner', prompt: 'How can I become a partner or sponsor?' }
];

export function getEditionByNumber(num: '1.0' | '2.0' | '3.0' | '4.0'): EditionRecord | undefined {
  const map: Record<string, EditionRecord['slug']> = {
    '1.0': 'she-power-1-0',
    '2.0': 'she-power-2-0',
    '3.0': 'she-power-3-0',
    '4.0': 'she-power-2025'
  };
  return SHE_POWER_EDITIONS.find((e) => e.slug === map[num]);
}

export function describeEdition(edition: EditionRecord): string {
  return (
    `${edition.title}: ${edition.subtitle} (${edition.year}) — ${edition.shortDescription} ` +
    `Held ${edition.dates} at ${edition.venue}.`
  );
}

export function describeAllEditions(): string {
  return SHE_POWER_EDITIONS.map((e) => `• ${describeEdition(e)}`).join('\n');
}

export function describeSpeakers(edition: EditionRecord): string {
  const names = edition.speakerGroups
    .flatMap((group) => group.speakers.map((s) => `${s.name} (${s.designation}, ${s.organization})`))
    .slice(0, 8);
  if (names.length === 0) {
    return `I don't have verified speaker details for ${edition.title} yet.`;
  }
  const more = edition.speakerCount > names.length ? ` and ${edition.speakerCount - names.length} more speakers` : '';
  return `${edition.title} featured ${edition.speakerCount} verified speakers, including ${names.join(', ')}${more}.`;
}

export function describeEventInfo(edition: EditionRecord): string {
  return `${edition.title} took place on ${edition.dates} at ${edition.venue}.`;
}

export function describePartners(edition: EditionRecord): string {
  const names = edition.partners.slice(0, 6).map((p) => (p.role ? `${p.name} (${p.role})` : p.name));
  if (names.length === 0) {
    return `I don't have verified partner details for ${edition.title} yet.`;
  }
  return `${edition.title} was supported by ${names.join(', ')}${edition.partners.length > names.length ? ', among others' : ''}.`;
}

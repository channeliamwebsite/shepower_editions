import { SHE_POWER_EDITIONS } from '../data/editions';
import {
  CONTACT_URL,
  SHE_POWER_OVERVIEW,
  SPONSORSHIP_URL,
  describeAllEditions,
  describeEdition,
  describeEventInfo,
  describePartners,
  describeSpeakers,
  getEditionByNumber
} from '../data/chatbotKnowledge';
import type { EditionRecord } from '../types/archive';

const EDITION_NUMBER_PATTERN = /\b(1\.0|2\.0|3\.0|4\.0)\b/;

function findMentionedEdition(text: string): EditionRecord | undefined {
  const match = text.match(EDITION_NUMBER_PATTERN);
  if (match) {
    return getEditionByNumber(match[1] as '1.0' | '2.0' | '3.0' | '4.0');
  }
  return SHE_POWER_EDITIONS.find((e) =>
    text.includes(e.title.toLowerCase()) || text.includes(e.subtitle.toLowerCase())
  );
}

function includesAny(text: string, terms: string[]): boolean {
  return terms.some((term) => text.includes(term));
}

/**
 * Mock, fully offline response generator. Every answer is grounded in SHE_POWER_EDITIONS
 * or the verified contact/sponsorship links below — nothing here is invented. This is the
 * seam to swap for a real backend call later without touching the UI layer.
 */
export function generateAssistantReply(rawInput: string): string {
  const text = rawInput.trim().toLowerCase();
  if (!text) {
    return "I didn't catch that — could you rephrase your question?";
  }

  const mentionedEdition = findMentionedEdition(text);

  if (includesAny(text, ['speaker', 'who spoke', 'panelist', 'panellist'])) {
    if (mentionedEdition) return describeSpeakers(mentionedEdition);
    return (
      'Each edition has its own line-up of verified speakers. Ask me about a specific edition ' +
      '(e.g. "speakers in 3.0") or tap "Meet Our Speakers" to start, and tell me which edition you’d like.'
    );
  }

  if (includesAny(text, ['date', 'when', 'venue', 'where', 'agenda', 'schedule', 'event info'])) {
    if (mentionedEdition) return describeEventInfo(mentionedEdition);
    return (
      'Here are the dates and venues for every edition:\n' +
      SHE_POWER_EDITIONS.map((e) => `• ${e.title}: ${e.dates} — ${e.venue}`).join('\n')
    );
  }

  if (includesAny(text, ['sponsor', 'partner', 'collaborat'])) {
    if (mentionedEdition) return describePartners(mentionedEdition);
    return (
      `We welcome partners and sponsors across all She Power editions. You can review tiers and ` +
      `tariffs at ${SPONSORSHIP_URL}, or reach the team directly at ${CONTACT_URL}.`
    );
  }

  if (includesAny(text, ['register', 'sign up', 'signup', 'join', 'attend', 'ticket'])) {
    return (
      `To register or ask about attending an upcoming She Power event, please reach out via ${CONTACT_URL} ` +
      'and the team will guide you through the next steps.'
    );
  }

  if (mentionedEdition && includesAny(text, ['tell me about', 'what is', 'what was', 'about'])) {
    return describeEdition(mentionedEdition);
  }

  if (mentionedEdition) {
    return describeEdition(mentionedEdition);
  }

  if (includesAny(text, ['edition', 'editions', 'all four', '1.0', '2.0', '3.0', '4.0'])) {
    return `She Power has run four editions so far:\n${describeAllEditions()}`;
  }

  if (includesAny(text, ['what is she power', 'about she power', 'hello', 'hi', 'hey'])) {
    return `${SHE_POWER_OVERVIEW} Ask me about a specific edition, our speakers, event details, or partnership opportunities.`;
  }

  return (
    "I don't have verified information on that yet, so I don't want to guess. " +
    `For anything beyond She Power's editions, speakers, agendas, or partnerships, please contact the team at ${CONTACT_URL}.`
  );
}

export const ASSISTANT_THINKING_DELAY_MS = 650;

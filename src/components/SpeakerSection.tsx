import React from 'react';
import type { SpeakerGroup, SpeakerProfile } from '../types/archive';
import { chunkBalancedGrid } from '../utils/archive';

interface SpeakerCardProps {
  speaker: SpeakerProfile;
  showSessionLabel?: boolean;
}

export const SpeakerCard: React.FC<SpeakerCardProps> = ({
  speaker,
  showSessionLabel = false
}) => {
  return (
    <article className="group h-full flex flex-col bg-white border border-slate-200 hover:border-[#002BFE] transition-colors duration-200">
      <div className="relative aspect-square w-full bg-[#F4F6FA] overflow-hidden border-b border-slate-100">
        <img
          src={speaker.portrait}
          alt={`${speaker.name} — ${speaker.designation}, ${speaker.organization}`}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h4 className="font-serif text-xl font-semibold text-[#121212] leading-snug group-hover:text-[#002BFE] transition-colors">
            {speaker.name}
          </h4>
          <p className="mt-1.5 text-sm font-medium text-slate-800 leading-snug">
            {speaker.designation}
          </p>
          <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">
            {speaker.organization}
          </p>
        </div>

        {(showSessionLabel && speaker.sessionTitle) || speaker.verificationNote ? (
          <div className="pt-3 border-t border-slate-100 space-y-1">
            {showSessionLabel && speaker.sessionTitle && (
              <p className="text-[11px] font-medium text-[#0014CC] leading-snug">
                {speaker.sessionTitle}
              </p>
            )}
            {speaker.verificationNote && (
              <p className="text-[11px] italic text-slate-500 leading-snug">
                {speaker.verificationNote}
              </p>
            )}
          </div>
        ) : null}
      </div>
    </article>
  );
};

interface SpeakerSectionProps {
  speakerCount: number;
  groups: SpeakerGroup[];
  kicker?: string;
  heading?: string;
  sectionNote?: string;
  showSessionLabelOnCards?: boolean;
  surface?: 'white' | 'tint';
}

export const SpeakerSection: React.FC<SpeakerSectionProps> = ({
  speakerCount,
  groups,
  kicker = 'Speaker Directory',
  heading = 'Featured Speakers & Voices',
  sectionNote,
  showSessionLabelOnCards = false,
  surface = 'white'
}) => {
  const showGroupHeadings = groups.length > 1;

  return (
    <section
      id="speakers"
      aria-labelledby="speakers-heading"
      className={`py-16 lg:py-24 border-t border-slate-200 ${
        surface === 'tint' ? 'bg-[#F8FAFC]' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#002BFE]">
              {kicker}
            </p>
            <h2
              id="speakers-heading"
              className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#121212] leading-tight text-balance"
            >
              {heading}
            </h2>
          </div>
          <div className="flex items-baseline gap-3 shrink-0">
            <span className="font-mono text-3xl sm:text-4xl font-medium text-[#002BFE] tabular-nums">
              {String(speakerCount).padStart(2, '0')}
            </span>
            <span className="text-xs uppercase tracking-widest text-slate-500">
              Verified Profiles
            </span>
          </div>
        </div>

        {sectionNote && (
          <p className="mt-6 text-sm text-slate-600 max-w-3xl leading-relaxed">
            {sectionNote}
          </p>
        )}

        <div className="mt-12 space-y-16">
          {groups.map((group, groupIdx) => {
            // Solo keynote spotlight row when a session has 1 speaker (e.g., Judith Ravin)
            if (group.speakers.length === 1) {
              const soloSpeaker = group.speakers[0];
              return (
                <div key={group.id} className="space-y-6">
                  {showGroupHeadings && (
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-slate-200">
                      <h3 className="font-serif text-2xl font-semibold text-[#121212]">
                        {String(groupIdx + 1).padStart(2, '0')}. {group.sessionTitle}
                      </h3>
                      {group.scheduleLabel && (
                        <span className="font-mono text-xs text-slate-500 tabular-nums">
                          {group.scheduleLabel}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                    <div>
                      <SpeakerCard
                        speaker={soloSpeaker}
                        showSessionLabel={showSessionLabelOnCards}
                      />
                    </div>
                    <div className="sm:col-span-1 lg:col-span-3 bg-[#F8FAFC] border border-slate-200 p-6 lg:p-10 flex flex-col justify-center">
                      <p className="text-xs font-mono uppercase tracking-widest text-[#002BFE]">
                        Inaugural Keynote Address
                      </p>
                      <h4 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#121212]">
                        {group.sessionTitle}
                      </h4>
                      {group.scheduleLabel && (
                        <p className="mt-2 font-mono text-xs text-slate-500 tabular-nums">
                          {group.scheduleLabel}
                        </p>
                      )}
                      <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                        Opening the inaugural She Power virtual summit with institutional
                        recognition from the U.S. Consulate General Chennai, setting the three-day
                        mandate on women’s entrepreneurship, digital resilience, and economic
                        participation.
                      </p>
                    </div>
                  </div>
                </div>
              );
            }

            const { fullRows, remainderRow } = chunkBalancedGrid(group.speakers, 4);

            return (
              <div key={group.id} className="space-y-6">
                {showGroupHeadings && (
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-slate-200">
                    <h3 className="font-serif text-2xl font-semibold text-[#121212]">
                      {String(groupIdx + 1).padStart(2, '0')}. {group.sessionTitle}
                    </h3>
                    <div className="flex items-center gap-3 text-xs font-mono text-slate-500 tabular-nums">
                      {group.scheduleLabel && <span>{group.scheduleLabel}</span>}
                      <span aria-hidden="true">·</span>
                      <span>{group.speakers.length} Speakers</span>
                    </div>
                  </div>
                )}

                {fullRows.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {fullRows.map((speaker) => (
                      <SpeakerCard
                        key={speaker.id}
                        speaker={speaker}
                        showSessionLabel={showSessionLabelOnCards}
                      />
                    ))}
                  </div>
                )}

                {remainderRow.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:flex lg:justify-center lg:gap-6">
                    {remainderRow.map((speaker) => (
                      <div
                        key={speaker.id}
                        className="lg:w-[calc((100%-4.5rem)/4)] lg:shrink-0"
                      >
                        <SpeakerCard
                          speaker={speaker}
                          showSessionLabel={showSessionLabelOnCards}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

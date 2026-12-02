import React, { useState } from 'react';
import { Award, Calendar, Expand, MapPin } from 'lucide-react';
import { SHE_POWER_2025_PILLARS } from '../../data/editions';
import type { ArchiveVideo, EditionRecord, EditionSlug, GalleryPhoto } from '../../types/archive';
import { EditionNavigationFooter } from '../EditionNavigationFooter';
import { PhotoLightboxModal, VideoPlayerModal } from '../MediaModals';
import { PartnerShowcase } from '../PartnerShowcase';
import { SpeakerSection } from '../SpeakerSection';
import { VideoCard } from '../VideoCard';

interface EditionFourPageProps {
  edition: EditionRecord;
  onNavigateEdition: (slug: EditionSlug) => void;
}

type AgendaFilter = 'all' | 'morning' | 'afternoon' | 'closing';

export const EditionFourPage: React.FC<EditionFourPageProps> = ({
  edition,
  onNavigateEdition
}) => {
  const [activeVideo, setActiveVideo] = useState<ArchiveVideo | null>(null);
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);
  const [agendaFilter, setAgendaFilter] = useState<AgendaFilter>('all');

  const filteredAgenda =
    agendaFilter === 'all'
      ? edition.activities
      : edition.activities.filter((item) => item.phase === agendaFilter);

  return (
    <div className="bg-white text-[#121212]">
      {/* 1. National Flagship Summit Hero — Concept: THE NATIONAL STAGE */}
      <section className="bg-white border-b border-slate-200">
        <div className="h-1.5 w-full bg-[#002BFE]" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#002BFE]">
                  Chapter 04 · The National Stage · {edition.year}
                </p>
                <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[62px] font-semibold text-black leading-[1.04] tracking-tight text-balance">
                  {edition.title}: {edition.subtitle}
                </h1>
                <p className="mt-4 font-serif italic text-xl sm:text-2xl text-[#0014CC]">
                  {edition.theme}
                </p>
                <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-xl">
                  {edition.shortDescription}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-4 text-sm">
                <div className="sm:col-span-7 flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-[#002BFE] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      Summit Date
                    </p>
                    <p className="mt-0.5 font-medium text-[#121212]">{edition.dates}</p>
                  </div>
                </div>
                <div className="sm:col-span-5 flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#002BFE] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      Venue
                    </p>
                    <p className="mt-0.5 font-medium text-[#121212]">{edition.venue}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-video border border-slate-200 bg-white overflow-hidden">
                <img
                  src={edition.heroImage}
                  alt={edition.heroImageAlt}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Balanced 5-Column Summit KPIs */}
          <dl className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-slate-200 border border-slate-200">
            {edition.highlights.map((stat, idx) => (
              <div
                key={stat.label}
                className={`bg-[#F8FAFC] p-5 sm:p-6 flex flex-col justify-between ${
                  idx === edition.highlights.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <dt className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                  {stat.label}
                </dt>
                <dd
                  className={`mt-2 font-mono text-2xl sm:text-3xl font-semibold tabular-nums ${
                    idx === 0 ? 'text-[#002BFE]' : 'text-black'
                  }`}
                >
                  {stat.value}
                </dd>
                {stat.note && (
                  <p className="mt-1.5 text-[11px] text-slate-500 leading-snug">{stat.note}</p>
                )}
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. Five Practical Skill Pillars + Podium Editorial Story */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#002BFE]">
              Core Curriculum Architecture
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-black text-balance">
              Five Actionable Pillars in One Summit Day
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SHE_POWER_2025_PILLARS.map((pillar) => (
              <div key={pillar.number} className="bg-white border border-slate-200 p-6">
                <span className="font-mono text-xs font-semibold text-[#002BFE]">
                  PILLAR {pillar.number}
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-black">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">{pillar.summary}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-14 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <figure className="border border-slate-200 bg-white overflow-hidden">
                <img
                  src={edition.storyImage}
                  alt={edition.storyImageCaption}
                  className="w-full h-auto max-h-[480px] object-cover object-top"
                />
                <figcaption className="px-4 py-3 text-xs font-serif italic text-slate-600 border-t border-slate-200">
                  {edition.storyImageCaption}
                </figcaption>
              </figure>
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#002BFE]">
                The Kochi Flagship
              </p>
              <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-black text-balance">
                {edition.storyTitle}
              </h3>
              <div className="mt-6 space-y-4 text-base text-slate-700 leading-[1.8]">
                {edition.storyParagraphs.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sophisticated Interactive Full-Day Agenda / Timeline */}
      <section
        id="sessions"
        aria-labelledby="agenda-heading"
        className="py-16 lg:py-24 bg-white border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#002BFE]">
                18 December 2025 · The Renai Cochin
              </p>
              <h2
                id="agenda-heading"
                className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-black"
              >
                {edition.activitiesHeading}
              </h2>
            </div>

            {/* Interactive Time-of-Day Filter Controls */}
            <div
              role="group"
              aria-label="Filter summit agenda by time of day"
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 self-start lg:self-auto"
            >
              {(
                [
                  { id: 'all', label: 'Full Day (7 Blocks)' },
                  { id: 'morning', label: 'Morning · 8 AM–1:10 PM' },
                  { id: 'afternoon', label: 'Cyber & AI · 1:50–3:35 PM' },
                  { id: 'closing', label: 'Fireside & Awards' }
                ] as const
              ).map((tab) => {
                const active = agendaFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setAgendaFilter(tab.id)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#002BFE] text-white'
                        : 'text-slate-700 hover:text-black hover:bg-white/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 border border-slate-200 divide-y divide-slate-200 bg-white">
            {filteredAgenda.map((item) => (
              <div
                key={item.id}
                className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start hover:bg-[#F8FAFC]/80 transition-colors"
              >
                <div className="lg:col-span-3 flex items-baseline gap-4">
                  <span className="font-mono text-2xl font-medium text-[#002BFE] tabular-nums">
                    {item.number}
                  </span>
                  {item.timeOrFormat && (
                    <p className="font-mono text-xs sm:text-sm font-semibold text-black tabular-nums">
                      {item.timeOrFormat}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-5">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-black leading-snug">
                    {item.title}
                  </h3>
                  {item.speakersLabel && (
                    <p className="mt-2 text-xs sm:text-sm font-medium text-[#0014CC]">
                      Speakers: {item.speakersLabel}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-4 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Complete 21-Speaker Directory Grouped by Summit Track */}
      <SpeakerSection
        speakerCount={edition.speakerCount}
        groups={edition.speakerGroups}
        kicker="National Summit Faculty"
        heading="All 21 She Power 2025 Speakers"
        sectionNote={edition.speakerSectionNote}
        showSessionLabelOnCards={true}
        surface="tint"
      />

      {/* 5. Summit Outcomes & Deliverables (#010080 Midnight Blue) */}
      {edition.achievements && edition.achievements.length > 0 && (
        <section
          id="achievements"
          aria-labelledby="e4-outcomes-heading"
          className="py-16 lg:py-24 bg-[#010080] text-white"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/15">
              <div className="max-w-2xl">
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-sky-300">
                  Post-Summit Impact &amp; Takeaways
                </p>
                <h2
                  id="e4-outcomes-heading"
                  className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-white text-balance"
                >
                  {edition.achievementsSectionTitle}
                </h2>
              </div>
              {edition.achievementsSummary && (
                <p className="text-sm text-sky-100 max-w-md leading-relaxed">
                  {edition.achievementsSummary}
                </p>
              )}
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {edition.achievements.map((item) => (
                <div
                  key={item.id}
                  className="border border-white/20 bg-white/5 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono uppercase tracking-widest text-sky-300">
                      <span>{item.rank}</span>
                      <Award className="w-4 h-4 text-sky-300" />
                    </div>
                    <h3 className="mt-3 font-serif text-xl sm:text-2xl font-semibold text-white">
                      {item.recipient}
                    </h3>
                    <p className="mt-3 text-sm text-sky-100 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Summit Photography & Verified 2025 Films */}
      <section
        id="photos"
        aria-labelledby="e4-media-heading"
        className="py-16 lg:py-24 bg-white border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Event Photography */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#002BFE]">
                  Stage &amp; Programme Plates
                </p>
                <h2
                  id="e4-media-heading"
                  className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-black"
                >
                  Event Photography &amp; Key Visuals
                </h2>
              </div>
              <p className="text-xs text-slate-500">Click any visual to enlarge.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {edition.photos.map((photo, index) => {
                const colSpan =
                  index === 2 ? 'md:col-span-12' : index === 0 ? 'md:col-span-7' : 'md:col-span-5';
                const isGraphic =
                  photo.src.includes('edition-') || photo.src.includes('about-banner');
                return (
                  <figure
                    key={photo.id}
                    className={`${colSpan} group border border-slate-200 bg-white flex flex-col`}
                  >
                    <button
                      type="button"
                      onClick={() => setActivePhoto(photo)}
                      aria-label={`Inspect photo: ${photo.alt}`}
                      className={`relative w-full ${
                        index === 2 ? 'h-auto max-h-[420px]' : 'h-72 lg:h-80'
                      } bg-[#F8FAFC] overflow-hidden cursor-pointer text-left`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className={`w-full h-full ${
                          isGraphic ? 'object-contain' : 'object-cover object-top'
                        } transition-transform duration-500 group-hover:scale-[1.03]`}
                      />
                      <span className="absolute bottom-3 right-3 bg-black/75 text-white p-2 opacity-85 group-hover:opacity-100 transition-opacity">
                        <Expand className="w-4 h-4" />
                      </span>
                    </button>
                    <figcaption className="px-4 py-3 text-xs font-serif italic text-slate-600 border-t border-slate-100">
                      {photo.caption}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>

          {/* 2025 Official Video Gallery */}
          <div id="videos">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-slate-200">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#002BFE]">
                  Official Summit Films
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-black">
                  She Power 2025 Video Showcase
                </h2>
                {edition.videoSectionNote && (
                  <p className="mt-2 text-xs text-slate-500">{edition.videoSectionNote}</p>
                )}
              </div>
              <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                {edition.videos.length} Verified 2025 Videos
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
              {edition.videos.map((video) => (
                <VideoCard key={video.id} video={video} onPlay={setActiveVideo} variant="featured" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Tiered 16-Partner Showcase + Bottom Navigation */}
      <PartnerShowcase
        kicker="Co-Sponsors, Sector & Ecosystem Partners"
        heading="16 Partner Organisations"
        partners={edition.partners}
        groupedByRole={true}
        surface="tint"
      />

      <EditionNavigationFooter currentSlug={edition.slug} onNavigateEdition={onNavigateEdition} />

      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      <PhotoLightboxModal photo={activePhoto} onClose={() => setActivePhoto(null)} />
    </div>
  );
};

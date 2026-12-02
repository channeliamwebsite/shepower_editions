import React, { useState } from 'react';
import { Award, Calendar, Expand, MapPin } from 'lucide-react';
import type { ArchiveVideo, EditionRecord, EditionSlug, GalleryPhoto } from '../../types/archive';
import { EditionNavigationFooter } from '../EditionNavigationFooter';
import { PhotoLightboxModal, VideoPlayerModal } from '../MediaModals';
import { PartnerShowcase } from '../PartnerShowcase';
import { SpeakerSection } from '../SpeakerSection';
import { VideoCard } from '../VideoCard';

interface EditionOnePageProps {
  edition: EditionRecord;
  onNavigateEdition: (slug: EditionSlug) => void;
}

export const EditionOnePage: React.FC<EditionOnePageProps> = ({ edition, onNavigateEdition }) => {
  const [activeVideo, setActiveVideo] = useState<ArchiveVideo | null>(null);
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  return (
    <div className="bg-white text-[#121212]">
      {/* 1. Editorial Broadsheet Hero — Concept: THE BEGINNING */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-[#002BFE]">
              <span>Chapter 01</span>
              <span aria-hidden="true">·</span>
              <span>The Beginning</span>
              <span aria-hidden="true">·</span>
              <span>2020</span>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#002BFE]" />
                <span>{edition.dates}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#002BFE]" />
                <span>{edition.venue}</span>
              </span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="font-mono text-5xl sm:text-6xl font-light text-[#002BFE] tabular-nums leading-none">
                  01
                </p>
                <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[62px] font-semibold text-black leading-[1.03] tracking-tight text-balance">
                  {edition.title}
                </h1>
                <p className="mt-3 font-serif italic text-xl sm:text-2xl text-[#0014CC]">
                  {edition.subtitle} — {edition.theme}
                </p>
                <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  {edition.shortDescription}
                </p>
              </div>

              {/* Crisp Verified Dateline Figures Strip */}
              <dl className="mt-10 pt-6 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-3 gap-6">
                {edition.highlights.slice(0, 6).map((stat, idx) => (
                  <div key={stat.label}>
                    <dt className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                      {stat.label}
                    </dt>
                    <dd
                      className={`mt-1 font-mono text-xl sm:text-2xl font-semibold tabular-nums ${
                        idx === 0 ? 'text-[#002BFE]' : 'text-black'
                      }`}
                    >
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-6">
              <figure className="h-full border border-slate-200 bg-[#F8FAFC] flex flex-col overflow-hidden">
                <div className="flex-1 overflow-hidden">
                  <img
                    src={edition.heroImage}
                    alt={edition.heroImageAlt}
                    className="w-full h-full min-h-[300px] lg:min-h-[420px] object-cover object-top"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs font-serif italic text-slate-500 border-t border-slate-200 bg-white">
                  Fig. 01 — Inaugural She Power 1.0 digital summit artwork (December 2020).
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Long-Form Editorial Feature + Archival Story Plate */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#002BFE]">
              Editorial Dispatch · December 2020
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-black leading-tight text-balance">
              {edition.storyTitle}
            </h2>

            <div className="mt-6 space-y-5 text-base text-slate-700 leading-[1.8]">
              {edition.storyParagraphs.map((para, index) => (
                <p
                  key={para.slice(0, 24)}
                  className={
                    index === 0
                      ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-[#002BFE] first-letter:float-left first-letter:mr-3 first-letter:leading-none'
                      : undefined
                  }
                >
                  {para}
                </p>
              ))}
            </div>

            <blockquote className="mt-8 pt-6 pb-6 border-y border-slate-200 font-serif italic text-xl sm:text-2xl text-[#121212] leading-snug">
              “A national digital conclave pairing diplomacy, law enforcement, and startup founders
              with Rs. 1 lakh in hackathon awards for women-led prototypes.”
            </blockquote>
          </div>

          <div className="lg:col-span-6">
            <figure className="border border-slate-200 bg-[#F8FAFC] overflow-hidden">
              <img
                src={edition.storyImage}
                alt={edition.storyTitle}
                className="w-full aspect-video object-cover object-top"
              />
              <figcaption className="px-4 py-3 text-xs font-serif italic text-slate-600 border-t border-slate-200 bg-white">
                {edition.storyImageCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. Dark Ink Hackathon Problem Statements & Track Dossier */}
      <section
        id="sessions"
        aria-labelledby="hackathon-heading"
        className="py-16 lg:py-24 bg-[#121212] text-white border-t border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/15">
            <div className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#007DFF]">
                National Virtual Hackathon Brief
              </p>
              <h2
                id="hackathon-heading"
                className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-white text-balance"
              >
                {edition.activitiesHeading}
              </h2>
            </div>
            <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
              16–20 December 2020 · 3 Challenge Tracks + Finale
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {edition.activities.map((track) => (
              <div
                key={track.id}
                className="border border-white/15 bg-white/[0.03] p-7 sm:p-8 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-2xl font-medium text-[#007DFF] tabular-nums">
                      {track.number}
                    </span>
                    {track.timeOrFormat && (
                      <span className="font-mono text-xs text-slate-400">{track.timeOrFormat}</span>
                    )}
                  </div>
                  <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-semibold text-white">
                    {track.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                    {track.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Organised 15-Speaker Directory (Grouped Under Original 4 Sessions) */}
      <SpeakerSection
        speakerCount={edition.speakerCount}
        groups={edition.speakerGroups}
        kicker="Inaugural Faculty & Panelists"
        heading="15 Speakers Across Four Summit Sessions"
        surface="white"
      />

      {/* 5. Special Winners & Achievements Monolith (#010080 Midnight Blue) */}
      {edition.achievements && edition.achievements.length > 0 && (
        <section
          id="achievements"
          aria-labelledby="winners-heading"
          className="py-16 lg:py-24 bg-[#010080] text-white border-t border-slate-200"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-sky-300">
                  20 December 2020 · Finale Outcomes
                </p>
                <h2
                  id="winners-heading"
                  className="font-serif text-3xl sm:text-4xl font-semibold text-white text-balance"
                >
                  {edition.achievementsSectionTitle}
                </h2>
                {edition.achievementsSummary && (
                  <p className="text-sm sm:text-base text-sky-100 leading-relaxed">
                    {edition.achievementsSummary}
                  </p>
                )}

                {edition.achievementsImage && (
                  <figure className="border border-white/20 bg-white/5 overflow-hidden">
                    <img
                      src={edition.achievementsImage}
                      alt="She Power 1.0 Hackathon official winners board"
                      className="w-full h-auto object-contain"
                    />
                    <figcaption className="px-4 py-2.5 text-xs font-mono text-sky-200 border-t border-white/15">
                      Official Rs. 1 Lakh Hackathon Winners Board
                    </figcaption>
                  </figure>
                )}
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {edition.achievements.map((item) => (
                  <div
                    key={item.id}
                    className="border border-white/20 bg-white/5 p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-mono uppercase tracking-widest text-sky-300">
                        <span>{item.rank}</span>
                        <Award className="w-4 h-4 text-sky-300" />
                      </div>
                      <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
                        {item.recipient}
                      </h3>
                      <p className="mt-2 text-sm text-sky-100 leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. 12-Video Broadcast Archive */}
      <section
        id="videos"
        aria-labelledby="e1-videos-heading"
        className="py-16 lg:py-24 border-t border-slate-200 bg-[#F8FAFC]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-slate-200">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#002BFE]">
                Moving Image Archive
              </p>
              <h2
                id="e1-videos-heading"
                className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-black"
              >
                Summit &amp; Hackathon Video Archive
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Complete multilingual broadcast recordings across English, Malayalam, and Hindi.
              </p>
            </div>
            <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
              {edition.videos.length} Verified Videos
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {edition.videos.map((video) => (
              <VideoCard key={video.id} video={video} onPlay={setActiveVideo} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Archival Graphic Plates */}
      <section
        id="photos"
        aria-labelledby="e1-photos-heading"
        className="py-16 lg:py-20 border-t border-slate-200 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#002BFE]">
                Photographic &amp; Visual Record
              </p>
              <h2
                id="e1-photos-heading"
                className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-black"
              >
                Archival Plates
              </h2>
            </div>
            <p className="text-xs text-slate-500">Click any plate to inspect full resolution.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {edition.photos.map((photo, index) => {
              const colSpan = index === 0 || index === 3 ? 'md:col-span-7' : 'md:col-span-5';
              const isBanner = photo.aspect === 'wide' || photo.src.includes('winners-');
              return (
                <figure
                  key={photo.id}
                  className={`${colSpan} group border border-slate-200 bg-white flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() => setActivePhoto(photo)}
                    aria-label={`Inspect photo: ${photo.alt}`}
                    className="relative w-full h-64 sm:h-72 lg:h-80 bg-[#F8FAFC] overflow-hidden cursor-pointer text-left"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className={`w-full h-full ${
                        isBanner ? 'object-contain' : 'object-cover object-top'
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
      </section>

      {/* 8. Partners & Bottom Edition Navigation */}
      <PartnerShowcase
        kicker="Institutional & Ecosystem Support"
        heading="Program Partners"
        partners={edition.partners}
        surface="white"
      />

      <EditionNavigationFooter currentSlug={edition.slug} onNavigateEdition={onNavigateEdition} />

      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      <PhotoLightboxModal photo={activePhoto} onClose={() => setActivePhoto(null)} />
    </div>
  );
};

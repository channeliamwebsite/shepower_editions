import React, { useState } from 'react';
import { Calendar, Expand, MapPin } from 'lucide-react';
import type { ArchiveVideo, EditionRecord, EditionSlug, GalleryPhoto } from '../../types/archive';
import { EditionNavigationFooter } from '../EditionNavigationFooter';
import { PhotoLightboxModal, VideoPlayerModal } from '../MediaModals';
import { PartnerShowcase } from '../PartnerShowcase';
import { SpeakerSection } from '../SpeakerSection';
import { VideoCard } from '../VideoCard';

interface EditionThreePageProps {
  edition: EditionRecord;
  onNavigateEdition: (slug: EditionSlug) => void;
}

export const EditionThreePage: React.FC<EditionThreePageProps> = ({
  edition,
  onNavigateEdition
}) => {
  const [activeVideo, setActiveVideo] = useState<ArchiveVideo | null>(null);
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  const keynoteSessions = edition.activities.slice(0, 3);
  const panelSession = edition.activities[3];

  return (
    <div className="bg-[#FAFCFE] text-[#173B68]">
      {/* 1. Immersive Full-Bleed Live Stage Hero — Concept: COLLECTIVE MOMENTUM */}
      <section className="relative bg-[#173B68] text-white overflow-hidden">
        <div className="relative min-h-[520px] lg:min-h-[600px] flex items-end">
          <img
            src={edition.heroImage}
            alt={edition.heroImageAlt}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/25"
          />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#A9C5DF]">
              <span>Chapter 03</span>
              <span aria-hidden="true">·</span>
              <span>Collective Momentum</span>
              <span aria-hidden="true">·</span>
              <span>{edition.year}</span>
            </div>

            <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[64px] font-semibold text-white leading-[1.04] max-w-4xl text-balance">
              {edition.title}: Evolution of Women Post-Pandemic
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#E8F1F8]/90 max-w-2xl leading-relaxed">
              {edition.shortDescription}
            </p>

            <div className="mt-8 pt-6 border-t border-white/20 flex flex-wrap items-center justify-between gap-6 text-sm text-[#E8F1F8]/90">
              <div className="flex flex-wrap items-center gap-6">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#A9C5DF]" />
                  <span>{edition.dates}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#A9C5DF]" />
                  <span>{edition.venue}</span>
                </span>
              </div>
              <span className="text-xs uppercase tracking-widest text-[#A9C5DF]">
                Kerala Innovation Week · KSUM
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Inverted Story & Panel Documentary Spread */}
      <section className="py-16 lg:py-24 bg-[#FAFCFE] border-b border-[#A9C5DF]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <figure className="border border-[#A9C5DF]/40 bg-[#E8F1F8] overflow-hidden">
              <img
                src={edition.storyImage}
                alt={edition.storyImageCaption}
                className="w-full aspect-video object-cover object-center"
              />
              <figcaption className="px-4 py-3 text-xs font-serif italic text-[#173B68]/75 border-t border-[#A9C5DF]/40 bg-[#FAFCFE]">
                {edition.storyImageCaption}
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#285A91]">
              She Speaks Power · Kochi 2022
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173B68] leading-tight text-balance">
              {edition.storyTitle}
            </h2>
            <div className="mt-6 space-y-4 text-base text-[#173B68]/85 leading-[1.8]">
              {edition.storyParagraphs.map((para, idx) => (
                <p
                  key={para.slice(0, 24)}
                  className={
                    idx === 0
                      ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-[#285A91] first-letter:float-left first-letter:mr-3 first-letter:leading-none'
                      : undefined
                  }
                >
                  {para}
                </p>
              ))}
            </div>

            <dl className="mt-8 pt-6 border-t border-[#A9C5DF]/40 grid grid-cols-3 gap-5">
              {edition.highlights.slice(0, 3).map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[11px] uppercase tracking-wider text-[#668BAF]">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-[#173B68] tabular-nums">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 3. Keynote Talks + Live Panel Asymmetric Dialogue Layout */}
      <section
        id="sessions"
        aria-labelledby="e3-sessions-heading"
        className="py-16 lg:py-24 bg-[#E8F1F8] border-b border-[#A9C5DF]/40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-[#285A91]">
              Discussions &amp; Stage Format
            </p>
            <h2
              id="e3-sessions-heading"
              className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173B68] text-balance"
            >
              {edition.activitiesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Stack: 3 Keynote & Knowledge Sessions */}
            <div className="lg:col-span-7 space-y-4">
              {keynoteSessions.map((session) => (
                <div
                  key={session.id}
                  className="bg-[#FAFCFE] border border-[#A9C5DF]/40 p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs ">
                    <span className="text-[#285A91] font-semibold">
                      SESSION {session.number}
                    </span>
                    <span className="text-[#668BAF]">{session.timeOrFormat}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-[#173B68]">
                    {session.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#173B68]/75 leading-relaxed">
                    {session.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Right Spotlight: She Speaks Power Live Social Enterprise Panel */}
            {panelSession && (
              <div className="lg:col-span-5 bg-[#173B68] text-white p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#A9C5DF]">
                    Stage Feature · {panelSession.number}
                  </p>
                  <h3 className="mt-4 font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight text-balance">
                    {panelSession.title}
                  </h3>
                  <p className="mt-3 text-xs text-[#A9C5DF]">{panelSession.timeOrFormat}</p>
                  <p className="mt-5 text-base text-[#E8F1F8]/90 leading-relaxed">
                    {panelSession.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/20">
                  <p className="text-xs uppercase tracking-wider text-[#A9C5DF]">
                    Featured Panelists
                  </p>
                  <p className="mt-2 font-serif text-lg text-white">
                    Anju Bisht · Lakshmi Menon · Nisha Krishnan
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. 10 Verified Individual Speakers (Keynotes 7 + Panel 3) */}
      <SpeakerSection
        speakerCount={edition.speakerCount}
        groups={edition.speakerGroups}
        kicker="She Speaks Power Voices"
        heading="All 10 Speakers & Panelists"
        sectionNote={edition.speakerSectionNote}
        showSessionLabelOnCards={true}
        surface="white"
      />

      {/* 5. Live Kochi Documentary Photo Exhibition */}
      <section
        id="photos"
        aria-labelledby="e3-photos-heading"
        className="py-16 lg:py-24 border-t border-[#A9C5DF]/40 bg-[#E8F1F8]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#285A91]">
                Live Stage Photography
              </p>
              <h2
                id="e3-photos-heading"
                className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173B68]"
              >
                Kochi Summit Photo Gallery
              </h2>
            </div>
            <p className="text-xs text-[#668BAF]">Click any photograph to view full screen.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {edition.photos.map((photo, index) => {
              const isFullBanner = index === 4;
              const colSpan = isFullBanner
                ? 'md:col-span-12'
                : index === 0 || index === 3
                ? 'md:col-span-7'
                : 'md:col-span-5';
              const isArtwork = photo.src.includes('edition-3-cover');

              return (
                <figure
                  key={photo.id}
                  className={`${colSpan} group border border-[#A9C5DF]/40 bg-[#FAFCFE] flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() => setActivePhoto(photo)}
                    aria-label={`Inspect photo: ${photo.alt}`}
                    className={`relative w-full ${
                      isFullBanner ? 'h-auto max-h-[420px]' : 'h-64 sm:h-72 lg:h-80'
                    } bg-[#E8F1F8] overflow-hidden cursor-pointer text-left`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className={`w-full h-full ${
                        isArtwork ? 'object-contain' : 'object-cover object-center'
                      } transition-transform duration-500 group-hover:scale-[1.03]`}
                    />
                    <span className="absolute bottom-3 right-3 bg-black/75 text-white p-2 opacity-85 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-4 h-4" />
                    </span>
                  </button>
                  <figcaption className="px-4 py-3 text-xs font-serif italic text-[#173B68]/75 border-t border-[#A9C5DF]/30">
                    {photo.caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. 3-Up Spacious Documentary Video Archive */}
      <section
        id="videos"
        aria-labelledby="e3-videos-heading"
        className="py-16 lg:py-24 border-t border-[#A9C5DF]/40 bg-[#FAFCFE]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#A9C5DF]/40">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#285A91]">
                Moving Image Record
              </p>
              <h2
                id="e3-videos-heading"
                className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173B68]"
              >
                She Power 3.0 Video Archive
              </h2>
              {edition.videoSectionNote && (
                <p className="mt-2 text-xs text-[#668BAF]">{edition.videoSectionNote}</p>
              )}
            </div>
            <span className="text-xs text-[#668BAF] tabular-nums shrink-0">
              {edition.videos.length} Verified Videos
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {edition.videos.map((video) => (
              <VideoCard key={video.id} video={video} onPlay={setActiveVideo} variant="featured" />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Institutional Partners & Edition Navigation */}
      <PartnerShowcase
        kicker="Ecosystem & Institutional Partners"
        heading="Supporting Organisations"
        partners={edition.partners}
        surface="tint"
      />

      <EditionNavigationFooter currentSlug={edition.slug} onNavigateEdition={onNavigateEdition} />

      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      <PhotoLightboxModal photo={activePhoto} onClose={() => setActivePhoto(null)} />
    </div>
  );
};

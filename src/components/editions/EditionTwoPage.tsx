import React, { useState } from 'react';
import { Calendar, Expand, ExternalLink, MapPin, Play } from 'lucide-react';
import type { ArchiveVideo, EditionRecord, EditionSlug, GalleryPhoto } from '../../types/archive';
import { EditionNavigationFooter } from '../EditionNavigationFooter';
import { PhotoLightboxModal, VideoPlayerModal } from '../MediaModals';
import { PartnerShowcase } from '../PartnerShowcase';
import { SpeakerSection } from '../SpeakerSection';
import { VideoCard } from '../VideoCard';

interface EditionTwoPageProps {
  edition: EditionRecord;
  onNavigateEdition: (slug: EditionSlug) => void;
}

export const EditionTwoPage: React.FC<EditionTwoPageProps> = ({ edition, onNavigateEdition }) => {
  const [activeVideo, setActiveVideo] = useState<ArchiveVideo | null>(null);
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  // Featured flagship video (US State Department digital training highlight) separated from remaining 8 videos
  const featuredVideo = edition.videos[1] ?? edition.videos[0];
  const galleryVideos = edition.videos.filter((v) => v.id !== featuredVideo.id);
  const campaignPlates = edition.photos.filter((p) => p.id !== 'e2-photo-1');

  return (
    <div className="bg-[#FAFCFE] text-[#173B68]">
      {/* 1. Spacious Training-Program Hero — Concept: KNOWLEDGE IN MOTION */}
      <section className="bg-[#FAFCFE] border-b border-[#A9C5DF]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-16 lg:pb-16">
          <div className="max-w-4xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#285A91]">
              Chapter 02 · Knowledge in Motion · {edition.year}
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-[60px] font-semibold text-[#173B68] leading-[1.05] text-balance">
              {edition.title}: {edition.theme}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#173B68]/75 leading-relaxed max-w-3xl">
              {edition.shortDescription}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-[#A9C5DF]/40 flex flex-wrap items-center justify-between gap-6 text-sm text-[#173B68]/85">
            <div className="flex flex-wrap items-center gap-6">
              <span className="inline-flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#285A91]" />
                <span className="font-medium">{edition.dates}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#285A91]" />
                <span className="font-medium">{edition.venue}</span>
              </span>
            </div>
            <div className="flex items-center gap-6 text-xs text-[#668BAF] tabular-nums">
              <span>{edition.speakerCount} Speakers</span>
              <span aria-hidden="true">·</span>
              <span>3 Cities</span>
              <span aria-hidden="true">·</span>
              <span>{edition.videos.length} Videos</span>
            </div>
          </div>

          {/* Uncropped Panoramic Campaign Visual */}
          <figure className="mt-8 border border-[#A9C5DF]/40 bg-[#E8F1F8] overflow-hidden">
            <img
              src={edition.heroImage}
              alt={edition.heroImageAlt}
              className="w-full h-auto object-contain"
            />
            <figcaption className="px-5 py-3 text-xs font-serif italic text-[#173B68]/75 border-t border-[#A9C5DF]/40 bg-[#FAFCFE]">
              Official She Power 2.0 hybrid workshop campaign visual across Kozhikode, Ernakulam,
              and Thiruvananthapuram.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 2. Three Training Dates & Locations Architectural Itinerary */}
      {edition.trainingCityStops && edition.trainingCityStops.length > 0 && (
        <section
          aria-labelledby="route-heading"
          className="py-16 lg:py-20 bg-[#E8F1F8] border-b border-[#A9C5DF]/40"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#A9C5DF]/40">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#285A91]">
                  November 2021 · Three-City Kerala Circuit
                </p>
                <h2
                  id="route-heading"
                  className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173B68]"
                >
                  Workshop Dates &amp; Locations
                </h2>
              </div>
              <p className="text-xs uppercase tracking-wider text-[#668BAF]">
                Offline Workshops + Live Online Broadcast
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {edition.trainingCityStops.map((stop) => (
                <div
                  key={stop.id}
                  className="bg-[#FAFCFE] border border-[#A9C5DF]/40 p-7 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs ">
                      <span className="text-[#285A91] font-semibold uppercase tracking-wider">
                        {stop.stopNumber}
                      </span>
                      <span className="text-[#668BAF] tabular-nums">{stop.date}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-3xl font-semibold text-[#173B68]">
                      {stop.city}
                    </h3>
                    <p className="mt-1 text-xs text-[#668BAF]">{stop.format}</p>
                    <p className="mt-4 text-sm text-[#173B68]/75 leading-relaxed">{stop.focus}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. Editorial Narrative + Digital Empowerment Visual */}
      <section className="py-16 lg:py-24 bg-[#FAFCFE] border-b border-[#A9C5DF]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <figure className="border border-[#A9C5DF]/40 bg-[#E8F1F8] overflow-hidden">
              <img
                src={edition.storyImage}
                alt={edition.storyTitle}
                className="w-full aspect-video object-cover object-top"
              />
              <figcaption className="px-4 py-3 text-xs font-serif italic text-[#173B68]/75 border-t border-[#A9C5DF]/40 bg-[#FAFCFE]">
                {edition.storyImageCaption}
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.2em] text-[#285A91]">
              Training Narrative
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173B68] text-balance">
              {edition.storyTitle}
            </h2>
            <div className="mt-6 space-y-4 text-base text-[#173B68]/85 leading-[1.8]">
              {edition.storyParagraphs.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#A9C5DF]/40">
              {edition.activities.map((mod) => (
                <div key={mod.id} className="bg-[#E8F1F8] border border-[#A9C5DF]/40 p-4">
                  <span className="text-xs text-[#285A91] font-semibold">
                    {mod.number}. {mod.timeOrFormat}
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-[#173B68]">{mod.title}</h3>
                  <p className="mt-1.5 text-xs text-[#173B68]/75 leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Visually Distinctive Supported By Section */}
      {edition.supportLogos && edition.supportLogos.length > 0 && (
        <section
          aria-labelledby="supported-by-heading"
          className="py-16 lg:py-20 bg-[#173B68] text-white"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5">
                <p className="text-xs uppercase tracking-[0.2em] text-[#A9C5DF]">
                  Institutional Backing
                </p>
                <h2
                  id="supported-by-heading"
                  className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-white text-balance"
                >
                  Supported By Global &amp; State Institutions
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#E8F1F8]/90 leading-relaxed">
                  Powered by Channeliam.com and supported by Kerala Startup Mission, She Power 2.0
                  was held with backing from the U.S. Department of State, U.S. Consulate General,
                  World Learning, and Alumni TIES alongside Title Sponsor Brahmins Foods and
                  Co-Sponsor Haeal.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {edition.supportLogos.map((sup) => (
                  <div
                    key={sup.id}
                    className="bg-[#FAFCFE] p-5 flex flex-col items-center justify-between gap-3 h-36 border border-white/20"
                  >
                    <div className="flex-1 w-full flex items-center justify-center overflow-hidden">
                      <img
                        src={sup.logo}
                        alt={sup.name}
                        className="max-h-16 max-w-full w-auto object-contain"
                      />
                    </div>
                    <p className="text-[11px] font-medium text-[#173B68] text-center truncate w-full">
                      {sup.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. Large Featured Video Spotlight */}
      {featuredVideo && (
        <section
          aria-labelledby="featured-video-heading"
          className="py-16 lg:py-24 bg-[#173B68] text-white border-b border-[#285A91]/50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => setActiveVideo(featuredVideo)}
                aria-label={`Play featured video: ${featuredVideo.title}`}
                className="group relative w-full aspect-video bg-black border border-white/15 overflow-hidden cursor-pointer text-left"
              >
                <img
                  src={featuredVideo.thumbnail}
                  alt={featuredVideo.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition-colors flex items-center justify-center">
                  <span className="w-16 h-16 bg-[#173B68] text-white flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </span>
                </div>
              </button>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#A9C5DF]">
                Featured Program Film
              </p>
              <h2
                id="featured-video-heading"
                className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight text-balance"
              >
                {featuredVideo.title}
              </h2>
              <p className="text-sm text-[#E8F1F8]/85 leading-relaxed">
                Spotlighting the U.S. Department of State–supported training series delivering
                practical digital tools, banking linkages, and mentorship across Kozhikode,
                Ernakulam, and Thiruvananthapuram.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setActiveVideo(featuredVideo)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#173B68] hover:bg-[#285A91] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Play Featured Film</span>
                </button>
                <a
                  href={featuredVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-[#E8F1F8]/85 hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Open on YouTube</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. 12 Historical Speaker Profiles Showcase */}
      <SpeakerSection
        speakerCount={edition.speakerCount}
        groups={edition.speakerGroups}
        kicker="Program Faculty & Mentors"
        heading="All 12 She Power 2.0 Speakers"
        sectionNote={edition.speakerSectionNote}
        surface="white"
      />

      {/* 7. Partner Showcase */}
      <PartnerShowcase
        kicker="Sponsors & Ecosystem Partners"
        heading="Program Sponsors & Partners"
        partners={edition.partners}
        surface="tint"
      />

      {/* 8. Separate Video Gallery (Remaining 8 Verified Videos) */}
      <section
        id="videos"
        aria-labelledby="e2-videos-heading"
        className="py-16 lg:py-24 border-t border-[#A9C5DF]/40 bg-[#FAFCFE]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#A9C5DF]/40">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#285A91]">
                Workshop &amp; Regional Dispatches
              </p>
              <h2
                id="e2-videos-heading"
                className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173B68]"
              >
                She Power 2.0 Video Gallery
              </h2>
              {edition.videoSectionNote && (
                <p className="mt-2 text-xs text-[#668BAF]">{edition.videoSectionNote}</p>
              )}
            </div>
            <span className="text-xs text-[#668BAF] tabular-nums shrink-0">
              {galleryVideos.length} Gallery Videos · {edition.videos.length} Total Unique
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {galleryVideos.map((video) => (
              <VideoCard key={video.id} video={video} onPlay={setActiveVideo} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Digital Campaign Graphic Plates */}
      <section
        id="photos"
        aria-labelledby="e2-photos-heading"
        className="py-16 lg:py-20 border-t border-[#A9C5DF]/40 bg-[#E8F1F8]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#285A91]">
                Archival Program Cards
              </p>
              <h2
                id="e2-photos-heading"
                className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173B68]"
              >
                Impact &amp; Curriculum Plates
              </h2>
            </div>
            <p className="text-xs text-[#668BAF]">Click any plate to enlarge.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {campaignPlates.map((photo) => (
              <figure
                key={photo.id}
                className="group border border-[#A9C5DF]/40 bg-[#FAFCFE] flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActivePhoto(photo)}
                  aria-label={`Inspect photo: ${photo.alt}`}
                  className="relative w-full aspect-video bg-[#E8F1F8] overflow-hidden cursor-pointer text-left"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 right-3 bg-black/75 text-white p-2 opacity-85 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-4 h-4" />
                  </span>
                </button>
                <figcaption className="px-4 py-3 text-xs font-serif italic text-[#173B68]/75 border-t border-[#A9C5DF]/30">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <EditionNavigationFooter currentSlug={edition.slug} onNavigateEdition={onNavigateEdition} />

      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      <PhotoLightboxModal photo={activePhoto} onClose={() => setActivePhoto(null)} />
    </div>
  );
};

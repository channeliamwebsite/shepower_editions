import React from 'react';
import type { PartnerItem } from '../types/archive';

interface PartnerShowcaseProps {
  kicker: string;
  heading: string;
  partners: PartnerItem[];
  subtitle?: string;
  surface?: 'white' | 'tint';
  groupedByRole?: boolean;
}

export const PartnerShowcase: React.FC<PartnerShowcaseProps> = ({
  kicker,
  heading,
  partners,
  subtitle,
  surface = 'white',
  groupedByRole = false
}) => {
  const renderCard = (partner: PartnerItem) => (
    <div
      key={partner.id}
      className="group flex flex-col items-center justify-center gap-3 h-32 text-center"
    >
      <div className="flex-1 w-full flex items-center justify-center overflow-hidden grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300">
        <img
          src={partner.logo}
          alt={partner.name}
          className="max-h-14 max-w-full w-auto object-contain"
        />
      </div>
      <div className="w-full">
        <p className="text-[11px] font-medium text-[#173B68]/85 truncate">{partner.name}</p>
        {partner.role && (
          <p className="text-[10px] text-[#285A91] uppercase tracking-wider truncate">
            {partner.role}
          </p>
        )}
      </div>
    </div>
  );

  // For editions with rich sponsor hierarchy (e.g., She Power 2025), optionally group into key partners + general partners
  const primaryPartners = groupedByRole
    ? partners.filter((p) => p.role && p.role !== 'Partner')
    : [];
  const generalPartners = groupedByRole
    ? partners.filter((p) => !p.role || p.role === 'Partner')
    : partners;

  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className={`py-16 lg:py-24 border-t border-[#A9C5DF]/40 ${
        surface === 'tint' ? 'bg-[#E8F1F8]' : 'bg-[#FAFCFE]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#A9C5DF]/40">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#285A91]">
              {kicker}
            </p>
            <h2
              id="partners-heading"
              className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173B68]"
            >
              {heading}
            </h2>
            {subtitle && (
              <p className="mt-2 text-sm text-[#173B68]/75 max-w-2xl">{subtitle}</p>
            )}
          </div>
          <span className="text-xs text-[#668BAF] tabular-nums shrink-0">
            {partners.length} Partner Organisations
          </span>
        </div>

        {groupedByRole && primaryPartners.length > 0 ? (
          <div className="mt-10 space-y-10">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#668BAF] mb-4">
                Co-Sponsors, Sector &amp; Ecosystem Partners
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {primaryPartners.map(renderCard)}
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-[#668BAF] mb-4">
                Supporting Brands &amp; Associates
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {generalPartners.map(renderCard)}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {partners.map(renderCard)}
          </div>
        )}
      </div>
    </section>
  );
};

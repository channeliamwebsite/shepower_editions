import React, { useState } from 'react';
import type { EditionSlug } from '../types/archive';

interface GlobalFooterProps {
  onNavigateEdition: (slug: EditionSlug) => void;
}

export const GlobalFooter: React.FC<GlobalFooterProps> = ({ onNavigateEdition }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'submitted'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) {
      setStatus('error');
      setErrorMessage('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    setStatus('submitted');
    setErrorMessage('');
    setName('');
    setEmail('');
  };

  return (
    <footer className="bg-[#173B68] text-white border-t border-[#285A91]/50">
      {/* Approved Newsletter Strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              Join Our Newsletter
            </h3>
            <p className="mt-2 text-sm text-[#E8F1F8]/85">
              Free update article and insight about woman business.
            </p>
          </div>
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              aria-label="Join Our Newsletter"
              noValidate
              className="grid grid-cols-1 sm:grid-cols-12 gap-3"
            >
              <div className="sm:col-span-4">
                <label htmlFor="footer-newsletter-name" className="sr-only">
                  Name
                </label>
                <input
                  id="footer-newsletter-name"
                  type="text"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                  className="w-full h-11 px-4 bg-white/5 border border-white/20 text-sm text-white placeholder:text-[#668BAF] focus:outline-none focus:border-[#A9C5DF]"
                />
              </div>
              <div className="sm:col-span-5">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                  className="w-full h-11 px-4 bg-white/5 border border-white/20 text-sm text-white placeholder:text-[#668BAF] focus:outline-none focus:border-[#A9C5DF]"
                />
              </div>
              <div className="sm:col-span-3">
                <button
                  type="submit"
                  className="w-full h-11 px-5 bg-[#173B68] hover:bg-[#285A91] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Sign Up
                </button>
              </div>
            </form>
            {status === 'error' && (
              <p role="alert" className="mt-2 text-xs text-rose-300">
                {errorMessage}
              </p>
            )}
            {status === 'submitted' && (
              <p role="status" className="mt-2 text-xs text-[#A9C5DF]">
                Thank you for subscribing to She Power insights and updates.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Approved Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-5">
          <img
            src="https://soft-limegreen-bee-31.hostingersite.com/wp-content/uploads/2026/12/she-power-logo.webp"
            alt="SHE POWER"
            className="h-10 w-auto object-contain bg-[#FAFCFE] px-2.5 py-1.5"
          />
          <p className="text-sm leading-relaxed text-[#E8F1F8]/85 max-w-md">
            Channeliam.com’s flagship platform empowering women with practical skills in money
            management, AI, Cyber Safety, Wellbeing, and Small-business launch.
          </p>
          <ul className="flex flex-wrap items-center gap-5 text-xs font-medium tracking-wide text-[#E8F1F8]/85 pt-1">
            <li>
              <a
                href="https://www.facebook.com/shepowersummit"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/shepowersummit/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/showcase/she-power"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://www.youtube.com/@shepower5157"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                YouTube
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-xs font-semibold uppercase tracking-widest text-[#668BAF] mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2.5 text-sm text-[#E8F1F8]/85">
            <li>
              <button
                type="button"
                onClick={() => onNavigateEdition('she-power-2025')}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                She Power 2025
              </button>
            </li>
            <li>
              <a
                href="https://shepower.in/sponsorships-tariffs/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Sponsors &amp; Tariffs
              </a>
            </li>
            <li>
              <a
                href="https://shepower.in/faq/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                FAQ
              </a>
            </li>
            <li>
              <a
                href="https://shepower.in/contact/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="text-xs font-semibold uppercase tracking-widest text-[#668BAF] mb-4">
            Contact
          </h4>
          <ul className="space-y-2.5 text-sm text-[#E8F1F8]/85">
            <li>Likes &amp; Shares Pvt. Ltd.</li>
            <li>Kochi, Kerala</li>
            <li>
              <a href="mailto:team@shepower.in" className="hover:text-white transition-colors">
                team@shepower.in
              </a>
            </li>
            <li>
              <a href="tel:+919400816700" className="hover:text-white transition-colors tabular-nums">
                +91 9400816700
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Approved Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-[#668BAF]">
          <p>
            © 2025 Likes and Shares Pvt Ltd. All rights reserved. She Power® is a trademark of
            Likes and Shares Pvt Ltd.
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li>
              <a
                href="https://shepower.in/terms-conditions/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Terms and Conditions
              </a>
            </li>
            <li>
              <a
                href="https://shepower.in/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="https://shepower.in/refund-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Refund Policy
              </a>
            </li>
            <li>
              <a
                href="https://oroncs.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Powered By Oron Solutions
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

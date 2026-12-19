import React from 'react';
import { LogoMark, MonumentalWordmark } from './LogoMark';
import { PageRoute } from '../data/interactupData';

export type FooterModalType = 'contact' | 'privacy' | 'terms';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenInfo: (type: FooterModalType) => void;
}

const FOOTER_COLUMNS: {
  heading: string;
  links: { label: string; route: PageRoute }[];
}[] = [
  {
    heading: 'Core & Programs',
    links: [
      { label: 'Home Lounge', route: 'landing' },
      { label: 'Immersion', route: 'immersion' },
      { label: 'Speak Booth', route: 'speak-booth' },
      { label: 'Streak Arena', route: 'streak-arena' },
      { label: 'Competitions', route: 'competitions' },
    ],
  },
  {
    heading: 'Community',
    links: [
      { label: 'Circle Matches', route: 'circle-matches' },
      { label: 'Event Gallery', route: 'event-gallery' },
      { label: 'Announcements', route: 'announcements' },
      { label: 'Mind Nutrients', route: 'mind-nutrients' },
    ],
  },
  {
    heading: 'Ecosystem & Launch',
    links: [
      { label: 'Startup Launch', route: 'startup-launch' },
      { label: 'Impact & Brand', route: 'impact-brand' },
      { label: 'National Core Committee', route: 'core-committee' },
      { label: 'Campuses', route: 'campuses' },
    ],
  },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenInfo }) => {
  return (
    <footer className="bg-canvas pt-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 md:px-12">
        {/* 4-column editorial sitemap covering all 11 core sections + directories + legal */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-muted-gray">
                {col.heading}
              </span>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.route}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.route)}
                      className="font-label text-label-md text-on-canvas/85 hover:text-electric-purple transition-colors duration-180 cursor-pointer text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col gap-3">
            <span className="font-label text-label-sm uppercase text-muted-gray">
              Connect & Legal
            </span>
            <ul className="flex flex-col gap-2">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('contact')}
                  className="font-label text-label-md text-on-canvas/85 hover:text-electric-purple transition-colors duration-180 cursor-pointer text-left"
                >
                  Get in touch
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('privacy')}
                  className="font-label text-label-md text-on-canvas/85 hover:text-electric-purple transition-colors duration-180 cursor-pointer text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('terms')}
                  className="font-label text-label-md text-on-canvas/85 hover:text-electric-purple transition-colors duration-180 cursor-pointer text-left"
                >
                  Terms of Use
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Thin bar with InteractUp logo on left and copyright centered */}
        <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-4 py-6 border-t border-white/10">
          <div className="flex justify-center sm:justify-start">
            <LogoMark width={36} height={22} className="text-on-canvas" />
          </div>
          <p className="font-label text-label-sm text-muted-gray text-center">
            © 2026 InteractUp. All rights reserved.
          </p>
          <div className="hidden sm:block" />
        </div>
      </div>

      {/* Giant edge-to-edge low-opacity dark-gray wordmark */}
      <MonumentalWordmark />
    </footer>
  );
};

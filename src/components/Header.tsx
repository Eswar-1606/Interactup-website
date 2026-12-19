import React, { useState, useEffect, useRef } from 'react';
import { Menu, ChevronDown, Compass } from 'lucide-react';
import { LogoMark } from './LogoMark';
import { PageRoute } from '../data/interactupData';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
  onOpenDrawer: () => void;
}

type DropdownKey = 'programs' | 'community' | 'ecosystem' | null;

interface DropdownItem {
  route: PageRoute;
  label: string;
  hint: string;
}

const PROGRAMS_MENU: DropdownItem[] = [
  { route: 'immersion', label: 'Immersion', hint: 'Live projects & cohorts' },
  { route: 'speak-booth', label: 'Speak Booth', hint: 'Fluency pods & live timer' },
  { route: 'streak-arena', label: 'Streak Arena', hint: 'Daily speaking & habits' },
  { route: 'competitions', label: 'Competitions', hint: 'Be a Co-Founder challenge' },
];

const COMMUNITY_MENU: DropdownItem[] = [
  { route: 'circle-matches', label: 'Circle Matches', hint: 'Peer matcher by discipline' },
  { route: 'event-gallery', label: 'Event Gallery', hint: 'Summits, debates & meets' },
  { route: 'announcements', label: 'Announcements', hint: 'Pinned notices & updates' },
  { route: 'mind-nutrients', label: 'Mind Nutrients', hint: 'Wellness, AI & career reads' },
];

const ECOSYSTEM_MENU: DropdownItem[] = [
  { route: 'impact-brand', label: 'Impact & Brand', hint: 'Metrics, pillars & brand kit' },
  { route: 'core-committee', label: 'National Core Committee', hint: 'Leadership & recruitment' },
  { route: 'campuses', label: 'Campuses', hint: '45+ chapters directory' },
];

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigate,
  onOpenDrawer,
}) => {
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isGroupActive = (items: DropdownItem[]) =>
    items.some((item) => item.route === currentRoute);

  const handleSelect = (route: PageRoute) => {
    setOpenMenu(null);
    onNavigate(route);
  };

  const renderDropdown = (key: Exclude<DropdownKey, null>, title: string, items: DropdownItem[]) => {
    const isOpen = openMenu === key;
    const groupActive = isGroupActive(items);

    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpenMenu((prev) => (prev === key ? null : key))}
          aria-expanded={isOpen}
          aria-haspopup="true"
          className={`inline-flex items-center gap-1 font-label text-label-md transition-colors duration-180 cursor-pointer whitespace-nowrap shrink-0 ${
            groupActive
              ? 'text-electric-purple'
              : 'text-on-canvas hover:text-muted-gray'
          }`}
        >
          <span>{title}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-180 ${isOpen ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>

        {isOpen && (
          <div className="absolute left-0 top-full mt-4 w-72 rounded-[20px] bg-[#0B0B0E] p-2 shadow-2xl border border-white/10">
            {items.map((item) => {
              const active = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleSelect(item.route)}
                  className={`w-full text-left flex flex-col px-4 py-2.5 rounded-[14px] transition-colors duration-180 cursor-pointer ${
                    active
                      ? 'bg-electric-purple/15 text-electric-purple'
                      : 'text-white hover:bg-white/[0.06]'
                  }`}
                >
                  <span className="font-label text-label-md font-medium whitespace-nowrap">
                    {item.label}
                  </span>
                  <span className="font-body text-xs text-muted-gray">
                    {item.hint}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-canvas/85 backdrop-blur-md border-b border-white/[0.06]">
      <div
        ref={navRef}
        className="max-w-7xl mx-auto px-5 md:px-12 py-4 flex items-center justify-between gap-6"
      >
        {/* Zone 1: Geometric LogoMark */}
        <button
          type="button"
          onClick={() => handleSelect('landing')}
          aria-label="InteractUp Home"
          className="inline-flex items-center gap-2 text-on-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-canvas rounded-lg cursor-pointer shrink-0"
        >
          <LogoMark width={42} height={26} />
        </button>

        {/* Zone 2: Grouped minimalist navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          <button
            type="button"
            onClick={() => handleSelect('landing')}
            aria-current={currentRoute === 'landing' ? 'page' : undefined}
            className={`font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-180 cursor-pointer ${
              currentRoute === 'landing'
                ? 'text-electric-purple'
                : 'text-on-canvas hover:text-muted-gray'
            }`}
          >
            Home Lounge
          </button>

          {renderDropdown('programs', 'Programs', PROGRAMS_MENU)}
          {renderDropdown('community', 'Community', COMMUNITY_MENU)}
          {renderDropdown('ecosystem', 'Ecosystem', ECOSYSTEM_MENU)}
        </nav>

        {/* Zone 3: Startup Launch primary CTA + Full Ecosystem Drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('startup-launch')}
            aria-current={currentRoute === 'startup-launch' ? 'page' : undefined}
            className="hidden sm:inline-flex items-center justify-center bg-warm-solar-orange hover:bg-warm-solar-orange-hover text-black font-label text-label-md font-semibold px-4 py-2 rounded-full transition-colors duration-180 cursor-pointer whitespace-nowrap shrink-0"
          >
            Startup Launch
          </button>

          <button
            type="button"
            onClick={() => {
              setOpenMenu(null);
              onOpenDrawer();
            }}
            aria-label="Open full ecosystem explorer"
            className="inline-flex items-center gap-2 bg-[#0B0B0E] hover:bg-white/10 text-white border border-white/15 font-label text-label-md px-3.5 py-2 rounded-full transition-colors duration-180 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Compass className="w-4 h-4 text-electric-purple hidden sm:block" aria-hidden="true" />
            <Menu className="w-4 h-4 sm:hidden" aria-hidden="true" />
            <span className="hidden sm:inline">Explore</span>
          </button>
        </div>
      </div>
    </header>
  );
};

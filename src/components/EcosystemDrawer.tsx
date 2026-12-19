import React, { useEffect, useState, useMemo, useRef } from 'react';
import {
  X,
  Search,
  Home,
  Rocket,
  Compass,
  Mic,
  Flame,
  Trophy,
  Users,
  Camera,
  Megaphone,
  BookOpen,
  BarChart3,
  Award,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { ALL_ROUTES_META, PageRoute } from '../data/interactupData';
import { LogoMark } from './LogoMark';

interface EcosystemDrawerProps {
  open: boolean;
  currentRoute: PageRoute;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
  onOpenJoinCircle: (defaultInterest?: string) => void;
}

const ROUTE_ICONS: Record<PageRoute, React.ReactNode> = {
  landing: <Home className="w-4 h-4" aria-hidden="true" />,
  'startup-launch': <Rocket className="w-4 h-4" aria-hidden="true" />,
  immersion: <Compass className="w-4 h-4" aria-hidden="true" />,
  'speak-booth': <Mic className="w-4 h-4" aria-hidden="true" />,
  'streak-arena': <Flame className="w-4 h-4" aria-hidden="true" />,
  competitions: <Trophy className="w-4 h-4" aria-hidden="true" />,
  'circle-matches': <Users className="w-4 h-4" aria-hidden="true" />,
  'event-gallery': <Camera className="w-4 h-4" aria-hidden="true" />,
  announcements: <Megaphone className="w-4 h-4" aria-hidden="true" />,
  'mind-nutrients': <BookOpen className="w-4 h-4" aria-hidden="true" />,
  'impact-brand': <BarChart3 className="w-4 h-4" aria-hidden="true" />,
  'core-committee': <Award className="w-4 h-4" aria-hidden="true" />,
  campuses: <MapPin className="w-4 h-4" aria-hidden="true" />,
};

const GROUPS: ('Core' | 'Programs' | 'Community' | 'Ecosystem')[] = [
  'Core',
  'Programs',
  'Community',
  'Ecosystem',
];

export const EcosystemDrawer: React.FC<EcosystemDrawerProps> = ({
  open,
  currentRoute,
  onClose,
  onNavigate,
  onOpenJoinCircle,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_ROUTES_META;
    return ALL_ROUTES_META.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.path.toLowerCase().includes(q)
    );
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Full Ecosystem Explorer"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#0B0B0E] border-l border-white/10 flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <LogoMark width={34} height={22} className="text-white" />
            <div>
              <p className="font-title text-title-md text-white leading-tight">
                Ecosystem Explorer
              </p>
              <p className="font-label text-label-sm text-muted-gray">
                All 11 core sections + directories
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close ecosystem drawer"
            className="w-9 h-9 rounded-full bg-black border border-white/15 text-muted-gray hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search input */}
        <div className="px-6 py-4 border-b border-white/10 shrink-0">
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-muted-gray absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Jump to any section... (Esc to close)"
              aria-label="Filter ecosystem sections"
              className="w-full bg-black text-white placeholder:text-muted-gray font-body text-body-md pl-10 pr-4 py-2.5 rounded-xl border border-white/15 focus:border-electric-purple focus:outline-none"
            />
          </div>
        </div>

        {/* Scrollable route list */}
        <div className="flex-1 overflow-y-auto custom-scrollbar px-6 py-5 flex flex-col gap-6">
          {filtered.length === 0 ? (
            <p className="font-body text-body-md text-muted-gray text-center py-10">
              No sections match &ldquo;{query}&rdquo;.
            </p>
          ) : (
            GROUPS.map((group) => {
              const items = filtered.filter((item) => item.group === group);
              if (items.length === 0) return null;
              return (
                <div key={group} className="flex flex-col gap-2">
                  <span className="font-label text-label-sm uppercase text-muted-gray px-2">
                    {group}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    {items.map((item) => {
                      const active = currentRoute === item.route;
                      return (
                        <button
                          key={item.route}
                          type="button"
                          onClick={() => {
                            onClose();
                            onNavigate(item.route);
                          }}
                          className={`group w-full text-left flex items-start gap-3 p-3 rounded-[16px] border transition-colors duration-180 cursor-pointer ${
                            active
                              ? 'bg-electric-purple/15 border-electric-purple/50 text-white'
                              : 'bg-black/40 border-white/10 hover:bg-white/[0.04] hover:border-white/20 text-white'
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border ${
                              active
                                ? 'bg-electric-purple text-black border-electric-purple'
                                : 'bg-[#0B0B0E] text-electric-purple border-white/10'
                            }`}
                          >
                            {ROUTE_ICONS[item.route]}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-label text-label-md font-semibold text-white truncate">
                                {item.label}
                              </span>
                              <ArrowUpRight
                                className={`w-3.5 h-3.5 shrink-0 transition-transform duration-180 ${
                                  active
                                    ? 'text-electric-purple'
                                    : 'text-muted-gray group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                                }`}
                                aria-hidden="true"
                              />
                            </div>
                            <p className="font-body text-xs text-muted-gray mt-0.5 line-clamp-1">
                              {item.description}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Sticky Drawer Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-black/60 shrink-0 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenJoinCircle('Official WhatsApp Community');
            }}
            className="w-full inline-flex items-center justify-center gap-2 bg-warm-solar-orange hover:bg-warm-solar-orange-hover text-black font-label text-label-md px-5 py-3 rounded-full transition-colors cursor-pointer"
          >
            Join Official WhatsApp
          </button>
        </div>
      </aside>
    </div>
  );
};

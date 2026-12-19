import React, { useState, useEffect, useMemo } from 'react';
import { Search, ArrowRight, Compass, Globe } from 'lucide-react';
import { CHAPTERS, ChapterItem, PageRoute, RegionKey } from '../data/interactupData';
import { EditorialImage } from '../components/EditorialImage';

interface CampusDirectoryPageProps {
  initialRegion?: RegionKey;
  onNavigate: (route: PageRoute) => void;
  onSelectChapter: (chapter: ChapterItem) => void;
}

const REGION_OPTIONS: { key: RegionKey; label: string }[] = [
  { key: 'all', label: 'All Regions' },
  { key: 'north', label: 'North' },
  { key: 'south', label: 'South' },
  { key: 'east', label: 'East' },
  { key: 'west', label: 'West' },
  { key: 'global', label: 'Global' },
];

export const CampusDirectoryPage: React.FC<CampusDirectoryPageProps> = ({
  initialRegion = 'all',
  onNavigate,
  onSelectChapter,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRegion, setActiveRegion] = useState<RegionKey>(initialRegion);

  useEffect(() => {
    setActiveRegion(initialRegion);
  }, [initialRegion]);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CHAPTERS.filter((chapter) => {
      const matchesRegion = activeRegion === 'all' || chapter.region === activeRegion;
      const matchesQuery =
        !q ||
        chapter.searchKeywords.includes(q) ||
        chapter.name.toLowerCase().includes(q) ||
        chapter.cityLabel.toLowerCase().includes(q);
      return matchesRegion && matchesQuery;
    });
  }, [searchQuery, activeRegion]);

  const handleMapNodeClick = (chapterId?: string, regionFilter?: RegionKey) => {
    if (chapterId) {
      const found = CHAPTERS.find((c) => c.id === chapterId);
      if (found) {
        onSelectChapter(found);
        return;
      }
    }
    if (regionFilter) {
      setActiveRegion(regionFilter);
    }
  };

  return (
    <main id="top">
      {/* 1. Hero Header + Interactive Search & Filter Bar */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pt-16 pb-8">
        <div className="max-w-4xl flex flex-col gap-4 mb-8">
          <h1 className="font-display text-display-hero text-on-canvas text-balance">
            45+ Campuses. One Movement.
          </h1>
          <p className="font-body text-body-lg text-muted-gray text-pretty max-w-2xl">
            Find your local InteractUp circle across India&apos;s top engineering, management, and liberal arts institutions—or connect with our global diaspora chapters.
          </p>
        </div>

        {/* Dark Search & Filter Bar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-4 rounded-2xl bg-surface-elevated border border-outline-subtle">
          <div className="relative flex-1 flex items-center">
            <Search
              className="w-5 h-5 text-muted-gray absolute left-4 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="campus-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by college or city (e.g., Delhi, Durgapur, Bengaluru)..."
              aria-label="Search chapters by college or city"
              className="w-full bg-canvas text-on-canvas placeholder:text-muted-gray font-body text-body-md pl-12 pr-4 py-2.5 rounded-xl border border-outline-subtle focus:border-electric-purple focus:ring-0 focus:outline-none"
            />
          </div>

          <div role="group" aria-label="Filter chapters by region" className="flex flex-wrap items-center gap-2">
            {REGION_OPTIONS.map((option) => {
              const isActive = activeRegion === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setActiveRegion(option.key)}
                  className={`font-label text-label-md px-4 py-2 rounded-full transition-colors duration-180 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-electric-purple text-on-electric-purple'
                      : 'bg-canvas text-muted-gray hover:text-on-canvas border border-outline-subtle'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Featured Visual: Sleek Dark-Mode Minimalist India & Global Network Map */}
      <section aria-label="Chapter Network Map" className="max-w-7xl mx-auto px-5 md:px-12 py-6">
        <div className="relative rounded-3xl bg-canvas border border-wordmark-gray overflow-hidden p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-headline text-headline-md text-on-canvas">
                Live Chapter Constellation
              </h2>
              <p className="font-body text-body-md text-muted-gray">
                Active campus hubs &amp; global speaker circles — click any node to inspect
              </p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-electric-purple" />
                <span className="font-label text-label-sm text-muted-gray uppercase">
                  Indian Campuses
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-warm-solar-orange" />
                <span className="font-label text-label-sm text-muted-gray uppercase">
                  Global Hubs
                </span>
              </div>
            </div>
          </div>

          {/* Minimalist Vector Network Visualization */}
          <div className="w-full rounded-2xl bg-surface-elevated/50 border border-outline-subtle/60 overflow-hidden">
            <svg
              viewBox="0 0 1100 420"
              className="w-full h-auto block"
              role="img"
              aria-label="Network map connecting India campus chapters and global hubs"
            >
              <defs>
                <radialGradient id="purpleGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="orangeGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Subtle Latitude/Longitude Grid */}
              <g stroke="#1F2937" strokeWidth="1" strokeDasharray="4 6" opacity="0.45">
                <line x1="0" y1="105" x2="1100" y2="105" />
                <line x1="0" y1="210" x2="1100" y2="210" />
                <line x1="0" y1="315" x2="1100" y2="315" />
                <line x1="220" y1="0" x2="220" y2="420" />
                <line x1="440" y1="0" x2="440" y2="420" />
                <line x1="660" y1="0" x2="660" y2="420" />
                <line x1="880" y1="0" x2="880" y2="420" />
              </g>

              {/* Stylized Minimalist India Silhouette */}
              <path
                d="M460 72 L520 56 L585 95 L615 155 L645 190 L590 250 L545 345 L510 385 L475 320 L435 245 L410 175 L445 115 Z"
                fill="#0F0F12"
                stroke="#27272A"
                strokeWidth="1.5"
              />

              {/* Network Connection Lines */}
              <g stroke="#27272A" strokeWidth="1.5">
                <line x1="495" y1="125" x2="595" y2="185" />
                <line x1="495" y1="125" x2="465" y2="165" />
                <line x1="465" y1="165" x2="515" y2="310" />
                <line x1="595" y1="185" x2="515" y2="310" />
                <line x1="495" y1="125" x2="195" y2="115" strokeDasharray="5 5" />
                <line x1="595" y1="185" x2="865" y2="245" strokeDasharray="5 5" />
                <line x1="515" y1="310" x2="865" y2="245" strokeDasharray="5 5" />
              </g>

              {/* IIT Delhi */}
              <g
                className="cursor-pointer"
                onClick={() => handleMapNodeClick('iit-delhi')}
              >
                <circle cx="495" cy="125" r="24" fill="url(#purpleGlow)" />
                <circle cx="495" cy="125" r="6" fill="#8B5CF6" />
                <text x="508" y="121" fill="#FFFFFF" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
                  IIT Delhi
                </text>
                <text x="508" y="136" fill="#A1A1AA" fontFamily="DM Sans, sans-serif" fontSize="10">
                  North Hub · 420+ members
                </text>
              </g>

              {/* BITS Pilani */}
              <g
                className="cursor-pointer"
                onClick={() => handleMapNodeClick('bits-pilani')}
              >
                <circle cx="465" cy="165" r="18" fill="url(#purpleGlow)" />
                <circle cx="465" cy="165" r="5" fill="#8B5CF6" />
                <text x="380" y="168" fill="#FFFFFF" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
                  BITS Pilani
                </text>
              </g>

              {/* NIT Durgapur */}
              <g
                className="cursor-pointer"
                onClick={() => handleMapNodeClick('nit-durgapur')}
              >
                <circle cx="595" cy="185" r="24" fill="url(#purpleGlow)" />
                <circle cx="595" cy="185" r="6" fill="#8B5CF6" />
                <text x="610" y="182" fill="#FFFFFF" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
                  NIT Durgapur
                </text>
                <text x="610" y="196" fill="#A1A1AA" fontFamily="DM Sans, sans-serif" fontSize="10">
                  East Hub · 380+ members
                </text>
              </g>

              {/* Bengaluru Cluster */}
              <g
                className="cursor-pointer"
                onClick={() => handleMapNodeClick(undefined, 'south')}
              >
                <circle cx="515" cy="310" r="26" fill="url(#purpleGlow)" />
                <circle cx="515" cy="310" r="6" fill="#8B5CF6" />
                <text x="530" y="308" fill="#FFFFFF" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
                  Bengaluru Cluster
                </text>
                <text x="530" y="322" fill="#A1A1AA" fontFamily="DM Sans, sans-serif" fontSize="10">
                  Christ Univ &amp; IIMB · 610+ members
                </text>
              </g>

              {/* London Global Circle */}
              <g
                className="cursor-pointer"
                onClick={() => handleMapNodeClick('london-global')}
              >
                <circle cx="195" cy="115" r="24" fill="url(#orangeGlow)" />
                <circle cx="195" cy="115" r="6" fill="#F59E0B" />
                <text x="210" y="112" fill="#FFFFFF" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
                  London Global Circle
                </text>
                <text x="210" y="126" fill="#A1A1AA" fontFamily="DM Sans, sans-serif" fontSize="10">
                  UK &amp; Europe Diaspora
                </text>
              </g>

              {/* Singapore & APAC */}
              <g
                className="cursor-pointer"
                onClick={() => handleMapNodeClick(undefined, 'global')}
              >
                <circle cx="865" cy="245" r="24" fill="url(#orangeGlow)" />
                <circle cx="865" cy="245" r="6" fill="#F59E0B" />
                <text x="880" y="242" fill="#FFFFFF" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
                  Singapore &amp; APAC
                </text>
                <text x="880" y="256" fill="#A1A1AA" fontFamily="DM Sans, sans-serif" fontSize="10">
                  Global Meets Node
                </text>
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* 3. Chapter Directory Grid (3-column) */}
      <section aria-label="Chapter Directory" className="max-w-7xl mx-auto px-5 md:px-12 py-16">
        <div className="flex items-baseline justify-between gap-4 mb-8">
          <h2 className="font-headline text-headline-lg text-on-canvas">Active Chapters</h2>
          <span className="font-label text-label-md text-muted-gray tabular-nums">
            Showing {filteredChapters.length}{' '}
            {filteredChapters.length === 1 ? 'chapter' : 'chapters'}
          </span>
        </div>

        {filteredChapters.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredChapters.map((chapter) => (
              <article
                key={chapter.id}
                className="group flex flex-col rounded-2xl bg-[#0B0B0E] border border-wordmark-gray hover:border-white/25 transition-colors overflow-hidden h-full"
              >
                <div className="relative aspect-[16/10] rounded-t-[18px] overflow-hidden bg-[#0B0B0E] shrink-0">
                  <EditorialImage
                    src={chapter.image}
                    alt={chapter.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    fallbackLabel={chapter.name}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B0B0E]/85 via-black/20 to-transparent pointer-events-none"
                  />
                  <span className="absolute top-3 left-3 font-label text-[10px] tracking-[0.12em] uppercase text-white px-2.5 py-1 rounded-full backdrop-blur-md bg-black/45 border border-white/15">
                    {chapter.regionLabel} Hub
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-8 h-8 rounded-full backdrop-blur-md bg-black/45 border border-white/15 flex items-center justify-center text-white/85"
                  >
                    {chapter.region === 'global' ? (
                      <Globe className="w-4 h-4" />
                    ) : (
                      <Compass className="w-4 h-4" />
                    )}
                  </span>
                </div>

                <div className="p-6 flex flex-col gap-4 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-label text-label-sm uppercase bg-canvas text-electric-purple-hover border border-outline-subtle px-2.5 py-1 rounded-full tabular-nums">
                      {chapter.members}
                    </span>
                    <span className="font-label text-label-sm uppercase text-warm-solar-orange">
                      {chapter.nextEvent}
                    </span>
                  </div>
                  <header className="flex flex-col gap-1">
                    <h3 className="font-title text-title-md text-on-surface-elevated">
                      {chapter.name}
                    </h3>
                    <p className="font-body text-body-md text-muted-gray">
                      {chapter.cityLabel}
                    </p>
                  </header>
                  <footer className="mt-auto pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectChapter(chapter)}
                      className="inline-flex items-center gap-1.5 font-label text-label-md text-on-canvas hover:text-electric-purple transition-colors duration-180 cursor-pointer"
                    >
                      <span>View Chapter</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </footer>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-center font-body text-body-lg text-muted-gray py-16">
            No chapters match that filter yet — start one on your campus below.
          </p>
        )}
      </section>

      {/* 4. Bottom Banner: Compact Editorial CTA Block */}
      <section id="start-chapter" className="max-w-7xl mx-auto px-5 md:px-12 py-16">
        <div className="rounded-3xl bg-surface-elevated border border-outline-subtle p-8 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-lg text-on-canvas">
              Don&apos;t see your college?
            </h2>
            <p className="font-body text-body-lg text-muted-gray">
              Launch a 100% free InteractUp chapter and bring Speak Booth and Startup Lab to your campus.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('startup-launch')}
            className="inline-flex items-center justify-center gap-2 bg-warm-solar-orange hover:bg-warm-solar-orange-hover text-on-warm-solar-orange font-label text-label-md px-8 py-4 rounded-full transition-colors duration-180 shrink-0 cursor-pointer whitespace-nowrap"
          >
            <span>Start a Campus Chapter</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </main>
  );
};

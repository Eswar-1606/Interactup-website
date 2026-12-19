import React, { useState, useMemo } from 'react';
import { Search, Pin, ArrowRight } from 'lucide-react';
import {
  ANNOUNCEMENTS_DATA,
  AnnouncementCategory,
  AnnouncementItem,
} from '../data/ecosystemData';
import { PageRoute } from '../data/interactupData';
import { ModalShell } from '../components/Modals';
import { EditorialImage } from '../components/EditorialImage';

interface AnnouncementsPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenJoinCircle: (defaultInterest?: string) => void;
}

const CATEGORIES: AnnouncementCategory[] = [
  'All',
  'Competitions',
  'Internships & Freelancing',
  'Events',
  'Campus Drives',
  'AI Updates',
  'Community',
];

export const AnnouncementsPage: React.FC<AnnouncementsPageProps> = ({
  onNavigate,
  onOpenJoinCircle,
}) => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<AnnouncementCategory>('All');
  const [selected, setSelected] = useState<AnnouncementItem | null>(null);

  const pinned = ANNOUNCEMENTS_DATA.find((item) => item.pinned);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ANNOUNCEMENTS_DATA.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [query, activeCategory]);

  const handleAction = (item: AnnouncementItem) => {
    if (item.ctaRoute) {
      onNavigate(item.ctaRoute);
    } else {
      onOpenJoinCircle(item.title);
    }
  };

  return (
    <main id="top">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pt-14 pb-10">
        <div className="max-w-3xl flex flex-col gap-5 mb-10">
          <span className="font-label text-label-sm uppercase text-electric-purple">
            Announcements · Live Bulletin
          </span>
          <h1 className="font-display text-display-hero text-on-canvas text-balance">
            Everything happening across the network.
          </h1>
          <p className="font-body text-body-lg text-muted-gray text-pretty max-w-2xl">
            Competitions, campus drives, freelance micro-projects, AI workflow sprints, and community notices—updated in one clean editorial feed.
          </p>
        </div>

        {/* Pinned Featured Banner */}
        {pinned && (
          <div className="rounded-[28px] bg-gradient-to-br from-[#1C1233] via-[#0B0B0E] to-[#0B0B0E] border border-electric-purple/40 p-7 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-10">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 flex-1 min-w-0">
              {pinned.image && (
                <div className="w-full sm:w-44 md:w-48 aspect-square rounded-[18px] overflow-hidden bg-black border border-white/15 p-1.5 shrink-0 flex items-center justify-center">
                  <EditorialImage
                    src={pinned.image}
                    alt={pinned.title}
                    fallbackLabel={pinned.title}
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div>
              )}
              <div className="flex flex-col gap-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-3 text-label-sm font-label">
                  <span className="inline-flex items-center gap-1.5 uppercase text-warm-solar-orange">
                    <Pin className="w-3.5 h-3.5" aria-hidden="true" />
                    Pinned Notice
                  </span>
                  <span className="text-muted-gray">·</span>
                  <span className="text-electric-purple-hover uppercase">{pinned.category}</span>
                  <span className="text-muted-gray">·</span>
                  <span className="text-muted-gray">{pinned.date}</span>
                </div>
                <h2 className="font-headline text-headline-lg text-white text-balance">
                  {pinned.title}
                </h2>
                <p className="font-body text-body-md text-white/80">
                  {pinned.summary}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleAction(pinned)}
              className="inline-flex items-center justify-center gap-2 bg-warm-solar-orange hover:bg-warm-solar-orange-hover text-black font-label text-label-md font-semibold px-7 py-3.5 rounded-full transition-colors shrink-0 cursor-pointer whitespace-nowrap"
            >
              <span>{pinned.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Search + Filter Bar */}
        <div className="rounded-2xl bg-[#0B0B0E] border border-white/10 p-4 flex flex-col gap-4">
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-muted-gray absolute left-4 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search announcements, competitions, internships, AI updates..."
              aria-label="Search announcements"
              className="w-full bg-black text-white placeholder:text-muted-gray font-body text-body-md pl-11 pr-4 py-2.5 rounded-xl border border-white/15 focus:border-electric-purple focus:outline-none"
            />
          </div>

          <div role="group" aria-label="Filter announcements" className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`font-label text-label-sm px-3.5 py-2 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-electric-purple text-black font-semibold'
                    : 'bg-black text-muted-gray hover:text-white border border-white/15'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Chronological Feed */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pb-24">
        <div className="flex items-center justify-between gap-4 mb-6">
          <span className="font-label text-label-md text-muted-gray tabular-nums">
            Showing {filtered.length} {filtered.length === 1 ? 'update' : 'updates'}
          </span>
          <span className="font-label text-label-sm uppercase text-muted-gray">
            Sample Preview Feed
          </span>
        </div>

        {filtered.length === 0 ? (
          <p className="text-center font-body text-body-lg text-muted-gray py-16">
            No announcements match that search right now.
          </p>
        ) : (
          <div className="flex flex-col gap-4">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl bg-[#0B0B0E] border border-white/10 hover:border-white/25 transition-colors p-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="flex items-start gap-4 max-w-3xl">
                  {item.image && (
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-black border border-white/10 p-1 shrink-0 flex items-center justify-center">
                      <EditorialImage
                        src={item.image}
                        alt={item.title}
                        fallbackLabel={item.category}
                        className="w-full h-full object-contain rounded-md"
                      />
                    </div>
                  )}
                  <div className="flex flex-col gap-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-label-sm font-label">
                      <span className="text-electric-purple uppercase">{item.category}</span>
                      <span className="text-muted-gray" aria-hidden="true">·</span>
                      <span className="text-muted-gray tabular-nums">{item.date}</span>
                    </div>
                    <h3 className="font-title text-title-md text-white">{item.title}</h3>
                    <p className="font-body text-body-md text-muted-gray">{item.summary}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="font-label text-label-md text-white hover:text-electric-purple transition-colors cursor-pointer whitespace-nowrap px-4 py-2 rounded-full bg-black border border-white/15"
                  >
                    Read Brief
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction(item)}
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-warm-solar-orange hover:text-warm-solar-orange-hover cursor-pointer whitespace-nowrap"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Expandable Concentric Rounded Detail Modal */}
      {selected && (
        <ModalShell title={selected.title} onClose={() => setSelected(null)} maxWidthClass="max-w-xl">
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2 font-label text-label-sm">
              <span className="uppercase text-electric-purple">{selected.category}</span>
              <span className="text-muted-gray">·</span>
              <span className="text-muted-gray tabular-nums">{selected.date}</span>
            </div>

            {selected.image && (
              <div className="rounded-[18px] overflow-hidden border border-white/10 bg-black p-2 flex items-center justify-center">
                <EditorialImage
                  src={selected.image}
                  alt={selected.title}
                  fallbackLabel={selected.title}
                  className="w-full max-h-[50vh] object-contain rounded-lg"
                />
              </div>
            )}

            <div className="rounded-[18px] bg-black border border-white/10 p-5 flex flex-col gap-3">
              <p className="font-body text-body-lg text-white/90">{selected.summary}</p>
              <p className="font-body text-body-md text-muted-gray leading-relaxed">
                {selected.details}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const current = selected;
                  setSelected(null);
                  handleAction(current);
                }}
                className="inline-flex items-center justify-center gap-2 bg-warm-solar-orange hover:bg-warm-solar-orange-hover text-black font-label text-label-md font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
              >
                <span>{selected.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="inline-flex items-center justify-center bg-black hover:bg-white/10 text-white border border-white/15 font-label text-label-md px-6 py-3 rounded-full transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </ModalShell>
      )}
    </main>
  );
};

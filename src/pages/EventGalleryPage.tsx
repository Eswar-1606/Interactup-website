import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X, Link2, Check } from 'lucide-react';
import { GALLERY_RECORDS, GalleryCategory, GalleryRecord } from '../data/ecosystemData';
import { EditorialImage } from '../components/EditorialImage';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'National Summits',
  'Debates',
  'Campus Drives',
  'Workshops',
  'Startup Meets',
];

export const EventGalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_RECORDS;
    return GALLERY_RECORDS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeItem: GalleryRecord | null =
    lightboxIdx !== null && filtered[lightboxIdx] ? filtered[lightboxIdx] : null;

  const goPrev = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  const goNext = useCallback(() => {
    setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length));
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, goPrev, goNext]);

  const handleCopyLink = () => {
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}#/event-gallery`;
      navigator.clipboard?.writeText(shareUrl);
    } catch {
      // ignore clipboard errors
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main id="top">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pt-14 pb-10">
        <div className="max-w-3xl flex flex-col gap-5 mb-10">
          <span className="font-label text-label-sm uppercase text-electric-purple">
            Event Gallery · Archive
          </span>
          <h1 className="font-display text-display-hero text-on-canvas text-balance">
            Moments from the rooms that built us.
          </h1>
          <p className="font-body text-body-lg text-muted-gray text-pretty max-w-2xl">
            InspireTalks, national speaking battles, on-ground campus sprints, and free career drives—click any poster to inspect it full screen.
          </p>
        </div>

        {/* Filter pills */}
        <div role="group" aria-label="Filter gallery by category" className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category);
                setLightboxIdx(null);
              }}
              className={`font-label text-label-md px-4 py-2 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                activeCategory === category
                  ? 'bg-electric-purple text-black font-semibold'
                  : 'bg-[#0B0B0E] text-muted-gray hover:text-white border border-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Poster Gallery Grid */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filtered.map((item, idx) => {
            const isWide = item.span === 'wide' && activeCategory === 'All';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className={`group flex flex-col rounded-2xl overflow-hidden bg-[#0B0B0E] border border-white/10 hover:border-electric-purple/60 transition-all text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-purple ${
                  isWide ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="relative w-full h-[300px] sm:h-[340px] bg-black overflow-hidden border-b border-white/10 p-2 flex items-center justify-center">
                  <EditorialImage
                    src={item.image}
                    alt={item.title}
                    fallbackLabel={item.title}
                    className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="p-5 flex flex-col gap-2 flex-1 justify-between w-full">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2 text-label-sm font-label">
                      <span className="uppercase text-electric-purple truncate">
                        {item.category}
                      </span>
                      <span className="text-muted-gray tabular-nums shrink-0">{item.year}</span>
                    </div>
                    <h2 className="font-title text-title-md text-white leading-snug">
                      {item.title}
                    </h2>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2 text-label-sm font-label">
                    <span className="text-muted-gray truncate">{item.location}</span>
                    <span className="text-white/75 group-hover:text-electric-purple transition-colors shrink-0">
                      View Poster →
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Concentric Rounded Lightbox Viewer Modal */}
      {activeItem && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="w-full max-w-4xl rounded-[28px] overflow-hidden bg-[#0B0B0E] border border-white/15 shadow-2xl flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-label text-label-sm uppercase text-electric-purple whitespace-nowrap tabular-nums">
                  {lightboxIdx + 1} / {filtered.length}
                </span>
                <span className="font-label text-label-md text-white truncate">
                  {activeItem.category}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black border border-white/15 text-xs font-label text-white hover:border-electric-purple transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close lightbox"
                  className="w-9 h-9 rounded-full bg-black border border-white/15 text-muted-gray hover:text-white inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Inner scroll area */}
            <div className="overflow-y-auto custom-scrollbar p-6 flex flex-col gap-5">
              <div className="relative rounded-[18px] overflow-hidden border border-white/10 bg-black flex items-center justify-center min-h-[260px] p-3">
                <EditorialImage
                  src={activeItem.image}
                  alt={activeItem.title}
                  fallbackLabel={activeItem.title}
                  className="w-full max-h-[60vh] object-contain rounded-lg"
                />

                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous poster"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/80 hover:bg-black text-white border border-white/20 inline-flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next poster"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/80 hover:bg-black text-white border border-white/20 inline-flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <h2 className="font-headline text-headline-md text-white">
                  {activeItem.title}
                </h2>
                <p className="font-body text-body-md text-muted-gray leading-relaxed">
                  {activeItem.caption}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-2 font-label text-label-sm text-white/75">
                  <span>{activeItem.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeItem.year}</span>
                  {activeItem.tags.map((tag) => (
                    <React.Fragment key={tag}>
                      <span aria-hidden="true">·</span>
                      <span className="text-electric-purple-hover">{tag}</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};


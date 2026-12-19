import React, { useState, useEffect, useMemo } from 'react';
import { Search, Bookmark, CheckCircle2, ArrowRight } from 'lucide-react';
import {
  MIND_NUTRIENTS_ARTICLES,
  ArticleCategory,
  NutrientArticle,
} from '../data/ecosystemData';
import { EditorialPanel } from '../components/EditorialPanel';
import { EditorialImage } from '../components/EditorialImage';
import { ModalShell } from '../components/Modals';

const CATEGORIES: ArticleCategory[] = [
  'All',
  'Public Speaking',
  'AI & Career',
  'Mental Wellness',
  'Leadership',
  'CV & Interviews',
];

const BOOKMARKS_KEY = 'interactup_mind_bookmarks';

export const MindNutrientsPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ArticleCategory>('All');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [activeArticle, setActiveArticle] = useState<NutrientArticle | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(BOOKMARKS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setBookmarks(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const featured = MIND_NUTRIENTS_ARTICLES.find((a) => a.featured);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MIND_NUTRIENTS_ARTICLES.filter((article) => {
      const matchesSaved = !showSavedOnly || bookmarks.includes(article.id);
      const matchesCat = activeCategory === 'All' || article.category === activeCategory;
      const matchesQ =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesSaved && matchesCat && matchesQ;
    });
  }, [query, activeCategory, showSavedOnly, bookmarks]);

  return (
    <main id="top">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pt-14 pb-10">
        <div className="max-w-3xl flex flex-col gap-5 mb-10">
          <span className="font-label text-label-sm uppercase text-electric-purple">
            Mind Nutrients · Editorial Library
          </span>
          <h1 className="font-display text-display-hero text-on-canvas text-balance">
            Sharper thinking. Calmer rooms. Real readiness.
          </h1>
          <p className="font-body text-body-lg text-muted-gray text-pretty max-w-2xl">
            Short, actionable reads on public speaking, peer bonding, mental wellness, practical AI workflows, CV storytelling, and interviews.
          </p>
        </div>

        {/* Featured Read */}
        {featured && (
          <div className="rounded-[28px] bg-[#0B0B0E] border border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] mb-10">
            <div className="p-8 md:p-10 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2 font-label text-label-sm">
                  <span className="uppercase text-warm-solar-orange">Featured Read</span>
                  <span className="text-muted-gray">·</span>
                  <span className="text-electric-purple uppercase">{featured.category}</span>
                  <span className="text-muted-gray">·</span>
                  <span className="text-muted-gray">{featured.readTime}</span>
                </div>
                <h2 className="font-headline text-headline-lg text-white text-balance">
                  {featured.title}
                </h2>
                <p className="font-body text-body-md text-muted-gray leading-relaxed">
                  {featured.excerpt}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveArticle(featured)}
                  className="inline-flex items-center gap-2 bg-electric-purple hover:bg-electric-purple-hover text-black font-label text-label-md font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleBookmark(featured.id)}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-full font-label text-label-md border transition-colors cursor-pointer ${
                    bookmarks.includes(featured.id)
                      ? 'bg-warm-solar-orange/15 border-warm-solar-orange/40 text-warm-solar-orange'
                      : 'bg-black border-white/15 text-white hover:border-white/30'
                  }`}
                >
                  <Bookmark
                    className={`w-4 h-4 ${bookmarks.includes(featured.id) ? 'fill-current' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{bookmarks.includes(featured.id) ? 'Saved' : 'Save Read'}</span>
                </button>
              </div>
            </div>
            {featured.image ? (
              <div className="bg-black border-t lg:border-t-0 lg:border-l border-white/10 p-4 flex items-center justify-center min-h-[280px]">
                <EditorialImage
                  src={featured.image}
                  alt={featured.title}
                  fallbackLabel={featured.title}
                  className="w-full max-h-[360px] object-contain rounded-xl"
                />
              </div>
            ) : (
              <EditorialPanel
                variant={featured.variant}
                icon={featured.icon}
                eyebrow={featured.date}
                headline={featured.category}
                subline={featured.readTime}
                className="min-h-[240px] lg:min-h-full"
              />
            )}
          </div>
        )}

        {/* Search + Filter Bar */}
        <div className="rounded-2xl bg-[#0B0B0E] border border-white/10 p-4 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 flex items-center">
              <Search
                className="w-4 h-4 text-muted-gray absolute left-4 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles on speaking, AI, wellness, CV..."
                aria-label="Search Mind Nutrients articles"
                className="w-full bg-black text-white placeholder:text-muted-gray font-body text-body-md pl-11 pr-4 py-2.5 rounded-xl border border-white/15 focus:border-electric-purple focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowSavedOnly((prev) => !prev)}
              className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-label text-label-md border transition-colors cursor-pointer whitespace-nowrap ${
                showSavedOnly
                  ? 'bg-warm-solar-orange text-black border-warm-solar-orange font-semibold'
                  : 'bg-black text-white border-white/15 hover:border-white/30'
              }`}
            >
              <Bookmark
                className={`w-4 h-4 ${showSavedOnly ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span className="tabular-nums">Saved Reads ({bookmarks.length})</span>
            </button>
          </div>

          <div role="group" aria-label="Filter articles by topic" className="flex flex-wrap items-center gap-2">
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

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pb-24">
        {filtered.length === 0 ? (
          <p className="text-center font-body text-body-lg text-muted-gray py-16">
            {showSavedOnly
              ? 'No saved reads yet. Bookmark any article to revisit it here.'
              : 'No articles match your filter.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filtered.map((article) => {
              const saved = bookmarks.includes(article.id);
              return (
                <article
                  key={article.id}
                  className="rounded-2xl bg-[#0B0B0E] border border-white/10 overflow-hidden flex flex-col h-full"
                >
                  {article.image ? (
                    <div className="w-full h-[260px] bg-black border-b border-white/10 p-2 flex items-center justify-center">
                      <EditorialImage
                        src={article.image}
                        alt={article.title}
                        fallbackLabel={article.title}
                        className="w-full h-full object-contain rounded-lg"
                      />
                    </div>
                  ) : (
                    <EditorialPanel
                      variant={article.variant}
                      icon={article.icon}
                      eyebrow={article.category}
                      headline={article.title}
                      subline={`${article.readTime} · ${article.date}`}
                      className="aspect-[16/9]"
                    />
                  )}
                  <div className="p-6 flex flex-col justify-between flex-1 gap-5">
                    <div className="flex flex-col gap-2">
                      {article.image && (
                        <>
                          <div className="flex flex-wrap items-center gap-2 font-label text-label-sm">
                            <span className="uppercase text-electric-purple">{article.category}</span>
                            <span className="text-muted-gray" aria-hidden="true">·</span>
                            <span className="text-muted-gray">{article.readTime}</span>
                          </div>
                          <h3 className="font-title text-title-md text-white leading-snug">
                            {article.title}
                          </h3>
                        </>
                      )}
                      <p className="font-body text-body-md text-muted-gray leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/10 mt-auto">
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="inline-flex items-center gap-1.5 font-label text-label-md text-white hover:text-electric-purple transition-colors cursor-pointer"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleBookmark(article.id)}
                        aria-label={saved ? 'Remove bookmark' : 'Bookmark article'}
                        className={`w-9 h-9 rounded-full border inline-flex items-center justify-center transition-colors cursor-pointer ${
                          saved
                            ? 'bg-warm-solar-orange/15 border-warm-solar-orange/50 text-warm-solar-orange'
                            : 'bg-black border-white/15 text-muted-gray hover:text-white'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Concentric Rounded Article Reader Modal */}
      {activeArticle && (
        <ModalShell
          title={activeArticle.title}
          onClose={() => setActiveArticle(null)}
          maxWidthClass="max-w-2xl"
        >
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-label text-label-sm">
                <span className="uppercase text-electric-purple">{activeArticle.category}</span>
                <span className="text-muted-gray">·</span>
                <span className="text-muted-gray">{activeArticle.readTime}</span>
                <span className="text-muted-gray">·</span>
                <span className="text-muted-gray">{activeArticle.date}</span>
              </div>
              <button
                type="button"
                onClick={() => toggleBookmark(activeArticle.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-xs border transition-colors cursor-pointer ${
                  bookmarks.includes(activeArticle.id)
                    ? 'bg-warm-solar-orange/15 border-warm-solar-orange/50 text-warm-solar-orange'
                    : 'bg-black border-white/15 text-white hover:border-white/30'
                }`}
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${bookmarks.includes(activeArticle.id) ? 'fill-current' : ''}`}
                  aria-hidden="true"
                />
                <span>{bookmarks.includes(activeArticle.id) ? 'Saved' : 'Save'}</span>
              </button>
            </div>

            {activeArticle.image && (
              <div className="rounded-[18px] overflow-hidden border border-white/10 bg-black p-2 flex items-center justify-center">
                <EditorialImage
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  fallbackLabel={activeArticle.title}
                  className="w-full max-h-[340px] object-contain rounded-lg"
                />
              </div>
            )}

            <div className="rounded-[18px] bg-black border border-white/10 p-6 flex flex-col gap-4">
              {activeArticle.body.map((paragraph, i) => (
                <p key={i} className="font-body text-body-md text-white/90 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="rounded-[18px] bg-electric-purple/[0.08] border border-electric-purple/30 p-5">
              <span className="font-label text-label-sm uppercase text-electric-purple block mb-3">
                Key Takeaways
              </span>
              <ul className="flex flex-col gap-2 font-body text-body-md text-white/90">
                {activeArticle.takeaways.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-electric-purple shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ModalShell>
      )}
    </main>
  );
};

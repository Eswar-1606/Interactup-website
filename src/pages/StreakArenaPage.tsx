import React, { useState, useEffect, useMemo } from 'react';
import { Flame, CheckCircle2, Circle, Award, ArrowRight } from 'lucide-react';
import {
  STREAK_CHALLENGES,
  STREAK_BADGES,
  STREAK_LEADERBOARD,
  StreakCategory,
} from '../data/ecosystemData';
import { IMAGES } from '../data/interactupData';
import { EditorialImage } from '../components/EditorialImage';

interface StreakArenaPageProps {
  onOpenJoinCircle: (defaultInterest?: string) => void;
}

const CATEGORIES: StreakCategory[] = [
  'All',
  'Speaking',
  'Debates',
  'Leadership',
  'Writing',
  'AI & Career',
];

const STORAGE_KEY = 'interactup_streak_state';

interface PersistedStreak {
  completedIds: string[];
  baseStreak: number;
}

export const StreakArenaPage: React.FC<StreakArenaPageProps> = ({ onOpenJoinCircle }) => {
  const [activeCategory, setActiveCategory] = useState<StreakCategory>('All');
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [baseStreak, setBaseStreak] = useState<number>(2);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: PersistedStreak = JSON.parse(saved);
        if (Array.isArray(parsed.completedIds)) setCompletedIds(parsed.completedIds);
        if (typeof parsed.baseStreak === 'number') setBaseStreak(parsed.baseStreak);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persist = (nextIds: string[], nextBase: number) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ completedIds: nextIds, baseStreak: nextBase })
      );
    } catch {
      // ignore storage errors
    }
  };

  const toggleChallenge = (id: string) => {
    setCompletedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      persist(next, baseStreak);
      return next;
    });
  };

  const currentStreak = baseStreak + completedIds.length;
  const dailyChallenge = STREAK_CHALLENGES[0];
  const dailyDone = completedIds.includes(dailyChallenge.id);

  const filteredChallenges = useMemo(() => {
    if (activeCategory === 'All') return STREAK_CHALLENGES;
    return STREAK_CHALLENGES.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <main id="top">
      {/* Editorial Hero */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-8 lg:gap-12 items-center">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-5">
              <span className="font-label text-label-sm uppercase text-warm-solar-orange">
                Streak Arena · Daily Consistency
              </span>
              <h1 className="font-display text-display-hero text-on-canvas text-balance">
                Small reps every day. Unstoppable presence.
              </h1>
              <p className="font-body text-body-lg text-muted-gray text-pretty max-w-2xl">
                Build speaking confidence, debate agility, and leadership habits through bite-sized daily prompts tracked right in your browser.
              </p>
            </div>

            <div className="rounded-[24px] bg-[#0B0B0E] border border-white/15 px-7 py-6 flex items-center gap-5 self-start">
              <div className="w-12 h-12 rounded-2xl bg-warm-solar-orange/15 border border-warm-solar-orange/30 flex items-center justify-center text-warm-solar-orange">
                <Flame className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-4xl font-bold text-white tabular-nums leading-none">
                  {currentStreak} Days
                </p>
                <p className="font-label text-label-sm uppercase text-muted-gray mt-1">
                  Active Streak (Saved Locally)
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden border border-white/10 bg-black aspect-[4/3] lg:aspect-[3/4] max-h-[420px] w-full">
            <EditorialImage
              src={IMAGES.programStreakArena}
              alt="Focused young leader journaling beside a studio microphone in warm dawn light"
              loading="eager"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Daily Challenge Card + Milestone Badge Strip */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-6 items-stretch">
          <div className="rounded-[28px] bg-[#0B0B0E] border border-white/10 p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-label text-label-sm uppercase text-electric-purple">
                {dailyChallenge.dayLabel} · {dailyChallenge.category}
              </span>
              <span className="font-label text-label-sm text-muted-gray tabular-nums">
                {dailyChallenge.duration}
              </span>
            </div>

            <div>
              <h2 className="font-headline text-headline-lg text-white text-balance">
                {dailyChallenge.title}
              </h2>
              <p className="font-body text-body-lg text-muted-gray mt-3">
                {dailyChallenge.prompt}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => toggleChallenge(dailyChallenge.id)}
                className={`inline-flex items-center justify-center gap-2 font-label text-label-md font-semibold px-7 py-3.5 rounded-full transition-colors cursor-pointer ${
                  dailyDone
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-warm-solar-orange hover:bg-warm-solar-orange-hover text-black'
                }`}
              >
                {dailyDone ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Completed Today</span>
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4" aria-hidden="true" />
                    <span>Mark Complete</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onOpenJoinCircle('Streak Arena Daily Challenges')}
                className="inline-flex items-center gap-2 bg-black hover:bg-white/10 text-white border border-white/15 font-label text-label-md px-6 py-3.5 rounded-full transition-colors cursor-pointer"
              >
                <span>Join Arena Group</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Milestone Badges */}
          <div className="rounded-[28px] bg-[#0B0B0E] border border-white/10 p-8 flex flex-col justify-between gap-5">
            <div>
              <h2 className="font-headline text-headline-md text-white">
                Milestone Badges
              </h2>
              <p className="font-body text-body-md text-muted-gray mt-1">
                Complete daily reps below to unlock every arena milestone.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {STREAK_BADGES.map((badge) => {
                const unlocked = currentStreak >= badge.threshold;
                return (
                  <div
                    key={badge.id}
                    className={`rounded-[18px] p-4 border transition-colors ${
                      unlocked
                        ? 'bg-electric-purple/15 border-electric-purple/50'
                        : 'bg-black border-white/10 opacity-65'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <Award
                        className={`w-4 h-4 ${
                          unlocked ? 'text-electric-purple' : 'text-muted-gray'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-label text-label-sm tabular-nums text-muted-gray">
                        {unlocked ? 'Unlocked' : `${badge.threshold}d`}
                      </span>
                    </div>
                    <p className="font-title text-title-md text-white">{badge.title}</p>
                    <p className="font-body text-xs text-muted-gray mt-0.5">
                      {badge.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Arena Challenges with Category Filters */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8">
          <h2 className="font-headline text-headline-lg text-white">Weekly Challenges</h2>
          <div role="group" aria-label="Filter challenges by category" className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`font-label text-label-md px-4 py-2 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-electric-purple text-black font-semibold'
                    : 'bg-[#0B0B0E] text-muted-gray hover:text-white border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {filteredChallenges.map((item) => {
            const isDone = completedIds.includes(item.id);
            return (
              <article
                key={item.id}
                className={`rounded-2xl p-6 border flex flex-col justify-between gap-5 transition-colors ${
                  isDone
                    ? 'bg-electric-purple/[0.08] border-electric-purple/40'
                    : 'bg-[#0B0B0E] border-white/10'
                }`}
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2 text-label-sm">
                    <span className="uppercase text-electric-purple font-label">
                      {item.category}
                    </span>
                    <span className="text-muted-gray font-label tabular-nums">
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-white">{item.title}</h3>
                  <p className="font-body text-body-md text-muted-gray">{item.prompt}</p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleChallenge(item.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 font-label text-label-md px-4 py-2.5 rounded-full transition-colors cursor-pointer ${
                    isDone
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-black hover:bg-white/10 text-white border border-white/15'
                  }`}
                >
                  {isDone ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>Completed</span>
                    </>
                  ) : (
                    <>
                      <Circle className="w-4 h-4" aria-hidden="true" />
                      <span>Mark Complete</span>
                    </>
                  )}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Editorial Leaderboard (clearly marked Sample Preview) */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 py-16 border-t border-white/10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-headline text-headline-lg text-white">Arena Leaderboard</h2>
            <p className="font-body text-body-md text-muted-gray mt-1">
              Highlighting consistent daily speakers and writers across chapters.
            </p>
          </div>
          <span className="font-label text-label-sm uppercase px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-muted-gray">
            Sample Preview
          </span>
        </div>

        <div className="rounded-[24px] bg-[#0B0B0E] border border-white/10 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[560px]">
            <thead>
              <tr className="border-b border-white/10 font-label text-label-sm uppercase text-muted-gray">
                <th className="py-4 px-6">Rank</th>
                <th className="py-4 px-6">Member</th>
                <th className="py-4 px-6">Campus</th>
                <th className="py-4 px-6">Focus Track</th>
                <th className="py-4 px-6 text-right">Streak</th>
              </tr>
            </thead>
            <tbody>
              {STREAK_LEADERBOARD.map((row) => (
                <tr
                  key={row.rank}
                  className="border-b last:border-b-0 border-white/[0.06] hover:bg-white/[0.02] transition-colors"
                >
                  <td className="py-4 px-6 font-mono text-white tabular-nums">
                    #{row.rank}
                  </td>
                  <td className="py-4 px-6 font-label text-label-md text-white font-semibold">
                    {row.name}
                  </td>
                  <td className="py-4 px-6 font-body text-body-md text-muted-gray">
                    {row.campus}
                  </td>
                  <td className="py-4 px-6 font-body text-body-md text-muted-gray">
                    {row.focus}
                  </td>
                  <td className="py-4 px-6 text-right font-mono text-warm-solar-orange tabular-nums font-semibold">
                    {row.streakDays}d
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
};

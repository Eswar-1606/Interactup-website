import React, { useState, useMemo } from 'react';
import { ArrowRight, Sparkles, Calendar, Users } from 'lucide-react';
import {
  CIRCLES_DATA,
  DisciplineKey,
  CircleGoal,
  CircleFormat,
  CirclePod,
} from '../data/ecosystemData';
import { EditorialPanel } from '../components/EditorialPanel';

interface CircleMatchesPageProps {
  onOpenJoinCircle: (defaultInterest?: string) => void;
}

const DISCIPLINES: DisciplineKey[] = [
  'All',
  'Engineering',
  'Medical',
  'Law',
  'Management',
  'Commerce',
  'Arts & Sciences',
];

const GOALS: CircleGoal[] = [
  'Public Speaking',
  'Startups & Projects',
  'AI & Career',
  'Debates & Policy',
];

const FORMATS: CircleFormat[] = ['In-Person Campus', 'Virtual Global', 'Hybrid'];

export const CircleMatchesPage: React.FC<CircleMatchesPageProps> = ({
  onOpenJoinCircle,
}) => {
  const [matchDiscipline, setMatchDiscipline] =
    useState<Exclude<DisciplineKey, 'All'>>('Engineering');
  const [matchGoal, setMatchGoal] = useState<CircleGoal>('Public Speaking');
  const [matchFormat, setMatchFormat] = useState<CircleFormat>('Hybrid');
  const [directoryFilter, setDirectoryFilter] = useState<DisciplineKey>('All');

  const topMatches = useMemo(() => {
    return CIRCLES_DATA.map((pod) => {
      let score = 0;
      const reasons: string[] = [];

      if (pod.discipline === matchDiscipline) {
        score += 3;
        reasons.push(`Tailored for ${pod.discipline}`);
      }
      if (pod.goals.includes(matchGoal)) {
        score += 2;
        reasons.push(`Focuses on ${matchGoal}`);
      }
      if (pod.format === matchFormat || pod.format === 'Hybrid') {
        score += 1;
        reasons.push(`${pod.format} friendly`);
      }

      return { pod, score, rationale: reasons.join(' · ') || 'Cross-discipline peer energy' };
    })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [matchDiscipline, matchGoal, matchFormat]);

  const directoryCircles: CirclePod[] = useMemo(() => {
    if (directoryFilter === 'All') return CIRCLES_DATA;
    return CIRCLES_DATA.filter((pod) => pod.discipline === directoryFilter);
  }, [directoryFilter]);

  return (
    <main id="top">
      {/* Editorial Hero */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pt-14 pb-10">
        <div className="max-w-4xl flex flex-col gap-5">
          <span className="font-label text-label-sm uppercase text-electric-purple">
            Circle Matches · Peer Discovery
          </span>
          <h1 className="font-display text-display-hero text-on-canvas text-balance">
            Find your exact peer circle across disciplines.
          </h1>
          <p className="font-body text-body-lg text-muted-gray text-pretty max-w-2xl">
            Whether you study Engineering, Medicine, Law, Management, Commerce, or Arts &amp; Sciences—match with the right InteractUp speaking pod or builder room in 15 seconds.
          </p>
        </div>
      </section>

      {/* Interactive 3-Step Circle Matcher */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 py-8">
        <div className="rounded-[28px] bg-[#0B0B0E] border border-white/10 p-6 md:p-10 flex flex-col gap-8">
          <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-electric-purple" aria-hidden="true" />
              <h2 className="font-headline text-headline-md text-white">
                Interactive Circle Matcher
              </h2>
            </div>
            <span className="font-label text-label-sm uppercase text-muted-gray hidden sm:inline">
              3-Step Selector
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Step 1: Discipline */}
            <div className="rounded-[18px] bg-black border border-white/10 p-5 flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-electric-purple">
                01 · Discipline
              </span>
              <div className="flex flex-wrap gap-2">
                {DISCIPLINES.filter((d): d is Exclude<DisciplineKey, 'All'> => d !== 'All').map(
                  (disc) => (
                    <button
                      key={disc}
                      type="button"
                      onClick={() => setMatchDiscipline(disc)}
                      className={`font-label text-label-sm px-3.5 py-2 rounded-full transition-colors cursor-pointer ${
                        matchDiscipline === disc
                          ? 'bg-electric-purple text-black font-semibold'
                          : 'bg-[#0B0B0E] text-muted-gray border border-white/15 hover:text-white'
                      }`}
                    >
                      {disc}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Step 2: Primary Goal */}
            <div className="rounded-[18px] bg-black border border-white/10 p-5 flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-electric-purple">
                02 · Primary Goal
              </span>
              <div className="flex flex-wrap gap-2">
                {GOALS.map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => setMatchGoal(goal)}
                    className={`font-label text-label-sm px-3.5 py-2 rounded-full transition-colors cursor-pointer ${
                      matchGoal === goal
                        ? 'bg-electric-purple text-black font-semibold'
                        : 'bg-[#0B0B0E] text-muted-gray border border-white/15 hover:text-white'
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Preferred Format */}
            <div className="rounded-[18px] bg-black border border-white/10 p-5 flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-electric-purple">
                03 · Preferred Format
              </span>
              <div className="flex flex-wrap gap-2">
                {FORMATS.map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setMatchFormat(fmt)}
                    className={`font-label text-label-sm px-3.5 py-2 rounded-full transition-colors cursor-pointer ${
                      matchFormat === fmt
                        ? 'bg-warm-solar-orange text-black font-semibold'
                        : 'bg-[#0B0B0E] text-muted-gray border border-white/15 hover:text-white'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Highlighted Matches */}
          <div className="pt-2">
            <span className="font-label text-label-sm uppercase text-muted-gray block mb-4">
              Top Recommended Circles For You
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
              {topMatches.map(({ pod, rationale }, idx) => (
                <div
                  key={pod.id}
                  className={`rounded-[18px] p-5 border flex flex-col justify-between gap-4 ${
                    idx === 0
                      ? 'bg-electric-purple/[0.1] border-electric-purple/50'
                      : 'bg-black border-white/10'
                  }`}
                >
                  <div className="flex flex-col gap-2">
                    <span
                      className={`font-label text-label-sm uppercase ${
                        idx === 0 ? 'text-warm-solar-orange' : 'text-electric-purple'
                      }`}
                    >
                      {idx === 0 ? 'Best Match' : `Strong Match #${idx + 1}`}
                    </span>
                    <h3 className="font-title text-title-md text-white">{pod.name}</h3>
                    <p className="font-label text-xs text-white/75">{rationale}</p>
                    <p className="font-body text-body-md text-muted-gray mt-1">
                      {pod.cadence} · {pod.size}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenJoinCircle(pod.name)}
                    className={`w-full inline-flex items-center justify-center gap-2 font-label text-label-md font-semibold px-5 py-2.5 rounded-full transition-colors cursor-pointer ${
                      idx === 0
                        ? 'bg-warm-solar-orange hover:bg-warm-solar-orange-hover text-black'
                        : 'bg-[#0B0B0E] hover:bg-white/10 text-white border border-white/15'
                    }`}
                  >
                    <span>Join Circle</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full Browseable Directory */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8">
          <h2 className="font-headline text-headline-lg text-white">Active Peer Circles</h2>
          <div role="group" aria-label="Filter circles by discipline" className="flex flex-wrap items-center gap-2">
            {DISCIPLINES.map((disc) => (
              <button
                key={disc}
                type="button"
                onClick={() => setDirectoryFilter(disc)}
                className={`font-label text-label-md px-4 py-2 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  directoryFilter === disc
                    ? 'bg-electric-purple text-black font-semibold'
                    : 'bg-[#0B0B0E] text-muted-gray hover:text-white border border-white/10'
                }`}
              >
                {disc}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {directoryCircles.map((pod) => (
            <article
              key={pod.id}
              className="rounded-2xl bg-[#0B0B0E] border border-white/10 overflow-hidden flex flex-col h-full"
            >
              <EditorialPanel
                variant={pod.variant}
                icon={pod.icon}
                eyebrow={pod.discipline}
                headline={pod.name}
                subline={pod.format}
                className="aspect-[16/9]"
              />
              <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                <p className="font-body text-body-md text-muted-gray leading-relaxed">
                  {pod.description}
                </p>
                <div className="flex flex-col gap-1.5 text-xs font-label text-white/75">
                  <span className="inline-flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-electric-purple" aria-hidden="true" />
                    {pod.cadence}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-warm-solar-orange" aria-hidden="true" />
                    {pod.size}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenJoinCircle(pod.name)}
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-white hover:text-electric-purple transition-colors cursor-pointer pt-2 mt-auto"
                >
                  <span>Join Circle</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

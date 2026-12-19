import React, { useState, useMemo } from 'react';
import { ArrowRight, Clock, Users, CheckCircle2 } from 'lucide-react';
import {
  IMMERSION_PROGRAMS,
  ImmersionProgram,
  ImmersionTrackCategory,
} from '../data/ecosystemData';
import { EditorialPanel } from '../components/EditorialPanel';
import { EditorialImage } from '../components/EditorialImage';
import { ModalShell } from '../components/Modals';

interface ImmersionPageProps {
  onOpenJoinCircle: (defaultInterest?: string) => void;
}

const TRACKS: ImmersionTrackCategory[] = [
  'All Tracks',
  'Live Projects',
  'International Summits',
  'Leadership Cohorts',
  'Skill Workshops',
];

export const ImmersionPage: React.FC<ImmersionPageProps> = ({ onOpenJoinCircle }) => {
  const [activeTrack, setActiveTrack] = useState<ImmersionTrackCategory>('All Tracks');
  const [selected, setSelected] = useState<ImmersionProgram | null>(null);

  const filtered = useMemo(() => {
    if (activeTrack === 'All Tracks') return IMMERSION_PROGRAMS;
    return IMMERSION_PROGRAMS.filter((item) => item.category === activeTrack);
  }, [activeTrack]);

  return (
    <main id="top">
      {/* Editorial Hero */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pt-14 pb-10">
        <div className="max-w-4xl flex flex-col gap-5 mb-10">
          <span className="font-label text-label-sm uppercase text-electric-purple">
            Immersion · Experiential Programs
          </span>
          <h1 className="font-display text-display-hero text-on-canvas text-balance">
            Learn by stepping into real rooms and real briefs.
          </h1>
          <p className="font-body text-body-lg text-muted-gray text-pretty max-w-2xl">
            Live industry projects, campus field audits, leadership cohorts, and international youth summits—designed to turn ambition into shipped proof-of-work.
          </p>
        </div>

        {/* Filterable Track Tabs */}
        <div role="group" aria-label="Filter immersion tracks" className="flex flex-wrap items-center gap-2">
          {TRACKS.map((track) => (
            <button
              key={track}
              type="button"
              onClick={() => setActiveTrack(track)}
              className={`font-label text-label-md px-4 py-2 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                activeTrack === track
                  ? 'bg-electric-purple text-black font-semibold'
                  : 'bg-[#0B0B0E] text-muted-gray hover:text-white border border-white/10'
              }`}
            >
              {track}
            </button>
          ))}
        </div>
      </section>

      {/* Program Cards Grid */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filtered.map((program) => (
            <article
              key={program.id}
              className="group rounded-2xl bg-[#0B0B0E] border border-white/10 hover:border-white/25 transition-colors overflow-hidden flex flex-col h-full"
            >
              {program.image ? (
                program.coverFit === 'contain' ? (
                  <div className="relative w-full aspect-[16/10] bg-gradient-to-br from-[#17171F] via-[#0B0B10] to-[#050507] border-b border-white/10 p-3 flex items-center justify-center overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(139,92,246,0.14),transparent_70%)] pointer-events-none"
                    />
                    <EditorialImage
                      src={program.image}
                      alt={program.alt ?? program.title}
                      fallbackLabel={program.title}
                      loading="lazy"
                      className="relative z-10 max-h-full max-w-full object-contain rounded-lg shadow-xl border border-white/10 brightness-[0.93] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="relative w-full aspect-[16/10] bg-black border-b border-white/10 overflow-hidden">
                    <EditorialImage
                      src={program.image}
                      alt={program.alt ?? program.title}
                      fallbackLabel={program.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none"
                    />
                  </div>
                )
              ) : (
                <EditorialPanel
                  variant={program.variant}
                  icon={program.icon}
                  eyebrow={program.category}
                  headline={program.title}
                  subline={program.format}
                  className="aspect-[16/10]"
                />
              )}

              <div className="p-6 flex flex-col justify-between flex-1 gap-5">
                <div className="flex flex-col gap-3">
                  {program.image && (
                    <div className="flex flex-col gap-1">
                      <span className="font-label text-label-sm uppercase text-electric-purple">
                        {program.category} · {program.format}
                      </span>
                      <h2 className="font-title text-title-md text-white leading-snug">
                        {program.title}
                      </h2>
                    </div>
                  )}
                  <div className="flex flex-wrap items-center gap-4 text-xs font-label text-muted-gray">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-electric-purple" aria-hidden="true" />
                      {program.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-warm-solar-orange" aria-hidden="true" />
                      {program.audience}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-muted-gray leading-relaxed">
                    {program.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/10 mt-auto">
                  <button
                    type="button"
                    onClick={() => setSelected(program)}
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-white hover:text-electric-purple transition-colors cursor-pointer"
                  >
                    <span>View Syllabus</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenJoinCircle(`Immersion: ${program.title}`)}
                    className="font-label text-label-sm uppercase text-warm-solar-orange hover:text-warm-solar-orange-hover cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Concentric Rounded Detail Modal */}
      {selected && (
        <ModalShell
          title={selected.title}
          onClose={() => setSelected(null)}
          maxWidthClass="max-w-xl"
        >
          <div className="flex flex-col gap-5">
            {selected.image ? (
              selected.coverFit === 'contain' ? (
                <div className="relative rounded-[18px] overflow-hidden border border-white/10 bg-gradient-to-br from-[#17171F] via-[#0B0B10] to-[#050507] p-4 flex items-center justify-center min-h-[260px]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(139,92,246,0.16),transparent_72%)] pointer-events-none"
                  />
                  <EditorialImage
                    src={selected.image}
                    alt={selected.alt ?? selected.title}
                    fallbackLabel={selected.title}
                    className="relative z-10 w-full max-h-[380px] object-contain rounded-lg shadow-2xl border border-white/10"
                  />
                </div>
              ) : (
                <div className="rounded-[18px] overflow-hidden border border-white/10 bg-black aspect-[16/9]">
                  <EditorialImage
                    src={selected.image}
                    alt={selected.alt ?? selected.title}
                    fallbackLabel={selected.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              )
            ) : (
              <EditorialPanel
                variant={selected.variant}
                icon={selected.icon}
                eyebrow={`${selected.category} · ${selected.duration}`}
                headline={selected.format}
                subline={selected.audience}
                className="rounded-[18px] border border-white/10 aspect-[16/8]"
              />
            )}

            <p className="font-body text-body-md text-white/90 leading-relaxed">
              {selected.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-[18px] bg-black border border-white/10 p-4">
                <span className="font-label text-label-sm uppercase text-electric-purple block mb-2.5">
                  Key Deliverables
                </span>
                <ul className="flex flex-col gap-2 font-body text-body-md text-white/85">
                  {selected.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-electric-purple shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[18px] bg-black border border-white/10 p-4">
                <span className="font-label text-label-sm uppercase text-warm-solar-orange block mb-2.5">
                  Outcomes
                </span>
                <ul className="flex flex-col gap-2 font-body text-body-md text-white/85">
                  {selected.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-warm-solar-orange shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                const title = selected.title;
                setSelected(null);
                onOpenJoinCircle(`Immersion: ${title}`);
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-warm-solar-orange hover:bg-warm-solar-orange-hover text-black font-label text-label-md font-semibold px-6 py-3.5 rounded-full transition-colors cursor-pointer"
            >
              <span>Apply / Register Free</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </ModalShell>
      )}
    </main>
  );
};

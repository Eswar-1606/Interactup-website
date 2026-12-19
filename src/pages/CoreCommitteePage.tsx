import React, { useState, useMemo } from 'react';
import { ArrowRight, ExternalLink, MapPin } from 'lucide-react';
import {
  CORE_COMMITTEE,
  CommitteeGroup,
  CommitteeMember,
} from '../data/ecosystemData';
import { EditorialPanel } from '../components/EditorialPanel';
import { ModalShell } from '../components/Modals';

interface CoreCommitteePageProps {
  onOpenJoinCircle: (defaultInterest?: string) => void;
}

const GROUPS: CommitteeGroup[] = [
  'All',
  'Executive Board',
  'Chapter Leads',
  'Operations & Events',
  'Partnerships',
  'Tech & Design',
];

export const CoreCommitteePage: React.FC<CoreCommitteePageProps> = ({
  onOpenJoinCircle,
}) => {
  const [activeGroup, setActiveGroup] = useState<CommitteeGroup>('All');
  const [selected, setSelected] = useState<CommitteeMember | null>(null);

  const filtered = useMemo(() => {
    if (activeGroup === 'All') return CORE_COMMITTEE;
    return CORE_COMMITTEE.filter((member) => member.group === activeGroup);
  }, [activeGroup]);

  return (
    <main id="top">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pt-14 pb-10">
        <div className="max-w-3xl flex flex-col gap-5 mb-10">
          <span className="font-label text-label-sm uppercase text-electric-purple">
            National Core Committee
          </span>
          <h1 className="font-display text-display-hero text-on-canvas text-balance">
            The people stewardship behind 45+ campuses.
          </h1>
          <p className="font-body text-body-lg text-muted-gray text-pretty max-w-2xl">
            Student organisers, operators, and designers keeping every InteractUp circle free, welcoming, and high-trust.
          </p>
        </div>

        {/* Role / Team Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Filter committee by team" className="flex flex-wrap items-center gap-2">
            {GROUPS.map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => setActiveGroup(group)}
                className={`font-label text-label-md px-4 py-2 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  activeGroup === group
                    ? 'bg-electric-purple text-black font-semibold'
                    : 'bg-[#0B0B0E] text-muted-gray hover:text-white border border-white/10'
                }`}
              >
                {group}
              </button>
            ))}
          </div>
          <span className="font-label text-label-sm uppercase text-muted-gray">
            Sample Roster Preview
          </span>
        </div>
      </section>

      {/* Editorial Portrait Card Grid */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filtered.map((member) => (
            <article
              key={member.id}
              className="group rounded-2xl bg-[#0B0B0E] border border-white/10 overflow-hidden flex flex-col h-full"
            >
              <button
                type="button"
                onClick={() => setSelected(member)}
                className="text-left w-full cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                  <EditorialPanel
                    variant={member.variant}
                    icon="award"
                    eyebrow={member.group}
                    monogram={member.monogram}
                    subline={member.focus}
                    className="w-full h-full"
                  />
                </div>
              </button>

              <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                <div>
                  <h2 className="font-title text-title-md text-white">{member.name}</h2>
                  <p className="font-label text-label-md text-electric-purple-hover mt-0.5">
                    {member.role}
                  </p>
                  <p className="inline-flex items-center gap-1.5 font-body text-xs text-muted-gray mt-2">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    {member.region}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/10 mt-auto">
                  <button
                    type="button"
                    onClick={() => setSelected(member)}
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-white hover:text-electric-purple transition-colors cursor-pointer"
                  >
                    <span>Read Bio</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-label text-label-sm text-muted-gray hover:text-white transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Closing Recruitment Banner */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pb-24">
        <div className="rounded-[28px] bg-[#0B0B0E] border border-white/15 p-8 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-headline text-headline-lg text-white">
              Want to build with the core team?
            </h2>
            <p className="font-body text-body-lg text-muted-gray mt-2">
              Open volunteer and leadership roles across chapters, design, operations, and partnerships.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenJoinCircle('Core Committee Volunteer')}
            className="inline-flex items-center justify-center gap-2 bg-warm-solar-orange hover:bg-warm-solar-orange-hover text-black font-label text-label-md font-semibold px-8 py-4 rounded-full transition-colors shrink-0 cursor-pointer whitespace-nowrap"
          >
            <span>Apply / Volunteer</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Bio Modal */}
      {selected && (
        <ModalShell title={selected.name} onClose={() => setSelected(null)} maxWidthClass="max-w-lg">
          <div className="flex flex-col gap-5">
            <EditorialPanel
              variant={selected.variant}
              icon="award"
              eyebrow={selected.group}
              monogram={selected.monogram}
              subline={selected.region}
              className="rounded-[18px] border border-white/10 aspect-[16/8]"
            />

            <div>
              <p className="font-title text-title-md text-electric-purple-hover">
                {selected.role}
              </p>
              <p className="font-label text-label-sm text-muted-gray mt-1">
                Focus: {selected.focus}
              </p>
            </div>

            <div className="rounded-[18px] bg-black border border-white/10 p-5">
              <p className="font-body text-body-md text-white/85 leading-relaxed">
                {selected.bio}
              </p>
            </div>

            <a
              href={selected.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-electric-purple hover:bg-electric-purple-hover text-black font-label text-label-md font-semibold px-6 py-3 rounded-full transition-colors"
            >
              <span>Connect on LinkedIn</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </ModalShell>
      )}
    </main>
  );
};

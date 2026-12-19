import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  GitFork,
  Megaphone,
  CheckCircle2,
} from 'lucide-react';
import { IMAGES, PageRoute } from '../data/interactupData';
import { EditorialImage } from '../components/EditorialImage';
import { EditorialPanel } from '../components/EditorialPanel';

interface CompetitionDetailPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  onOpenProgram: (programId: string) => void;
  onOpenJoinCircle: (defaultInterest?: string) => void;
}

const MENTORS = [
  {
    name: 'Ananya Sen',
    role: 'Founder, ThirdSpace',
    initials: 'AS',
  },
  {
    name: 'Rohan Mehta',
    role: 'Partner, PeakSeed',
    initials: 'RM',
  },
  {
    name: 'Kabir Kapoor',
    role: 'Creative Dir., Kulture',
    initials: 'KK',
  },
];

export const CompetitionDetailPage: React.FC<CompetitionDetailPageProps> = ({
  onNavigate,
  onOpenProgram,
  onOpenJoinCircle,
}) => {
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [registeredTeam, setRegisteredTeam] = useState<string | null>(null);
  const [teamName, setTeamName] = useState('');
  const [leaderEmail, setLeaderEmail] = useState('');
  const [campusName, setCampusName] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('interactup_competition_reg');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.teamName) {
          setRegisteredTeam(parsed.teamName);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const handleApplyClick = () => {
    if (registeredTeam) return;
    setShowRegisterForm((prev) => !prev);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName.trim() || !leaderEmail.trim() || !campusName.trim()) return;
    try {
      localStorage.setItem(
        'interactup_competition_reg',
        JSON.stringify({
          teamName: teamName.trim(),
          leaderEmail: leaderEmail.trim(),
          campusName: campusName.trim(),
          registeredAt: new Date().toISOString(),
        })
      );
    } catch {
      // ignore
    }
    setRegisteredTeam(teamName.trim());
    setShowRegisterForm(false);
  };

  return (
    <main id="top">
      {/* 1. Top Breadcrumb & Hero */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pt-6 pb-16">
        <div className="flex flex-col items-start gap-6 mb-8">
          <button
            type="button"
            onClick={() => onNavigate('landing', 'programs')}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-muted-gray hover:text-on-canvas transition-colors duration-180 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Programs</span>
          </button>

          <span className="font-label text-label-sm uppercase bg-warm-solar-orange text-on-warm-solar-orange px-4 py-1 rounded-full">
            ACTIVE COMPETITION
          </span>

          <h1 className="font-display text-display-lg text-on-canvas text-balance max-w-4xl">
            Be a Co-Founder: Build India&apos;s Next Social Experiences Brand
          </h1>
        </div>

        <div className="w-full rounded-3xl overflow-hidden bg-surface-elevated aspect-[16/8]">
          <EditorialImage
            src={IMAGES.competitionHeroBrand}
            alt="Young Indian founders and brand strategists collaborating in a dark editorial studio"
            className="w-full h-full object-cover"
            fallbackLabel="Be a Co-Founder Competition"
          />
        </div>
      </section>

      {/* 2. 2-Column Editorial Split Layout (65% Left / 35% Sticky Right) */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1.85fr_1fr] gap-8 items-start">
          {/* Left Column (65%): Structured Storytelling */}
          <div className="flex flex-col gap-16">
            {/* The Challenge */}
            <div className="flex flex-col gap-4">
              <h2 className="font-headline text-headline-lg text-on-canvas">The Challenge</h2>
              <p className="font-body text-body-lg text-muted-gray text-pretty max-w-prose">
                Gen-Z across India is trading passive screen time for curated, real-world social rituals—from vinyl listening rooms and supper clubs to founder run clubs. Your mission: architect a scalable, youth-first social experiences brand from zero to first 1,000 paying community members in 90 days.
              </p>
            </div>

            {/* What You Will Build */}
            <div className="flex flex-col gap-6">
              <h2 className="font-headline text-headline-lg text-on-canvas">
                What You Will Build
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                <article className="p-6 rounded-2xl bg-surface-elevated border border-outline-subtle flex flex-col gap-2.5 h-full">
                  <BarChart3 className="w-6 h-6 text-electric-purple" aria-hidden="true" />
                  <h3 className="font-title text-title-md text-on-surface-elevated">
                    Market Research
                  </h3>
                  <p className="font-body text-body-md text-muted-gray text-pretty">
                    Primary campus &amp; tier-1 city ethnography, competitor white-space mapping, and willingness-to-pay validation.
                  </p>
                </article>

                <article className="p-6 rounded-2xl bg-surface-elevated border border-outline-subtle flex flex-col gap-2.5 h-full">
                  <GitFork className="w-6 h-6 text-electric-purple" aria-hidden="true" />
                  <h3 className="font-title text-title-md text-on-surface-elevated">
                    Business Model
                  </h3>
                  <p className="font-body text-body-md text-muted-gray text-pretty">
                    Unit economics per event, recurring membership tiers, and brand sponsorship playbooks built for profitability.
                  </p>
                </article>

                <article className="p-6 rounded-2xl bg-surface-elevated border border-outline-subtle flex flex-col gap-2.5 h-full">
                  <Megaphone className="w-6 h-6 text-electric-purple" aria-hidden="true" />
                  <h3 className="font-title text-title-md text-on-surface-elevated">
                    GTM Execution
                  </h3>
                  <p className="font-body text-body-md text-muted-gray text-pretty">
                    Launch a real pilot activation across 2+ InteractUp campus circles with measurable RSVP and retention metrics.
                  </p>
                </article>
              </div>
            </div>

            {/* Timeline & Rounds */}
            <div className="flex flex-col gap-6">
              <h2 className="font-headline text-headline-lg text-on-canvas">
                Timeline &amp; Rounds
              </h2>
              <div className="flex flex-col gap-4 border-l border-outline-subtle pl-6">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-electric-purple">
                    Round 01 · Dec 24
                  </span>
                  <h3 className="font-title text-title-md text-on-canvas">
                    Concept Deck &amp; Insight Brief
                  </h3>
                  <p className="font-body text-body-md text-muted-gray">
                    Submit a 6-slide thesis covering target audience, format innovation, and city launch wedge.
                  </p>
                </div>

                <div className="flex flex-col gap-1 pt-4">
                  <span className="font-label text-label-sm uppercase text-electric-purple">
                    Round 02 · Jan 06
                  </span>
                  <h3 className="font-title text-title-md text-on-canvas">
                    Live Campus Pilot &amp; Mentor Critique
                  </h3>
                  <p className="font-body text-body-md text-muted-gray">
                    Top 15 teams test their concept live with InteractUp campus members and refine unit economics.
                  </p>
                </div>

                <div className="flex flex-col gap-1 pt-4">
                  <span className="font-label text-label-sm uppercase text-warm-solar-orange">
                    Grand Finale · Jan 19
                  </span>
                  <h3 className="font-title text-title-md text-on-canvas">
                    Co-Founder Pitch &amp; Seed Grant
                  </h3>
                  <p className="font-body text-body-md text-muted-gray">
                    Live 8-minute pitch before angel investors and brand operators for the co-founder seat.
                  </p>
                </div>
              </div>
            </div>

            {/* Mentors & Judges */}
            <div className="flex flex-col gap-6">
              <h2 className="font-headline text-headline-lg text-on-canvas">
                Mentors &amp; Judges
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {MENTORS.map((mentor) => (
                  <div key={mentor.name} className="flex items-center gap-4">
                    <div
                      aria-hidden="true"
                      className="w-16 h-16 rounded-full shrink-0 border border-outline-subtle bg-surface-elevated flex items-center justify-center font-display text-title-md text-on-canvas"
                    >
                      {mentor.initials}
                    </div>
                    <div>
                      <h3 className="font-title text-title-md text-on-canvas">
                        {mentor.name}
                      </h3>
                      <p className="font-body text-body-md text-muted-gray">{mentor.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (35% Sticky Action Card) */}
          <aside
            id="apply-card"
            className="lg:sticky lg:top-24 rounded-2xl bg-surface-elevated border border-outline-subtle p-8 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-1.5 border-b border-outline-subtle pb-6">
              <span className="font-label text-label-sm uppercase text-muted-gray">
                Prize Pool &amp; Perks
              </span>
              <p className="font-headline text-headline-md text-on-surface-elevated tabular-nums">
                ₹2,50,000 + Co-Founder Equity
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <span className="font-body text-body-md text-muted-gray">Eligibility</span>
                <span className="font-label text-label-md text-on-surface-elevated">
                  Open to all disciplines
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-body text-body-md text-muted-gray">
                  Registration Deadline
                </span>
                <span className="font-label text-label-md text-on-surface-elevated tabular-nums">
                  Dec 22, 2026
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-body text-body-md text-muted-gray">Team Size</span>
                <span className="font-label text-label-md text-on-surface-elevated tabular-nums">
                  1–3 Builders
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-body text-body-md text-muted-gray">Entry Fee</span>
                <span className="font-label text-label-md text-warm-solar-orange">
                  100% Free
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleApplyClick}
                className="w-full inline-flex items-center justify-center gap-2 bg-electric-purple hover:bg-electric-purple-hover text-on-electric-purple font-label text-label-md px-6 py-4 rounded-full transition-colors duration-180 cursor-pointer whitespace-nowrap"
              >
                <span>
                  {registeredTeam ? `Registered: ${registeredTeam}` : 'Apply Now & Register'}
                </span>
                {registeredTeam ? (
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                )}
              </button>

              {showRegisterForm && !registeredTeam && (
                <form
                  onSubmit={handleRegisterSubmit}
                  className="mt-2 p-4 rounded-2xl bg-canvas border border-outline-subtle flex flex-col gap-3"
                >
                  <input
                    type="text"
                    required
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="Team Name (e.g., ThirdWave)"
                    aria-label="Team Name"
                    className="w-full bg-surface-elevated text-on-canvas placeholder:text-muted-gray font-body text-body-md px-3.5 py-2 rounded-xl border border-outline-subtle focus:border-electric-purple focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={leaderEmail}
                    onChange={(e) => setLeaderEmail(e.target.value)}
                    placeholder="Team Lead Email"
                    aria-label="Team Lead Email"
                    className="w-full bg-surface-elevated text-on-canvas placeholder:text-muted-gray font-body text-body-md px-3.5 py-2 rounded-xl border border-outline-subtle focus:border-electric-purple focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={campusName}
                    onChange={(e) => setCampusName(e.target.value)}
                    placeholder="Campus / City"
                    aria-label="Campus or City"
                    className="w-full bg-surface-elevated text-on-canvas placeholder:text-muted-gray font-body text-body-md px-3.5 py-2 rounded-xl border border-outline-subtle focus:border-electric-purple focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center bg-warm-solar-orange hover:bg-warm-solar-orange-hover text-on-warm-solar-orange font-label text-label-md px-4 py-2.5 rounded-full transition-colors duration-180 cursor-pointer"
                  >
                    Confirm Registration
                  </button>
                </form>
              )}

              <button
                type="button"
                onClick={() => onOpenJoinCircle('Be a Co-Founder Competition')}
                className="w-full inline-flex items-center justify-center gap-2 bg-canvas hover:bg-outline-subtle text-on-canvas border border-outline-subtle font-label text-label-md px-6 py-4 rounded-full transition-colors duration-180 cursor-pointer whitespace-nowrap"
              >
                Join Competition WhatsApp
              </button>
            </div>

            {registeredTeam && (
              <p className="font-body text-body-md text-electric-purple text-center">
                Registration opened — check your circle invite!
              </p>
            )}
          </aside>
        </div>
      </section>

      {/* 3. Related Programs Strip ("Explore More") */}
      <section
        id="explore-more"
        className="max-w-7xl mx-auto px-5 md:px-12 py-24 border-t border-outline-subtle/50"
      >
        <h2 className="font-headline text-headline-lg text-on-canvas mb-8">Explore More</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <button
            type="button"
            onClick={() => onNavigate('speak-booth')}
            className="group flex flex-col gap-4 h-full text-left cursor-pointer"
          >
            <div className="overflow-hidden rounded-2xl border border-outline-subtle aspect-[3/4] w-full transition-transform duration-350 ease-out group-hover:-translate-y-1">
              <EditorialPanel
                variant="purple"
                icon="mic"
                eyebrow="Weekly Stage"
                headline="Speak Booth"
                subline="Conquer Stage Fear"
                className="w-full h-full"
              />
            </div>
            <h3 className="font-title text-title-md text-on-canvas group-hover:text-electric-purple-hover transition-colors">
              Speak Booth — Conquer Stage Fear
            </h3>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('streak-arena')}
            className="group flex flex-col gap-4 h-full text-left cursor-pointer"
          >
            <div className="overflow-hidden rounded-2xl border border-outline-subtle aspect-[3/4] w-full transition-transform duration-350 ease-out group-hover:-translate-y-1">
              <EditorialPanel
                variant="amber"
                icon="flame"
                eyebrow="21-Day Rhythm"
                headline="Streak Arena"
                subline="Daily Leadership Challenges"
                className="w-full h-full"
              />
            </div>
            <h3 className="font-title text-title-md text-on-canvas group-hover:text-electric-purple-hover transition-colors">
              Streak Arena — Daily Leadership Challenges
            </h3>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('startup-launch')}
            className="group flex flex-col gap-4 h-full text-left cursor-pointer"
          >
            <div className="overflow-hidden rounded-2xl border border-outline-subtle aspect-[3/4] w-full transition-transform duration-350 ease-out group-hover:-translate-y-1">
              <EditorialPanel
                variant="indigo"
                icon="trending"
                eyebrow="Zero-Equity Track"
                headline="Live Projects"
                subline="Ship With Real Teams"
                className="w-full h-full"
              />
            </div>
            <h3 className="font-title text-title-md text-on-canvas group-hover:text-electric-purple-hover transition-colors">
              Live Projects — Ship With Real Teams
            </h3>
          </button>
        </div>
      </section>
    </main>
  );
};

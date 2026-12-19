import React, { useState, useEffect } from 'react';
import { Globe, Users, Handshake, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import { POSTER_ASSETS } from '../data/ecosystemData';

const STAGES = ['Idea', 'MVP', 'Early Traction', 'Scaling'] as const;
type VentureStage = (typeof STAGES)[number];

interface SubmittedPitch {
  id: string;
  startupName: string;
  founderName: string;
  campusOrg: string;
  stage: VentureStage;
  deckLink: string;
  oneLinePitch: string;
  targetCohort: string;
  founderEmail: string;
  submittedAt: string;
}

export const StartupLaunchPage: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [startupName, setStartupName] = useState('');
  const [founderName, setFounderName] = useState('');
  const [campusOrg, setCampusOrg] = useState('');
  const [stage, setStage] = useState<VentureStage>('Idea');
  const [deckLink, setDeckLink] = useState('');
  const [oneLinePitch, setOneLinePitch] = useState('');
  const [targetCohort, setTargetCohort] = useState('All 45+ Campus Circles');
  const [testingGoal, setTestingGoal] = useState('Early Beta Testers & Feedback');
  const [founderEmail, setFounderEmail] = useState('');
  const [submittedPitch, setSubmittedPitch] = useState<SubmittedPitch | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('interactup_latest_pitch');
      if (saved) {
        setSubmittedPitch(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  const stepLabels: Record<1 | 2 | 3, string> = {
    1: 'Step 1 of 3: Venture Details',
    2: 'Step 2 of 3: Campus Testing Plan',
    3: 'Step 3 of 3: Founder Contact & Review',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!startupName.trim() || !founderName.trim() || !campusOrg.trim() || !oneLinePitch.trim()) {
      setFormError('Please fill in your startup name, founder name, campus, and one-line pitch.');
      setStep(1);
      return;
    }

    const record: SubmittedPitch = {
      id: `pitch-${Date.now()}`,
      startupName: startupName.trim(),
      founderName: founderName.trim(),
      campusOrg: campusOrg.trim(),
      stage,
      deckLink: deckLink.trim(),
      oneLinePitch: oneLinePitch.trim(),
      targetCohort,
      founderEmail: founderEmail.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem('interactup_latest_pitch', JSON.stringify(record));
    } catch {
      // ignore
    }
    setSubmittedPitch(record);
  };

  const handleReset = () => {
    setSubmittedPitch(null);
    setStep(1);
    setStartupName('');
    setFounderName('');
    setCampusOrg('');
    setStage('Idea');
    setDeckLink('');
    setOneLinePitch('');
    setFounderEmail('');
    setFormError(null);
    try {
      localStorage.removeItem('interactup_latest_pitch');
    } catch {
      // ignore
    }
  };

  return (
    <main id="top">
      {/* Split-Screen Editorial Layout (40% Left / 60% Right) */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-8 items-start">
          {/* Left Side (40%): Editorial Pitch-Black Storytelling Column */}
          <div className="flex flex-col gap-8 lg:pt-6">
            <div className="flex flex-col gap-4">
              <span className="font-label text-label-sm uppercase text-electric-purple">
                InteractUp Startup Lab
              </span>
              <h1 className="font-display text-display-hero text-on-canvas text-balance">
                Pitch. Test. Scale Globally.
              </h1>
              <p className="font-body text-body-lg text-muted-gray text-pretty">
                InteractUp&apos;s Startup Lab is India&apos;s zero-equity global testing ground. Ship your MVP directly to 45+ campus circles, gather real user feedback, and pitch to active angel operators.
              </p>
            </div>

            {/* 3 Clean Metric Callouts */}
            <div className="flex flex-col gap-6 pt-4 border-t border-outline-subtle">
              <div className="flex items-start gap-4">
                <Globe className="w-6 h-6 text-warm-solar-orange shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-title text-title-md text-on-canvas">
                    Global Pitching Summits
                  </h2>
                  <p className="font-body text-body-md text-muted-gray">
                    Monthly virtual &amp; city demo days across India, London, and Singapore.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Users className="w-6 h-6 text-electric-purple shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-title text-title-md text-on-canvas tabular-nums">
                    6,000+ Early Testers
                  </h2>
                  <p className="font-body text-body-md text-muted-gray">
                    Instant beta distribution across engaged students and young professionals.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Handshake className="w-6 h-6 text-on-canvas shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-title text-title-md text-on-canvas">
                    Founder &amp; Investor Network
                  </h2>
                  <p className="font-body text-body-md text-muted-gray">
                    Direct 1:1 office hours with operators, co-founders, and early-stage scouts.
                  </p>
                </div>
              </div>
            </div>

            {/* Past Session Poster Highlight */}
            <div className="rounded-2xl bg-surface-elevated border border-outline-subtle overflow-hidden">
              <div className="w-full h-[260px] bg-black border-b border-outline-subtle p-2 flex items-center justify-center">
                <EditorialImage
                  src={POSTER_ASSETS.startupScaleup}
                  alt="Startup to Scaleup session poster with Satya Mehta"
                  fallbackLabel="Startup to Scaleup — Satya Mehta"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <div className="p-4 flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-electric-purple">
                  Featured Founder Session
                </span>
                <p className="font-title text-title-md text-on-canvas">
                  Startup to Scaleup — Satya Mehta
                </p>
                <p className="font-body text-body-md text-muted-gray">
                  Co-founder of MealPe &amp; RoomPe · GD Round &amp; Surprise StressBattle.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side (60%): Multi-Step Onboarding Form Container */}
          <div
            id="pitch-form"
            className="rounded-3xl bg-surface-elevated border border-outline-subtle p-8 md:p-16"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8 pb-6 border-b border-outline-subtle">
              <span className="font-label text-label-sm uppercase text-electric-purple">
                {stepLabels[step]}
              </span>
              <div className="flex items-center gap-1.5" role="group" aria-label="Application steps">
                {([1, 2, 3] as const).map((stepNum) => (
                  <button
                    key={stepNum}
                    type="button"
                    onClick={() => setStep(stepNum)}
                    aria-label={`Go to step ${stepNum}`}
                    className={`w-8 h-1.5 rounded-full transition-colors duration-180 cursor-pointer ${
                      step >= stepNum ? 'bg-electric-purple' : 'bg-outline-subtle'
                    }`}
                  />
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {step === 1 && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="startup-name"
                        className="font-label text-label-md text-on-surface-elevated"
                      >
                        Startup / Idea Name
                      </label>
                      <input
                        id="startup-name"
                        type="text"
                        required
                        value={startupName}
                        onChange={(e) => setStartupName(e.target.value)}
                        placeholder="e.g., PulseCircle"
                        className="w-full bg-canvas text-on-canvas placeholder:text-muted-gray font-body text-body-md px-4 py-2.5 rounded-xl border border-outline-subtle focus:border-electric-purple focus:ring-0 focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="founder-name"
                        className="font-label text-label-md text-on-surface-elevated"
                      >
                        Founder Name
                      </label>
                      <input
                        id="founder-name"
                        type="text"
                        required
                        value={founderName}
                        onChange={(e) => setFounderName(e.target.value)}
                        placeholder="e.g., Aarav Sharma"
                        className="w-full bg-canvas text-on-canvas placeholder:text-muted-gray font-body text-body-md px-4 py-2.5 rounded-xl border border-outline-subtle focus:border-electric-purple focus:ring-0 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="campus-org"
                      className="font-label text-label-md text-on-surface-elevated"
                    >
                      Campus / Organization
                    </label>
                    <input
                      id="campus-org"
                      type="text"
                      required
                      value={campusOrg}
                      onChange={(e) => setCampusOrg(e.target.value)}
                      placeholder="e.g., IIT Delhi / Independent Builder"
                      className="w-full bg-canvas text-on-canvas placeholder:text-muted-gray font-body text-body-md px-4 py-2.5 rounded-xl border border-outline-subtle focus:border-electric-purple focus:ring-0 focus:outline-none"
                    />
                  </div>

                  {/* Stage Selector Buttons */}
                  <div className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-on-surface-elevated">
                      Current Stage
                    </span>
                    <div role="group" aria-label="Select venture stage" className="flex flex-wrap items-center gap-2">
                      {STAGES.map((option) => {
                        const isActive = stage === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setStage(option)}
                            className={`font-label text-label-md px-4 py-2 rounded-full transition-colors duration-180 cursor-pointer whitespace-nowrap ${
                              isActive
                                ? 'bg-electric-purple text-on-electric-purple'
                                : 'bg-canvas text-muted-gray hover:text-on-canvas border border-outline-subtle'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="deck-link"
                      className="font-label text-label-md text-on-surface-elevated"
                    >
                      Pitch Deck Link
                    </label>
                    <input
                      id="deck-link"
                      type="url"
                      value={deckLink}
                      onChange={(e) => setDeckLink(e.target.value)}
                      placeholder="https://docsend.com/view/..."
                      className="w-full bg-canvas text-on-canvas placeholder:text-muted-gray font-body text-body-md px-4 py-2.5 rounded-xl border border-outline-subtle focus:border-electric-purple focus:ring-0 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="one-line-pitch"
                      className="font-label text-label-md text-on-surface-elevated"
                    >
                      One-Line Pitch
                    </label>
                    <textarea
                      id="one-line-pitch"
                      rows={3}
                      required
                      value={oneLinePitch}
                      onChange={(e) => setOneLinePitch(e.target.value)}
                      placeholder="Describe the problem you solve and who it is for in one crisp sentence..."
                      className="w-full bg-canvas text-on-canvas placeholder:text-muted-gray font-body text-body-md px-4 py-2.5 rounded-xl border border-outline-subtle focus:border-electric-purple focus:ring-0 focus:outline-none"
                    />
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="target-cohort"
                      className="font-label text-label-md text-on-surface-elevated"
                    >
                      Target Testing Cohort
                    </label>
                    <select
                      id="target-cohort"
                      value={targetCohort}
                      onChange={(e) => setTargetCohort(e.target.value)}
                      className="w-full bg-canvas text-on-canvas font-body text-body-md px-4 py-2.5 rounded-xl border border-outline-subtle focus:border-electric-purple focus:outline-none"
                    >
                      <option value="All 45+ Campus Circles">All 45+ Campus Circles</option>
                      <option value="Engineering Campuses (IIT / NIT / BITS)">
                        Engineering Campuses (IIT / NIT / BITS)
                      </option>
                      <option value="B-School & Strategy Circles">
                        B-School &amp; Strategy Circles
                      </option>
                      <option value="Global Diaspora (London & Singapore)">
                        Global Diaspora (London &amp; Singapore)
                      </option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="testing-goal"
                      className="font-label text-label-md text-on-surface-elevated"
                    >
                      Primary Lab Goal
                    </label>
                    <select
                      id="testing-goal"
                      value={testingGoal}
                      onChange={(e) => setTestingGoal(e.target.value)}
                      className="w-full bg-canvas text-on-canvas font-body text-body-md px-4 py-2.5 rounded-xl border border-outline-subtle focus:border-electric-purple focus:outline-none"
                    >
                      <option value="Early Beta Testers & Feedback">
                        Early Beta Testers &amp; Feedback
                      </option>
                      <option value="Campus Ambassador Launch">Campus Ambassador Launch</option>
                      <option value="Demo Day Investor Pitch">Demo Day Investor Pitch</option>
                    </select>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="founder-email"
                      className="font-label text-label-md text-on-surface-elevated"
                    >
                      Founder Email or WhatsApp
                    </label>
                    <input
                      id="founder-email"
                      type="text"
                      value={founderEmail}
                      onChange={(e) => setFounderEmail(e.target.value)}
                      placeholder="aarav@pulsecircle.in or +91 98XXX XXXXX"
                      className="w-full bg-canvas text-on-canvas placeholder:text-muted-gray font-body text-body-md px-4 py-2.5 rounded-xl border border-outline-subtle focus:border-electric-purple focus:outline-none"
                    />
                  </div>

                  <div className="p-5 rounded-2xl bg-canvas border border-outline-subtle flex flex-col gap-2">
                    <span className="font-label text-label-sm uppercase text-muted-gray">
                      Application Summary
                    </span>
                    <p className="font-title text-title-md text-on-canvas">
                      {startupName || 'Untitled Venture'} · {stage}
                    </p>
                    <p className="font-body text-body-md text-muted-gray">
                      {founderName || 'Founder'} — {campusOrg || 'Campus TBD'}
                    </p>
                    <p className="font-body text-body-md text-on-canvas/85">
                      {oneLinePitch || 'No pitch summary entered yet.'}
                    </p>
                  </div>
                </>
              )}

              {formError && (
                <p className="font-body text-body-md text-warm-solar-orange">{formError}</p>
              )}

              <div className="pt-2 flex flex-col gap-4">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-warm-solar-orange hover:bg-warm-solar-orange-hover text-on-warm-solar-orange font-label text-label-md px-8 py-4 rounded-full transition-colors duration-180 cursor-pointer whitespace-nowrap"
                >
                  <span>Submit Pitch Application</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="flex items-center justify-between gap-4">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
                      className="inline-flex items-center gap-1.5 font-label text-label-md text-muted-gray hover:text-on-canvas transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      <span>Previous Step</span>
                    </button>
                  ) : (
                    <span />
                  )}

                  {step < 3 && (
                    <button
                      type="button"
                      onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
                      className="inline-flex items-center gap-1.5 font-label text-label-md text-electric-purple hover:text-electric-purple-hover transition-colors cursor-pointer"
                    >
                      <span>{step === 1 ? 'Customize Testing Plan' : 'Review & Contact'}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {submittedPitch && (
                  <div className="p-4 rounded-2xl bg-canvas border border-electric-purple/50 flex flex-col gap-2 text-center">
                    <div className="flex items-center justify-center gap-2 text-electric-purple">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                      <span className="font-label text-label-md">
                        {submittedPitch.startupName} Submitted
                      </span>
                    </div>
                    <p className="font-body text-body-md text-electric-purple">
                      Application received for Startup Lab Review. Our summit team will reach out within 48 hours.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="font-label text-label-sm uppercase text-muted-gray hover:text-on-canvas underline cursor-pointer mt-1"
                    >
                      Submit another venture
                    </button>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

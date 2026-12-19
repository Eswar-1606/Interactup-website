import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Shuffle,
  ArrowRight,
  Mic,
  Users,
  Calendar,
} from 'lucide-react';
import {
  SPEAK_BOOTH_TOPICS,
  SPEAK_BOOTH_FORMATS,
  SPEAK_BOOTH_COHORTS,
  SpeakMode,
} from '../data/ecosystemData';
import { EditorialPanel } from '../components/EditorialPanel';
import { EditorialImage } from '../components/EditorialImage';
import { IMAGES } from '../data/interactupData';

interface SpeakBoothPageProps {
  onOpenJoinCircle: (defaultInterest?: string) => void;
}

const MODES: SpeakMode[] = ['Extempore', 'Debate Rebuttal', 'Pitch Drill'];
const DURATIONS = [60, 90, 120] as const;

export const SpeakBoothPage: React.FC<SpeakBoothPageProps> = ({ onOpenJoinCircle }) => {
  const [mode, setMode] = useState<SpeakMode>('Extempore');
  const [duration, setDuration] = useState<number>(90);
  const [timeLeft, setTimeLeft] = useState<number>(90);
  const [running, setRunning] = useState<boolean>(false);
  const [promptIdx, setPromptIdx] = useState<number>(0);

  const modePrompts = useMemo(
    () => SPEAK_BOOTH_TOPICS.filter((item) => item.mode === mode),
    [mode]
  );

  const activePrompt = modePrompts[promptIdx % modePrompts.length];

  useEffect(() => {
    if (!running) return;
    if (timeLeft <= 0) {
      setRunning(false);
      return;
    }
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, timeLeft]);

  const handleSelectMode = (nextMode: SpeakMode) => {
    setMode(nextMode);
    setPromptIdx(0);
    setRunning(false);
    setTimeLeft(duration);
  };

  const handleSelectDuration = (secs: number) => {
    setDuration(secs);
    setTimeLeft(secs);
    setRunning(false);
  };

  const handleShuffle = useCallback(() => {
    setPromptIdx((prev) => (prev + 1) % modePrompts.length);
    setRunning(false);
    setTimeLeft(duration);
  }, [modePrompts.length, duration]);

  const handleReset = () => {
    setRunning(false);
    setTimeLeft(duration);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const progress = Math.max(0, Math.min(100, ((duration - timeLeft) / duration) * 100));

  return (
    <main id="top">
      {/* Editorial Hero */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-8 lg:gap-12 items-center">
          <div className="flex flex-col gap-5">
            <span className="font-label text-label-sm uppercase text-electric-purple">
              Speak Booth · Public Speaking &amp; Fluency
            </span>
            <h1 className="font-display text-display-hero text-on-canvas text-balance">
              Conquer stage fear. Own the room.
            </h1>
            <p className="font-body text-body-lg text-muted-gray text-pretty max-w-2xl">
              Weekly small-group fluency rooms, impromptu speaking drills, and supportive peer critique across 45+ campuses—100% free and welcoming for first-timers.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenJoinCircle('Speak Booth Circle')}
                className="inline-flex items-center justify-center gap-2 bg-warm-solar-orange hover:bg-warm-solar-orange-hover text-black font-label text-label-md font-semibold px-7 py-3.5 rounded-full transition-colors cursor-pointer"
              >
                <span>Join Official WhatsApp</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="#practice-timer"
                className="inline-flex items-center justify-center gap-2 bg-[#0B0B0E] hover:bg-white/10 text-white border border-white/15 font-label text-label-md px-7 py-3.5 rounded-full transition-colors"
              >
                Try Impromptu Timer
              </a>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden bg-black border border-white/10 aspect-[4/3] lg:aspect-[3/4] max-h-[420px] w-full">
            <EditorialImage
              src={IMAGES.programSpeakBooth}
              alt="Young speaker smiling into a studio condenser microphone inside an intimate Speak Booth circle"
              loading="eager"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Interactive Practice Tool: Impromptu Topic Generator & Live Speaking Timer */}
      <section id="practice-timer" className="max-w-7xl mx-auto px-5 md:px-12 py-12">
        <div className="rounded-[28px] bg-[#0B0B0E] border border-white/10 p-6 md:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <h2 className="font-headline text-headline-md text-white">
                Impromptu Topic Generator &amp; Live Timer
              </h2>
              <p className="font-body text-body-md text-muted-gray mt-1">
                Pick a speaking mode, shuffle a prompt, and run a timed delivery rep.
              </p>
            </div>

            {/* Mode selector */}
            <div role="group" aria-label="Speaking mode" className="flex flex-wrap items-center gap-2">
              {MODES.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => handleSelectMode(m)}
                  className={`font-label text-label-md px-4 py-2 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                    mode === m
                      ? 'bg-electric-purple text-black font-semibold'
                      : 'bg-black text-muted-gray hover:text-white border border-white/15'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8 pt-8 items-stretch">
            {/* Prompt Panel */}
            <div className="rounded-[18px] bg-black border border-white/10 p-6 md:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between gap-3">
                <span className="font-label text-label-sm uppercase text-electric-purple">
                  {activePrompt.mode} Prompt
                </span>
                <button
                  type="button"
                  onClick={handleShuffle}
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-white/85 hover:text-electric-purple transition-colors cursor-pointer"
                >
                  <Shuffle className="w-4 h-4" aria-hidden="true" />
                  <span>Shuffle Prompt</span>
                </button>
              </div>

              <div>
                <h3 className="font-display text-headline-lg text-white text-balance leading-tight">
                  &ldquo;{activePrompt.prompt}&rdquo;
                </h3>
                <p className="font-body text-body-md text-muted-gray mt-4">
                  Coach cue: {activePrompt.hint}
                </p>
              </div>

              <div className="flex items-center gap-2 text-muted-gray font-label text-label-sm">
                <Mic className="w-4 h-4 text-electric-purple shrink-0" aria-hidden="true" />
                <span>Speak aloud without notes until the timer finishes.</span>
              </div>
            </div>

            {/* Timer Controls */}
            <div className="rounded-[18px] bg-black border border-white/10 p-6 md:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm uppercase text-muted-gray">
                  Duration
                </span>
                <div className="flex items-center gap-1.5">
                  {DURATIONS.map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => handleSelectDuration(sec)}
                      className={`font-label text-label-sm px-3 py-1 rounded-full tabular-nums transition-colors cursor-pointer ${
                        duration === sec
                          ? 'bg-white text-black font-semibold'
                          : 'bg-[#0B0B0E] text-muted-gray border border-white/15 hover:text-white'
                      }`}
                    >
                      {sec}s
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-center py-2">
                <p
                  className={`font-mono text-6xl md:text-7xl font-bold tabular-nums tracking-tight ${
                    timeLeft === 0 ? 'text-warm-solar-orange' : 'text-white'
                  }`}
                  aria-live="polite"
                >
                  {formattedTime}
                </p>
                <p className="font-label text-label-sm uppercase text-muted-gray mt-2">
                  {timeLeft === 0
                    ? 'Time complete — reflect & shuffle'
                    : running
                      ? 'Speaking live'
                      : 'Ready when you are'}
                </p>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mt-5">
                  <div
                    className="h-full bg-electric-purple transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (timeLeft === 0) setTimeLeft(duration);
                    setRunning((prev) => !prev);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-electric-purple hover:bg-electric-purple-hover text-black font-label text-label-md font-semibold px-5 py-3 rounded-full transition-colors cursor-pointer"
                >
                  {running ? (
                    <>
                      <Pause className="w-4 h-4" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" aria-hidden="true" />
                      <span>{timeLeft === 0 ? 'Restart' : 'Start Timer'}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset timer"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#0B0B0E] border border-white/15 text-muted-gray hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Session Formats */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 py-16">
        <div className="mb-10">
          <h2 className="font-headline text-headline-lg text-white">Session Formats</h2>
          <p className="font-body text-body-lg text-muted-gray mt-2">
            Pick the room that matches your current comfort level.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {SPEAK_BOOTH_FORMATS.map((fmt) => (
            <article
              key={fmt.id}
              className="rounded-2xl bg-[#0B0B0E] border border-white/10 overflow-hidden flex flex-col h-full"
            >
              {fmt.image ? (
                <div className="w-full h-[280px] bg-black border-b border-white/10 p-2 flex items-center justify-center">
                  <EditorialImage
                    src={fmt.image}
                    alt={fmt.title}
                    fallbackLabel={fmt.title}
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div>
              ) : (
                <EditorialPanel
                  variant={fmt.variant}
                  icon={fmt.icon}
                  eyebrow={fmt.groupSize}
                  headline={fmt.title}
                  subline={fmt.cadence}
                  className="aspect-[16/9]"
                />
              )}
              <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                <div className="flex flex-col gap-2">
                  {fmt.image && (
                    <>
                      <div className="flex flex-wrap items-center gap-2 font-label text-label-sm">
                        <span className="uppercase text-electric-purple">{fmt.groupSize}</span>
                        <span className="text-muted-gray" aria-hidden="true">·</span>
                        <span className="text-muted-gray">{fmt.cadence}</span>
                      </div>
                      <h3 className="font-title text-title-md text-white leading-snug">
                        {fmt.title}
                      </h3>
                    </>
                  )}
                  <p className="font-body text-body-md text-muted-gray leading-relaxed">
                    {fmt.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenJoinCircle(fmt.title)}
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-white hover:text-electric-purple transition-colors cursor-pointer mt-auto"
                >
                  <span>Reserve Free Seat</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Upcoming Cohorts */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 py-16 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-headline text-headline-lg text-white">Upcoming Sessions</h2>
            <p className="font-body text-body-md text-muted-gray mt-1">
              Sample schedule preview — join Official WhatsApp for live campus booth links.
            </p>
          </div>
          <span className="font-label text-label-sm uppercase text-muted-gray">
            Sample Preview
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SPEAK_BOOTH_COHORTS.map((cohort) => (
            <div
              key={cohort.id}
              className="rounded-2xl bg-[#0B0B0E] border border-white/10 p-6 flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 text-label-sm">
                  <span className="uppercase text-warm-solar-orange font-label">
                    {cohort.level}
                  </span>
                  <span className="text-muted-gray font-label">{cohort.seats}</span>
                </div>
                <h3 className="font-title text-title-md text-white">{cohort.title}</h3>
                <div className="flex flex-col gap-1.5 font-body text-body-md text-muted-gray">
                  <span className="inline-flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-electric-purple shrink-0" aria-hidden="true" />
                    {cohort.schedule}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Users className="w-4 h-4 text-electric-purple shrink-0" aria-hidden="true" />
                    {cohort.mode}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenJoinCircle(`Speak Booth: ${cohort.title}`)}
                className="w-full inline-flex items-center justify-center gap-2 bg-black hover:bg-white/10 text-white border border-white/15 font-label text-label-md px-5 py-2.5 rounded-full transition-colors cursor-pointer"
              >
                Register Free
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

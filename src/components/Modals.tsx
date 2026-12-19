import React, { useState, useEffect } from 'react';
import { X, ArrowRight, CheckCircle2, Calendar, MapPin, Users, Megaphone } from 'lucide-react';
import {
  ChapterItem,
  PROGRAMS,
  PageRoute,
} from '../data/interactupData';
import { GALLERY_RECORDS } from '../data/ecosystemData';
import { EditorialImage } from './EditorialImage';
import { EditorialPanel, PanelVariant } from './EditorialPanel';
import { FooterModalType } from './Footer';

export interface ModalShellProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
}

/**
 * Concentric rounded modal shell:
 * Outer container rounded-[28px] overflow-hidden so the slim dark inner
 * scrollbar never clips the rounded corners.
 */
export const ModalShell: React.FC<ModalShellProps> = ({
  title,
  onClose,
  children,
  maxWidthClass = 'max-w-lg',
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`w-full ${maxWidthClass} rounded-[28px] overflow-hidden bg-[#0B0B0E] border border-white/15 shadow-2xl max-h-[90vh] flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 md:px-8 pt-6 pb-4 border-b border-white/10 shrink-0">
          <h2 className="font-headline text-headline-md text-white text-balance">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black border border-white/15 text-muted-gray hover:text-white transition-colors duration-180 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto custom-scrollbar px-6 md:px-8 py-6">
          {children}
        </div>
      </div>
    </div>
  );
};

/* 1. Join Circle / Official WhatsApp Modal */
interface JoinCircleModalProps {
  defaultInterest?: string;
  onClose: () => void;
  onNavigate?: (route: PageRoute) => void;
}

export const JoinCircleModal: React.FC<JoinCircleModalProps> = ({
  defaultInterest = 'Official WhatsApp Community',
  onClose,
  onNavigate,
}) => {
  const [name, setName] = useState('');
  const [campus, setCampus] = useState('');
  const [phone, setPhone] = useState('');
  const [track, setTrack] = useState(defaultInterest);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !campus.trim() || !phone.trim()) return;
    try {
      const existing = JSON.parse(localStorage.getItem('interactup_circles') || '[]');
      existing.push({
        name: name.trim(),
        campus: campus.trim(),
        phone: phone.trim(),
        track,
        joinedAt: new Date().toISOString(),
      });
      localStorage.setItem('interactup_circles', JSON.stringify(existing));
    } catch {
      // ignore storage errors
    }
    setSubmitted(true);
  };

  return (
    <ModalShell title="Join Your InteractUp Circle" onClose={onClose}>
      {submitted ? (
        <div className="flex flex-col items-center text-center gap-4 py-4">
          <CheckCircle2 className="w-12 h-12 text-electric-purple" />
          <h3 className="font-title text-title-md text-white">
            Welcome to the Circle, {name}
          </h3>
          <p className="font-body text-body-md text-muted-gray">
            Your invite link for <span className="text-white">{track}</span> ({campus}) is ready. Our campus coordinator will add you to the next live session roster.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-2 inline-flex items-center justify-center bg-warm-solar-orange hover:bg-warm-solar-orange-hover text-black font-label text-label-md px-6 py-3 rounded-full transition-colors duration-180 cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <p className="font-body text-body-md text-muted-gray">
            100% free access to weekly Speak Booth rooms, live announcements, and local campus meets.
          </p>

          {onNavigate && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('announcements');
              }}
              className="flex items-center justify-between gap-3 px-4 py-3 rounded-[18px] bg-black border border-white/10 hover:border-electric-purple/50 transition-colors cursor-pointer text-left"
            >
              <span className="inline-flex items-center gap-2 font-label text-label-md text-white">
                <Megaphone className="w-4 h-4 text-electric-purple" aria-hidden="true" />
                Browse Latest Announcements
              </span>
              <ArrowRight className="w-4 h-4 text-muted-gray shrink-0" aria-hidden="true" />
            </button>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="join-name" className="font-label text-label-md text-white">
              Full Name
            </label>
            <input
              id="join-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Ananya Verma"
              className="w-full bg-black text-white placeholder:text-muted-gray font-body text-body-md px-4 py-2.5 rounded-xl border border-white/15 focus:border-electric-purple focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="join-campus" className="font-label text-label-md text-white">
              Campus or City
            </label>
            <input
              id="join-campus"
              type="text"
              required
              value={campus}
              onChange={(e) => setCampus(e.target.value)}
              placeholder="e.g., IIT Delhi / Bengaluru"
              className="w-full bg-black text-white placeholder:text-muted-gray font-body text-body-md px-4 py-2.5 rounded-xl border border-white/15 focus:border-electric-purple focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="join-phone" className="font-label text-label-md text-white">
              WhatsApp Number or Email
            </label>
            <input
              id="join-phone"
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXX XXXXX or name@college.edu"
              className="w-full bg-black text-white placeholder:text-muted-gray font-body text-body-md px-4 py-2.5 rounded-xl border border-white/15 focus:border-electric-purple focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="join-track" className="font-label text-label-md text-white">
              Circle Focus
            </label>
            <select
              id="join-track"
              value={track}
              onChange={(e) => setTrack(e.target.value)}
              className="w-full bg-black text-white font-body text-body-md px-4 py-2.5 rounded-xl border border-white/15 focus:border-electric-purple focus:outline-none"
            >
              <option value="Official WhatsApp Community">Official WhatsApp Community</option>
              <option value="Speak Booth Circle">Speak Booth Circle</option>
              <option value="Streak Arena Daily Challenges">Streak Arena Daily Challenges</option>
              <option value="Immersion Cohorts">Immersion Cohorts</option>
              <option value="Be a Co-Founder Competition">Be a Co-Founder Competition</option>
              <option value="Startup Lab Founders">Startup Lab Founders</option>
              <option value="Core Committee Volunteer">Core Committee Volunteer</option>
              <option value="Brand & Institutional Partnership">Brand & Institutional Partnership</option>
            </select>
          </div>

          <button
            type="submit"
            className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-warm-solar-orange hover:bg-warm-solar-orange-hover text-black font-label text-label-md font-semibold px-6 py-3 rounded-full transition-colors duration-180 cursor-pointer"
          >
            <span>Request Circle Invite</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      )}
    </ModalShell>
  );
};

/* 2. Program Detail Modal (quick preview linking to full dedicated page) */
interface ProgramModalProps {
  programId: string;
  onClose: () => void;
  onJoinCircle: (track: string) => void;
  onNavigate: (route: PageRoute) => void;
}

export const ProgramModal: React.FC<ProgramModalProps> = ({
  programId,
  onClose,
  onJoinCircle,
  onNavigate,
}) => {
  const program = PROGRAMS.find((p) => p.id === programId);
  if (!program) return null;

  const fullRoute: PageRoute =
    program.id === 'speak-booth'
      ? 'speak-booth'
      : program.id === 'streak-arena'
        ? 'streak-arena'
        : program.targetRoute || 'competitions';

  return (
    <ModalShell title={program.title} onClose={onClose} maxWidthClass="max-w-xl">
      <div className="flex flex-col gap-5">
        <div className="rounded-[18px] overflow-hidden bg-black aspect-[16/9]">
          <EditorialImage
            src={program.image}
            alt={program.alt}
            className="w-full h-full object-cover"
          />
        </div>
        <p className="font-body text-body-lg text-white/90">{program.description}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-[18px] bg-black border border-white/10">
          <div>
            <span className="font-label text-label-sm uppercase text-muted-gray block mb-1">
              Schedule
            </span>
            <span className="font-label text-label-md text-white">{program.cadence}</span>
          </div>
          <div>
            <span className="font-label text-label-sm uppercase text-muted-gray block mb-1">
              Format
            </span>
            <span className="font-label text-label-md text-white">{program.format}</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate(fullRoute);
            }}
            className="inline-flex items-center justify-center gap-2 bg-electric-purple hover:bg-electric-purple-hover text-black font-label text-label-md font-semibold px-6 py-3 rounded-full transition-colors duration-180 cursor-pointer"
          >
            <span>Open Full Experience</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onJoinCircle(program.shortName);
            }}
            className="inline-flex items-center justify-center bg-black hover:bg-white/10 text-white border border-white/15 font-label text-label-md px-6 py-3 rounded-full transition-colors duration-180 cursor-pointer"
          >
            Reserve Free Seat
          </button>
        </div>
      </div>
    </ModalShell>
  );
};

/* 3. Chapter Detail Modal */
interface ChapterModalProps {
  chapter: ChapterItem;
  onClose: () => void;
  onJoinChapter: (chapterName: string) => void;
}

export const ChapterModal: React.FC<ChapterModalProps> = ({
  chapter,
  onClose,
  onJoinChapter,
}) => {
  const variantMap: Record<ChapterItem['region'], PanelVariant> = {
    east: 'purple',
    north: 'indigo',
    south: 'emerald',
    west: 'amber',
    global: 'rose',
  };

  return (
    <ModalShell title={chapter.name} onClose={onClose} maxWidthClass="max-w-xl">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <div className="rounded-[18px] overflow-hidden bg-black aspect-[16/10] border border-white/10">
            {chapter.image ? (
              <EditorialImage
                src={chapter.image}
                alt={chapter.alt}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <EditorialPanel
                variant={variantMap[chapter.region] ?? 'slate'}
                icon={chapter.region === 'global' ? 'globe' : 'compass'}
                eyebrow={`${chapter.regionLabel} Hub`}
                headline={chapter.name}
                subline={chapter.cityLabel}
                className="w-full h-full"
              />
            )}
          </div>
          {chapter.creditAuthor && chapter.creditLicense && chapter.sourceUrl && (
            <p className="text-[11px] text-muted-gray/75 px-1">
              Photo:{' '}
              <a
                href={chapter.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white transition-colors"
              >
                {chapter.creditAuthor}
              </a>{' '}
              ({chapter.creditLicense}) via Wikimedia Commons
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-label-md">
          <span className="inline-flex items-center gap-1.5 text-electric-purple-hover font-label tabular-nums">
            <Users className="w-4 h-4" aria-hidden="true" />
            {chapter.members}
          </span>
          <span className="inline-flex items-center gap-1.5 text-warm-solar-orange font-label">
            <Calendar className="w-4 h-4" aria-hidden="true" />
            {chapter.nextEvent}
          </span>
          <span className="inline-flex items-center gap-1.5 text-muted-gray font-body">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            {chapter.cityLabel}
          </span>
        </div>

        <p className="font-body text-body-md text-white/90">{chapter.summary}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-[18px] bg-black border border-white/10">
          <div>
            <span className="font-label text-label-sm uppercase text-muted-gray block mb-1">
              Chapter Lead
            </span>
            <p className="font-title text-title-md text-white">{chapter.leadName}</p>
            <p className="font-body text-body-md text-muted-gray">{chapter.leadRole}</p>
          </div>
          <div>
            <span className="font-label text-label-sm uppercase text-muted-gray block mb-1">
              Weekly Meetups
            </span>
            <p className="font-body text-body-md text-white">{chapter.meetingCadence}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onJoinChapter(chapter.name);
          }}
          className="w-full inline-flex items-center justify-center gap-2 bg-electric-purple hover:bg-electric-purple-hover text-black font-label text-label-md font-semibold px-6 py-3 rounded-full transition-colors duration-180 cursor-pointer"
        >
          <span>Join {chapter.name} Circle</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </ModalShell>
  );
};

/* 4. Event Gallery Quick Modal */
interface GalleryModalProps {
  onClose: () => void;
  onOpenFullPage?: () => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({ onClose, onOpenFullPage }) => {
  const previewRecords = GALLERY_RECORDS.slice(0, 4);
  const [activeIndex, setActiveIndex] = useState(0);
  const current = previewRecords[activeIndex];

  return (
    <ModalShell title="InteractUp Event Gallery" onClose={onClose} maxWidthClass="max-w-2xl">
      <div className="flex flex-col gap-4">
        <div className="rounded-[18px] overflow-hidden bg-black aspect-video p-2 flex items-center justify-center">
          <EditorialImage
            src={current.image}
            alt={current.title}
            className="w-full h-full object-contain"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-title text-title-md text-white">{current.title}</p>
          {onOpenFullPage && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenFullPage();
              }}
              className="inline-flex items-center gap-1.5 font-label text-label-md text-electric-purple hover:text-electric-purple-hover cursor-pointer"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="grid grid-cols-4 gap-3">
          {previewRecords.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded-xl overflow-hidden bg-black aspect-video border-2 transition-opacity cursor-pointer p-0.5 ${
                idx === activeIndex
                  ? 'border-electric-purple opacity-100'
                  : 'border-white/10 opacity-60 hover:opacity-100'
              }`}
            >
              <EditorialImage
                src={photo.image}
                alt={photo.title}
                className="w-full h-full object-contain"
              />
            </button>
          ))}
        </div>
      </div>
    </ModalShell>
  );
};

/* 5. Footer Info Modal (Contact / Privacy / Terms) */
interface InfoModalProps {
  type: FooterModalType;
  onClose: () => void;
  onOpenJoin: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ type, onClose, onOpenJoin }) => {
  const content: Record<FooterModalType, { title: string; body: string[] }> = {
    contact: {
      title: 'Get in Touch with InteractUp',
      body: [
        'Partner with our 45+ campus chapters, nominate a keynote speaker for Speak Booth, or sponsor an upcoming Be a Co-Founder challenge.',
        'Community Desk: hello@interactup.org · Campus Chapters: chapters@interactup.org',
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      body: [
        'InteractUp is a 100% free student and founder ecosystem. We never sell member profiles, pitch submissions, or contact details to third-party brokers.',
        'Information shared in chapter sign-ups or Startup Lab applications is used strictly to connect you with your chosen campus circle, mentors, and demo day organizers.',
      ],
    },
    terms: {
      title: 'Terms of Use',
      body: [
        'All InteractUp programs—including Speak Booth, Streak Arena, Active Competitions, and Startup Lab—are free to enter and zero-equity.',
        'Members agree to uphold constructive critique, intellectual property respect for fellow founders, and inclusive campus circle conduct.',
      ],
    },
  };

  const active = content[type];

  return (
    <ModalShell title={active.title} onClose={onClose}>
      <div className="flex flex-col gap-4">
        {active.body.map((paragraph, i) => (
          <p key={i} className="font-body text-body-md text-muted-gray leading-relaxed">
            {paragraph}
          </p>
        ))}
        <div className="pt-2 flex flex-wrap gap-3">
          {type === 'contact' && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenJoin();
              }}
              className="inline-flex items-center justify-center gap-2 bg-electric-purple hover:bg-electric-purple-hover text-black font-label text-label-md font-semibold px-5 py-2.5 rounded-full transition-colors duration-180 cursor-pointer"
            >
              <span>Join Official WhatsApp</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center bg-black hover:bg-white/10 text-white border border-white/15 font-label text-label-md px-5 py-2.5 rounded-full transition-colors duration-180 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </ModalShell>
  );
};

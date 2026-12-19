import { PanelIconName, PanelVariant } from '../components/EditorialPanel';
import immersionBattleNationsImg from '../assets/images/immersion_battle_nations_1797678933237.jpg';
import immersionConsultingUnlockedImg from '../assets/images/immersion_consulting_unlocked_1797678934631.jpg';
import immersionStartupScaleupImg from '../assets/images/immersion_startup_scaleup_1797678932768.jpg';
import immersionCvInterviewsImg from '../assets/images/immersion_cv_interviews_1797678935458.jpg';

// Verified InteractUp poster assets supplied by user in /public/assets/aistudio/
export const POSTER_ASSETS = {
  cvReview: '/assets/aistudio/cv_review_5af3c3ea.png',
  oratorsArena: '/assets/aistudio/orators_arena_03c297c6.png',
  hustleMarket: '/assets/aistudio/hustle_market_7194cb4d.png',
  speakingBattleIntense: '/assets/aistudio/speaking_battle_intense_d01ddee9.png',
  battleOfNations: '/assets/aistudio/speaking_battle_9bc345b8.png',
  inspireRajeev: '/assets/aistudio/inspire_rajeev_26e994b4.png',
  volvoTalk: '/assets/aistudio/volvo_talk_75987b87.png',
  inspireAgam: '/assets/aistudio/inspire_agam_c0d208ea.png',
  startupScaleup: '/assets/aistudio/startup_scaleup_c2562c8f.png',
};

// Placeholder sample data — replace remaining non-poster sample records with verified InteractUp records where indicated.

/* ──────────────────────────────────────────────────────────────────────────
 * 1. SPEAK BOOTH
 * ────────────────────────────────────────────────────────────────────────── */
export type SpeakMode = 'Extempore' | 'Debate Rebuttal' | 'Pitch Drill';

export interface SpeakPrompt {
  id: string;
  mode: SpeakMode;
  prompt: string;
  hint: string;
}

// Placeholder sample data — replace with verified InteractUp records
export const SPEAK_BOOTH_TOPICS: SpeakPrompt[] = [
  {
    id: 'sb-ext-1',
    mode: 'Extempore',
    prompt: 'Should university grades be replaced entirely by verified live projects?',
    hint: 'Frame one crisp thesis, one real-world campus example, and a closing takeaway.',
  },
  {
    id: 'sb-ext-2',
    mode: 'Extempore',
    prompt: 'The single hardest part about moving from student to leader is...',
    hint: 'Open with a concrete moment, contrast mindset before/after, and summarize.',
  },
  {
    id: 'sb-ext-3',
    mode: 'Extempore',
    prompt: 'Is silence the most underrated tool in public speaking?',
    hint: 'Use at least two deliberate 2-second pauses during your response.',
  },
  {
    id: 'sb-deb-1',
    mode: 'Debate Rebuttal',
    prompt: 'Counter: "AI tools make strong communication skills obsolete for graduates."',
    hint: 'Acknowledge what AI automates, then prove where human trust and persuasion win.',
  },
  {
    id: 'sb-deb-2',
    mode: 'Debate Rebuttal',
    prompt: 'Counter: "Only extroverts can thrive as startup founders or community leads."',
    hint: 'Reframe leadership around listening, clarity, and preparation over volume.',
  },
  {
    id: 'sb-deb-3',
    mode: 'Debate Rebuttal',
    prompt: 'Counter: "Remote-only communities build stronger bonds than campus circles."',
    hint: 'Distinguish reach from depth and cite shared physical rituals.',
  },
  {
    id: 'sb-pit-1',
    mode: 'Pitch Drill',
    prompt: 'Pitch a free student peer-mentorship network to a skeptical college dean.',
    hint: 'Lead with retention impact, zero budget ask, and a 30-day pilot plan.',
  },
  {
    id: 'sb-pit-2',
    mode: 'Pitch Drill',
    prompt: 'Explain your favorite app or product in 60 seconds without using buzzwords.',
    hint: 'Who uses it, what pain disappears, and why they tell a friend.',
  },
  {
    id: 'sb-pit-3',
    mode: 'Pitch Drill',
    prompt: 'Convince a first-year student with stage fright to attend one Speak Booth room.',
    hint: 'Emphasize small groups, zero judgement, and immediate confidence gains.',
  },
];

export interface SpeakFormatCard {
  id: string;
  title: string;
  cadence: string;
  groupSize: string;
  description: string;
  variant: PanelVariant;
  icon: PanelIconName;
  image?: string;
}

export const SPEAK_BOOTH_FORMATS: SpeakFormatCard[] = [
  {
    id: 'fmt-fluency',
    title: 'The Orator’s Arena: Battle of Minds',
    cadence: '28th September · 12 PM IST',
    groupSize: '10 Seats · Virtual Mode',
    description:
      'Public speaking challenges, critical thinking drills, extempore sparks, intense discussions, and a live case battle. Winner earns Certificate + LOA.',
    variant: 'purple',
    icon: 'mic',
    image: POSTER_ASSETS.oratorsArena,
  },
  {
    id: 'fmt-impromptu',
    title: 'The Intense Speaking Battle — Finale',
    cadence: 'National-Level Grand Finale',
    groupSize: '5 Signature Rounds',
    description:
      'High-stakes speaking rounds across Debate, Turncoat, JAM (Just-A-Minute), Mock Press, and Extempore—testing fluency, poise, and thinking on command.',
    variant: 'amber',
    icon: 'sparkles',
    image: POSTER_ASSETS.speakingBattleIntense,
  },
  {
    id: 'fmt-debate',
    title: 'Battle of Nations: Global Strategy',
    cadence: '10 Teams · 10 Nations',
    groupSize: 'Teams of 3 Builders',
    description:
      'A Mock UN × Debate Battle format where every team rotates as Chairperson, Defending Orator, and Rebuttal Speaker across Accusation, Defense, Crossfire, and Verdict.',
    variant: 'indigo',
    icon: 'users',
    image: POSTER_ASSETS.battleOfNations,
  },
];

export interface SpeakCohort {
  id: string;
  title: string;
  schedule: string;
  mode: string;
  seats: string;
  level: string;
}

// Placeholder sample data — replace with verified InteractUp records
export const SPEAK_BOOTH_COHORTS: SpeakCohort[] = [
  {
    id: 'coh-1',
    title: "The Orator's Arena: Battle of Minds",
    schedule: '28th September · 12:00 PM IST',
    mode: 'Virtual Mode',
    seats: 'Only 10 Seats · First Come',
    level: 'Beginner Friendly',
  },
  {
    id: 'coh-2',
    title: 'Shaping Leaders: Intense Battle',
    schedule: '14th September · 12:00–2:00 PM',
    mode: 'Impromptu, Chain Speaking & Scenarios',
    seats: 'Open · Free Entry',
    level: 'All Levels',
  },
  {
    id: 'coh-3',
    title: 'GD Round + Surprise StressBattle',
    schedule: '21st September · 12:00–2:00 PM',
    mode: 'Virtual (GMeet)',
    seats: 'Open to All',
    level: 'Intermediate',
  },
];

/* ──────────────────────────────────────────────────────────────────────────
 * 2. STREAK ARENA
 * ────────────────────────────────────────────────────────────────────────── */
export type StreakCategory =
  | 'All'
  | 'Speaking'
  | 'Debates'
  | 'Leadership'
  | 'Writing'
  | 'AI & Career';

export interface StreakChallenge {
  id: string;
  dayLabel: string;
  category: Exclude<StreakCategory, 'All'>;
  title: string;
  prompt: string;
  duration: string;
}

// Placeholder sample data — replace with verified InteractUp records
export const STREAK_CHALLENGES: StreakChallenge[] = [
  {
    id: 'str-1',
    dayLabel: 'Today · Day Rep',
    category: 'Speaking',
    title: 'The 60-Second Origin Story',
    prompt: 'Record a 1-minute voice note explaining why you care about your chosen field without reading from notes.',
    duration: '5 min',
  },
  {
    id: 'str-2',
    dayLabel: 'Weekly Challenge #01',
    category: 'Debates',
    title: 'Turncoat Stance Switch',
    prompt: 'Speak 45 seconds FOR a campus or tech opinion, then immediately switch and argue 45 seconds AGAINST it.',
    duration: '10 min',
  },
  {
    id: 'str-3',
    dayLabel: 'Weekly Challenge #02',
    category: 'Leadership',
    title: 'Delegate With Clarity',
    prompt: 'Write a 4-line brief assigning a mini-task with exact outcome, owner, deadline, and check-in point.',
    duration: '8 min',
  },
  {
    id: 'str-4',
    dayLabel: 'Weekly Challenge #03',
    category: 'Writing',
    title: 'Zero-Fluff Cold Email',
    prompt: 'Draft a 75-word outreach email to a mentor or founder asking one specific, thoughtful question.',
    duration: '10 min',
  },
  {
    id: 'str-5',
    dayLabel: 'Weekly Challenge #04',
    category: 'AI & Career',
    title: 'Prompt Critique Sprint',
    prompt: 'Turn a messy resume bullet into a quantified outcome statement using an AI draft, then edit it by hand.',
    duration: '12 min',
  },
  {
    id: 'str-6',
    dayLabel: 'Weekly Challenge #05',
    category: 'Speaking',
    title: 'JAM (Just-A-Minute) Drill',
    prompt: 'Deliver 60 uninterrupted seconds on a surprise topic with humour, clarity, and zero filler words.',
    duration: '6 min',
  },
];

export interface StreakBadge {
  id: string;
  title: string;
  threshold: number;
  subtitle: string;
}

export const STREAK_BADGES: StreakBadge[] = [
  { id: 'b-3', title: '3-Day Spark', threshold: 3, subtitle: 'First momentum unlocked' },
  { id: 'b-7', title: '7-Day Momentum', threshold: 7, subtitle: 'One full week of reps' },
  { id: 'b-14', title: '14-Day Orator', threshold: 14, subtitle: 'Habit locked into muscle memory' },
  { id: 'b-30', title: '30-Day Leader', threshold: 30, subtitle: 'Top 5% arena consistency' },
];

export interface LeaderboardEntry {
  rank: number;
  name: string;
  campus: string;
  streakDays: number;
  focus: string;
}

// Placeholder sample data — replace with verified InteractUp records
export const STREAK_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, name: 'Pranav Deshmukh', campus: 'NIT Durgapur', streakDays: 29, focus: 'Speaking & Debates' },
  { rank: 2, name: 'Aishwarya Menon', campus: 'Christ University', streakDays: 24, focus: 'Leadership' },
  { rank: 3, name: 'Karan Malhotra', campus: 'IIT Delhi', streakDays: 21, focus: 'AI & Career' },
  { rank: 4, name: 'Nandini Rao', campus: 'IIM Bangalore', streakDays: 18, focus: 'Writing' },
  { rank: 5, name: 'Vihaan Kapoor', campus: 'BITS Pilani', streakDays: 14, focus: 'Speaking' },
];

/* ──────────────────────────────────────────────────────────────────────────
 * 3. EVENT GALLERY (All 9 real user-supplied InteractUp posters)
 * ────────────────────────────────────────────────────────────────────────── */
export type GalleryCategory =
  | 'All'
  | 'National Summits'
  | 'Debates'
  | 'Campus Drives'
  | 'Workshops'
  | 'Startup Meets';

export interface GalleryRecord {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  location: string;
  year: string;
  caption: string;
  tags: string[];
  variant: PanelVariant;
  icon: PanelIconName;
  image: string;
  span?: 'wide' | 'normal';
}

export const GALLERY_RECORDS: GalleryRecord[] = [
  {
    id: 'gal-battle-nations',
    title: 'Battle of Nations: Your Arena for Global Strategy',
    category: 'Debates',
    location: 'Virtual Arena',
    year: '2025',
    caption:
      '10 teams, 10 nations, 1 ultimate champion. A Mock UN × Debate Battle experience where every team rotates as Chairperson, Defending Orator, and Rebuttal Speaker.',
    tags: ['Mock UN', 'Strategy', 'Debate'],
    variant: 'indigo',
    icon: 'globe',
    image: POSTER_ASSETS.battleOfNations,
    span: 'wide',
  },
  {
    id: 'gal-speaking-intense',
    title: 'The Intense Speaking Battle — Grand Finale',
    category: 'National Summits',
    location: 'National Stage',
    year: '2025',
    caption:
      'National-level speaking battle featuring five high-pressure rounds: Debate, Turncoat, JAM (Just-A-Minute), Mock Press, and Extempore.',
    tags: ['Grand Finale', 'Turncoat', 'JAM', 'Mock Press'],
    variant: 'amber',
    icon: 'flame',
    image: POSTER_ASSETS.speakingBattleIntense,
  },
  {
    id: 'gal-orators-arena',
    title: "The Orator's Arena: Battle of Minds",
    category: 'Debates',
    location: 'Virtual Mode',
    year: '2025',
    caption:
      'Intimate 10-seat virtual arena featuring public speaking challenges, critical thinking drills, extempore sparks, intense discussions, and a live case battle.',
    tags: ['Extempore', 'Case Battle', 'LOA'],
    variant: 'purple',
    icon: 'mic',
    image: POSTER_ASSETS.oratorsArena,
  },
  {
    id: 'gal-hustle-market',
    title: 'Hustle & Market — In the Heart of CP',
    category: 'Campus Drives',
    location: 'Connaught Place, New Delhi',
    year: '2025',
    caption:
      'Start with ₹100 and aim to turn it into ₹1,000 through ethical and creative strategies—testing marketing, negotiation, teamwork, and real-world problem-solving.',
    tags: ['On-Ground', 'Marketing', 'Negotiation'],
    variant: 'rose',
    icon: 'compass',
    image: POSTER_ASSETS.hustleMarket,
  },
  {
    id: 'gal-inspire-rajeev',
    title: 'InspireTalk: Consulting Unlocked — Rajeev Tiwary',
    category: 'National Summits',
    location: 'Online · 16 Nov',
    year: '2025',
    caption:
      'Live session with Rajeev Tiwary (Strategy Consultant, M&A, Harvard Business School, IIMB) covering consulting breakthroughs, M&A, resumes, and global exposure.',
    tags: ['InspireTalk', 'Consulting', 'M&A'],
    variant: 'indigo',
    icon: 'award',
    image: POSTER_ASSETS.inspireRajeev,
  },
  {
    id: 'gal-inspire-agam',
    title: 'InspireTalk: The Courage to Choose Uncertainty — Agam Agarwal',
    category: 'Startup Meets',
    location: 'Online · 29 Nov',
    year: '2025',
    caption:
      'Agam Agarwal (CoFounder, Anyway · CA Final AIR-31 · EY-Parthenon · GT) shares unfiltered founder lessons, bootstrapping strategies, and validating early ideas.',
    tags: ['InspireTalk', 'Founders', "Elevate'25"],
    variant: 'purple',
    icon: 'sparkles',
    image: POSTER_ASSETS.inspireAgam,
  },
  {
    id: 'gal-startup-scaleup',
    title: 'Startup to Scaleup — Satya Mehta',
    category: 'Startup Meets',
    location: 'Virtual (GMeet) · 21 Sept',
    year: '2025',
    caption:
      'Learn from multi-venture founder Satya Mehta (Co-founder of MealPe & RoomPe), paired with a GD Round and Surprise StressBattle competition.',
    tags: ['Scaleup', 'StressBattle', 'GD Round'],
    variant: 'slate',
    icon: 'trending',
    image: POSTER_ASSETS.startupScaleup,
  },
  {
    id: 'gal-volvo-talk',
    title: 'Shaping Leaders: The HR Talk — Aravind Warrier',
    category: 'Workshops',
    location: 'Online · 14 Sept',
    year: '2025',
    caption:
      'Aravind Warrier (HR Lead, Volvo India · 20+ years across IT, Pharma & MNCs) on talent, leadership, and employee engagement alongside an Intense Battle competition.',
    tags: ['HR Leadership', 'Volvo India', 'Mentorship'],
    variant: 'emerald',
    icon: 'users',
    image: POSTER_ASSETS.volvoTalk,
  },
  {
    id: 'gal-cv-review',
    title: 'Free CV Reviews + Mock Interviews',
    category: 'Workshops',
    location: 'Open to All',
    year: '2025',
    caption:
      'Free and open career-readiness drive offering practical resume critiques and live mock interviews to boost confidence and land dream roles.',
    tags: ['CV Review', 'Mock Interviews', 'Career'],
    variant: 'amber',
    icon: 'book',
    image: POSTER_ASSETS.cvReview,
  },
];

/* ──────────────────────────────────────────────────────────────────────────
 * 4. IMPACT & BRAND
 * ────────────────────────────────────────────────────────────────────────── */
export interface ImpactKpi {
  id: string;
  target: number;
  suffix: string;
  label: string;
  detail: string;
}

export const IMPACT_KPIS: ImpactKpi[] = [
  {
    id: 'kpi-members',
    target: 6000,
    suffix: '+',
    label: 'Members',
    detail: 'Students, working professionals, and founders growing together.',
  },
  {
    id: 'kpi-campuses',
    target: 45,
    suffix: '+',
    label: 'Campuses',
    detail: 'Active university hubs across India plus global diaspora circles.',
  },
  {
    id: 'kpi-projects',
    target: 100,
    suffix: '%',
    label: 'Free Ecosystem',
    detail: 'Zero fees and zero equity required to join any core program.',
  },
  {
    id: 'kpi-tracks',
    target: 11,
    suffix: '',
    label: 'Core Experiences',
    detail: 'From Speak Booth and Streak Arena to Startup Lab and Immersion.',
  },
];

export const DEVELOPMENT_PILLARS = [
  {
    id: 'pil-students',
    title: 'Students',
    headline: 'Confidence before graduation',
    description:
      'Replace passive theory with weekly live speaking reps, cross-campus teamwork, real project portfolios, and supportive friendships.',
    outcomes: ['Conquer stage fear in small pods', 'Lead live campus chapters', 'Build proof-of-work portfolios'],
  },
  {
    id: 'pil-pros',
    title: 'Working Professionals',
    headline: 'Clarity, mentorship & energy',
    description:
      'Sharpen executive storytelling, give back by mentoring emerging talent, and stay connected to optimistic builders across disciplines.',
    outcomes: ['Executive communication rooms', 'Operator mentorship hours', 'Cross-industry peer bonding'],
  },
  {
    id: 'pil-startups',
    title: 'Startups & Builders',
    headline: 'Zero-equity validation at scale',
    description:
      'Put your early product directly in front of 6,000+ thoughtful Gen-Z testers, run campus pilots, and pitch active early-stage scouts.',
    outcomes: ['Rapid campus beta cohorts', 'Honest live user feedback', 'Monthly global demo nights'],
  },
];

export const BRAND_SWATCHES = [
  { name: 'Pitch Canvas', hex: '#000000', usage: 'Primary background canvas' },
  { name: 'Elevated Surface', hex: '#0B0B0E', usage: 'Cards, drawers, and modals' },
  { name: 'Electric Purple', hex: '#8B5CF6', usage: 'Exploration & interactive states' },
  { name: 'Warm Solar Orange', hex: '#F59E0B', usage: 'Primary conversion CTAs' },
  { name: 'Muted Gray', hex: '#A1A1AA', usage: 'Secondary body copy & metadata' },
  { name: 'Pure White', hex: '#FFFFFF', usage: 'Display headings & wordmark' },
];

/* ──────────────────────────────────────────────────────────────────────────
 * 5. IMMERSION
 * ────────────────────────────────────────────────────────────────────────── */
export type ImmersionTrackCategory =
  | 'All Tracks'
  | 'Live Projects'
  | 'International Summits'
  | 'Leadership Cohorts'
  | 'Skill Workshops';

export interface ImmersionProgram {
  id: string;
  title: string;
  category: Exclude<ImmersionTrackCategory, 'All Tracks'>;
  duration: string;
  audience: string;
  format: string;
  summary: string;
  deliverables: string[];
  outcomes: string[];
  variant: PanelVariant;
  icon: PanelIconName;
  image?: string;
  coverFit?: 'cover' | 'contain';
  alt?: string;
}

export const IMMERSION_PROGRAMS: ImmersionProgram[] = [
  {
    id: 'imm-1',
    title: 'Hustle & Market — On-Ground Challenge (CP)',
    category: 'Live Projects',
    duration: '1-Day Live Sprint',
    audience: 'Students & Early Builders',
    format: 'On-Ground · Connaught Place',
    summary:
      'Start with ₹100 and turn it into ₹1,000 through ethical, creative strategies—putting real marketing, negotiation, teamwork, and street-level execution to the test.',
    deliverables: ['Live sales pitch & pricing', 'Ethical profit ledger', 'Post-sprint team debrief'],
    outcomes: ['Real negotiation confidence', 'Zero-theory GTM reps', 'Team leadership under pressure'],
    variant: 'rose',
    icon: 'compass',
    image: POSTER_ASSETS.hustleMarket,
    coverFit: 'contain',
    alt: 'Hustle & Market on-ground challenge poster',
  },
  {
    id: 'imm-2',
    title: 'Battle of Nations: Global Strategy Arena',
    category: 'International Summits',
    duration: 'Multi-Round Arena',
    audience: 'Teams of 3 · All Campuses',
    format: 'Mock UN × Debate Battle',
    summary:
      '10 teams represent 10 global powers across Accusation, Defense, Crossfire, and Verdict—chairing once and defending your nation once with strategic alliances and veto mechanics.',
    deliverables: ['Nation defense keynote', 'Crossfire rebuttal round', 'Chair verdict judgment'],
    outcomes: ['Global diplomacy & strategy', 'High-pressure Q&A composure', 'Alliance building skills'],
    variant: 'indigo',
    icon: 'globe',
    image: immersionBattleNationsImg,
    coverFit: 'cover',
    alt: 'University student delegates seated around dark curved parliamentary debate desks under focused spotlights',
  },
  {
    id: 'imm-3',
    title: 'Shaping Leaders: HR & Executive Talk',
    category: 'Leadership Cohorts',
    duration: '2-Hour Live Lab',
    audience: 'Students & Young Professionals',
    format: 'Volvo India Lead Session + Battle',
    summary:
      'Featuring Aravind Warrier (HR Lead, Volvo India) sharing 20+ years of leadership wisdom, followed by an Intense Battle covering impromptu speaking, chain speaking, and life scenarios.',
    deliverables: ['Live Q&A reflections', 'Chain speaking round', 'Decision-making scenario drill'],
    outcomes: ['Corporate leadership insight', 'Stronger interview poise', 'Peer mentorship links'],
    variant: 'emerald',
    icon: 'users',
    image: POSTER_ASSETS.volvoTalk,
    coverFit: 'contain',
    alt: 'Shaping Leaders: The HR Talk with Aravind Warrier poster',
  },
  {
    id: 'imm-4',
    title: 'InspireTalk: Consulting Unlocked',
    category: 'Skill Workshops',
    duration: 'Live Masterclass',
    audience: 'Open to All Disciplines',
    format: 'Online · Rajeev Tiwary',
    summary:
      'Deep dive into strategy consulting, M&A, breaking in from any background, Harvard Business School insights, resume hacks, and international career exposure.',
    deliverables: ['Consulting roadmap notes', 'M&A primer checklist', 'Resume positioning takeaways'],
    outcomes: ['Clear consulting career map', 'Case-interview intuition', 'Direct Q&A learning'],
    variant: 'indigo',
    icon: 'award',
    image: immersionConsultingUnlockedImg,
    coverFit: 'cover',
    alt: 'Senior Indian strategy mentor guiding focused young professionals in a twilight glass boardroom',
  },
  {
    id: 'imm-5',
    title: 'Startup to Scaleup — Multi-Venture Sprint',
    category: 'Live Projects',
    duration: '2-Hour Virtual Lab',
    audience: 'Aspiring Founders',
    format: 'GMeet · Satya Mehta',
    summary:
      'Learn how MealPe and RoomPe were built from scratch alongside a Group Discussion round and Surprise StressBattle testing clarity under pressure.',
    deliverables: ['Zero-to-one venture notes', 'GD participation feedback', 'StressBattle pitch rep'],
    outcomes: ['Real founder mental models', 'Sharper pressure handling', 'Startup peer community'],
    variant: 'slate',
    icon: 'trending',
    image: immersionStartupScaleupImg,
    coverFit: 'cover',
    alt: 'Three young Indian startup founders collaborating around a dark studio table with wireframes under warm pendant lights',
  },
  {
    id: 'imm-6',
    title: 'Free CV Reviews + Mock Interviews',
    category: 'Skill Workshops',
    duration: 'Rolling Career Drive',
    audience: 'Free & Open for All',
    format: '1:1 & Small Pod Reviews',
    summary:
      'Practical resume teardowns and live mock interviews focused on clarity, quantified bullets, and confident storytelling to help members land dream roles.',
    deliverables: ['Annotated CV critique', 'Mock interview scorecard', 'Follow-up action list'],
    outcomes: ['Recruiter-ready resume', 'Reduced interview nerves', 'Sharper self-introduction'],
    variant: 'amber',
    icon: 'book',
    image: immersionCvInterviewsImg,
    coverFit: 'cover',
    alt: 'One-on-one mentoring and mock interview conversation across a warm-lit dark timber booth table',
  },
];

/* ──────────────────────────────────────────────────────────────────────────
 * 6. CIRCLE MATCHES
 * ────────────────────────────────────────────────────────────────────────── */
export type DisciplineKey =
  | 'All'
  | 'Engineering'
  | 'Medical'
  | 'Law'
  | 'Management'
  | 'Commerce'
  | 'Arts & Sciences';

export type CircleGoal = 'Public Speaking' | 'Startups & Projects' | 'AI & Career' | 'Debates & Policy';
export type CircleFormat = 'In-Person Campus' | 'Virtual Global' | 'Hybrid';

export interface CirclePod {
  id: string;
  name: string;
  discipline: Exclude<DisciplineKey, 'All'>;
  goals: CircleGoal[];
  format: CircleFormat;
  cadence: string;
  size: string;
  description: string;
  variant: PanelVariant;
  icon: PanelIconName;
}

// Placeholder sample data — replace with verified InteractUp records
export const CIRCLES_DATA: CirclePod[] = [
  {
    id: 'cir-eng',
    name: 'Builders & Product Pitch Pod',
    discipline: 'Engineering',
    goals: ['Startups & Projects', 'AI & Career'],
    format: 'Hybrid',
    cadence: 'Saturdays · 6:00 PM IST',
    size: '14–18 Members',
    description: 'For CS, ECE, and engineering students turning side projects into crisp demos and user-tested MVPs.',
    variant: 'purple',
    icon: 'layers',
  },
  {
    id: 'cir-med',
    name: 'MedVoices Empathy & Speaking Pod',
    discipline: 'Medical',
    goals: ['Public Speaking', 'Debates & Policy'],
    format: 'Virtual Global',
    cadence: 'Sundays · 5:00 PM IST',
    size: '10–14 Members',
    description: 'Helping medical and healthcare scholars communicate complex science warmly to patients, peers, and panels.',
    variant: 'emerald',
    icon: 'mic',
  },
  {
    id: 'cir-law',
    name: 'Parliamentary & Policy Forum',
    discipline: 'Law',
    goals: ['Debates & Policy', 'Public Speaking'],
    format: 'Hybrid',
    cadence: 'Fridays · 7:00 PM IST',
    size: '12–16 Members',
    description: 'Structured case arguments, rapid rebuttals, and public policy roundtables sharpened for moot courts and leadership.',
    variant: 'amber',
    icon: 'megaphone',
  },
  {
    id: 'cir-mgmt',
    name: 'Strategy & Co-Founder Table',
    discipline: 'Management',
    goals: ['Startups & Projects', 'AI & Career'],
    format: 'In-Person Campus',
    size: '12–15 Members',
    cadence: 'Wednesdays · 7:30 PM IST',
    description: 'Unit economics teardowns, GTM debates, and case competition prep alongside working operators.',
    variant: 'indigo',
    icon: 'trending',
  },
  {
    id: 'cir-comm',
    name: 'Markets, Finance & Pitch Circle',
    discipline: 'Commerce',
    goals: ['AI & Career', 'Public Speaking'],
    format: 'Virtual Global',
    cadence: 'Thursdays · 8:00 PM IST',
    size: '12–18 Members',
    description: 'Translate balance sheets and market trends into sharp 2-minute briefings and interview-ready theses.',
    variant: 'slate',
    icon: 'compass',
  },
  {
    id: 'cir-arts',
    name: 'Narrative & Creative Voices Studio',
    discipline: 'Arts & Sciences',
    goals: ['Public Speaking', 'Debates & Policy'],
    format: 'Hybrid',
    cadence: 'Saturdays · 4:30 PM IST',
    size: '10–14 Members',
    description: 'Writers, psychologists, designers, and researchers crafting compelling essays, talks, and community rituals.',
    variant: 'rose',
    icon: 'book',
  },
];

/* ──────────────────────────────────────────────────────────────────────────
 * 7. ANNOUNCEMENTS
 * ────────────────────────────────────────────────────────────────────────── */
export type AnnouncementCategory =
  | 'All'
  | 'Competitions'
  | 'Internships & Freelancing'
  | 'Events'
  | 'Campus Drives'
  | 'AI Updates'
  | 'Community';

export interface AnnouncementItem {
  id: string;
  title: string;
  category: Exclude<AnnouncementCategory, 'All'>;
  date: string;
  pinned?: boolean;
  summary: string;
  details: string;
  ctaLabel: string;
  image?: string;
  ctaRoute?: 'competitions' | 'startup-launch' | 'campuses' | 'speak-booth' | 'immersion' | 'circle-matches';
}

export const ANNOUNCEMENTS_DATA: AnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'The Intense Speaking Battle — National Grand Finale',
    category: 'Competitions',
    date: 'Featured Finale',
    pinned: true,
    summary:
      'Five signature speaking rounds: Debate, Turncoat, JAM (Just-A-Minute), Mock Press, and Extempore.',
    details:
      'Organised by InteractUP at the national level. Evaluates logical reasoning, stance agility, humour and fluency, crisis handling in mock press conferences, and instant speech structuring.',
    ctaLabel: 'Open Speak Booth',
    ctaRoute: 'speak-booth',
  },
  {
    id: 'ann-2',
    title: 'InspireTalk: The Courage to Choose Uncertainty — Agam Agarwal',
    category: 'Events',
    date: '29 Nov 2025 · 10:30 AM',
    summary:
      'CoFounder of Anyway (CA Final AIR-31 · EY-Parthenon · GT) shares founder lessons plus Round 2 Speaking Battle & Elevate’25 Pitch-Off.',
    details:
      'Covers taking the founder leap at peak security, validating early startup ideas, smart bootstrapping strategies, and unfiltered lessons for future builders. Online and open to all.',
    ctaLabel: 'Submit Your Pitch',
    image: POSTER_ASSETS.inspireAgam,
    ctaRoute: 'startup-launch',
  },
  {
    id: 'ann-3',
    title: 'InspireTalk: Consulting Unlocked — Rajeev Tiwary',
    category: 'Events',
    date: '16 Nov 2025 · 12:00 Noon',
    summary:
      'Strategy Consultant (M&A, Harvard Business School, IIMB, 12+ yrs exp) breaks down consulting, resumes, and global exposure.',
    details:
      'Learn how to break into consulting from any background, M&A fundamentals, what top firms look for today, HBS insights, and honest career expectations.',
    ctaLabel: 'Explore Immersion',
    image: POSTER_ASSETS.inspireRajeev,
    ctaRoute: 'immersion',
  },
  {
    id: 'ann-4',
    title: 'Hustle & Market — On-Ground Challenge in Connaught Place',
    category: 'Campus Drives',
    date: 'December · 2:00 PM',
    summary:
      'Start with ₹100 and turn it into ₹1,000 ethically through marketing, negotiation, teamwork, and street-level problem solving.',
    details:
      'High-energy real-world sprint in the heart of CP, New Delhi. Think fast, hustle faster, and build proof-of-execution alongside fellow community builders.',
    ctaLabel: 'View Immersion Track',
    ctaRoute: 'immersion',
  },
  {
    id: 'ann-5',
    title: 'Free CV Reviews + Mock Interviews — Open to All',
    category: 'Internships & Freelancing',
    date: 'Rolling Program',
    summary:
      'Boost your confidence and land your dream role with free resume critiques and live mock interviews.',
    details:
      'Available across our community circles with zero fees. Bring your latest resume draft for practical feedback on structure, quantified bullets, and interview readiness.',
    ctaLabel: 'Find Your Circle',
    image: POSTER_ASSETS.cvReview,
    ctaRoute: 'circle-matches',
  },
  {
    id: 'ann-6',
    title: 'Startup to Scaleup — Satya Mehta (MealPe & RoomPe) + StressBattle',
    category: 'Community',
    date: '21 Sept · 12:00–2:00 PM',
    summary:
      'Virtual GMeet session learning from a multi-venture founder, followed by a GD Round and Surprise StressBattle.',
    details:
      'Open to all builders looking to sharpen clarity, confidence, and pressure handling while learning how early ideas scale into real ventures.',
    ctaLabel: 'Explore Startup Launch',
    ctaRoute: 'startup-launch',
  },
];

/* ──────────────────────────────────────────────────────────────────────────
 * 8. NATIONAL CORE COMMITTEE
 * ────────────────────────────────────────────────────────────────────────── */
export type CommitteeGroup =
  | 'All'
  | 'Executive Board'
  | 'Chapter Leads'
  | 'Operations & Events'
  | 'Partnerships'
  | 'Tech & Design';

export interface CommitteeMember {
  id: string;
  name: string;
  monogram: string;
  role: string;
  group: Exclude<CommitteeGroup, 'All'>;
  region: string;
  focus: string;
  bio: string;
  linkedinUrl: string;
  variant: PanelVariant;
}

// Placeholder sample data — replace with verified InteractUp records
export const CORE_COMMITTEE: CommitteeMember[] = [
  {
    id: 'cc-1',
    name: 'Sample Lead 01',
    monogram: 'SL',
    role: 'National Coordinator',
    group: 'Executive Board',
    region: 'New Delhi · North',
    focus: 'Ecosystem Vision & Governance',
    bio: 'Placeholder bio — replace with verified InteractUp Executive Board profile. Coordinates national initiatives, zero-equity program policy, and chapter alignment.',
    linkedinUrl: 'https://www.linkedin.com',
    variant: 'purple',
  },
  {
    id: 'cc-2',
    name: 'Sample Lead 02',
    monogram: 'CH',
    role: 'Head of Campus Chapters',
    group: 'Chapter Leads',
    region: 'Durgapur · East',
    focus: '45+ Campus Expansion',
    bio: 'Placeholder bio — replace with verified InteractUp Chapter Lead profile. Onboards new university circles and supports weekly Speak Booth hosts.',
    linkedinUrl: 'https://www.linkedin.com',
    variant: 'amber',
  },
  {
    id: 'cc-3',
    name: 'Sample Lead 03',
    monogram: 'OE',
    role: 'Director of Live Summits',
    group: 'Operations & Events',
    region: 'Bengaluru · South',
    focus: 'Summits & Debate Opens',
    bio: 'Placeholder bio — replace with verified InteractUp Operations profile. Oversees production checklists, moderation formats, and hybrid event run-of-show.',
    linkedinUrl: 'https://www.linkedin.com',
    variant: 'indigo',
  },
  {
    id: 'cc-4',
    name: 'Sample Lead 04',
    monogram: 'PS',
    role: 'Partnerships & Brand Lead',
    group: 'Partnerships',
    region: 'Mumbai · West',
    focus: 'Startups & Institutional Tie-Ups',
    bio: 'Placeholder bio — replace with verified InteractUp Partnerships profile. Builds zero-equity collaborations with founders, colleges, and mentors.',
    linkedinUrl: 'https://www.linkedin.com',
    variant: 'emerald',
  },
  {
    id: 'cc-5',
    name: 'Sample Lead 05',
    monogram: 'TD',
    role: 'Product & Experience Lead',
    group: 'Tech & Design',
    region: 'Pilani · West',
    focus: 'Web Platform & Design System',
    bio: 'Placeholder bio — replace with verified InteractUp Tech & Design profile. Designs digital tools like Streak Arena, Circle Matcher, and Speak Booth timer.',
    linkedinUrl: 'https://www.linkedin.com',
    variant: 'rose',
  },
  {
    id: 'cc-6',
    name: 'Sample Lead 06',
    monogram: 'GD',
    role: 'Global Diaspora Lead',
    group: 'Chapter Leads',
    region: 'London · Global',
    focus: 'UK, Europe & APAC Hubs',
    bio: 'Placeholder bio — replace with verified InteractUp Global Lead profile. Connects international students and alumni through cross-border demo nights.',
    linkedinUrl: 'https://www.linkedin.com',
    variant: 'slate',
  },
];

/* ──────────────────────────────────────────────────────────────────────────
 * 9. MIND NUTRIENTS
 * ────────────────────────────────────────────────────────────────────────── */
export type ArticleCategory =
  | 'All'
  | 'Public Speaking'
  | 'AI & Career'
  | 'Mental Wellness'
  | 'Leadership'
  | 'CV & Interviews';

export interface NutrientArticle {
  id: string;
  title: string;
  category: Exclude<ArticleCategory, 'All'>;
  readTime: string;
  date: string;
  featured?: boolean;
  excerpt: string;
  body: string[];
  takeaways: string[];
  variant: PanelVariant;
  icon: PanelIconName;
  image?: string;
}

export const MIND_NUTRIENTS_ARTICLES: NutrientArticle[] = [
  {
    id: 'mn-1',
    title: 'Mastering Debate, Turncoat, JAM, Mock Press & Extempore',
    category: 'Public Speaking',
    readTime: '4 min read',
    date: 'Speaking Battle Series',
    featured: true,
    excerpt:
      'Break down the 5 signature formats from the National-Level Intense Speaking Battle and how to prepare calmly for each one.',
    body: [
      'Debate tests logical depth and persuasion; Turncoat flips your stance on command to sharpen mental agility; JAM rewards 60 seconds of crisp, witty fluency without hesitation.',
      'Mock Press simulates journalist questioning under pressure, while Extempore challenges instant structuring from a surprise prompt.',
      'In every format, anchor on one memorable core point, breathe slowly before speaking, and treat brief pauses as emphasis instead of mistakes.',
    ],
    takeaways: [
      'In Turncoat, signal your pivot with a clean transitional phrase.',
      'In Mock Press, answer directly before bridging to your bigger message.',
      'In Extempore, default to Point → Example → Takeaway.',
    ],
    variant: 'amber',
    icon: 'mic',
  },
  {
    id: 'mn-2',
    title: 'CV Reviews & Mock Interviews: Standing Out Without Buzzwords',
    category: 'CV & Interviews',
    readTime: '4 min read',
    date: 'Career Drive Brief',
    excerpt:
      'Key resume and mock-interview takeaways inspired by InteractUp’s free CV Review & Mock Interview sessions.',
    body: [
      'Hiring managers spend seconds scanning your top third. Replace generic role descriptions with quantified outcomes, real context, and clear ownership.',
      'In mock interviews, practice answering behavioral questions in 60–90 seconds using the Situation → Action → Result structure, and rehearse aloud with a peer.',
    ],
    takeaways: [
      'Start every bullet with a concrete action verb.',
      'Quantify scope: turnout, turnaround time, or measurable lift.',
      'Close mock answers with one lesson you carried forward.',
    ],
    variant: 'purple',
    icon: 'book',
  },
  {
    id: 'mn-3',
    title: 'Breaking Into Strategy Consulting From Any Background',
    category: 'AI & Career',
    readTime: '5 min read',
    date: 'InspireTalk Notes',
    excerpt:
      'Core highlights from Rajeev Tiwary’s Consulting Unlocked session covering M&A fundamentals, resumes, and global exposure.',
    body: [
      'Consulting firms value structured problem decomposition, crisp communication, and evidence of real ownership over any single college major.',
      'Combine case-practice reps with concise written summaries and real-world project proofs to stand out in both shortlists and partner rounds.',
    ],
    takeaways: [
      'Practice structuring messy questions into 3 mutually exclusive buckets.',
      'Build one proof-of-work project showcasing research and judgment.',
      'Pair analytical rigor with calm, conversational delivery.',
    ],
    variant: 'indigo',
    icon: 'award',
  },
  {
    id: 'mn-4',
    title: 'Shaping Leaders: Talent & Engagement Insights From Volvo India',
    category: 'Leadership',
    readTime: '4 min read',
    date: 'HR Talk Notes',
    excerpt:
      'Practical leadership lessons from Aravind Warrier’s Shaping Leaders session across IT, Manufacturing, Pharma, and MNC teams.',
    body: [
      'Sustainable leadership balances high standards with genuine care for people. Listening closely, giving timely specific feedback, and staying calm in ambiguous scenarios distinguish trusted leaders.',
      'Peer communities like InteractUp give students a safe sandbox to practice these exact instincts early.',
    ],
    takeaways: [
      'Listen to understand before crafting a rebuttal.',
      'Give feedback tied to specific observable actions.',
      'Model composure during sudden scenario shifts.',
    ],
    variant: 'emerald',
    icon: 'users',
  },
  {
    id: 'mn-5',
    title: 'The Courage to Choose Uncertainty as an Early Builder',
    category: 'Mental Wellness',
    readTime: '4 min read',
    date: 'InspireTalk Notes',
    excerpt:
      'Reflections from Agam Agarwal on stepping past safe defaults, protecting momentum, and staying grounded through startup ambiguity.',
    body: [
      'Uncertainty feels heaviest when carried alone. Honest peer circles reduce the pressure to pretend everything is figured out and turn daunting leaps into small testable steps.',
      'Momentum compounds when you validate ideas early with real users instead of waiting for a flawless Plan B.',
    ],
    takeaways: [
      'Test small hypotheses before making irreversible leaps.',
      'Lean on peer circles for honest feedback and emotional grounding.',
      'Treat progress reps—not perfection—as your backup plan.',
    ],
    variant: 'rose',
    icon: 'sparkles',
  },
];

import heroSummitImg from '../assets/images/hero_summit_banner_1797676164092.jpg';
import visionSilhouetteImg from '../assets/images/vision_silhouette_1797676163917.jpg';
import programSpeakBoothImg from '../assets/images/program_speak_booth_1797676166041.jpg';
import programCompetitionsImg from '../assets/images/program_competitions_1797676167097.jpg';
import programStreakArenaImg from '../assets/images/program_streak_arena_1797676168416.jpg';
import programStartupLabImg from '../assets/images/program_startup_lab_1797676168295.jpg';
import pathwayStudentsImg from '../assets/images/pathway_students_arches_1797677178886.jpg';
import pathwayProfessionalsImg from '../assets/images/pathway_professionals_atrium_1797677179009.jpg';
import pathwayCollegesImg from '../assets/images/pathway_colleges_roundtable_1797677181035.jpg';
import pathwayStartupsImg from '../assets/images/pathway_startups_blueprint_1797677179836.jpg';
import pathwayGlobalImg from '../assets/images/pathway_global_lounge_1797677180730.jpg';
import socialWhatsappImg from '../assets/images/social_whatsapp_circle_1797677180069.jpg';
import socialLinkedinImg from '../assets/images/social_linkedin_summit_1797678051738.jpg';
import socialInstagramImg from '../assets/images/social_instagram_stage_1797678053500.jpg';
import socialGalleryImg from '../assets/images/social_gallery_audience_1797678054286.jpg';
import arcDebateCloseupImg from '../assets/images/arc_debate_closeup_1797678053389.jpg';
import arcFounderDuoImg from '../assets/images/arc_founder_duo_1797678052368.jpg';
import arcCommunityRooftopImg from '../assets/images/arc_community_rooftop_1797678054104.jpg';
import arcWeeklyStageImg from '../assets/images/arc_weekly_stage_1797678933328.jpg';
import arcZeroEquityImg from '../assets/images/arc_zero_equity_1797678930851.jpg';
import campusNitDurgapurImg from '../assets/images/chapters/nit_durgapur.jpg';
import campusIitDelhiImg from '../assets/images/chapters/iit_delhi.jpg';
import campusChristImg from '../assets/images/chapters/christ_university.jpg';
import campusBitsPilaniImg from '../assets/images/chapters/bits_pilani.jpg';
import campusIimBangaloreImg from '../assets/images/chapters/iim_bangalore.jpg';
import campusLondonGlobalImg from '../assets/images/chapters/london_global.jpg';

export type PageRoute =
  | 'landing'
  | 'immersion'
  | 'speak-booth'
  | 'streak-arena'
  | 'competitions'
  | 'circle-matches'
  | 'event-gallery'
  | 'announcements'
  | 'mind-nutrients'
  | 'impact-brand'
  | 'core-committee'
  | 'campuses'
  | 'startup-launch';

export type RegionKey = 'all' | 'north' | 'south' | 'east' | 'west' | 'global';

export interface RouteMeta {
  route: PageRoute;
  path: string;
  label: string;
  group: 'Core' | 'Programs' | 'Community' | 'Ecosystem';
  description: string;
  isCore11?: boolean;
}

export const ALL_ROUTES_META: RouteMeta[] = [
  {
    route: 'landing',
    path: '/',
    label: 'Home Lounge',
    group: 'Core',
    description: 'Editorial overview, programs in motion, pathways, and community pulse.',
    isCore11: true,
  },
  {
    route: 'startup-launch',
    path: '/startup-launch',
    label: 'Startup Launch',
    group: 'Core',
    description: 'Zero-equity 3-step pitch application and campus MVP testing ground.',
    isCore11: true,
  },
  {
    route: 'immersion',
    path: '/immersion',
    label: 'Immersion',
    group: 'Programs',
    description: 'Hands-on live industry projects, summits, and leadership cohorts.',
    isCore11: true,
  },
  {
    route: 'speak-booth',
    path: '/speak-booth',
    label: 'Speak Booth',
    group: 'Programs',
    description: 'Small-group fluency rooms with impromptu topic generator & timer.',
    isCore11: true,
  },
  {
    route: 'streak-arena',
    path: '/streak-arena',
    label: 'Streak Arena',
    group: 'Programs',
    description: 'Daily speaking & leadership challenges with streak tracker and badges.',
    isCore11: true,
  },
  {
    route: 'competitions',
    path: '/competitions',
    label: 'Competitions',
    group: 'Programs',
    description: 'Flagship Be a Co-Founder case sprints with grants and equity.',
  },
  {
    route: 'circle-matches',
    path: '/circle-matches',
    label: 'Circle Matches',
    group: 'Community',
    description: 'Interactive peer matcher across Engineering, Medical, Law, and more.',
    isCore11: true,
  },
  {
    route: 'event-gallery',
    path: '/event-gallery',
    label: 'Event Gallery',
    group: 'Community',
    description: 'Curated archive of summits, debates, campus drives, and workshops.',
    isCore11: true,
  },
  {
    route: 'announcements',
    path: '/announcements',
    label: 'Announcements',
    group: 'Community',
    description: 'Pinned notices, competitions, campus drives, and AI updates feed.',
    isCore11: true,
  },
  {
    route: 'mind-nutrients',
    path: '/mind-nutrients',
    label: 'Mind Nutrients',
    group: 'Community',
    description: 'Editorial library for public speaking, wellness, AI, and career prep.',
    isCore11: true,
  },
  {
    route: 'impact-brand',
    path: '/impact-brand',
    label: 'Impact & Brand',
    group: 'Ecosystem',
    description: 'Ecosystem metrics, Development & Happiness pillars, and brand kit.',
    isCore11: true,
  },
  {
    route: 'core-committee',
    path: '/core-committee',
    label: 'National Core Committee',
    group: 'Ecosystem',
    description: 'Leadership board, chapter leads, operations, and recruitment.',
    isCore11: true,
  },
  {
    route: 'campuses',
    path: '/campuses',
    label: 'Campuses',
    group: 'Ecosystem',
    description: 'Interactive directory and constellation map of 45+ campus chapters.',
  },
];

export interface ProgramItem {
  id: string;
  title: string;
  shortName: string;
  tagline: string;
  description: string;
  cadence: string;
  format: string;
  image: string;
  alt: string;
  targetRoute?: PageRoute;
}

export interface PathwayItem {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
  featured?: boolean;
  targetRoute: PageRoute;
  targetRegion?: RegionKey;
}

export interface SocialItem {
  id: string;
  label: string;
  overlayCaption?: string;
  summary: string;
  image: string;
  alt: string;
  fit?: 'cover' | 'contain';
}

export interface ChapterItem {
  id: string;
  name: string;
  cityLabel: string;
  region: Exclude<RegionKey, 'all'>;
  regionLabel: string;
  searchKeywords: string;
  members: string;
  nextEvent: string;
  leadName: string;
  leadRole: string;
  meetingCadence: string;
  summary: string;
  image: string;
  alt: string;
  creditAuthor?: string;
  creditLicense?: string;
  sourceUrl?: string;
}

export const IMAGES = {
  heroSummit: heroSummitImg,
  programSpeakBooth: programSpeakBoothImg,
  programCompetitions: programCompetitionsImg,
  programStreakArena: programStreakArenaImg,
  programStartupLab: programStartupLabImg,
  visionBanner: visionSilhouetteImg,
  pathwayStudents: pathwayStudentsImg,
  pathwayProfessionals: pathwayProfessionalsImg,
  pathwayColleges: pathwayCollegesImg,
  pathwayStartups: pathwayStartupsImg,
  pathwayGlobal: pathwayGlobalImg,
  socialLinkedin: socialLinkedinImg,
  socialWhatsapp: socialWhatsappImg,
  socialInstagram: socialInstagramImg,
  socialGallery: socialGalleryImg,
  arcDebateCloseup: arcDebateCloseupImg,
  arcFounderDuo: arcFounderDuoImg,
  arcCommunityRooftop: arcCommunityRooftopImg,
  arcWeeklyStage: arcWeeklyStageImg,
  arcZeroEquity: arcZeroEquityImg,
  competitionHeroBrand: programCompetitionsImg,
  mentorAnanya: '',
  mentorRohan: '',
  mentorKabir: '',
  campusNitDurgapur: campusNitDurgapurImg,
  campusIitDelhi: campusIitDelhiImg,
  campusChrist: campusChristImg,
  campusBitsPilani: campusBitsPilaniImg,
  campusIimBangalore: campusIimBangaloreImg,
  campusLondonGlobal: campusLondonGlobalImg,
};

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'speak-booth',
    shortName: 'Speak Booth',
    title: 'Speak Booth — Conquer Stage Fear',
    tagline: 'Weekly live mic rooms & constructive speaker feedback.',
    description:
      'Step up to the studio mic in small 12-person campus booths. Practice impromptu storytelling, persuasive pitching, and executive presence with zero judgement and peer critique.',
    cadence: 'Every Saturday · 5:00 PM IST',
    format: 'In-Person Campus Booths + Virtual Global Room',
    image: IMAGES.programSpeakBooth,
    alt: 'Young Indian student speaking into a studio condenser microphone in Speak Booth',
    targetRoute: 'speak-booth',
  },
  {
    id: 'active-competitions',
    shortName: 'Active Competitions',
    title: 'Active Competitions — Be a Co-Founder',
    tagline: 'Flagship case & venture sprints with real equity.',
    description:
      'Solve live operator challenges, run campus pilots, and pitch angel investors for ₹2,50,000 in grants and co-founder seats.',
    cadence: 'Round 01 Deadline · Dec 22, 2026',
    format: 'Teams of 1–3 Builders',
    image: IMAGES.programCompetitions,
    alt: 'Young co-founders collaborating over pitch decks in Active Competitions',
    targetRoute: 'competitions',
  },
  {
    id: 'streak-arena',
    shortName: 'Streak Arena',
    title: 'Streak Arena — Daily Leadership Challenges',
    tagline: 'Build unbreakable speaking & leadership consistency.',
    description:
      'Complete 3-minute daily communication prompts, crisp cold-email teardowns, and team-leading micro-tasks alongside 6,000+ peers across 45+ campuses.',
    cadence: 'Daily · 15-Minute Sprint',
    format: 'Campus Leaderboards & Peer Circles',
    image: IMAGES.programStreakArena,
    alt: 'Young leader on minimalist stage during Streak Arena daily leadership challenge',
    targetRoute: 'streak-arena',
  },
  {
    id: 'startup-lab',
    shortName: 'Startup Lab',
    title: 'Startup Lab — Pitch & Build Globally',
    tagline: 'Zero-equity beta testing & founder demo days.',
    description:
      'Ship your MVP directly to 6,000+ early campus testers, gather rapid product telemetry, and present at monthly global pitching summits.',
    cadence: 'Monthly Demo Days',
    format: 'Zero-Equity Venture Launchpad',
    image: IMAGES.programStartupLab,
    alt: 'Young founder pitching a prototype at Startup Lab',
    targetRoute: 'startup-launch',
  },
];

export const PATHWAYS: PathwayItem[] = [
  {
    id: 'students',
    title: 'Students',
    description: 'Overcome stage anxiety, lead campus circles, and ship live projects before graduation.',
    highlights: ['Speak Booth weekly sessions', 'Co-founder case challenges', 'Cross-campus peer network'],
    image: IMAGES.pathwayStudents,
    alt: 'Two Indian university students walking through sunlit raw-concrete campus arches at golden hour',
    targetRoute: 'campuses',
  },
  {
    id: 'professionals',
    title: 'Working Professionals',
    description: 'Sharpen executive communication, mentor emerging founders, and test weekend side-ventures.',
    highlights: ['Executive storytelling rooms', 'Angel & operator office hours', 'Global evening cohorts'],
    image: IMAGES.pathwayProfessionals,
    alt: 'Young Indian working professionals conversing beside a twilight glass office atrium',
    targetRoute: 'competitions',
  },
  {
    id: 'colleges',
    title: 'Colleges & Chapters',
    description: 'Launch an official InteractUp chapter on your campus with turnkey playbooks and national summit access.',
    highlights: ['45+ active Indian chapters', '100% free chapter toolkit', 'National Summit speaker slots'],
    image: IMAGES.pathwayColleges,
    alt: 'College debate round-table inside a warm wood-and-brick university seminar hall',
    featured: true,
    targetRoute: 'campuses',
  },
  {
    id: 'startups',
    title: 'Startups & Builders',
    description: 'Validate products with 6,000+ Gen-Z early adopters and pitch active angel scouts without giving up equity.',
    highlights: ['Zero-equity beta cohorts', 'Direct campus pilot activations', 'Monthly demo day spotlights'],
    image: IMAGES.pathwayStartups,
    alt: 'Overhead view of startup founders sketching wireframes under a brass desk lamp',
    targetRoute: 'startup-launch',
  },
  {
    id: 'global',
    title: 'Global Communities',
    description: 'Connect across diaspora circles in London, Singapore, and APAC for borderless pitching and meets.',
    highlights: ['London & Singapore hubs', 'Cross-border founder mixers', 'Global Virtual Speak Booth'],
    image: IMAGES.pathwayGlobal,
    alt: 'Diverse international young founders networking at a twilight rooftop lounge',
    targetRoute: 'campuses',
    targetRegion: 'global',
  },
];

export const SOCIAL_FEED: SocialItem[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    overlayCaption: "National Summit '26 Speaker Lineup",
    summary: 'Follow founder spotlights, speaker announcements, and alumni venture milestones from InteractUp.',
    image: IMAGES.socialLinkedin,
    alt: 'Young Indian woman keynote speaker addressing an auditorium under a warm amber stage spotlight',
  },
  {
    id: 'whatsapp',
    label: 'Official WhatsApp',
    overlayCaption: 'Circle #14 · Live Debate & Pitch Night',
    summary: 'Get instant invites to weekly Speak Booth sessions, active competition drops, and campus meetups.',
    image: IMAGES.socialWhatsapp,
    alt: 'University students huddled warmly in a dimly lit lounge circle applauding a peer',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    summary: 'Behind-the-scenes reels from campus pitch nights, 60-second founder stories, and Speak Booth highlights.',
    image: IMAGES.socialInstagram,
    alt: 'Young creative filmmaker capturing a live campus pitch session under subtle purple stage rim light',
  },
  {
    id: 'gallery',
    label: 'Event Gallery',
    summary: 'Explore photography from our National Summits, regional demo days, and late-night builder circles.',
    image: IMAGES.socialGallery,
    alt: 'Engaged university students applauding inside a warm dimly lit modern amphitheater',
  },
];

export const CHAPTERS: ChapterItem[] = [
  {
    id: 'nit-durgapur',
    name: 'NIT Durgapur Chapter',
    cityLabel: 'Durgapur, West Bengal · East Region',
    region: 'east',
    regionLabel: 'East',
    searchKeywords: 'nit durgapur west bengal east',
    members: '380+ Members',
    nextEvent: 'Speak Booth · Dec 21',
    leadName: 'Rishav Banerjee',
    leadRole: 'Campus Lead · Final Year CSE',
    meetingCadence: 'Saturdays · 5:30 PM at Student Activity Centre',
    summary:
      'One of InteractUp’s founding Eastern hubs driving weekly Speak Booth rounds, product teardown nights, and inter-college debate opens.',
    image: IMAGES.campusNitDurgapur,
    alt: 'Administrative Block of NIT Durgapur featuring its main entrance and signage',
    creditAuthor: 'Peedaruos kimwohb2',
    creditLicense: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Administrative_Block_of_NIT_Durgapur.jpg',
  },
  {
    id: 'iit-delhi',
    name: 'IIT Delhi Chapter',
    cityLabel: 'New Delhi · North Region',
    region: 'north',
    regionLabel: 'North',
    searchKeywords: 'iit delhi new delhi north',
    members: '420+ Members',
    nextEvent: 'Startup Pitch · Jan 04',
    leadName: 'Meera Nair',
    leadRole: 'Chapter President · Design & Venture Lab',
    meetingCadence: 'Sundays · 4:00 PM at Research & Innovation Park',
    summary:
      'Flagship Northern circle hosting high-intensity founder pitch critiques, early-stage MVP testing cohorts, and Delhi NCR builder mixers.',
    image: IMAGES.campusIitDelhi,
    alt: 'Indian Institute of Technology Delhi main building facade with emblem and lettering',
    creditAuthor: 'TheVyomanaut',
    creditLicense: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:IIT_Delhi_Main_Building_2022.jpg',
  },
  {
    id: 'christ-university',
    name: 'Christ University Chapter',
    cityLabel: 'Bengaluru, Karnataka · South Region',
    region: 'south',
    regionLabel: 'South',
    searchKeywords: 'christ university bengaluru bangalore south',
    members: '350+ Members',
    nextEvent: 'Debate Open · Dec 28',
    leadName: 'Devika Menon',
    leadRole: 'Lead Moderator · Economics & Media',
    meetingCadence: 'Fridays · 4:30 PM at Central Block Amphitheatre',
    summary:
      'Known across Bengaluru for high-energy parliamentary debates, consumer brand case sprints, and storytelling bootcamps.',
    image: IMAGES.campusChrist,
    alt: 'Aerial view of Christ University Central Campus academic block and green courtyard in Bengaluru',
    creditAuthor: 'Subhashish Panigrahi',
    creditLicense: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Aerial_view_of_academic_block,_Christ_University,_Bangalore.jpg',
  },
  {
    id: 'bits-pilani',
    name: 'BITS Pilani Chapter',
    cityLabel: 'Pilani, Rajasthan · West Region',
    region: 'west',
    regionLabel: 'West',
    searchKeywords: 'bits pilani rajasthan west',
    members: '290+ Members',
    nextEvent: 'Founder Mixer · Jan 10',
    leadName: 'Arjun Kulkarni',
    leadRole: 'Startup Lab Coordinator · Pilani Campus',
    meetingCadence: 'Saturdays · 7:00 PM at NAB Rotunda',
    summary:
      'Tight-knit desert campus builders shipping zero-to-one student software tools and running late-night co-founder matching circles.',
    image: IMAGES.campusBitsPilani,
    alt: 'BITS Pilani iconic Clock Tower rising above the central landscaped campus lawn in golden light',
    creditAuthor: 'JRDkg',
    creditLicense: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bits_Clock_tower.jpg',
  },
  {
    id: 'iim-bangalore',
    name: 'IIM Bangalore Chapter',
    cityLabel: 'Bengaluru, Karnataka · South Region',
    region: 'south',
    regionLabel: 'South',
    searchKeywords: 'iim bangalore bengaluru south',
    members: '260+ Members',
    nextEvent: 'Case Sprint · Jan 14',
    leadName: 'Siddharth Rao',
    leadRole: 'Strategy & Venture Fellow',
    meetingCadence: 'Wednesdays · 7:30 PM at NSRCEL Lounge',
    summary:
      'Postgraduate strategy circle mentoring undergraduate builders on unit economics, GTM playbooks, and investor readiness.',
    image: IMAGES.campusIimBangalore,
    alt: 'IIM Bangalore iconic stone-and-ivy central pergola courtyard designed by B.V. Doshi',
    creditAuthor: 'Burhan.nameer',
    creditLicense: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Indian_Institute_of_Management_Bangalore,_Central_Pergola_in_2015.jpg',
  },
  {
    id: 'london-global',
    name: 'London Global Circle',
    cityLabel: 'London, United Kingdom · Global',
    region: 'global',
    regionLabel: 'Global',
    searchKeywords: 'london global circle uk europe',
    members: '190+ Members',
    nextEvent: 'Global Meet · Jan 18',
    leadName: 'Zoya Merchant',
    leadRole: 'UK & Europe Diaspora Lead',
    meetingCadence: 'Bi-weekly Thursdays · 6:30 PM GMT in Shoreditch',
    summary:
      'Cross-border diaspora hub bridging Indian founders, LSE/Imperial students, and European angel scouts for live global demo nights.',
    image: IMAGES.campusLondonGlobal,
    alt: 'London skyline featuring Tower Bridge, the River Thames, and The Shard at dusk',
    creditAuthor: 'Ilya Grigorik',
    creditLicense: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:London_Skyline_(125508655).jpeg',
  },
];

export const GALLERY_PHOTOS_NOTE = 'GalleryModal reads directly from GALLERY_RECORDS in ecosystemData.ts to keep every poster single-sourced.';

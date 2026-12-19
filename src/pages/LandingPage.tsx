import React from 'react';
import { Users, Landmark, Zap, Globe, Rocket, ArrowRight } from 'lucide-react';
import {
  IMAGES,
  PROGRAMS,
  PATHWAYS,
  SOCIAL_FEED,
  PageRoute,
  RegionKey,
} from '../data/interactupData';
import { EditorialImage } from '../components/EditorialImage';
import { LogoMark } from '../components/LogoMark';
import { AccordionGallery } from '../components/AccordionGallery';

interface LandingPageProps {
  onNavigate: (route: PageRoute, hash?: string, region?: RegionKey) => void;
  onOpenProgram: (programId: string) => void;
  onOpenJoinCircle: (defaultInterest?: string) => void;
  onOpenGallery: () => void;
}

interface FannedCard {
  src: string;
  alt: string;
  eyebrow: string;
  headline: string;
  subline: string;
  objectPosition?: string;
  tiltClass: string;
}

const FANNED_CARDS: FannedCard[] = [
  {
    src: IMAGES.arcDebateCloseup,
    alt: 'Matte black condenser microphone beside blank cream index cards under warm amber key light',
    eyebrow: 'Open Mic',
    headline: 'Debate & Poise',
    subline: 'Live Weekly Rooms',
    tiltClass: 'md:-rotate-6 md:translate-y-4',
  },
  {
    src: IMAGES.arcWeeklyStage,
    alt: 'Young Indian student speaking expressively inside an intimate evening debate lounge circle',
    eyebrow: 'Weekly Stage',
    headline: 'Build Beyond Degrees',
    subline: '45+ Active Campuses',
    objectPosition: 'object-top',
    tiltClass: 'md:-rotate-3 md:translate-y-1',
  },
  {
    src: IMAGES.arcFounderDuo,
    alt: 'Two young Indian co-founders reviewing a dark tablet prototype in an evening concrete studio',
    eyebrow: 'Co-Founder Lab',
    headline: 'Ship Real Products',
    subline: 'Teams of 1–3 Builders',
    objectPosition: 'object-top',
    tiltClass: 'md:rotate-0 md:translate-y-0 z-10',
  },
  {
    src: IMAGES.arcZeroEquity,
    alt: 'Overhead dark desk with blank strategy notebook, fountain pen, laptop edge, and warm amber lamp',
    eyebrow: 'Zero Equity',
    headline: 'Launch With 6,000+ Peers',
    subline: 'Global Pitch Nights',
    tiltClass: 'md:rotate-3 md:translate-y-1',
  },
  {
    src: IMAGES.arcCommunityRooftop,
    alt: 'Four diverse young builders walking along a rooftop walkway at twilight above city lights',
    eyebrow: 'Diaspora Hubs',
    headline: 'Grow Across Borders',
    subline: 'India, UK & APAC',
    objectPosition: 'object-top',
    tiltClass: 'md:rotate-6 md:translate-y-4',
  },
];

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigate,
  onOpenProgram,
  onOpenJoinCircle,
  onOpenGallery,
}) => {
  const handleProgramCardClick = (programId: string, targetRoute?: PageRoute) => {
    if (targetRoute) {
      onNavigate(targetRoute);
    } else {
      onOpenProgram(programId);
    }
  };

  const handleSocialClick = (socialId: string) => {
    if (socialId === 'gallery') {
      onNavigate('event-gallery');
    } else if (socialId === 'whatsapp') {
      onOpenJoinCircle('Official WhatsApp Community');
    } else if (socialId === 'linkedin') {
      onOpenJoinCircle("National Summit '26 Speaker Updates");
    } else {
      onOpenJoinCircle('Instagram Founder Spotlights');
    }
  };

  return (
    <main id="top">
      {/* 2. Full-Bleed Cinematic Hero */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pt-2 pb-16">
        <div className="relative w-full min-h-[540px] md:min-h-[640px] rounded-3xl overflow-hidden bg-surface-elevated flex items-end">
          <EditorialImage
            src={IMAGES.heroSummit}
            alt="InteractUp national youth public speaking and leadership summit stage with warm dramatic lighting"
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover object-top"
            fallbackLabel="InteractUp National Summit"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/40 to-transparent" />
          <div className="relative z-10 w-full p-8 md:p-16 flex flex-col gap-4 max-w-3xl">
            <h1 className="font-display text-display-hero text-on-canvas text-balance">
              Start to be great.
            </h1>
            <p className="font-body text-body-lg text-on-canvas/90 text-pretty max-w-2xl">
              InteractUp is India&apos;s 100% free global public speaking, leadership, and live-project ecosystem — 6,000+ members across 45+ campuses.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Horizontal Showcase Row ("Programs in Motion") */}
      <section id="programs" className="max-w-7xl mx-auto px-5 md:px-12 py-16">
        <h2 className="font-headline text-headline-lg text-on-canvas mb-8">
          Programs in Motion
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PROGRAMS.map((program) => (
            <button
              key={program.id}
              type="button"
              onClick={() => handleProgramCardClick(program.id, program.targetRoute)}
              className="group flex flex-col gap-4 h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-purple rounded-2xl"
            >
              <div className="overflow-hidden rounded-2xl bg-surface-elevated aspect-[3/4] w-full">
                <EditorialImage
                  src={program.image}
                  alt={program.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-350 ease-out group-hover:scale-105"
                  fallbackLabel={program.shortName}
                />
              </div>
              <h3 className="font-title text-title-md text-on-canvas text-balance group-hover:text-electric-purple-hover transition-colors duration-180">
                {program.title}
              </h3>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Monochrome Impact & Partner Strip (clickable to Impact & Brand page) */}
      <section aria-label="Ecosystem Impact" className="max-w-7xl mx-auto px-5 md:px-12 py-16">
        <div
          onClick={() => onNavigate('impact-brand')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onNavigate('impact-brand');
            }
          }}
          className="group rounded-[24px] bg-[#0B0B0E]/60 hover:bg-[#0B0B0E] border border-white/10 hover:border-electric-purple/40 px-6 md:px-8 py-6 transition-colors cursor-pointer flex flex-col gap-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-purple"
        >
          <div className="flex flex-wrap items-center justify-center md:justify-between gap-6">
            <div className="flex items-center gap-2 text-on-canvas">
              <Users className="w-5 h-5 text-electric-purple shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase tabular-nums text-on-canvas">
                6,000+ MEMBERS
              </span>
            </div>
            <div className="flex items-center gap-2 text-on-canvas">
              <Landmark className="w-5 h-5 text-on-canvas shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase tabular-nums text-on-canvas">
                45+ CAMPUSES
              </span>
            </div>
            <div className="flex items-center gap-2 text-on-canvas">
              <Zap className="w-5 h-5 text-warm-solar-orange shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-on-canvas">
                LIVE PROJECTS
              </span>
            </div>
            <div className="flex items-center gap-2 text-on-canvas">
              <Globe className="w-5 h-5 text-on-canvas shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-on-canvas">
                GLOBAL MEETS
              </span>
            </div>
            <div className="flex items-center gap-2 text-on-canvas">
              <Rocket className="w-5 h-5 text-electric-purple shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-on-canvas">
                STARTUP LAB
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/10">
            <p className="font-body text-body-md text-muted-gray hidden sm:block">
              Zero fees. Zero equity. Built for development &amp; happiness across every stage.
            </p>
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-electric-purple group-hover:text-electric-purple-hover transition-colors whitespace-nowrap ml-auto">
              <span>Explore Full Impact &amp; Brand</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </section>

      {/* 5. Full-Bleed Centered Vision Banner */}
      <section id="vision" className="max-w-7xl mx-auto px-5 md:px-12 py-16">
        <div className="relative w-full min-h-[480px] md:min-h-[540px] rounded-3xl overflow-hidden bg-surface-elevated flex items-center justify-center text-center">
          <EditorialImage
            src={IMAGES.visionBanner}
            alt="Atmospheric side profile silhouette of a leader speaking at a stage microphone"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-center scale-105"
            fallbackLabel="The vision behind the flow"
          />
          <div className="absolute inset-0 bg-canvas/55" />
          <div className="relative z-10 px-8 py-16 max-w-2xl mx-auto flex flex-col items-center gap-6">
            <h2 className="font-display text-display-lg text-on-canvas text-balance">
              The vision behind the flow
            </h2>
            <p className="font-body text-body-lg text-on-canvas/90 text-pretty">
              We believe in the power of young voices to shape the future. From college campuses to boardrooms, from public speaking to live industry execution, InteractUp bridges talent and opportunity.
            </p>
            <button
              type="button"
              onClick={() => onOpenJoinCircle()}
              className="inline-flex items-center justify-center gap-2 bg-electric-purple hover:bg-electric-purple-hover text-on-electric-purple font-label text-label-md px-8 py-4 rounded-full transition-colors duration-180 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-canvas cursor-pointer whitespace-nowrap"
            >
              <span>Find Your Circle</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Expanding Vertical Gallery ("We move with the builders") */}
      <section id="pathways" className="max-w-7xl mx-auto px-5 md:px-12 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-2">
          <h2 className="font-display text-display-lg text-on-canvas text-balance">
            We move with the builders
          </h2>
          <p className="font-body text-body-lg text-muted-gray text-pretty">
            Dedicated pathways for every stage of your journey.
          </p>
        </div>

        <AccordionGallery
          items={PATHWAYS}
          defaultIndex={2}
          expandRatio={0.52}
          trigger="hover"
          parallax={0.5}
          tilt={8}
          showLabels
          orientation="responsive"
          desktopHeight={460}
          gap={10}
          onItemClick={(_, index) => {
            const pathway = PATHWAYS[index];
            if (pathway) {
              onNavigate(pathway.targetRoute, undefined, pathway.targetRegion);
            }
          }}
        />
      </section>

      {/* 7. Community & Social Feed Row ("Seamless Community Flow") */}
      <section id="community" className="max-w-7xl mx-auto px-5 md:px-12 py-24">
        <h2 className="font-headline text-headline-lg text-on-canvas mb-8 max-w-xs text-balance">
          Seamless Community Flow
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {SOCIAL_FEED.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSocialClick(item.id)}
              className="group flex flex-col gap-4 h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-purple rounded-2xl"
            >
              <div className="relative overflow-hidden rounded-2xl bg-black aspect-[3/4] w-full">
                <EditorialImage
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className={`w-full h-full transition-transform duration-350 ease-out group-hover:scale-105 ${
                    item.fit === 'contain' ? 'object-contain p-2' : 'object-cover object-top'
                  }`}
                  fallbackLabel={item.label}
                />
                {item.overlayCaption && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-canvas/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="font-body text-body-md text-on-canvas">
                        {item.overlayCaption}
                      </p>
                    </div>
                  </>
                )}
              </div>
              <span className="font-label text-label-md text-on-canvas group-hover:text-electric-purple-hover transition-colors duration-180">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 8. Closing Kinetic CTA & Fanned Card Arc */}
      <section id="join" className="pt-24 pb-20 md:pb-28 overflow-x-clip overflow-y-visible">
        <div className="max-w-4xl mx-auto px-5 md:px-12 text-center flex flex-col items-center gap-6">
          <LogoMark width={48} height={30} className="text-on-canvas" />

          <h2 className="font-display text-display-lg text-on-canvas text-balance max-w-lg">
            Ready to Move Forward?
          </h2>

          <button
            type="button"
            onClick={() => onOpenJoinCircle('Official WhatsApp Community')}
            className="inline-flex items-center justify-center gap-2 bg-warm-solar-orange hover:bg-warm-solar-orange-hover text-on-warm-solar-orange font-label text-label-md px-8 py-4 rounded-full transition-colors duration-180 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-canvas cursor-pointer whitespace-nowrap"
          >
            <span>Join Official WhatsApp</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Unclipped fanned arc of 5 uniform photographic editorial cards */}
        <div className="max-w-[1380px] mx-auto px-5 md:px-10 mt-14 md:mt-20 pt-8 pb-12 overflow-x-auto md:overflow-visible">
          <div className="flex items-end justify-start md:justify-center gap-4 md:gap-3 lg:gap-4 min-w-max md:min-w-0 px-2 md:px-0 py-4">
            {FANNED_CARDS.map((card, i) => (
              <div
                key={i}
                className={`group relative w-[220px] sm:w-[230px] md:w-[19%] lg:w-[228px] xl:w-[244px] aspect-[3/4] rounded-[22px] overflow-hidden bg-[#0B0B0E] border border-white/15 shrink-0 shadow-2xl transform-gpu transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-4 hover:rotate-0 hover:scale-105 hover:z-30 hover:border-white/40 ${card.tiltClass}`}
              >
                <EditorialImage
                  src={card.src}
                  alt={card.alt}
                  loading="lazy"
                  className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${card.objectPosition ?? ''}`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 pb-6 flex flex-col gap-1">
                  <span className="font-label text-[10px] tracking-[0.14em] uppercase text-white/75">
                    {card.eyebrow}
                  </span>
                  <h3 className="font-headline text-lg leading-snug text-white text-balance">
                    {card.headline}
                  </h3>
                  <p className="font-body text-xs text-white/70">
                    {card.subline}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

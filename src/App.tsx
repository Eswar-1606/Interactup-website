import React, { useState, useEffect, useCallback } from 'react';
import { PageRoute, RegionKey, ChapterItem } from './data/interactupData';
import { Header } from './components/Header';
import { Footer, FooterModalType } from './components/Footer';
import { EcosystemDrawer } from './components/EcosystemDrawer';
import {
  JoinCircleModal,
  ProgramModal,
  ChapterModal,
  GalleryModal,
  InfoModal,
} from './components/Modals';
import { LandingPage } from './pages/LandingPage';
import { CompetitionDetailPage } from './pages/CompetitionDetailPage';
import { CampusDirectoryPage } from './pages/CampusDirectoryPage';
import { StartupLaunchPage } from './pages/StartupLaunchPage';
import { SpeakBoothPage } from './pages/SpeakBoothPage';
import { StreakArenaPage } from './pages/StreakArenaPage';
import { EventGalleryPage } from './pages/EventGalleryPage';
import { ImpactBrandPage } from './pages/ImpactBrandPage';
import { ImmersionPage } from './pages/ImmersionPage';
import { CircleMatchesPage } from './pages/CircleMatchesPage';
import { AnnouncementsPage } from './pages/AnnouncementsPage';
import { CoreCommitteePage } from './pages/CoreCommitteePage';
import { MindNutrientsPage } from './pages/MindNutrientsPage';

const PAGE_TITLES: Record<PageRoute, string> = {
  landing: 'InteractUp — Start to be great.',
  immersion: 'Immersion — InteractUp',
  'speak-booth': 'Speak Booth — InteractUp',
  'streak-arena': 'Streak Arena — InteractUp',
  competitions: "Be a Co-Founder: Build India's Next Social Experiences Brand — InteractUp",
  'circle-matches': 'Circle Matches — InteractUp',
  'event-gallery': 'Event Gallery — InteractUp',
  announcements: 'Announcements — InteractUp',
  'mind-nutrients': 'Mind Nutrients — InteractUp',
  'impact-brand': 'Impact & Brand — InteractUp',
  'core-committee': 'National Core Committee — InteractUp',
  campuses: 'InteractUp — 45+ Campuses. One Movement.',
  'startup-launch': 'Startup Launch & Pitch Application — InteractUp',
};

const VALID_ROUTES: PageRoute[] = [
  'landing',
  'immersion',
  'speak-booth',
  'streak-arena',
  'competitions',
  'circle-matches',
  'event-gallery',
  'announcements',
  'mind-nutrients',
  'impact-brand',
  'core-committee',
  'campuses',
  'startup-launch',
];

function parseRouteFromHash(rawHash: string): PageRoute {
  const cleaned = rawHash.replace(/^#\/?/, '').trim();
  if (VALID_ROUTES.includes(cleaned as PageRoute)) {
    return cleaned as PageRoute;
  }
  return 'landing';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    parseRouteFromHash(window.location.hash)
  );
  const [campusRegion, setCampusRegion] = useState<RegionKey>('all');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [joinCircleTrack, setJoinCircleTrack] = useState<string | null>(null);
  const [activeProgramId, setActiveProgramId] = useState<string | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<ChapterItem | null>(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [footerInfoType, setFooterInfoType] = useState<FooterModalType | null>(null);

  useEffect(() => {
    document.title = PAGE_TITLES[route];
  }, [route]);

  // Browser back / forward hash routing
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRouteFromHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Cmd/Ctrl + K quick switcher for Full Ecosystem Drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setDrawerOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = useCallback(
    (nextRoute: PageRoute, sectionHash?: string, region?: RegionKey) => {
      if (region) {
        setCampusRegion(region);
      } else if (nextRoute === 'campuses' && route !== 'campuses') {
        setCampusRegion('all');
      }

      setRoute(nextRoute);
      const targetHash = nextRoute === 'landing' ? '#/' : `#/${nextRoute}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }

      if (sectionHash) {
        requestAnimationFrame(() => {
          window.setTimeout(() => {
            const el = document.getElementById(sectionHash);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 50);
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [route]
  );

  const openJoinCircle = useCallback((interest?: string) => {
    setJoinCircleTrack(interest || 'Official WhatsApp Community');
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-canvas text-on-canvas">
      <Header
        currentRoute={route}
        onNavigate={(nextRoute, hash) => handleNavigate(nextRoute, hash)}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      {route === 'landing' && (
        <LandingPage
          onNavigate={handleNavigate}
          onOpenProgram={(id) => setActiveProgramId(id)}
          onOpenJoinCircle={openJoinCircle}
          onOpenGallery={() => setGalleryOpen(true)}
        />
      )}

      {route === 'immersion' && (
        <ImmersionPage onOpenJoinCircle={openJoinCircle} />
      )}

      {route === 'speak-booth' && (
        <SpeakBoothPage onOpenJoinCircle={openJoinCircle} />
      )}

      {route === 'streak-arena' && (
        <StreakArenaPage onOpenJoinCircle={openJoinCircle} />
      )}

      {route === 'competitions' && (
        <CompetitionDetailPage
          onNavigate={handleNavigate}
          onOpenProgram={(id) => setActiveProgramId(id)}
          onOpenJoinCircle={(interest) =>
            openJoinCircle(interest || 'Be a Co-Founder Competition')
          }
        />
      )}

      {route === 'circle-matches' && (
        <CircleMatchesPage onOpenJoinCircle={openJoinCircle} />
      )}

      {route === 'event-gallery' && <EventGalleryPage />}

      {route === 'announcements' && (
        <AnnouncementsPage
          onNavigate={(nextRoute) => handleNavigate(nextRoute)}
          onOpenJoinCircle={openJoinCircle}
        />
      )}

      {route === 'mind-nutrients' && <MindNutrientsPage />}

      {route === 'impact-brand' && (
        <ImpactBrandPage onOpenJoinCircle={openJoinCircle} />
      )}

      {route === 'core-committee' && (
        <CoreCommitteePage onOpenJoinCircle={openJoinCircle} />
      )}

      {route === 'campuses' && (
        <CampusDirectoryPage
          initialRegion={campusRegion}
          onNavigate={(nextRoute) => handleNavigate(nextRoute)}
          onSelectChapter={(chapter) => setSelectedChapter(chapter)}
        />
      )}

      {route === 'startup-launch' && <StartupLaunchPage />}

      <Footer
        onNavigate={(nextRoute) => handleNavigate(nextRoute)}
        onOpenInfo={(type) => setFooterInfoType(type)}
      />

      {/* Full Ecosystem Slide-Over Drawer (also toggled via Cmd/Ctrl + K) */}
      <EcosystemDrawer
        open={drawerOpen}
        currentRoute={route}
        onClose={() => setDrawerOpen(false)}
        onNavigate={(nextRoute) => handleNavigate(nextRoute)}
        onOpenJoinCircle={openJoinCircle}
      />

      {/* Interactive Modals */}
      {joinCircleTrack !== null && (
        <JoinCircleModal
          defaultInterest={joinCircleTrack}
          onClose={() => setJoinCircleTrack(null)}
          onNavigate={(nextRoute) => handleNavigate(nextRoute)}
        />
      )}

      {activeProgramId !== null && (
        <ProgramModal
          programId={activeProgramId}
          onClose={() => setActiveProgramId(null)}
          onJoinCircle={(track) => setJoinCircleTrack(track)}
          onNavigate={(nextRoute) => handleNavigate(nextRoute)}
        />
      )}

      {selectedChapter !== null && (
        <ChapterModal
          chapter={selectedChapter}
          onClose={() => setSelectedChapter(null)}
          onJoinChapter={(chapterName) =>
            setJoinCircleTrack(`${chapterName} Circle`)
          }
        />
      )}

      {galleryOpen && (
        <GalleryModal
          onClose={() => setGalleryOpen(false)}
          onOpenFullPage={() => handleNavigate('event-gallery')}
        />
      )}

      {footerInfoType !== null && (
        <InfoModal
          type={footerInfoType}
          onClose={() => setFooterInfoType(null)}
          onOpenJoin={() => openJoinCircle('Official WhatsApp Community')}
        />
      )}
    </div>
  );
}

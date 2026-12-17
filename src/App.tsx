import { Suspense, lazy } from 'react';
import { MotionConfig } from 'framer-motion';
import { NavigationHUD } from './components/layout/NavigationHUD';
import { usePresentationNavigation } from './hooks/usePresentation';
import { Section01Hero } from './sections/Section01Hero';

const Section02Problem = lazy(() =>
  import('./sections/Section02Problem').then((m) => ({ default: m.Section02Problem }))
);
const Section03Solution = lazy(() =>
  import('./sections/Section03Solution').then((m) => ({ default: m.Section03Solution }))
);
const Section04Sensors = lazy(() =>
  import('./sections/Section04Sensors').then((m) => ({ default: m.Section04Sensors }))
);
const Section05Architecture = lazy(() =>
  import('./sections/Section05Architecture').then((m) => ({ default: m.Section05Architecture }))
);
const Section06AI = lazy(() =>
  import('./sections/Section06AI').then((m) => ({ default: m.Section06AI }))
);
const Section07Dashboard = lazy(() =>
  import('./sections/Section07Dashboard').then((m) => ({ default: m.Section07Dashboard }))
);
const Section08Prototype = lazy(() =>
  import('./sections/Section08Prototype').then((m) => ({ default: m.Section08Prototype }))
);
const Section09Roadmap = lazy(() =>
  import('./sections/Section09Roadmap').then((m) => ({ default: m.Section09Roadmap }))
);

function SectionFallback() {
  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center border-t border-[#E9EDF2] bg-[#F7F8FA]">
      <div className="font-mono text-xs uppercase tracking-widest text-[#1677FF]">
        Loading WATT DNA Module…
      </div>
    </div>
  );
}

export function App() {
  const {
    activeIndex,
    scrollProgress,
    presentationMode,
    setPresentationMode,
    isFullscreen,
    toggleFullscreen,
    scrollToSection,
  } = usePresentationNavigation();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFFFF] text-[#20252B]">
        <NavigationHUD
          activeIndex={activeIndex}
          scrollProgress={scrollProgress}
          presentationMode={presentationMode}
          onTogglePresentationMode={() => setPresentationMode((v) => !v)}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onNavigate={scrollToSection}
        />

        <main>
          <Section01Hero onExplore={() => scrollToSection(1)} />

          <Suspense fallback={<SectionFallback />}>
            <Section02Problem />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <Section03Solution />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <Section04Sensors />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <Section05Architecture />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <Section06AI />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <Section07Dashboard />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <Section08Prototype />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <Section09Roadmap onBackToTop={() => scrollToSection(0)} />
          </Suspense>
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;

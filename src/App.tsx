import { useState, useEffect, useRef } from 'react';
import {
  MotionConfig,
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BannerSection } from './components/BannerSection';
import { WorkSection } from './components/WorkSection';
import { AboutSection } from './components/AboutSection';
import { ProcessSection } from './components/ProcessSection';
import { StackSection } from './components/StackSection';
import { Footer } from './components/Footer';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { CASE_STUDIES, type CaseStudy } from './data/portfolioData';
import { smoothScrollToHash } from './utils/scroll';

function getProjectFromLocation(): CaseStudy | null {
  const match = window.location.pathname.match(/^\/work\/([^/]+)\/?$/);
  if (!match) return null;
  return CASE_STUDIES.find((item) => item.id === match[1]) ?? null;
}

export function App() {
  const [activeProject, setActiveProject] = useState<CaseStudy | null>(() =>
    getProjectFromLocation()
  );
  const [transitionKey, setTransitionKey] = useState(0);
  const pendingHashRef = useRef<string | undefined>(undefined);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onPopState = () => {
      const next = getProjectFromLocation();
      if (!next) {
        pendingHashRef.current = window.location.hash || '#work';
      } else {
        pendingHashRef.current = undefined;
      }
      setActiveProject(next);
      setTransitionKey((k) => k + 1);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToProject = (project: CaseStudy) => {
    pendingHashRef.current = undefined;
    const url = `/work/${project.id}`;
    if (activeProject) {
      // Replace current project entry so browser Back returns to the portfolio list instead of stepping through every viewed project
      window.history.replaceState({}, '', url);
    } else {
      window.history.pushState({}, '', url);
    }
    setActiveProject(project);
    setTransitionKey((k) => k + 1);
  };

  const navigateToHome = (hash?: string) => {
    pendingHashRef.current = hash;
    window.history.pushState({}, '', hash ? `/${hash}` : '/');
    setActiveProject(null);
    setTransitionKey((k) => k + 1);
  };

  const handleExitComplete = () => {
    const hash = pendingHashRef.current;
    pendingHashRef.current = undefined;
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    let attempts = 0;
    const tryScroll = () => {
      if (smoothScrollToHash(hash)) {
        return;
      }
      if (attempts < 20) {
        attempts += 1;
        window.setTimeout(tryScroll, 30);
      }
    };

    window.setTimeout(tryScroll, 20);
  };

  const pageKey = activeProject ? activeProject.id : 'home';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#000000] text-[#FFFFFF]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#B8FF34] focus:text-[#000000] font-mono text-xs uppercase tracking-wider rounded-[3px]"
        >
          Skip to main content
        </a>

        {/* Global Scroll Progress Hairline */}
        {!prefersReducedMotion && (
          <motion.div
            style={{ scaleX: smoothScrollProgress }}
            className="fixed left-0 top-0 z-40 h-[2px] w-full origin-left bg-[#B8FF34]/75 pointer-events-none"
            aria-hidden="true"
          />
        )}

        {/* Editorial Lime Route Transition Bar */}
        {transitionKey > 0 && !prefersReducedMotion && (
          <motion.div
            key={`bar-${transitionKey}`}
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: [0, 1, 1], opacity: [1, 1, 0] }}
            transition={{ duration: 0.55, times: [0, 0.55, 1], ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-0 top-0 z-50 h-[3px] w-full origin-left bg-[#B8FF34] pointer-events-none"
            aria-hidden="true"
          />
        )}

        <Navbar onNavigateHome={activeProject ? navigateToHome : undefined} />

        <main id="main-content">
          <AnimatePresence mode="wait" onExitComplete={handleExitComplete}>
            <motion.div
              key={pageKey}
              initial={prefersReducedMotion ? false : { opacity: 0.001, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -24 }}
              transition={{
                type: 'spring',
                stiffness: 170,
                damping: 32,
                mass: 0.85,
              }}
              className="will-change-transform"
            >
              {activeProject ? (
                <ProjectDetailPage
                  project={activeProject}
                  onNavigateHome={navigateToHome}
                  onSelectProject={navigateToProject}
                />
              ) : (
                <>
                  <Hero />
                  <BannerSection />
                  <WorkSection onSelectProject={navigateToProject} />
                  <AboutSection />
                  <ProcessSection />
                  <StackSection />
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;

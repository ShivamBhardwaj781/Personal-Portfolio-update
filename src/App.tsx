import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useScrollLayers } from '@/components/motion/useScrollLayers';
import HomePage from '@/pages/HomePage';
import CaseStudyPage from '@/pages/CaseStudyPage';
import NotFoundPage from '@/pages/NotFoundPage';

/** Runs scroll layering for a page and fades it in and out between routes. */
function Page({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useScrollLayers(ref);
  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduce ? undefined : { opacity: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

/** New page: start at the top, instantly. Hash links (/#work): scroll to the section once it has rendered. */
function useRouteScroll() {
  const { pathname, hash, key } = useLocation();
  const lastPath = useRef(pathname);

  useLayoutEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }, []);

  useEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    if (!hash) {
      if (!samePage) window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    let tries = 0;
    let timer = 0;
    const go = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        const smooth = samePage && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' });
      } else if (tries++ < 20) {
        timer = window.setTimeout(go, 50);
      }
    };
    // Wait for the page transition to mount the target.
    timer = window.setTimeout(go, samePage ? 0 : 60);
    return () => window.clearTimeout(timer);
  }, [pathname, hash, key]);
}

export default function App() {
  const location = useLocation();
  useRouteScroll();

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-ember focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[150] h-[2px]">
        <div id="scroll-progress" className="h-full origin-left scale-x-0 bg-ember" />
      </div>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Page><HomePage /></Page>} />
            <Route path="/work/:slug" element={<Page><CaseStudyPage /></Page>} />
            <Route path="*" element={<Page><NotFoundPage /></Page>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  );
}

// Adapted from the Medivaulta website (same author). Section content opts in to the rise with data-layer-content.
// Scroll layering for every page, with GSAP ScrollTrigger.
//
// Each top-level section of a page is a "sheet":
// - it overlaps the one before it, with rounded top corners and a shadow (static CSS: .layer-sheet in index.css);
// - as it scrolls up over the previous sheet, that sheet sinks back: it scales down a little, dims, and slows down
//   (moves at ~70% of scroll speed), so the new sheet visibly slides over it;
// - its corners flatten as it reaches the top of the screen, and its content rises slightly behind it.
// Elements with data-speed="0.6" (or "1.2") inside a section get parallax as that section scrolls away: below 1 is
// slower than the page, above 1 is faster.
//
// No pinning, so long sections, sticky elements and forms keep their normal layout. Dimming is a ::after overlay
// (never opacity on text), so contrast checks and readability are unaffected at rest. GSAP is imported on demand.
// Reduced motion: the sheets keep their static look, nothing moves.
import { useEffect, type RefObject } from 'react';
import { useReducedMotion } from 'motion/react';

const isTransparent = (c: string) => c === 'transparent' || /rgba\(.*,\s*0\)$/.test(c);

/** `root` is the page's wrapper. The reading-progress bar is the #scroll-progress element in the app shell. */
export function useScrollLayers(root: RefObject<HTMLElement | null>) {
  const reduce = useReducedMotion() ?? false;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const sections = [...el.querySelectorAll<HTMLElement>('section')].filter((s) => !s.parentElement?.closest('section'));

    // Static layering: works with or without GSAP.
    sections.forEach((s, i) => {
      s.classList.add('layer-base');
      s.style.zIndex = String(i + 1);
      if (i > 0) s.classList.add('layer-sheet');
      // A sheet needs an opaque background, or the one underneath would show through it.
      if (isTransparent(getComputedStyle(s).backgroundColor)) s.classList.add('layer-fill');
    });
    const undoStatic = () =>
      sections.forEach((s) => {
        s.classList.remove('layer-base', 'layer-sheet', 'layer-fill');
        s.style.zIndex = '';
      });
    if (reduce || sections.length < 2) return undoStatic;

    let cancelled = false;
    let revert = () => {};
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      .then(([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          sections.forEach((next, i) => {
            if (i === 0) return;
            const prev = sections[i - 1];
            // How far the previous sheet lags behind. Tied to its own height, so a short section (a stat strip) is
            // never pushed under the next one while it is still mid-screen.
            const lag = () => Math.min(window.innerHeight * 0.25, prev.offsetHeight * 0.2);

            gsap.fromTo(
              prev,
              { y: 0, scale: 1, '--layer-dim': 0 },
              {
                y: lag,
                scale: 0.95,
                '--layer-dim': 0.22,
                transformOrigin: '50% 100%',
                ease: 'none',
                immediateRender: false,
                scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true, invalidateOnRefresh: true },
              },
            );

            gsap.to(next, {
              borderTopLeftRadius: 0,
              borderTopRightRadius: 0,
              ease: 'none',
              scrollTrigger: { trigger: next, start: 'top 30%', end: 'top top', scrub: true },
            });

            const content = next.querySelector<HTMLElement>(':scope > [data-layer-content]');
            if (content) {
              gsap.fromTo(
                content,
                { y: () => Math.min(70, next.offsetHeight * 0.12) },
                { y: 0, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 35%', scrub: true, invalidateOnRefresh: true } },
              );
            }
          });

          el.querySelectorAll<HTMLElement>('[data-speed]').forEach((item) => {
            const speed = Number(item.dataset.speed) || 1;
            const section = item.closest('section') ?? item;
            gsap.to(item, {
              y: () => (1 - speed) * section.offsetHeight * 0.5,
              ease: 'none',
              scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
            });
          });

          const bar = document.getElementById('scroll-progress');
          if (bar) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
        }, el);

        // Heights settle after fonts, images and lazy sections load. refresh(true) waits until any scroll in progress
        // has stopped: a forced refresh mid-scroll resets the scroll position and the page seems to move by itself.
        const refresh = () => ScrollTrigger.refresh(true);
        const timer = window.setTimeout(refresh, 1200);
        document.fonts?.ready.then(() => !cancelled && refresh());
        window.addEventListener('load', refresh);
        // Content that loads or expands later (the commit timeline, "Show all") changes the page's height: re-measure
        // then too, still only once scrolling has stopped.
        let height = el.offsetHeight;
        const ro = new ResizeObserver(() => {
          if (Math.abs(el.offsetHeight - height) < 2) return;
          height = el.offsetHeight;
          refresh();
        });
        ro.observe(el);
        revert = () => {
          window.clearTimeout(timer);
          window.removeEventListener('load', refresh);
          ro.disconnect();
          ctx.revert();
        };
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      revert();
      undoStatic();
    };
  }, [root, reduce]);
}

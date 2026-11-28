// A site's full-page capture inside a browser frame, scrolled by the page's own scroll (GSAP ScrollTrigger, scrubbed).
// - PinnedScreen: one per case study. The frame fills the screen under the navbar, close to the site's real size, and
//   stays there while the visitor scrolls through the whole capture; then it lets go. Phones get the phone-width
//   capture, in tiles that load just ahead of what's on screen. A "Skip" link jumps past it.
// - PassingScreen: a 16:10 card whose capture runs down while `trigger` (or the frame itself) crosses the screen.
//   `maxTravel` caps how far it runs, so a long site pages by at a readable pace instead of racing past. With `phone`,
//   phones get the top of the phone-width capture instead of a shrunken desktop page. (The home page's big screen is
//   PagedScreen, which follows the mouse, not the scroll.)
// A thumb on the right edge shows how far down the page you are. Nothing moves on its own.
// Reduced motion: the pinned frame becomes an ordinary box you can focus and scroll; a passing one shows the top.
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type MouseEvent, type RefObject } from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { MOBILE_TILE, type FullPage } from '@/data/projects';
import { cn } from '@/lib/utils';
import { BrowserFrame } from './BrowserFrame';

/** Distance from the top of the screen to the pinned frame: clears the floating navbar. */
const PIN_TOP = 84;
const PHONE_QUERY = '(max-width: 639px)';
/** Phone capture: 390 CSS px wide, files at 2×. */
const PHONE_W = 390;

function usePhone() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(PHONE_QUERY);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false,
  );
}

interface Scrub {
  trigger: () => Element | null;
  start: string;
  end: string;
  /** Most it may travel, in rendered px. Must be a stable function. */
  maxTravel?: () => number;
}

/** Scrubs `moving` (and the thumb) from the top of the capture to its bottom over the given scroll range. */
function useScrub(
  view: RefObject<HTMLDivElement | null>,
  moving: RefObject<HTMLElement | null>,
  thumb: RefObject<HTMLSpanElement | null>,
  scrub: Scrub | null,
  onProgress?: RefObject<((p: number) => void) | null>,
) {
  const { trigger, start, end, maxTravel } = scrub ?? {};
  useEffect(() => {
    if (!trigger || !start || !end) return;
    let cancelled = false;
    let revert = () => {};
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      .then(([{ default: gsap }, { ScrollTrigger }]) => {
        const v = view.current;
        const m = moving.current;
        const t = thumb.current;
        const el = trigger();
        if (cancelled || !v || !m || !el) return;
        gsap.registerPlugin(ScrollTrigger);
        // The thumb is as tall, relative to its track, as the frame is relative to the whole capture.
        const sizeThumb = () => {
          if (t) t.style.height = `${Math.max(6, Math.min(100, (v.clientHeight / Math.max(1, m.offsetHeight)) * 100))}%`;
        };
        sizeThumb();
        ScrollTrigger.addEventListener('refreshInit', sizeThumb);
        const ctx = gsap.context(() => {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: el, start, end, scrub: 0.35, invalidateOnRefresh: true, onUpdate: (self) => onProgress?.current?.(self.progress) },
          });
          const full = () => Math.max(0, m.offsetHeight - v.clientHeight);
          const travel = () => Math.min(full(), maxTravel ? maxTravel() : Infinity);
          tl.fromTo(m, { y: 0 }, { y: () => -travel(), ease: 'none' }, 0);
          // The thumb shows where on the whole page the frame has got to.
          if (t?.parentElement) tl.fromTo(t, { y: 0 }, { y: () => (full() ? travel() / full() : 0) * (t.parentElement!.clientHeight - t.offsetHeight), ease: 'none' }, 0);
        });
        // No ScrollTrigger.refresh() here: a new trigger measures itself, and a forced refresh mid-scroll resets the
        // scroll position, which feels like the page scrolling on its own. PinnedScreen asks for a safe refresh when
        // it changes the page's height.
        revert = () => {
          ScrollTrigger.removeEventListener('refreshInit', sizeThumb);
          ctx.revert();
        };
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      revert();
    };
  }, [view, moving, thumb, trigger, start, end, maxTravel, onProgress]);
}

function Thumb({ thumb, tone }: { thumb: RefObject<HTMLSpanElement | null>; tone: 'ink' | 'paper' }) {
  return (
    <span aria-hidden className={cn('pointer-events-none absolute inset-y-2 right-1.5 w-[3px] rounded-full', tone === 'ink' ? 'bg-white/10' : 'bg-black/10')}>
      <span ref={thumb} className="block h-[10%] w-full rounded-full bg-ember" />
    </span>
  );
}

/** The phone capture as a column of tiles. Tiles past `loaded` keep their space but don't download yet. */
function PhoneTiles({ mobile, loaded, alt }: { mobile: NonNullable<FullPage['mobile']>; loaded: number; alt: string }) {
  return (
    <>
      {mobile.tiles.map((src, i) => {
        const h = Math.min(MOBILE_TILE, mobile.height - i * MOBILE_TILE);
        return (
          <div key={src} className="relative w-full bg-white/[0.03]" style={{ aspectRatio: `${PHONE_W} / ${h}` }}>
            {i <= loaded && (
              <img
                src={src}
                width={PHONE_W * 2}
                height={h * 2}
                alt={i === 0 ? alt : ''}
                decoding="async"
                className="absolute inset-0 block size-full"
              />
            )}
          </div>
        );
      })}
    </>
  );
}

export function PinnedScreen({
  full,
  name,
  alt,
  url,
  caption,
  skipTo,
}: {
  full: FullPage;
  name: string;
  alt: string;
  url?: string;
  caption: string;
  /** Id of the element the "Skip" link jumps to. */
  skipTo: string;
}) {
  const reduce = useReducedMotion() ?? false;
  const phone = usePhone() && !!full.mobile;
  const wrap = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const moving = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  const [extra, setExtra] = useState(0);
  const [loaded, setLoaded] = useState(1);

  // How long the frame stays pinned: a little over half as far as the capture travels, between one and seven screens.
  useEffect(() => {
    const v = view.current;
    const m = moving.current;
    if (reduce || !v || !m) return;
    const measure = () => {
      const travel = m.offsetHeight - v.clientHeight;
      const vh = document.documentElement.clientHeight;
      const next = Math.round(Math.min(7 * vh, Math.max(vh, travel * 0.55)));
      setExtra((e) => (Math.abs(e - next) < 24 ? e : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(v);
    ro.observe(m);
    return () => ro.disconnect();
  }, [reduce, phone]);

  // Phone tiles: keep two screens ahead of what's showing.
  const reach = useCallback((offset: number) => {
    const v = view.current;
    if (!v) return;
    const tileH = (v.clientWidth * MOBILE_TILE) / PHONE_W;
    const next = Math.floor((offset + v.clientHeight * 3) / tileH);
    setLoaded((l) => (next > l ? next : l));
  }, []);
  const onProgress = useRef<((p: number) => void) | null>(null);
  useEffect(() => {
    onProgress.current = phone
      ? (p) => {
          const v = view.current;
          const m = moving.current;
          if (v && m) reach(p * (m.offsetHeight - v.clientHeight));
        }
      : null;
  }, [phone, reach]);

  // The spacer changes the page's height, so every trigger below must re-measure: safely, once scrolling has stopped.
  useEffect(() => {
    if (!extra) return;
    let cancelled = false;
    import('gsap/ScrollTrigger')
      .then(({ ScrollTrigger }) => !cancelled && ScrollTrigger.refresh(true))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [extra]);

  const getWrap = useCallback(() => wrap.current, []);
  useScrub(view, moving, thumb, reduce || !extra ? null : { trigger: getWrap, start: `top ${PIN_TOP}px`, end: `+=${extra}` }, onProgress);

  const skip = (e: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(skipTo);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div ref={wrap}>
      <figure className={cn(!reduce && 'sticky')} style={reduce ? undefined : { top: PIN_TOP }}>
        <BrowserFrame url={url}>
          <div
            ref={view}
            // Screen height minus the navbar gap, the browser toolbar and the caption (up to three lines on phones).
            className={cn(
              'relative h-[max(320px,calc(100svh-238px))] bg-ink-3 sm:h-[max(320px,calc(100svh-196px))]',
              reduce ? 'overflow-y-auto overscroll-contain' : 'overflow-hidden',
            )}
            onScroll={reduce && phone ? (e) => reach(e.currentTarget.scrollTop) : undefined}
            {...(reduce ? { tabIndex: 0, role: 'region', 'aria-label': `${name}: the full page. Scroll inside to see all of it.` } : {})}
          >
            <div ref={moving}>
              {phone ? (
                <PhoneTiles mobile={full.mobile!} loaded={loaded} alt={alt} />
              ) : (
                <img
                  src={full.src}
                  srcSet={`${full.small} 960w, ${full.src} 1440w`}
                  sizes="(min-width: 768px) 1440px, 960px"
                  width={1440}
                  height={full.height}
                  alt={alt}
                  decoding="async"
                  className="block h-auto w-full max-w-none"
                />
              )}
            </div>
            {!reduce && <Thumb thumb={thumb} tone="ink" />}
          </div>
        </BrowserFrame>
        <figcaption className="mt-3 flex items-start justify-between gap-4 font-mono text-xs text-on-ink-muted">
          <span className="min-w-0">
            {caption} <span className="hidden text-on-ink sm:inline">{reduce ? 'Scroll inside the frame for the whole page.' : 'Keep scrolling to run through the whole page.'}</span>
          </span>
          <a
            href={`#${skipTo}`}
            onClick={skip}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 text-on-ink transition-colors hover:border-ember hover:text-ember"
          >
            Skip <ArrowDown className="size-3.5" aria-hidden />
            <span className="sr-only">the full-page preview, to the case study</span>
          </a>
        </figcaption>
      </figure>
      {!reduce && <div aria-hidden style={{ height: extra }} />}
    </div>
  );
}

export function PassingScreen({
  full,
  alt,
  url,
  tone = 'ink',
  phone = false,
  trigger,
  start = 'top bottom',
  end = 'bottom top',
  maxTravel,
  sizes = '(min-width: 1024px) 560px, 200px',
  className,
}: {
  full: FullPage;
  alt: string;
  url?: string;
  tone?: 'ink' | 'paper';
  /** On phones, show the top of the phone-width capture (when there is one). */
  phone?: boolean;
  /** The element whose trip across the screen drives the scroll. Defaults to the frame. */
  trigger?: () => Element | null;
  start?: string;
  end?: string;
  maxTravel?: () => number;
  sizes?: string;
  className?: string;
}) {
  const reduce = useReducedMotion() ?? false;
  const onPhone = usePhone() && phone && !!full.mobile;
  const view = useRef<HTMLDivElement>(null);
  const moving = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  const self = useCallback(() => view.current, []);
  useScrub(view, moving, thumb, reduce ? null : { trigger: trigger ?? self, start, end, maxTravel });
  // The first phone tile: about two screens of the phone site, which scrolls past at roughly the page's own pace.
  const tileH = onPhone ? Math.min(MOBILE_TILE, full.mobile!.height) : 0;

  return (
    <BrowserFrame url={url} tone={tone} className={className}>
      <div ref={view} className={cn('relative overflow-hidden', onPhone ? 'aspect-[3/4]' : 'aspect-[16/10]', tone === 'ink' ? 'bg-ink-3' : 'bg-paper-2')}>
        <div ref={moving}>
          {onPhone ? (
            <img
              src={full.mobile!.tiles[0]}
              width={PHONE_W * 2}
              height={tileH * 2}
              alt={alt}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full max-w-none"
            />
          ) : (
            <img
              src={full.texture}
              srcSet={`${full.texture} 640w, ${full.small} 960w, ${full.src} 1440w`}
              sizes={sizes}
              width={1440}
              height={full.height}
              alt={alt}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full max-w-none"
            />
          )}
        </div>
        {!reduce && <Thumb thumb={thumb} tone={tone} />}
      </div>
    </BrowserFrame>
  );
}

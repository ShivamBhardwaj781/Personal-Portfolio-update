// A product's site one screen at a time, in a flat 16:10 browser frame, so every screen is shown whole.
// - At rest it shows the top of the site. While the mouse is on it (`playing`), it steps down the full-page capture one
//   screen (1440 × 900 of the capture) at a time and loops; when the mouse leaves, it goes back to the top.
// - Below the frame: back/next arrows that work by hand at any time, one bar per screen showing where you are, and a
//   count. Reduced motion: no stepping on its own, and the change is instant.
// - Nothing here follows the page's scroll.
import { useEffect, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { FullPage } from '@/data/projects';
import { cn } from '@/lib/utils';
import { BrowserFrame } from './BrowserFrame';
import { STAGE_SIZES } from './stage';

/** One 16:10 screen of a 1440-wide capture. */
const SCREEN = 900;
/** How long after the mouse arrives the first step comes, and then how long each screen stays. */
const FIRST_MS = 900;
const EVERY_MS = 1900;

/** Top of each screen in the capture. The last one is lined up with the bottom of the page, so it is whole too. */
function stopsOf(height: number) {
  const n = Math.max(1, Math.ceil((height - 40) / SCREEN));
  return Array.from({ length: n }, (_, k) => Math.max(0, Math.min(k * SCREEN, height - SCREEN)));
}

export function PagedScreen({
  full,
  url,
  name,
  playing,
  children,
  className,
}: {
  full: FullPage;
  url?: string;
  /** Product name, for the controls' labels. */
  name: string;
  /** True while the mouse is on the stage. */
  playing: boolean;
  /** Laid over the screen (e.g. a link to the case study). */
  children?: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion() ?? false;
  const stops = stopsOf(full.height);
  const count = stops.length;
  const [page, setPage] = useState(0);

  // When the mouse leaves, go back to the top (adjusting state during render, not in an effect).
  const [wasPlaying, setWasPlaying] = useState(playing);
  if (playing !== wasPlaying) {
    setWasPlaying(playing);
    if (!playing) setPage(0);
  }

  // While the mouse is on it: the next screen after a pause. A click on the controls restarts the pause.
  useEffect(() => {
    if (!playing || reduce || count < 2) return;
    const id = window.setTimeout(() => setPage((p) => (p + 1) % count), page === 0 ? FIRST_MS : EVERY_MS);
    return () => window.clearTimeout(id);
  }, [playing, reduce, count, page]);

  const go = (p: number) => setPage(((p % count) + count) % count);
  const arrow = 'grid size-8 shrink-0 place-items-center rounded-full border border-white/12 text-on-ink-muted transition-colors hover:border-ember hover:text-ember';

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <BrowserFrame url={url} className="shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)]">
        <div className="relative aspect-[16/10] overflow-hidden bg-ink-3">
          <div
            className={cn('relative', !reduce && 'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]')}
            style={{ transform: `translateY(${(-stops[Math.min(page, count - 1)] / full.height) * 100}%)` }}
          >
            {/* A light copy underneath, so the screen is never blank while the sharp one decodes. */}
            <img src={full.texture} alt="" aria-hidden decoding="async" className="absolute inset-x-0 top-0 block w-full" />
            <img
              src={full.src}
              srcSet={`${full.small} 960w, ${full.src} 1440w`}
              sizes={STAGE_SIZES}
              width={1440}
              height={full.height}
              alt=""
              loading="eager"
              decoding="async"
              className="relative block h-auto w-full max-w-none"
            />
          </div>
          {children}
        </div>
      </BrowserFrame>

      {count > 1 && (
        <div className="flex items-center gap-3">
          <button type="button" className={arrow} onClick={() => go(page - 1)} aria-label={`Previous screen of ${name}`}>
            <ChevronLeft className="size-4" aria-hidden />
          </button>
          <div aria-hidden className="flex min-w-0 flex-1 items-center gap-1">
            {stops.map((_, k) => (
              <span
                key={k}
                className={cn('block h-1 min-w-0 flex-1 rounded-full transition-colors duration-300', k === page ? 'bg-ember' : k < page ? 'bg-ember/45' : 'bg-white/15')}
              />
            ))}
          </div>
          <span className="sr-only">
            Screen {page + 1} of {count}
          </span>
          <span aria-hidden className="w-14 shrink-0 text-right font-mono text-xs tabular-nums text-on-ink-muted">
            {String(page + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <button type="button" className={arrow} onClick={() => go(page + 1)} aria-label={`Next screen of ${name}`}>
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}

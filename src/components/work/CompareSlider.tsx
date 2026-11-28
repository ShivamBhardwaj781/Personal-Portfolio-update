// Drag to compare a screen before my commits and after them. Pointer, touch and keyboard (a range input behind the
// handle) all move the divider; vertical swipes still scroll the page. It nudges itself once when it first comes into
// view, so it reads as draggable, unless the visitor prefers reduced motion.
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { animate, useReducedMotion } from 'motion/react';
import { ChevronsLeftRight } from 'lucide-react';
import type { Compare } from '@/data/projects';
import { cn } from '@/lib/utils';
import { BrowserFrame } from './BrowserFrame';

const SIZES = '(min-width: 1024px) 1100px, 100vw';

export function CompareSlider({ compare, url }: { compare: Compare; url?: string }) {
  const reduce = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; live: boolean } | null>(null);
  const touched = useRef(false);
  const view = compare.views[index];

  useEffect(() => {
    const el = box.current;
    if (!el || reduce) return;
    let controls: { stop: () => void } | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (touched.current) return;
        controls = animate(50, [50, 30, 70, 50], { duration: 2, ease: 'easeInOut', delay: 0.3, onUpdate: (v) => !touched.current && setPos(v) });
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      controls?.stop();
    };
  }, [reduce]);

  const moveTo = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (r) setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };
  const down = (e: PointerEvent<HTMLDivElement>) => {
    touched.current = true;
    // A mouse jumps straight to the click; a finger has to move sideways first, so a vertical swipe still scrolls.
    const mouse = e.pointerType === 'mouse';
    drag.current = { id: e.pointerId, x: e.clientX, live: mouse };
    if (mouse) {
      e.currentTarget.setPointerCapture(e.pointerId);
      moveTo(e.clientX);
    }
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.live && Math.abs(e.clientX - d.x) > 6) {
      d.live = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (d.live) moveTo(e.clientX);
  };
  const up = () => {
    drag.current = null;
  };

  const img = 'pointer-events-none absolute inset-0 block size-full object-cover object-top';
  return (
    <div>
      {compare.views.length > 1 && (
        <div role="group" aria-label="Screen to compare" className="mb-4 flex flex-wrap gap-2">
          {compare.views.map((v, i) => (
            <button
              key={v.label}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-[13.5px] transition-colors',
                i === index ? 'border-ink bg-ink text-on-ink' : 'border-on-paper/15 bg-white text-on-paper hover:border-on-paper/35',
              )}
            >
              {v.label}
            </button>
          ))}
        </div>
      )}

      <BrowserFrame url={url} tone="paper">
        <div
          ref={box}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          className="relative aspect-[16/10] cursor-ew-resize touch-pan-y select-none overflow-hidden bg-paper-2"
        >
          <img src={view.before.src} srcSet={`${view.before.small} 960w, ${view.before.src} 1440w`} sizes={SIZES} width={1440} height={900} alt={`Before: ${view.before.alt}`} draggable={false} loading="lazy" decoding="async" className={img} />
          <img
            src={view.after.src}
            srcSet={`${view.after.small} 960w, ${view.after.src} 1440w`}
            sizes={SIZES}
            width={1440}
            height={900}
            alt={`After: ${view.after.alt}`}
            draggable={false}
            loading="lazy"
            decoding="async"
            className={img}
            style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
          />

          <span aria-hidden className={cn('pointer-events-none absolute left-3 top-3 rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[11px] text-on-ink backdrop-blur transition-opacity', pos < 14 && 'opacity-0')}>
            Before
          </span>
          <span aria-hidden className={cn('pointer-events-none absolute right-3 top-3 rounded-full bg-ember px-2.5 py-1 font-mono text-[11px] text-ink transition-opacity', pos > 86 && 'opacity-0')}>
            After
          </span>

          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={Math.round(pos)}
            onChange={(e) => {
              touched.current = true;
              setPos(Number(e.target.value));
            }}
            aria-label={`Compare before and after: ${view.label}`}
            aria-valuetext={`${Math.round(pos)}% before, ${100 - Math.round(pos)}% after`}
            className="peer sr-only"
          />
          <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0 peer-focus-visible:[&>span]:ring-2 peer-focus-visible:[&>span]:ring-ember peer-focus-visible:[&>span]:ring-offset-2" style={{ left: `${pos}%` }}>
            <div className="absolute inset-y-0 -left-px w-0.5 bg-white shadow-[0_0_0_1px_rgba(10,11,15,0.25)]" />
            <span className="absolute left-0 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-on-paper/15 bg-white text-on-paper shadow-[0_8px_24px_-8px_rgba(10,11,15,0.5)]">
              <ChevronsLeftRight className="size-4" />
            </span>
          </div>
        </div>
      </BrowserFrame>

      <dl className="mt-4 grid gap-2 text-[13.5px] sm:grid-cols-2 sm:gap-6">
        <div className="flex gap-2">
          <dt className="shrink-0 font-mono text-[12px] uppercase tracking-[0.1em] text-on-paper-muted">Before</dt>
          <dd className="text-on-paper">{view.before.label}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="shrink-0 font-mono text-[12px] uppercase tracking-[0.1em] text-ember-strong">After</dt>
          <dd className="text-on-paper">{view.after.label}</dd>
        </div>
      </dl>
      {view.caption && <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-on-paper-muted text-pretty">{view.caption}</p>}
    </div>
  );
}

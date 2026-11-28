// Adapted from Aceternity UI "Background Boxes": https://ui.aceternity.com/components/background-boxes
// A grid of cells that light up under the pointer or finger, plus ripple waves that run across the grid by themselves.
// Changes:
// - anime.js keyframes instead of motion's whileHover:
//   - a touched cell flashes in a brand colour and fades;
//   - every few seconds a wave spreads out from a random cell, each ring a little later (delay by grid distance);
// - the cells are found with elementsFromPoint from the parent section's pointer events, so they light up even under
//   text and buttons, and on touch;
// - only as many cells as fit (measured, capped), paused off screen, and static for reduced motion;
// - `tilted` gives Aceternity's skewed plane; flat lines up with the page's 56px blueprint grid.
import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

const COLORS = ['rgba(255,107,44,0.40)', 'rgba(94,234,212,0.34)', 'rgba(167,139,250,0.36)'];
const MAX_CELLS = 900;

export function GridBoxes({ cell = 56, tilted = false, lines = true, className }: { cell?: number; tilted?: boolean; lines?: boolean; className?: string }) {
  const reduce = useReducedMotion() ?? false;
  const root = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState({ cols: 0, rows: 0 });

  // How many cells fit (the tilted plane is drawn larger than its box, like the original).
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => {
      const scale = tilted ? 1.9 : 1;
      let cols = Math.ceil((el.clientWidth * scale) / cell) + 1;
      let rows = Math.ceil((el.clientHeight * scale) / cell) + 1;
      while (cols * rows > MAX_CELLS) {
        cols = Math.max(4, cols - 1);
        rows = Math.max(4, rows - 1);
      }
      setDims((d) => (d.cols === cols && d.rows === rows ? d : { cols, rows }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [cell, tilted]);

  useEffect(() => {
    const el = root.current;
    const host = el?.closest('section') ?? el?.parentElement;
    if (!el || !host || reduce || !dims.cols) return;
    const cells = [...el.querySelectorAll<HTMLElement>('[data-cell]')];
    let visible = true;
    let last: HTMLElement | null = null;
    let frame = 0;

    const flash = (c: HTMLElement, color: string, delay = 0) =>
      animate(c, {
        backgroundColor: [
          { to: color, duration: 90, ease: 'outQuad' },
          { to: 'rgba(255,107,44,0)', duration: 1100, ease: 'outQuad' },
        ],
        delay,
      });

    const onMove = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const hit = document.elementsFromPoint(e.clientX, e.clientY).find((n) => (n as HTMLElement).dataset?.cell !== undefined) as HTMLElement | undefined;
        if (hit && hit !== last && el.contains(hit)) {
          last = hit;
          flash(hit, COLORS[Number(hit.dataset.cell) % COLORS.length]);
        }
      });
    };
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerdown', onMove);

    // A wave from a random cell: rings within a radius light up one after another.
    const wave = () => {
      if (!visible) return;
      const origin = Math.floor(Math.random() * cells.length);
      const oc = origin % dims.cols;
      const or = Math.floor(origin / dims.cols);
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      cells.forEach((c, i) => {
        const d = Math.hypot((i % dims.cols) - oc, Math.floor(i / dims.cols) - or);
        if (d <= 4.5) flash(c, color.replace(/[\d.]+\)$/, `${(0.34 - d * 0.06).toFixed(2)})`), d * 85);
      });
    };
    const timer = window.setInterval(wave, 2600);
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(timer);
      io.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerdown', onMove);
    };
  }, [reduce, dims]);

  return (
    <div ref={root} aria-hidden className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <div
        className={cn('pointer-events-auto absolute grid', tilted ? 'left-1/2 top-1/2' : 'left-0 top-0')}
        style={{
          gridTemplateColumns: `repeat(${dims.cols}, ${cell}px)`,
          gridAutoRows: `${cell}px`,
          // the original's skewed plane
          transform: tilted ? 'translate(-50%, -50%) skewX(-48deg) skewY(14deg) scale(0.8)' : undefined,
        }}
      >
        {Array.from({ length: dims.cols * dims.rows }, (_, i) => (
          <div key={i} data-cell={i} className={lines ? 'border-b border-r border-white/[0.07]' : undefined} />
        ))}
      </div>
    </div>
  );
}

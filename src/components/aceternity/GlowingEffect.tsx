// Adapted from Aceternity UI "Glowing Effect": https://ui.aceternity.com/components/glowing-effect
// A border glow that follows the pointer around a card.
// Changes:
// - ember, mint and violet gradient;
// - turned off for touch-only devices and for reduced motion;
// - one shared pointer listener instead of one per card.
import { memo, useEffect, useRef } from 'react';
import { animate, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

type Listener = (p: { x: number; y: number } | null) => void;
const listeners = new Set<Listener>();
let last = { x: -9999, y: -9999 };
let attached = false;
function attach() {
  if (attached) return;
  attached = true;
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    last = { x: e.clientX, y: e.clientY };
    listeners.forEach((l) => l(last));
  }, { passive: true });
  window.addEventListener('scroll', () => listeners.forEach((l) => l(null)), { passive: true });
}

interface GlowingEffectProps {
  spread?: number;
  proximity?: number;
  inactiveZone?: number;
  borderWidth?: number;
  movementDuration?: number;
  className?: string;
}

export const GlowingEffect = memo(({ spread = 40, proximity = 64, inactiveZone = 0.01, borderWidth = 2, movementDuration = 2, className }: GlowingEffectProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    attach();
    let frame = 0;
    const onMove: Listener = (p) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const { x: mouseX, y: mouseY } = p ?? last;
        const { left, top, width, height } = el.getBoundingClientRect();
        const cx = left + width / 2;
        const cy = top + height / 2;
        if (Math.hypot(mouseX - cx, mouseY - cy) < 0.5 * Math.min(width, height) * inactiveZone) {
          el.style.setProperty('--active', '0');
          return;
        }
        const active = mouseX > left - proximity && mouseX < left + width + proximity && mouseY > top - proximity && mouseY < top + height + proximity;
        el.style.setProperty('--active', active ? '1' : '0');
        if (!active) return;
        const current = parseFloat(el.style.getPropertyValue('--start')) || 0;
        const target = (180 * Math.atan2(mouseY - cy, mouseX - cx)) / Math.PI + 90;
        const diff = ((target - current + 180) % 360) - 180;
        animate(current, current + diff, {
          duration: movementDuration,
          ease: [0.16, 1, 0.3, 1],
          onUpdate: (v) => el.style.setProperty('--start', String(v)),
        });
      });
    };
    listeners.add(onMove);
    return () => {
      cancelAnimationFrame(frame);
      listeners.delete(onMove);
    };
  }, [reduce, proximity, inactiveZone, movementDuration]);

  return (
    <div
      ref={ref}
      aria-hidden
      style={
        {
          '--spread': spread,
          '--start': '0',
          '--active': '0',
          '--glow-border': `${borderWidth}px`,
          '--gradient': `radial-gradient(circle, #FF6B2C 10%, #FF6B2C00 20%),
            radial-gradient(circle at 40% 40%, #5EEAD4 5%, #5EEAD400 15%),
            radial-gradient(circle at 60% 60%, #A78BFA 10%, #A78BFA00 20%),
            repeating-conic-gradient(from 236.84deg at 50% 50%, #FF6B2C 0%, #5EEAD4 5%, #A78BFA 10%, #FFB224 15%, #FF6B2C 20%)`,
        } as React.CSSProperties
      }
      className={cn('pointer-events-none absolute inset-0 rounded-[inherit]', className)}
    >
      <div
        className={cn(
          'rounded-[inherit]',
          'after:absolute after:inset-[calc(-1*var(--glow-border))] after:rounded-[inherit] after:content-[""]',
          'after:[border:var(--glow-border)_solid_transparent]',
          'after:[background:var(--gradient)] after:[background-attachment:fixed]',
          'after:opacity-[var(--active)] after:transition-opacity after:duration-300',
          'after:[mask-clip:padding-box,border-box] after:[mask-composite:intersect]',
          'after:[mask-image:linear-gradient(#0000,#0000),conic-gradient(from_calc((var(--start)-var(--spread))*1deg),#00000000_0deg,#fff,#00000000_calc(var(--spread)*2deg))]',
        )}
      />
    </div>
  );
});

GlowingEffect.displayName = 'GlowingEffect';

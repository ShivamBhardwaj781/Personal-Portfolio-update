// Adapted from Aceternity UI "Background Beams": https://ui.aceternity.com/components/background-beams
// Changes:
// - 20 beams instead of 50 (same look, less work per frame);
// - ember palette;
// - the random timings are fixed once, so re-renders don't reshuffle them;
// - static for reduced motion.
import { memo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

const PATHS = Array.from({ length: 20 }, (_, i) => {
  const o = i * 17.5; // the original spaces 50 paths 7 units apart; keep the same spread with fewer
  return `M${-380 + o} ${-189 - o * 1.14}C${-380 + o} ${-189 - o * 1.14} ${-312 + o} ${216 - o * 1.14} ${152 + o} ${343 - o * 1.14}C${616 + o} ${470 - o * 1.14} ${684 + o} ${875 - o * 1.14} ${684 + o} ${875 - o * 1.14}`;
});

// Random timings picked once per page load, outside render.
const timings = PATHS.map(() => ({ duration: Math.random() * 10 + 10, delay: Math.random() * 10, y2: 93 + Math.random() * 8 }));

export const BackgroundBeams = memo(({ className }: { className?: string }) => {
  const reduce = useReducedMotion();

  return (
    <div className={cn('pointer-events-none absolute inset-0 flex h-full w-full items-center justify-center', className)} aria-hidden>
      <svg className="absolute z-0 h-full w-full" width="100%" height="100%" viewBox="0 0 696 316" fill="none" preserveAspectRatio="xMidYMid slice">
        <path d={PATHS.join('')} stroke="url(#beams-base)" strokeOpacity="0.06" strokeWidth="0.5" />
        {PATHS.map((d, i) => (
          <path key={i} d={d} stroke={`url(#beam-${i})`} strokeOpacity="0.5" strokeWidth="0.6" />
        ))}
        <defs>
          {PATHS.map((_, i) => (
            <motion.linearGradient
              id={`beam-${i}`}
              key={i}
              initial={{ x1: '0%', x2: '0%', y1: '0%', y2: '0%' }}
              animate={reduce ? { x1: '40%', x2: '45%', y1: '40%', y2: '48%' } : { x1: ['0%', '100%'], x2: ['0%', '95%'], y1: ['0%', '100%'], y2: ['0%', `${timings[i].y2}%`] }}
              transition={reduce ? { duration: 0 } : { duration: timings[i].duration, ease: 'easeInOut', repeat: Infinity, delay: timings[i].delay }}
            >
              <stop stopColor="#FF6B2C" stopOpacity="0" />
              <stop stopColor="#FF6B2C" />
              <stop offset="32.5%" stopColor="#FFB224" />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
            </motion.linearGradient>
          ))}
          <radialGradient id="beams-base" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(352 34) rotate(90) scale(555 1560.62)">
            <stop offset="0.0666667" stopColor="#94A3B8" />
            <stop offset="0.243243" stopColor="#94A3B8" />
            <stop offset="0.43594" stopColor="white" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
});

BackgroundBeams.displayName = 'BackgroundBeams';

// Adapted from Aceternity UI "Spotlight (new)": https://ui.aceternity.com/components/spotlight-new
// Changes: ember tint, the beams stay still when the visitor prefers reduced motion, and it is hidden from
// assistive technology.
import { motion, useReducedMotion } from 'motion/react';

interface SpotlightProps {
  /** Hue of the light, in HSL degrees. 22 is ember. */
  hue?: number;
  translateY?: number;
  width?: number;
  height?: number;
  smallWidth?: number;
  duration?: number;
  xOffset?: number;
}

export const Spotlight = ({
  hue = 22,
  translateY = -350,
  width = 560,
  height = 1380,
  smallWidth = 240,
  duration = 7,
  xOffset = 100,
}: SpotlightProps) => {
  const reduce = useReducedMotion();
  const first = `radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(${hue}, 100%, 85%, .10) 0, hsla(${hue}, 100%, 55%, .03) 50%, hsla(${hue}, 100%, 45%, 0) 80%)`;
  const second = `radial-gradient(50% 50% at 50% 50%, hsla(${hue}, 100%, 85%, .07) 0, hsla(${hue}, 100%, 55%, .02) 80%, transparent 100%)`;
  const third = `radial-gradient(50% 50% at 50% 50%, hsla(${hue}, 100%, 85%, .05) 0, hsla(${hue}, 100%, 45%, .02) 80%, transparent 100%)`;
  const sway = (dir: 1 | -1) =>
    reduce ? {} : { animate: { x: [0, dir * xOffset, 0] }, transition: { duration, repeat: Infinity, repeatType: 'reverse' as const, ease: 'easeInOut' as const } };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
      aria-hidden
    >
      <motion.div {...sway(1)} className="pointer-events-none absolute left-0 top-0 h-screen w-screen">
        <div style={{ transform: `translateY(${translateY}px) rotate(-45deg)`, background: first, width, height }} className="absolute left-0 top-0" />
        <div style={{ transform: 'rotate(-45deg) translate(5%, -50%)', background: second, width: smallWidth, height }} className="absolute left-0 top-0 origin-top-left" />
        <div style={{ transform: 'rotate(-45deg) translate(-180%, -70%)', background: third, width: smallWidth, height }} className="absolute left-0 top-0 origin-top-left" />
      </motion.div>
      <motion.div {...sway(-1)} className="pointer-events-none absolute right-0 top-0 h-screen w-screen">
        <div style={{ transform: `translateY(${translateY}px) rotate(45deg)`, background: first, width, height }} className="absolute right-0 top-0" />
        <div style={{ transform: 'rotate(45deg) translate(-5%, -50%)', background: second, width: smallWidth, height }} className="absolute right-0 top-0 origin-top-right" />
        <div style={{ transform: 'rotate(45deg) translate(180%, -70%)', background: third, width: smallWidth, height }} className="absolute right-0 top-0 origin-top-right" />
      </motion.div>
    </motion.div>
  );
};

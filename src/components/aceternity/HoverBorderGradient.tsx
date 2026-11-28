// Adapted from Aceternity UI "Hover Border Gradient": https://ui.aceternity.com/components/hover-border-gradient
// A pill whose border light circles around it and floods with ember on hover.
// Changes:
// - renders a router <Link> for `to`, or a plain <a> for `href` (mailto, external);
// - the light stops circling for reduced motion;
// - visible keyboard focus;
// - ember fill with ink text (6.9:1 contrast).
import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

type Direction = 'TOP' | 'LEFT' | 'BOTTOM' | 'RIGHT';
const ORDER: Direction[] = ['TOP', 'LEFT', 'BOTTOM', 'RIGHT'];
const MOVING: Record<Direction, string> = {
  TOP: 'radial-gradient(20.7% 50% at 50% 0%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)',
  LEFT: 'radial-gradient(16.6% 43.1% at 0% 50%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)',
  BOTTOM: 'radial-gradient(20.7% 50% at 50% 100%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)',
  RIGHT: 'radial-gradient(16.2% 41.2% at 100% 50%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)',
};
const HIGHLIGHT = 'radial-gradient(75% 181% at 50% 50%, #FF6B2C 0%, rgba(255, 255, 255, 0) 100%)';

interface Props {
  to?: string;
  href?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  duration?: number;
}

export function HoverBorderGradient({ to, href, children, className, containerClassName, duration = 1 }: Props) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [direction, setDirection] = useState<Direction>('TOP');

  useEffect(() => {
    if (hovered || reduce) return;
    const id = window.setInterval(() => setDirection((d) => ORDER[(ORDER.indexOf(d) + 3) % 4]), duration * 1000);
    return () => window.clearInterval(id);
  }, [hovered, reduce, duration]);

  const shell = cn(
    'group relative flex h-min w-fit items-center justify-center overflow-visible rounded-full border border-white/10 bg-white/10 p-px transition duration-500 hover:bg-white/5',
    containerClassName,
  );
  const inner = (
    <>
      <span className={cn('relative z-10 flex items-center gap-2 whitespace-nowrap rounded-[inherit] bg-ember px-7 py-3.5 font-semibold text-ink transition-colors group-hover:bg-[#ff7d45]', className)}>
        {children}
      </span>
      <motion.span
        aria-hidden
        className="absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
        style={{ filter: 'blur(2px)' }}
        initial={{ background: MOVING[direction] }}
        animate={{ background: hovered ? [MOVING[direction], HIGHLIGHT] : MOVING[direction] }}
        transition={{ ease: 'linear', duration }}
      />
      <span aria-hidden className="absolute inset-[2px] z-[1] rounded-full bg-ember" />
    </>
  );
  const events = { onMouseEnter: () => setHovered(true), onMouseLeave: () => setHovered(false) };

  if (to) {
    return (
      <Link to={to} className={shell} {...events}>
        {inner}
      </Link>
    );
  }
  const external = href?.startsWith('http');
  return (
    <a href={href} className={shell} {...events} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {inner}
    </a>
  );
}

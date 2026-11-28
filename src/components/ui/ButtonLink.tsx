// A link styled as a button. Every call to action on this site navigates, so there is no <button> variant: one element,
// one tab stop. Pressing spreads an anime.js ripple from the press point.
import { useRef, type PointerEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { animate } from 'animejs';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

type Variant = 'ink' | 'ember' | 'outline' | 'glass';

const VARIANTS: Record<Variant, string> = {
  /** On paper: the main action. */
  ink: 'bg-ink text-on-ink hover:bg-ink-3 shadow-[0_12px_30px_-14px_rgba(10,11,15,0.7)]',
  /** On ink: the main action. Ink text on ember is 6.9:1. */
  ember: 'bg-ember text-ink hover:bg-[#ff7d45] shadow-[0_12px_32px_-12px_rgba(255,107,44,0.6)]',
  /** On paper: a quiet second action. */
  outline: 'border border-on-paper/15 bg-paper text-on-paper hover:border-on-paper/35 hover:bg-white',
  /** On ink: a quiet second action. */
  glass: 'border border-white/15 bg-white/[0.05] text-on-ink backdrop-blur-sm hover:border-white/30 hover:bg-white/[0.1]',
};

const SIZES = { sm: 'h-9 px-4 text-sm', md: 'h-11 px-5 text-[15px]', lg: 'h-12 px-6 text-base' };

interface Props {
  to?: string;
  href?: string;
  variant?: Variant;
  size?: keyof typeof SIZES;
  className?: string;
  children: ReactNode;
  /** Opens in a new tab. Defaults to true for http(s) links. */
  external?: boolean;
  download?: boolean;
  'aria-label'?: string;
}

export function ButtonLink({ to, href, variant = 'ink', size = 'md', className, children, external, ...rest }: Props) {
  const host = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const light = variant === 'outline';

  const ripple = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = host.current;
    if (!el || reduce) return;
    const r = el.getBoundingClientRect();
    const d = Math.max(r.width, r.height) * 2.2;
    const dot = document.createElement('span');
    dot.className = cn('pointer-events-none absolute rounded-full', light ? 'bg-ember/20' : 'bg-white/30');
    Object.assign(dot.style, { width: `${d}px`, height: `${d}px`, left: `${e.clientX - r.left - d / 2}px`, top: `${e.clientY - r.top - d / 2}px` });
    el.appendChild(dot);
    animate(dot, { scale: [0, 1], opacity: [1, 0], duration: 650, ease: 'outQuad', onComplete: () => dot.remove() });
  };

  const classes = cn(
    'group relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full font-medium tracking-[-0.01em]',
    'transition-[background-color,border-color,transform,box-shadow] duration-300 active:scale-[0.98]',
    VARIANTS[variant],
    SIZES[size],
    className,
  );
  const content = (
    <>
      {/* Ripples are appended here by anime.js, outside React's tree. */}
      <span ref={host} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onPointerDown={ripple} {...rest}>
        {content}
      </Link>
    );
  }
  const newTab = external ?? !!href?.startsWith('http');
  return (
    <a href={href} className={classes} onPointerDown={ripple} {...(newTab ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}>
      {content}
    </a>
  );
}

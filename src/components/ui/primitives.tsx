import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { FadeUp } from '@/components/motion/FadeUp';

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8', className)}>{children}</div>;
}

/** Section label + heading + optional lede. `tone` follows the surface the header sits on. */
export function SectionHeader({
  index,
  label,
  title,
  lede,
  tone = 'paper',
  className,
  id,
}: {
  index: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  tone?: 'paper' | 'ink';
  className?: string;
  id?: string;
}) {
  const ink = tone === 'ink';
  return (
    <FadeUp className={cn('max-w-3xl', className)}>
      <p className={cn('eyebrow flex items-center gap-3', ink ? 'text-on-ink-muted' : 'text-on-paper-muted')}>
        <span className={ink ? 'text-ember' : 'text-ember-strong'}>{index}</span>
        <span aria-hidden className={cn('h-px w-8', ink ? 'bg-white/20' : 'bg-on-paper/20')} />
        {label}
      </p>
      <h2 id={id} className={cn('mt-5 text-[clamp(2rem,4.6vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-balance', ink ? 'text-on-ink' : 'text-on-paper')}>
        {title}
      </h2>
      {lede && <p className={cn('mt-5 max-w-2xl text-[17px] leading-relaxed text-pretty', ink ? 'text-on-ink-muted' : 'text-on-paper-muted')}>{lede}</p>}
    </FadeUp>
  );
}

/** Serif italic accent inside headings. */
export function Accent({ children, className }: { children: ReactNode; className?: string }) {
  return <em className={cn('font-serif font-normal italic tracking-[-0.01em]', className)}>{children}</em>;
}

export function Chip({ children, tone = 'paper', className }: { children: ReactNode; tone?: 'paper' | 'ink'; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11.5px] leading-none tracking-tight',
        tone === 'ink' ? 'border-white/12 bg-white/[0.04] text-on-ink-muted' : 'border-on-paper/12 bg-white/60 text-on-paper-muted',
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Green "in production" dot with a soft pulse. */
export function LiveDot({ className }: { className?: string }) {
  return <span aria-hidden className={cn('inline-block size-2 shrink-0 rounded-full bg-mint animate-pulse-dot', className)} />;
}

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** A quiet browser window around a site screenshot. */
export function BrowserFrame({ url, children, className, tone = 'ink' }: { url?: string; children: ReactNode; className?: string; tone?: 'ink' | 'paper' }) {
  const ink = tone === 'ink';
  return (
    <div className={cn('overflow-hidden rounded-xl border shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)]', ink ? 'border-white/10 bg-ink-3' : 'border-on-paper/10 bg-white', className)}>
      <div className={cn('flex items-center gap-3 border-b px-3.5 py-2.5', ink ? 'border-white/[0.07]' : 'border-on-paper/[0.07]')}>
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="size-2.5 rounded-full bg-[#28c840]/80" />
        </span>
        {url && (
          <span className={cn('mx-auto max-w-[70%] truncate rounded-md px-3 py-1 font-mono text-[11px]', ink ? 'bg-white/[0.05] text-on-ink-muted' : 'bg-paper text-on-paper-muted')}>
            {url}
          </span>
        )}
        <span aria-hidden className="w-[42px]" />
      </div>
      {children}
    </div>
  );
}

export function Screenshot({ src, small, alt, className, eager }: { src: string; small: string; alt: string; className?: string; eager?: boolean }) {
  return (
    <img
      src={src}
      srcSet={`${small} 960w, ${src} 1440w`}
      sizes="(min-width: 1024px) 60vw, 100vw"
      width={1440}
      height={900}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={cn('block aspect-[16/10] w-full object-cover object-top', className)}
    />
  );
}

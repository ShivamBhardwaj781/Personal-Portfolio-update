// Brand marks for the technologies named across the site (Simple Icons, CC0; data in src/lib/tech-icons.generated.ts).
// A name with no mark (C#, Hangfire, Serilog…) renders without one.
import { iconFor } from '@/lib/techIcons';
import { cn } from '@/lib/utils';

/** Decorative: always sits next to the technology's name. `brand` paints it in the brand colour. */
export function TechIcon({ name, className, brand = false }: { name: string; className?: string; brand?: boolean }) {
  const icon = iconFor(name);
  if (!icon) return null;
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" className={cn('size-3.5 shrink-0', className)} fill={brand ? `#${icon.hex}` : 'currentColor'}>
      <path d={icon.path} />
    </svg>
  );
}

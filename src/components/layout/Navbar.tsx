import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '@/lib/site';
import { cn } from '@/lib/utils';

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

export function Monogram({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('grid size-8 place-items-center rounded-[10px] bg-ember font-mono text-[13px] font-semibold tracking-tight text-ink', className)}>
      SS
    </span>
  );
}

export function Navbar() {
  const { pathname } = useLocation();
  const home = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [seen, setActive] = useState<string | null>(null);
  const active = home ? seen : null;
  const reduce = useReducedMotion();
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu when the route changes (adjusting state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Highlight the section in view (home only).
  useEffect(() => {
    if (!home) return;
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [home]);

  // Close on Escape and give focus back to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[100] flex justify-center px-3 pt-3 sm:px-4 sm:pt-4">
      <motion.nav
        aria-label="Main"
        initial={reduce ? false : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        className={cn(
          'pointer-events-auto relative w-full max-w-[1120px] rounded-2xl border transition-[background-color,border-color,box-shadow] duration-500',
          scrolled || open
            ? 'border-white/10 bg-ink/80 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl'
            : 'border-transparent bg-transparent',
        )}
      >
        <div className="flex h-14 items-center justify-between gap-4 pl-3 pr-2 sm:pl-4">
          <Link to="/" className="flex items-center gap-2.5 rounded-lg text-on-ink" aria-label={`${PROFILE.name}, home`}>
            <Monogram />
            <span className="hidden text-[15px] font-medium tracking-[-0.01em] sm:inline">{PROFILE.shortName}</span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => (
              <li key={l.id}>
                <Link
                  to={`/#${l.id}`}
                  aria-current={active === l.id ? 'true' : undefined}
                  className={cn(
                    'relative rounded-full px-3.5 py-2 text-sm transition-colors',
                    active === l.id ? 'text-on-ink' : 'text-on-ink-muted hover:text-on-ink',
                  )}
                >
                  {active === l.id && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/[0.08]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                  )}
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noreferrer"
              className="hidden h-9 items-center gap-1.5 rounded-full bg-ember px-4 text-sm font-medium text-ink transition-colors hover:bg-[#ff7d45] sm:inline-flex"
            >
              Résumé <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-10 place-items-center rounded-full text-on-ink hover:bg-white/10 md:hidden"
            >
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden md:hidden"
            >
              <ul className="flex flex-col gap-1 border-t border-white/10 p-3">
                {LINKS.map((l, i) => (
                  <motion.li key={l.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.05 }}>
                    <Link to={`/#${l.id}`} onClick={() => setOpen(false)} className="flex items-center justify-between rounded-xl px-3 py-3 text-[17px] text-on-ink hover:bg-white/[0.06]">
                      {l.label}
                      <span className="font-mono text-xs text-on-ink-muted">0{i + 1}</span>
                    </Link>
                  </motion.li>
                ))}
                <li className="pt-2">
                  <a href={PROFILE.resume} target="_blank" rel="noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-xl bg-ember font-medium text-ink">
                    Résumé <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}

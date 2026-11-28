// "Live in production": captions scroll past a sticky stage that shows the product in view.
// - Large screens: the stage is one flat browser frame, wider than the text column, holding the active product's site
//   at 16:10, so each screen of it is shown whole. It stays on the top of the site while you scroll; with the mouse on
//   it, it steps down the site one screen at a time (PagedScreen). One product at a time: the next one takes its place
//   when its caption arrives, and the dots jump between them.
// - Behind the section, a three.js dot field ripples under the pointer and sends a crest in the product's colour when
//   the product changes (lazy chunk; large screens with WebGL and motion only).
// - Smaller screens: each caption carries its own frame; phones get the top of the phone-width site, tablets the desktop.
// - GSAP ScrollTrigger decides which caption is in view.
import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { LIVE_PROJECTS, type Project } from '@/data/projects';
import { cn, hasWebGL } from '@/lib/utils';
import { Accent, Chip, Container, LiveDot, SectionHeader } from '@/components/ui/primitives';
import { BrowserFrame, Screenshot } from '@/components/work/BrowserFrame';
import { PassingScreen } from '@/components/work/ScrollingScreen';
import { PagedScreen } from '@/components/work/PagedScreen';
import { FixLine } from '@/components/work/FixList';
import { preloadStage } from '@/components/work/stage';
import { ButtonLink } from '@/components/ui/ButtonLink';
import type { FieldPointer } from '@/components/three/LatticeField';

const LatticeField = lazy(() => import('@/components/three/LatticeField'));
const COUNT_WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];

/** Matches the caption trigger that decides which product is active. */
const CAPTION_START = 'top 62%';
const CAPTION_END = 'bottom 38%';

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function Caption({ project, index, total, active }: { project: Project; index: number; total: number; active: boolean }) {
  return (
    <div className={cn('relative border-l pl-6 transition-[border-color] duration-500 lg:pl-8', active ? 'lg:border-ember' : 'border-white/10')}>
      <p className="eyebrow flex items-center gap-3 text-on-ink-muted">
        <span className={cn('transition-colors duration-500', active ? 'text-ember' : 'lg:text-on-ink-muted text-ember')}>
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <span className="inline-flex items-center gap-2">
          <LiveDot /> Live
        </span>
      </p>
      <h3 className="mt-4 text-[clamp(2rem,3.6vw,2.9rem)] font-semibold leading-none tracking-[-0.04em] text-on-ink">{project.name}</h3>
      <p className="mt-2 font-mono text-[13px] text-on-ink-muted">{project.kind}</p>
      <p className="mt-5 max-w-md text-lg leading-snug text-on-ink text-pretty">{project.tagline}</p>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-on-ink-muted text-pretty">
        <span className="text-on-ink">My part: </span>
        {project.myPart}
      </p>
      {project.fixes?.[0] && (
        <div className="mt-5">
          <FixLine fix={project.fixes[0]} tone="ink" />
        </div>
      )}
      <div className="mt-5 flex flex-wrap gap-2">
        <Chip tone="ink">{project.role}</Chip>
        <Chip tone="ink">{project.period}</Chip>
      </div>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
        <ButtonLink to={`/work/${project.slug}`} variant="ember" size="sm">
          Read the case study<span className="sr-only">: {project.name}</span>
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </ButtonLink>
        {project.url && (
          <a href={project.url} target="_blank" rel="noreferrer" className="group inline-flex min-h-6 items-center gap-1.5 py-1 text-on-ink-muted transition-colors hover:text-on-ink">
            {project.urlLabel}
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </div>
    </div>
  );
}

const ease = [0.16, 1, 0.3, 1] as const;
/** The new product slides in from the direction you're scrolling; the old one slides out the other way. */
const swap = {
  enter: (d: number) => ({ opacity: 0, y: d * 40 }),
  center: { opacity: 1, y: 0 },
  exit: (d: number) => ({ opacity: 0, y: d * -28 }),
};

/** The active product's site, one whole screen at a time; it pages through while the mouse is on it. */
function Stage({ active, dir }: { active: number; dir: number }) {
  const reduce = useReducedMotion() ?? false;
  const p = LIVE_PROJECTS[active];
  const [hover, setHover] = useState(false);

  // Fetch this product's and the neighbours' captures ahead, so the next screen is ready when its caption arrives.
  useEffect(() => {
    for (const i of [active, active - 1, active + 1]) {
      const full = LIVE_PROJECTS[i]?.image?.full;
      if (full) preloadStage(full);
    }
  }, [active]);

  // Only a mouse or pen "rests" on the screen; a tap on a touch screen opens the case study instead.
  const enter = (e: PointerEvent<HTMLDivElement>) => e.pointerType !== 'touch' && setHover(true);

  const open = (
    <Link to={`/work/${p.slug}`} tabIndex={-1} aria-hidden className="group absolute inset-0 block">
      <span className="pointer-events-none absolute bottom-4 right-4 inline-flex translate-y-1 items-center gap-1.5 rounded-full bg-ember px-3.5 py-2 text-[13px] font-medium text-ink opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        Open the case study <ArrowRight className="size-3.5" />
      </span>
    </Link>
  );

  return (
    <div className="relative w-full" onPointerEnter={enter} onPointerLeave={() => setHover(false)}>
      <AnimatePresence mode="popLayout" initial={false} custom={dir}>
        <motion.div
          key={p.slug}
          custom={dir}
          variants={reduce ? undefined : swap}
          initial={reduce ? false : 'enter'}
          animate="center"
          exit={reduce ? undefined : 'exit'}
          transition={{ duration: 0.55, ease }}
        >
          {p.image!.full ? (
            <PagedScreen full={p.image!.full} url={p.urlLabel} name={p.name} playing={hover}>
              {open}
            </PagedScreen>
          ) : (
            <BrowserFrame url={p.urlLabel} className="relative">
              <Screenshot src={p.image!.src} small={p.image!.small} alt="" eager />
              {open}
            </BrowserFrame>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function WorkStory() {
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const captions = useRef<(HTMLLIElement | null)[]>([]);
  const pointer = useRef<FieldPointer>({ x: 0, y: 0, inside: false });
  const [view, setView] = useState({ active: 0, dir: 1 });
  const [field, setField] = useState(false);
  const { active, dir } = view;

  // The dot field: large screens with WebGL and motion, and only once the section is close.
  useEffect(() => {
    const el = section.current;
    const mq = window.matchMedia('(min-width: 1024px)');
    if (!el || reduce || !mq.matches || !hasWebGL()) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setField(true);
        io.disconnect();
      },
      { rootMargin: '600px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  useEffect(() => {
    let cancelled = false;
    let revert = () => {};
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      .then(([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          captions.current.forEach((el, i) => {
            if (!el) return;
            ScrollTrigger.create({
              trigger: el,
              start: CAPTION_START,
              end: CAPTION_END,
              onToggle: (self) => self.isActive && setView((v) => (v.active === i ? v : { active: i, dir: i > v.active ? 1 : -1 })),
            });
          });
        }, section);
        revert = () => ctx.revert();
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      revert();
    };
  }, []);

  const jump = useCallback(
    (i: number) => captions.current[i]?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' }),
    [],
  );
  // Small-screen frames run about one and a half screens of site while they cross the screen.
  const cardTravel = useCallback(() => window.innerHeight * 1.6, []);
  const current = LIVE_PROJECTS[active];

  const track = (e: PointerEvent<HTMLElement>) => {
    pointer.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: -(e.clientY / window.innerHeight) * 2 + 1, inside: true };
  };

  return (
    <section
      ref={section}
      id="work"
      aria-labelledby="work-title"
      className="relative bg-ink-2 text-on-ink"
      onPointerMove={field ? track : undefined}
      onPointerLeave={
        field
          ? () => {
              pointer.current = { ...pointer.current, inside: false };
            }
          : undefined
      }
    >
      <div aria-hidden className="grid-ink pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000,transparent_35%)]" />
      {field && (
        // Stuck to the viewport while the section scrolls past; the content slides over it.
        <div aria-hidden className="pointer-events-none sticky top-0 -mb-[100vh] hidden h-screen lg:block">
          <SceneBoundary>
            <Suspense fallback={null}>
              <LatticeField tint={current.tint} pulseKey={active} pointer={pointer} />
            </Suspense>
          </SceneBoundary>
        </div>
      )}
      <div data-layer-content className="relative">
        <Container className="py-24 lg:py-32">
          <SectionHeader
            id="work-title"
            tone="ink"
            index="01"
            label="Live in production"
            title={
              <>
                Shipped, <Accent className="text-ember">and still running.</Accent>
              </>
            }
            lede={`${COUNT_WORDS[LIVE_PROJECTS.length] ?? LIVE_PROJECTS.length} products on the open web that I’ve worked on with the UrbanWeb.Host team. Each one opens into a case study of what I built and the real problems I fixed — taken from the commits, not the brochure.`}
          />

          <div className="mt-16 lg:mt-8 lg:grid lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-12">
            <ol className="space-y-20 lg:space-y-0">
              {LIVE_PROJECTS.map((p, i) => (
                <li
                  key={p.slug}
                  ref={(el) => {
                    captions.current[i] = el;
                  }}
                  className="lg:flex lg:min-h-[80vh] lg:items-center"
                >
                  <div className="w-full">
                    <Caption project={p} index={i} total={LIVE_PROJECTS.length} active={active === i} />
                    <Link to={`/work/${p.slug}`} className="mt-8 block lg:hidden" tabIndex={-1} aria-hidden>
                      {p.image!.full ? (
                        <PassingScreen full={p.image!.full} alt="" url={p.urlLabel} phone sizes="(min-width: 640px) 90vw, 100vw" maxTravel={cardTravel} />
                      ) : (
                        <BrowserFrame url={p.urlLabel}>
                          <Screenshot src={p.image!.src} small={p.image!.small} alt="" />
                        </BrowserFrame>
                      )}
                    </Link>
                  </div>
                </li>
              ))}
            </ol>

            <div className="hidden lg:block">
              {/* Reaches past the text column towards the right edge of the window, for a bigger screen. */}
              <div className="sticky top-[88px] h-[calc(100svh-112px)]" style={{ marginRight: 'calc(-1 * (max(0px, (min(100vw, 1680px) - 1200px) / 2) + 8px))' }}>
                <div className="relative flex h-full flex-col rounded-[28px] border border-white/[0.07] bg-ink-2/70 backdrop-blur-[2px]">
                  <div className="flex items-start justify-between gap-4 px-6 pt-5">
                    <div aria-hidden>
                      <p className="font-mono text-xs text-on-ink-muted">
                        {String(active + 1).padStart(2, '0')} — {current.urlLabel}
                      </p>
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.p
                          key={current.slug}
                          initial={reduce ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduce ? undefined : { opacity: 0, y: -8 }}
                          transition={{ duration: 0.3 }}
                          className="mt-1 text-lg font-medium text-on-ink"
                        >
                          {current.name}
                        </motion.p>
                      </AnimatePresence>
                    </div>
                    <div role="group" aria-label="Products" className="flex items-center">
                      {LIVE_PROJECTS.map((p, i) => (
                        <button
                          key={p.slug}
                          type="button"
                          aria-label={`Show ${p.name}`}
                          aria-current={i === active ? 'true' : undefined}
                          onClick={() => jump(i)}
                          className="group grid h-6 min-w-6 place-items-center px-2"
                        >
                          <span className={cn('block h-1 rounded-full transition-all duration-500', i === active ? 'w-6 bg-ember' : 'w-2 bg-white/25 group-hover:bg-white/60')} />
                        </button>
                      ))}
                    </div>
                  </div>
                  {/* As wide as the box allows while the 16:10 screen, its toolbar and the controls under it still fit. */}
                  <div className="relative grid min-h-0 flex-1 place-items-center px-6 py-4 [container-type:size]">
                    <div className="w-[min(100cqw,calc((100cqh-104px)*1.6))]">
                      <Stage active={active} dir={dir} />
                    </div>
                  </div>
                  <p aria-hidden className="px-6 pb-4 font-mono text-[11px] text-on-ink-muted">
                    Rest the mouse on the screen to see the site screen by screen · click it for the case study
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

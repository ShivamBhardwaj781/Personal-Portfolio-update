import { lazy, Suspense, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, getProject, type Project } from '@/data/projects';
import { routeMeta } from '@/data/routes';
import { cn } from '@/lib/utils';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { GridBoxes } from '@/components/aceternity/GridBoxes';
import { Spotlight } from '@/components/aceternity/Spotlight';
import { GlowingEffect } from '@/components/aceternity/GlowingEffect';
import { FadeUp } from '@/components/motion/FadeUp';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Chip, Container, LiveDot } from '@/components/ui/primitives';
import { TechIcon } from '@/components/ui/TechIcon';
import { BrowserFrame, Screenshot } from '@/components/work/BrowserFrame';
import { PinnedScreen } from '@/components/work/ScrollingScreen';
import { CompareSlider } from '@/components/work/CompareSlider';
import { LatestCommit } from '@/components/work/LatestCommit';
import { COMMIT_SUMMARY } from '@/components/work/commitKinds';
import { FixList } from '@/components/work/FixList';
import NotFoundPage from './NotFoundPage';

const ease = [0.16, 1, 0.3, 1] as const;

// The full commit list (and its data) loads only when a case study renders it.
const CommitLog = lazy(() => import('@/components/work/CommitLog'));

const caption = (p: Project) => p.image?.caption ?? `${p.urlLabel ?? p.name} — live site, captured November 2026.`;

function Block({ index, label, title, children, className }: { index: string; label: string; title: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <FadeUp>
        <p className="eyebrow flex items-center gap-3 text-on-paper-muted">
          <span className="text-ember-strong">{index}</span>
          <span aria-hidden className="h-px w-8 bg-on-paper/20" />
          {label}
        </p>
        <h2 className="mt-4 max-w-3xl text-[clamp(1.7rem,3.4vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-on-paper text-balance">{title}</h2>
      </FadeUp>
      <div className="mt-10">{children}</div>
    </div>
  );
}

/** A table that becomes stacked cards on small screens (each cell shows its column name). */
function ResponsiveTable({ caption, head, rows }: { caption: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-hidden rounded-[20px] border border-on-paper/10 bg-white">
      <table className="w-full border-collapse text-left text-[14.5px] max-md:block">
        <caption className="sr-only">{caption}</caption>
        <thead className="max-md:sr-only">
          <tr className="border-b border-on-paper/10 bg-paper/60">
            {head.map((h) => (
              <th key={h} scope="col" className="px-5 py-3.5 font-mono text-[11.5px] font-medium uppercase tracking-[0.1em] text-on-paper-muted">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="max-md:block">
          {rows.map((cells, r) => (
            <tr key={r} className="border-b border-on-paper/[0.07] align-top last:border-0 max-md:block max-md:px-5 max-md:py-4">
              {cells.map((c, i) =>
                i === 0 ? (
                  <th key={i} scope="row" data-label={head[i]} className="px-5 py-4 font-semibold text-on-paper max-md:block max-md:p-0 md:w-[24%]">
                    {c}
                  </th>
                ) : (
                  <td
                    key={i}
                    data-label={head[i]}
                    className="px-5 py-4 text-on-paper-muted max-md:block max-md:p-0 max-md:pt-3 max-md:before:mb-1 max-md:before:block max-md:before:font-mono max-md:before:text-[11px] max-md:before:uppercase max-md:before:tracking-[0.1em] max-md:before:text-on-paper-muted max-md:before:content-[attr(data-label)]"
                  >
                    {c}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MedivaultaStack({ project }: { project: Project }) {
  if (!project.libraries) return null;
  const files = (f: string) => <span className="font-mono text-[12.5px] leading-relaxed text-on-paper">{f}</span>;
  return (
    <div className="space-y-10">
      <div>
        <h3 className="text-lg font-semibold text-on-paper">Where each animation library is used</h3>
        <div className="mt-4">
          <ResponsiveTable
            caption="Animation libraries on medivaulta.com"
            head={['Library', 'Where you see it', 'Files']}
            rows={project.libraries.map((l) => [
              l.library,
              <ul className="space-y-1">
                {l.where.map((w) => (
                  <li key={w} className="relative pl-4">
                    <span aria-hidden className="absolute left-0 top-[0.65em] h-px w-2 bg-ember-strong" />
                    {w}
                  </li>
                ))}
              </ul>,
              files(l.files),
            ])}
          />
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-on-paper">Where each Aceternity UI component is used</h3>
        <div className="mt-4">
          <ResponsiveTable caption="Aceternity UI components on medivaulta.com" head={['Component', 'Where you see it', 'Used in']} rows={project.components!.map((c) => [c.name, c.where, files(c.files)])} />
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-on-paper">Rest of the tech stack</h3>
        <div className="mt-4">
          <ResponsiveTable caption="The rest of the medivaulta.com stack" head={['Part', 'Technology', 'Files']} rows={project.restOfStack!.map((r) => [r.part, r.tech, files(r.files)])} />
        </div>
      </div>
    </div>
  );
}

export default function CaseStudyPage() {
  const { slug } = useParams();
  const project = getProject(slug);
  const reduce = useReducedMotion();
  useDocumentMeta(project ? routeMeta(`/work/${project.slug}`) : undefined);
  if (!project) return <NotFoundPage />;

  const i = PROJECTS.indexOf(project);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const rise = (delay: number) => (reduce ? {} : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease } });
  const meta = [
    ['Role', project.role],
    ['Team', project.team],
    ['When', project.period],
    ['Status', project.status === 'live' ? 'Live' : 'In development'],
  ];
  let n = 0;
  const num = () => String(++n).padStart(2, '0');
  // Sections after the hero alternate paper and paper-2, whichever of them this project has.
  let shade = 0;
  const nextBg = () => (shade++ % 2 === 0 ? 'bg-paper' : 'bg-paper-2');
  const overviewBg = nextBg();
  const compareBg = project.compare ? nextBg() : '';
  const builtBg = project.contributions ? nextBg() : '';
  const commits = COMMIT_SUMMARY[project.slug];
  const commitsBg = commits ? nextBg() : '';
  const screensBg = project.gallery ? nextBg() : '';
  const stackBg = project.stack.length > 0 || project.libraries ? nextBg() : '';
  // Cards are a step lighter than the section they sit on.
  const builtCard = builtBg === 'bg-paper' ? 'bg-white' : 'bg-paper';

  return (
    <>
      {/* overflow-clip, not hidden: the pinned full-page frame below is position: sticky. */}
      <section aria-labelledby="cs-title" className="grain relative isolate overflow-clip bg-ink text-on-ink">
        {/* The backdrop covers the first screen only; the section grows tall while the full page scrolls past. */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-[min(100%,1100px)]">
          <div className="grid-ink fade-edges absolute inset-0" />
          <GridBoxes className="fade-edges" />
          <Spotlight />
        </div>
        <Container className={cn('relative pt-28 sm:pt-32 lg:pt-40', project.image ? 'pb-14' : 'pb-16 lg:pb-20')}>
          <motion.div {...rise(0)}>
            <Link to="/#work" className="group inline-flex min-h-6 items-center gap-2 py-1 text-sm text-on-ink-muted transition-colors hover:text-on-ink">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden /> All work
            </Link>
          </motion.div>
          <motion.p {...rise(0.08)} className="eyebrow mt-10 text-on-ink-muted">
            {project.kind}
          </motion.p>
          <motion.h1 {...rise(0.14)} id="cs-title" className="mt-4 text-[clamp(3rem,9vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
            {project.name}
          </motion.h1>
          <motion.p {...rise(0.22)} className="mt-6 max-w-2xl text-xl leading-snug text-on-ink text-pretty sm:text-2xl">
            {project.tagline}
          </motion.p>
          <motion.dl {...rise(0.3)} className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
            {meta.map(([k, v]) => (
              <div key={k} className="bg-ink/90 px-5 py-4 backdrop-blur">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-on-ink-muted">{k}</dt>
                <dd className="mt-1.5 flex items-center gap-2 text-[15px] text-on-ink">
                  {k === 'Status' && project.status === 'live' && <LiveDot />}
                  {v}
                </dd>
              </div>
            ))}
          </motion.dl>
          {project.url && (
            <motion.div {...rise(0.38)} className="mt-8">
              <ButtonLink href={project.url} variant="ember" size="lg">
                Visit {project.urlLabel} <ArrowUpRight className="size-4" aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </ButtonLink>
            </motion.div>
          )}
        </Container>
        {/* Wider than the text column, so the site inside the frame shows close to its real size. */}
        {project.image && (
          <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 50, rotateX: 10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 1.1, delay: 0.35, ease }}
              style={{ transformPerspective: 1400 }}
            >
              {project.image.full ? (
                <PinnedScreen full={project.image.full} name={project.name} alt={project.image.alt} url={project.urlLabel} caption={caption(project)} skipTo="overview" />
              ) : (
                <>
                  <BrowserFrame url={project.urlLabel}>
                    <Screenshot src={project.image.src} small={project.image.small} alt={project.image.alt} eager />
                  </BrowserFrame>
                  <p className="mt-3 font-mono text-xs text-on-ink-muted">{caption(project)}</p>
                </>
              )}
            </motion.div>
          </div>
        )}
      </section>

      <section id="overview" aria-label="Overview" className={cn('relative', overviewBg)}>
        <div data-layer-content>
          <Container className="py-20 lg:py-28">
            <Block index={num()} label="Overview" title="The product">
              {project.note && (
                <FadeUp className="mb-10 flex gap-4 rounded-[18px] border border-ember-strong/25 bg-white p-5 sm:p-6">
                  <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-ember" />
                  <div>
                    <p className="font-semibold text-on-paper">{project.note.title}</p>
                    <p className="mt-1 max-w-3xl text-[15px] leading-relaxed text-on-paper-muted text-pretty">{project.note.body}</p>
                  </div>
                </FadeUp>
              )}
              <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
                <FadeUp>
                  <p className="text-lg leading-relaxed text-on-paper text-pretty">{project.summary}</p>
                  {project.metrics && (
                    <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
                      {project.metrics.map((m) => (
                        <div key={m.label} className="flex flex-col-reverse border-t border-on-paper/15 pt-4">
                          <dt className="mt-1 text-[13px] leading-snug text-on-paper-muted">{m.label}</dt>
                          <dd className="text-3xl font-semibold tracking-[-0.03em] text-on-paper">{m.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </FadeUp>
                <ul className="grid gap-3">
                  {project.features.map((f, k) => (
                    <FadeUp as="li" key={f.title} delay={k * 0.05} className="rounded-[18px] border border-on-paper/10 bg-white/70 p-5">
                      <p className="flex items-center gap-2 font-semibold text-on-paper">
                        <span aria-hidden className="size-1.5 rounded-full" style={{ background: project.tint }} />
                        {f.title}
                      </p>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-on-paper-muted">{f.body}</p>
                    </FadeUp>
                  ))}
                </ul>
              </div>
            </Block>
          </Container>
        </div>
      </section>

      {project.fixes && (
        <section id="fixes" aria-label="Problems I fixed" className="relative bg-ink text-on-ink">
          <div data-layer-content>
            <Container className="py-20 lg:py-28">
              <FixList fixes={project.fixes} index={num()} hasCommits={!!commits} />
            </Container>
          </div>
        </section>
      )}

      {project.compare && (
        <section id="before-after" aria-label="Before and after" className={cn('relative', compareBg)}>
          <div data-layer-content>
            <Container className="py-20 lg:py-28">
              <Block index={num()} label="Before / after" title={project.compare.title}>
                <FadeUp>
                  <CompareSlider compare={project.compare} url={project.compare.url} />
                </FadeUp>
              </Block>
            </Container>
          </div>
        </section>
      )}

      {project.contributions && (
        <section aria-label="What I built" className={cn('relative', builtBg)}>
          <div data-layer-content>
            <Container className="py-20 lg:py-28">
              <Block index={num()} label="What I built" title={project.contributions.length > 1 ? 'My part, commit by commit.' : 'My part.'}>
                <ol className="grid gap-4 md:grid-cols-2">
                  {project.contributions.map((c, k) => (
                    <FadeUp as="li" key={c.title} delay={(k % 2) * 0.06} className={cn('relative rounded-[22px] border border-on-paper/10 p-1.5', builtCard)}>
                      <GlowingEffect spread={36} proximity={64} />
                      <div className={cn('relative h-full rounded-[17px] p-6', builtCard)}>
                        <p className="font-mono text-xs text-ember-strong">{String(k + 1).padStart(2, '0')}</p>
                        <h3 className="mt-3 text-lg font-semibold tracking-[-0.015em] text-on-paper">{c.title}</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-on-paper-muted text-pretty">{c.body}</p>
                      </div>
                    </FadeUp>
                  ))}
                </ol>
              </Block>
            </Container>
          </div>
        </section>
      )}

      {commits && (
        <section id="commits" aria-label="Commits" className={cn('relative', commitsBg)}>
          <div data-layer-content>
            <Container className="py-20 lg:py-28">
              <Block index={num()} label="Commits" title={commits.total > 1 ? 'Every commit, newest first.' : 'The commit.'}>
                <FadeUp>
                  <LatestCommit slug={project.slug} />
                </FadeUp>
                {commits.total > 1 && (
                  <div className="mt-6">
                    <Suspense fallback={<div className="h-96 rounded-[18px] border border-on-paper/10 bg-white/60" />}>
                      <CommitLog slug={project.slug} />
                    </Suspense>
                  </div>
                )}
              </Block>
            </Container>
          </div>
        </section>
      )}

      {project.gallery && (
        <section aria-label="Screens" className={cn('relative', screensBg)}>
          <div data-layer-content>
            <Container className="py-20 lg:py-28">
              <Block index={num()} label="Screens" title={project.galleryTitle ?? 'More screens.'}>
                <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2">
                  {project.gallery.map((g, k) => (
                    <FadeUp as="li" key={g.src} delay={(k % 2) * 0.08}>
                      <figure>
                        <BrowserFrame url={project.urlLabel} tone="paper">
                          <Screenshot src={g.src} small={g.small} alt={g.alt} />
                        </BrowserFrame>
                        {g.caption && <figcaption className="mt-4 max-w-md text-[15px] leading-relaxed text-on-paper-muted text-pretty">{g.caption}</figcaption>}
                      </figure>
                    </FadeUp>
                  ))}
                </ul>
              </Block>
            </Container>
          </div>
        </section>
      )}

      {(project.stack.length > 0 || project.libraries) && (
        <section aria-label="Stack" className={cn('relative', stackBg)}>
          <div data-layer-content>
            <Container className="py-20 lg:py-28">
              <Block index={num()} label="Stack" title={project.libraries ? 'How medivaulta.com is built.' : 'What it runs on.'}>
                {project.stack.length > 0 && (
                  <FadeUp className="flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <Chip key={s} className="gap-1.5 px-3 py-1.5 text-[13px]">
                        <TechIcon name={s} />
                        {s}
                      </Chip>
                    ))}
                  </FadeUp>
                )}
                <div className="mt-12">
                  <MedivaultaStack project={project} />
                </div>
              </Block>
            </Container>
          </div>
        </section>
      )}

      <section aria-label="Next case study" className="relative bg-ink text-on-ink">
        <div data-layer-content>
          <Container className="py-20 lg:py-28">
            <Link to={`/work/${next.slug}`} className="group block">
              <p className="eyebrow text-on-ink-muted">Next case study</p>
              <p className="mt-5 flex items-center gap-4 text-[clamp(2.4rem,7vw,5rem)] font-semibold leading-none tracking-[-0.045em]">
                {next.name}
                <ArrowRight className="size-[0.6em] text-ember transition-transform duration-500 group-hover:translate-x-3" aria-hidden />
              </p>
              <p className="mt-4 max-w-xl text-lg text-on-ink-muted">{next.tagline}</p>
            </Link>
          </Container>
        </div>
      </section>
    </>
  );
}

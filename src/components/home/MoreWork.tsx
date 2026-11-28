import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { MORE_PROJECTS, SIDE_PROJECTS, type Project } from '@/data/projects';
import { GlowingEffect } from '@/components/aceternity/GlowingEffect';
import { FadeUp } from '@/components/motion/FadeUp';
import { Accent, Chip, Container, SectionHeader } from '@/components/ui/primitives';
import { PassingScreen } from '@/components/work/ScrollingScreen';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { TechIcon } from '@/components/ui/TechIcon';
import { FixLine } from '@/components/work/FixList';
import { cn } from '@/lib/utils';

/** A small diagram of how the product's parts connect, drawn from its feature list. */
function FlowDiagram({ project }: { project: Project }) {
  return (
    <ol aria-label={`${project.name} at a glance`} className="flex flex-col gap-2 sm:flex-row sm:items-stretch sm:gap-0">
      {project.features.map((f, i) => (
        <li key={f.title} className="flex items-center sm:flex-1">
          <div className="w-full rounded-xl border border-on-paper/10 bg-paper px-3.5 py-3">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-on-paper-muted">{String(i + 1).padStart(2, '0')}</p>
            <p className="mt-1 text-sm font-medium leading-snug text-on-paper">{f.title}</p>
          </div>
          {i < project.features.length - 1 && <span aria-hidden className="mx-1 hidden h-px w-4 shrink-0 bg-on-paper/25 sm:block" />}
        </li>
      ))}
    </ol>
  );
}

/** `wide`: spans both columns; from 56rem of card width the screen sits beside the text. */
function ProjectCard({ project, delay, wide }: { project: Project; delay: number; wide?: boolean }) {
  return (
    <FadeUp delay={delay} as="article" className={cn('@container relative rounded-[24px] border border-on-paper/10 bg-white p-2', wide && 'lg:col-span-2')}>
      <GlowingEffect spread={42} proximity={80} />
      {/* A flex column, so the text under the screen takes only the space that's left and the button stays inside the card. */}
      <div className="relative flex h-full flex-col rounded-[18px] bg-white p-6 sm:p-8 @4xl:grid @4xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] @4xl:items-start @4xl:gap-10">
        {project.image?.full && (
          <Link to={`/work/${project.slug}`} tabIndex={-1} aria-hidden className="mb-7 block @4xl:mb-0">
            <PassingScreen full={project.image.full} alt="" tone="paper" />
          </Link>
        )}
        <div className="flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="eyebrow text-on-paper-muted">{project.kind}</p>
          <span className="inline-flex items-center gap-2 rounded-full bg-paper px-2.5 py-1 font-mono text-[11px] text-on-paper-muted">
            <span aria-hidden className="size-1.5 rounded-full" style={{ background: project.tint }} /> In development
          </span>
        </div>
        <h3 className="mt-5 text-3xl font-semibold tracking-[-0.035em] text-on-paper">{project.name}</h3>
        <p className="mt-2 text-[17px] leading-snug text-on-paper text-pretty">{project.tagline}</p>
        <p className="mt-4 text-[15px] leading-relaxed text-on-paper-muted text-pretty">{project.myPart}</p>
        {project.fixes?.[0] && (
          <div className="mt-5">
            <FixLine fix={project.fixes[0]} tone="paper" />
          </div>
        )}
        <div className="mt-6">
          <FlowDiagram project={project} />
        </div>
        {project.metrics && (
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            {project.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse">
                <dt className="text-[13px] text-on-paper-muted">{m.label}</dt>
                <dd className="text-2xl font-semibold tracking-[-0.03em] text-on-paper">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 7).map((s) => (
            <Chip key={s} className="gap-1.5">
              <TechIcon name={s} className="size-3" />
              {s}
            </Chip>
          ))}
        </div>
        <div className="mt-auto pt-8">
          <ButtonLink to={`/work/${project.slug}`} variant="ink">
            Read the case study<span className="sr-only">: {project.name}</span>
            <ArrowRight className="size-4 text-ember transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </ButtonLink>
        </div>
        </div>
      </div>
    </FadeUp>
  );
}

export function MoreWork() {
  return (
    <section aria-labelledby="more-title" className="relative bg-paper">
      <div data-layer-content>
        <Container className="py-24 lg:py-32">
          <SectionHeader
            id="more-title"
            index="02"
            label="Also built"
            title={
              <>
                Platforms on the way, <Accent>and where I started.</Accent>
              </>
            }
            lede="Platforms I’m still building: InternStacks on ASP.NET Core, where I’m the top contributor, and ChaiRoll. Then the personal projects that got me here."
          />

          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {MORE_PROJECTS.map((p, i) => (
              <ProjectCard key={p.slug} project={p} delay={i * 0.08} wide={i === 0 && MORE_PROJECTS.length % 2 === 1} />
            ))}
          </div>

          <h3 className="eyebrow mt-20 flex items-center gap-3 text-on-paper-muted">
            Personal projects <span aria-hidden className="h-px flex-1 bg-on-paper/15" />
          </h3>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {SIDE_PROJECTS.map((p, i) => (
              <FadeUp as="li" key={p.name} delay={i * 0.06} className="group relative flex flex-col rounded-[20px] border border-on-paper/10 bg-white/60 p-6 transition-colors hover:bg-white">
                <h4 className="text-xl font-semibold tracking-[-0.02em] text-on-paper">{p.name}</h4>
                <p className="mt-3 text-[15px] leading-relaxed text-on-paper-muted text-pretty">{p.body}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
                <div className="mt-auto flex gap-5 pt-6 text-sm font-medium">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex min-h-7 items-center gap-1 py-1 text-on-paper underline decoration-on-paper/20 underline-offset-4 hover:decoration-ember-strong">
                      {l.label} <ArrowUpRight className="size-3.5" aria-hidden />
                      <span className="sr-only">for {p.name} (opens in a new tab)</span>
                    </a>
                  ))}
                </div>
              </FadeUp>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}

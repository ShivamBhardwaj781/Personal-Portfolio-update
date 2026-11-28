// Career timeline. The rail fills as you scroll through it (GSAP ScrollTrigger, scrubbed); roles fade up (Motion).
import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '@/data/career';
import { FadeUp } from '@/components/motion/FadeUp';
import { Accent, Container, LiveDot, SectionHeader } from '@/components/ui/primitives';
import { cn } from '@/lib/utils';

export function Experience() {
  const rail = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !rail.current || !list.current) return;
    let cancelled = false;
    let revert = () => {};
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      .then(([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const tween = gsap.fromTo(
          rail.current,
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list.current, start: 'top 65%', end: 'bottom 60%', scrub: 0.4 } },
        );
        revert = () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      revert();
    };
  }, [reduce]);

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative bg-paper-2">
      <div data-layer-content>
        <Container className="py-24 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <SectionHeader
                id="experience-title"
                index="03"
                label="Experience"
                title={
                  <>
                    Three teams, <Accent>one habit:</Accent> ship it properly.
                  </>
                }
                lede="From landing pages to API latency to production security, each role has moved me further down the stack."
              />
            </div>

            <div className="relative">
              <div aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-on-paper/12" />
              <div ref={rail} aria-hidden className={cn('absolute bottom-2 left-[7px] top-2 w-px origin-top bg-ember-strong', !reduce && 'scale-y-0')} />
              <ol ref={list} className="space-y-6">
                {EXPERIENCE.map((r, i) => (
                  <FadeUp as="li" key={r.company} delay={i * 0.05} className="relative pl-10">
                    <span aria-hidden className={cn('absolute left-0 top-8 grid size-[15px] place-items-center rounded-full border-2 bg-paper-2', r.current ? 'border-ember-strong' : 'border-on-paper/30')}>
                      {r.current && <span className="size-[5px] rounded-full bg-ember-strong" />}
                    </span>
                    <article className="rounded-[22px] border border-on-paper/10 bg-paper p-6 sm:p-7">
                      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                        <div>
                          <h3 className="text-xl font-semibold tracking-[-0.02em] text-on-paper">{r.title}</h3>
                          <p className="mt-1 text-[15px] text-on-paper">
                            {r.companyUrl ? (
                              <a href={r.companyUrl} target="_blank" rel="noreferrer" className="font-medium underline decoration-on-paper/20 underline-offset-4 hover:decoration-ember-strong">
                                {r.company}
                              </a>
                            ) : (
                              <span className="font-medium">{r.company}</span>
                            )}
                            <span className="text-on-paper-muted"> · {r.type}</span>
                          </p>
                        </div>
                        <div className="text-left font-mono text-[12.5px] text-on-paper-muted sm:text-right">
                          <p className="flex items-center gap-2 sm:justify-end">
                            {r.current && <LiveDot />}
                            {r.period}
                          </p>
                          <p className="mt-0.5">{r.place}</p>
                        </div>
                      </div>
                      <ul className="mt-5 space-y-2.5">
                        {r.points.map((pt) => (
                          <li key={pt} className="relative pl-5 text-[15px] leading-relaxed text-on-paper-muted text-pretty">
                            <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2.5 bg-ember-strong" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                      {r.proof && (
                        <a href={r.proof.href} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-6 items-center gap-1 py-1 text-sm font-medium text-on-paper underline decoration-on-paper/20 underline-offset-4 hover:decoration-ember-strong">
                          {r.proof.label} <ArrowUpRight className="size-3.5" aria-hidden />
                          <span className="sr-only">on LinkedIn (opens in a new tab)</span>
                        </a>
                      )}
                    </article>
                  </FadeUp>
                ))}
                <FadeUp as="li" className="relative pl-10">
                  <span aria-hidden className="absolute left-0 top-7 size-[15px] rounded-full border-2 border-on-paper/30 bg-paper-2" />
                  <div className="flex gap-4 rounded-[22px] border border-dashed border-on-paper/20 p-6 sm:p-7">
                    <GraduationCap className="mt-0.5 size-5 shrink-0 text-on-paper-muted" aria-hidden />
                    <div>
                      <h3 className="font-semibold text-on-paper">{EDUCATION.degree}</h3>
                      <p className="mt-1 text-[15px] text-on-paper">{EDUCATION.school}</p>
                      <p className="mt-1 font-mono text-[12.5px] text-on-paper-muted">
                        {EDUCATION.period} · {EDUCATION.place}
                      </p>
                      <p className="mt-3 text-[15px] leading-relaxed text-on-paper-muted">{EDUCATION.note}</p>
                    </div>
                  </div>
                </FadeUp>
              </ol>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

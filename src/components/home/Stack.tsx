import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { CSSProperties } from 'react';
import { ACHIEVEMENTS, CORE_STACK, LANGUAGES, SKILLS, SPOKEN } from '@/data/career';
import { GlowingEffect } from '@/components/aceternity/GlowingEffect';
import { FadeUp } from '@/components/motion/FadeUp';
import { Accent, Container, SectionHeader } from '@/components/ui/primitives';
import { TechIcon } from '@/components/ui/TechIcon';
import { iconFor } from '@/lib/techIcons';
import { cn } from '@/lib/utils';

export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="relative bg-paper">
      <div data-layer-content>
        <Container className="py-24 lg:py-32">
          <SectionHeader
            id="stack-title"
            index="04"
            label="Stack"
            title={
              <>
                The tools, <Accent>and what I use them for.</Accent>
              </>
            }
            lede="React and Next.js on the front; Node.js or ASP.NET Core behind them; PostgreSQL, MongoDB or Redis underneath, whichever the data deserves."
          />

          {/* Core stack: each mark turns its brand colour on hover. */}
          <ul aria-label="Core stack" className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-on-paper/10 bg-on-paper/10 lg:grid-cols-7">
            {CORE_STACK.map((t, i) => (
              <FadeUp
                as="li"
                key={t.name}
                delay={(i % 7) * 0.04}
                className="group bg-white px-4 py-5 transition-colors hover:bg-paper sm:flex sm:items-start sm:gap-4 sm:px-5 lg:block"
                style={{ '--brand': `#${iconFor(t.name)?.hex ?? '14161c'}` } as CSSProperties}
              >
                <TechIcon name={t.name} className="size-7 text-on-paper transition-colors duration-300 group-hover:text-[var(--brand)]" />
                <div className="mt-4 sm:mt-0 lg:mt-4">
                  <p className="font-semibold tracking-[-0.01em] text-on-paper">{t.name}</p>
                  <p className="mt-1 text-[13px] leading-snug text-on-paper-muted">{t.where}</p>
                </div>
              </FadeUp>
            ))}
          </ul>
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-on-paper-muted">
            <span className="uppercase tracking-[0.12em]">Languages</span>
            {LANGUAGES.map((l) => (
              <span key={l} className="inline-flex items-center gap-1.5 text-on-paper">
                <span aria-hidden className="size-1 rounded-full bg-ember-strong" />
                {l}
              </span>
            ))}
            <span aria-hidden className="mx-1 hidden h-3 w-px bg-on-paper/20 sm:inline-block" />
            <span className="uppercase tracking-[0.12em]">Speaks</span>
            {SPOKEN.map((l) => (
              <span key={l} className="text-on-paper">
                {l}
              </span>
            ))}
          </p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS.map((g, i) => (
              <FadeUp as="li" key={g.group} delay={(i % 4) * 0.06} className="relative rounded-[22px] border border-on-paper/10 bg-white p-1.5">
                <GlowingEffect spread={36} proximity={64} />
                <div className="relative h-full rounded-[17px] bg-white p-5">
                  <h3 className="flex items-baseline justify-between">
                    <span className="text-lg font-semibold tracking-[-0.02em] text-on-paper">{g.group}</span>
                    <span className="font-mono text-xs text-on-paper-muted">{String(g.items.length).padStart(2, '0')}</span>
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {g.items.map((s) => (
                      <li key={s} className="inline-flex items-center gap-1.5 rounded-lg border border-on-paper/10 bg-paper px-2.5 py-1.5 text-[13.5px] text-on-paper">
                        <TechIcon name={s} className="text-on-paper-muted" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>
            ))}
          </ul>

          <div className="mt-5 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
            <FadeUp className="relative overflow-hidden rounded-[22px] bg-ink p-7 text-on-ink sm:p-8">
              <div aria-hidden className="grid-ink absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top_right,#000,transparent_70%)]" />
              <div className="relative">
                <p className="eyebrow text-on-ink-muted">This site</p>
                <p className="mt-4 text-2xl font-semibold leading-snug tracking-[-0.025em] text-balance">
                  Built on the stack I used to redesign <span className="text-ember">medivaulta.com</span>.
                </p>
                <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-on-ink-muted">
                  React 19, React Router 7, Tailwind v4. GSAP runs the scroll layering and the product stack’s triggers, three.js draws it, anime.js
                  counts the numbers and ripples the buttons, Motion handles everything else.
                </p>
                <Link to="/work/medivaulta" className="group mt-5 inline-flex min-h-7 items-center gap-2 py-1 font-medium text-on-ink">
                  See where each library is used
                  <ArrowRight className="size-4 text-ember transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </div>
            </FadeUp>

            <ul className="grid gap-4">
              {ACHIEVEMENTS.map((a, i) => {
                const href = 'href' in a ? a.href : undefined;
                const Tag = href ? 'a' : 'div';
                return (
                  <FadeUp as="li" key={a.title} delay={i * 0.06}>
                    <Tag
                      {...(href ? { href, target: '_blank', rel: 'noreferrer' } : {})}
                      className={cn('group flex items-start justify-between gap-4 rounded-[18px] border border-on-paper/10 bg-white/60 px-5 py-4', href && 'transition-colors hover:bg-white')}
                    >
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ember-strong">{a.label}</p>
                        <p className="mt-1 font-semibold text-on-paper">{a.title}</p>
                        <p className="mt-0.5 text-sm leading-relaxed text-on-paper-muted">{a.body}</p>
                      </div>
                      {href && (
                        <>
                          <ArrowUpRight className="mt-1 size-4 shrink-0 text-on-paper-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                          <span className="sr-only">(opens in a new tab)</span>
                        </>
                      )}
                    </Tag>
                  </FadeUp>
                );
              })}
            </ul>
          </div>
        </Container>
      </div>
    </section>
  );
}

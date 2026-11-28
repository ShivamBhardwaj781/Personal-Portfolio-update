import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons';
import { PROFILE } from '@/lib/site';
import { LIVE_PROJECTS } from '@/data/projects';
import { Spotlight } from '@/components/aceternity/Spotlight';
import { GridBoxes } from '@/components/aceternity/GridBoxes';
import { FlipWords } from '@/components/aceternity/FlipWords';
import { CardBody, CardContainer, CardItem } from '@/components/aceternity/Card3D';
import { HoverBorderGradient } from '@/components/aceternity/HoverBorderGradient';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { CountUp } from '@/components/ui/CountUp';
import { Container, LiveDot } from '@/components/ui/primitives';

const WORDS = ['hospitals.', 'venues.', 'growing teams.', 'B2B trade.', 'internships.', 'memberships.'];

const STATS = [
  { value: LIVE_PROJECTS.length, suffix: '', label: 'Products live on the web' },
  { value: 8, suffix: '', label: 'Production codebases contributed to' },
  { value: 3, suffix: '', label: 'Engineering internships' },
  { value: 300, suffix: '+', label: 'DSA problems solved' },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const [counting, setCounting] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setCounting(true), 700);
    return () => window.clearTimeout(id);
  }, []);

  const rise = (delay: number) => (reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease } });

  return (
    <section id="top" aria-labelledby="hero-title" className="grain relative isolate overflow-hidden bg-ink text-on-ink">
      <div aria-hidden className="grid-ink fade-edges absolute inset-0" />
      <GridBoxes className="fade-edges" />
      <Spotlight />
      <div aria-hidden className="pointer-events-none absolute -right-40 top-20 size-[520px] rounded-full bg-ember/10 blur-[120px]" />

      <Container className="relative pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-40">
        <div data-layer-content className="grid items-center gap-14 lg:grid-cols-[1.35fr_0.65fr] lg:gap-10">
          <div>
            <motion.p {...rise(0.1)} className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2 text-on-ink-muted">
              <span className="inline-flex items-center gap-2 text-on-ink">
                <LiveDot /> {PROFILE.name}
              </span>
              <span aria-hidden className="h-px w-6 bg-white/20" />
              {PROFILE.role} · {PROFILE.location}
            </motion.p>

            <motion.h1 {...rise(0.2)} id="hero-title" className="mt-7 text-[clamp(2.6rem,7.2vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
              <span className="sr-only">{PROFILE.name}, {PROFILE.role.toLowerCase()}. </span>
              I build software
              <br />
              that runs{' '}
              {/* Its own line, one line tall, at every width: a longer word must never wrap and change the headline's
                  height, or everything below it shifts and the page seems to scroll by itself. */}
              <span className="block h-[1.05em] whitespace-nowrap">
                <FlipWords
                  words={WORDS}
                  srText="hospitals, venue marketplaces, team operations, B2B trade, internships and memberships."
                  className="font-serif font-normal italic tracking-[-0.02em] text-ember"
                />
              </span>
            </motion.h1>

            <motion.p {...rise(0.32)} className="mt-7 max-w-xl text-[17px] leading-relaxed text-on-ink-muted sm:text-lg">
              Full-stack software engineer at{' '}
              <a href={PROFILE.companyUrl} target="_blank" rel="noreferrer" className="text-on-ink underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-ember">
                {PROFILE.company}
              </a>
              , working in the MERN stack and ASP.NET Core (C#). I’ve shipped work into a B2B procurement portal, a hospital ERP, an
              internship platform and a membership site, with the unglamorous parts done properly: auth, data integrity and speed.
            </motion.p>

            <motion.p {...rise(0.38)} className="mt-5 flex max-w-xl items-start gap-2.5 text-[15px] leading-snug text-on-ink">
              <LiveDot className="mt-[0.45em]" />
              {PROFILE.availability}.
            </motion.p>
            <motion.div {...rise(0.44)} className="mt-8 flex flex-wrap items-center gap-3">
              <HoverBorderGradient to="/#work">
                See the work <ArrowDown className="size-4" aria-hidden />
              </HoverBorderGradient>
              <ButtonLink href={PROFILE.resume} variant="glass" size="lg">
                Résumé <span className="sr-only">(opens in a new tab)</span>
              </ButtonLink>
              <div className="ml-1 flex items-center gap-1">
                {[
                  { href: PROFILE.github, label: 'GitHub', Icon: GithubIcon },
                  { href: PROFILE.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
                  { href: `mailto:${PROFILE.email}`, label: 'Email', Icon: Mail },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="grid size-11 place-items-center rounded-full text-on-ink-muted transition-colors hover:bg-white/[0.07] hover:text-on-ink"
                  >
                    <Icon className="size-[18px]" aria-hidden />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.3, ease }}
            className="mx-auto w-full max-w-[360px] lg:max-w-none"
          >
            <CardContainer>
              <CardBody className="relative w-full">
                <CardItem translateZ={30} className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
                  <img
                    src={PROFILE.portrait}
                    srcSet={`${PROFILE.portraitSmall} 400w, ${PROFILE.portrait} 720w`}
                    sizes="(min-width: 1024px) 340px, 360px"
                    width={720}
                    height={964}
                    alt={`Portrait of ${PROFILE.name}`}
                    className="aspect-[4/5] w-full object-cover object-top"
                    fetchPriority="high"
                  />
                  <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-medium text-on-ink">{PROFILE.name}</p>
                    <p className="mt-0.5 font-mono text-xs text-on-ink-muted">B.Tech CSE · 2026 · {PROFILE.location}</p>
                  </div>
                </CardItem>
                <CardItem translateZ={70} className="absolute -left-4 top-6 sm:-left-8">
                  <span className="flex items-center gap-2 rounded-full border border-white/10 bg-ink-2/90 px-3.5 py-2 text-[13px] text-on-ink shadow-xl backdrop-blur">
                    <LiveDot /> Shipping at {PROFILE.company}
                  </span>
                </CardItem>
                <CardItem translateZ={55} className="absolute -right-3 bottom-24 sm:-right-6">
                  <span className="rounded-full border border-white/10 bg-ink-2/90 px-3.5 py-2 font-mono text-[12px] text-on-ink-muted shadow-xl backdrop-blur">
                    React · Node · .NET · C#
                  </span>
                </CardItem>
              </CardBody>
            </CardContainer>
          </motion.div>
        </div>

        <motion.dl {...rise(0.6)} className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:mt-20 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div key={s.label} className="flex flex-col-reverse gap-1 bg-ink/90 px-5 py-5 backdrop-blur sm:px-6">
              <dt className="text-[13px] leading-snug text-on-ink-muted">{s.label}</dt>
              <dd className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                <CountUp value={s.value} suffix={s.suffix} start={counting} delay={i * 120} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}

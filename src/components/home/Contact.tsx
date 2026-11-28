import { useState } from 'react';
import { Check, Copy, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '@/lib/site';
import { BackgroundBeams } from '@/components/aceternity/BackgroundBeams';
import { GridBoxes } from '@/components/aceternity/GridBoxes';
import { HoverBorderGradient } from '@/components/aceternity/HoverBorderGradient';
import { TextGenerateEffect } from '@/components/aceternity/TextGenerateEffect';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons';
import { Accent, Container } from '@/components/ui/primitives';

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex max-w-full items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] py-2 pl-4 pr-2 text-left text-on-ink transition-colors hover:border-white/25"
    >
      <span className="truncate font-mono text-[13px] sm:text-sm">{PROFILE.email}</span>
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/[0.08] text-on-ink-muted group-hover:text-on-ink">
        {copied ? <Check className="size-4 text-mint" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email address copied' : 'Copy email address'}
      </span>
    </button>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="grain relative isolate overflow-hidden bg-ink text-on-ink">
      <BackgroundBeams className="opacity-70" />
      <GridBoxes tilted className="opacity-60 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]" />
      <div data-layer-content className="relative">
        <Container className="py-28 text-center lg:py-40">
          <p className="eyebrow text-on-ink-muted">
            <span className="text-ember">05</span> — Contact
          </p>
          <h2 id="contact-title" className="mx-auto mt-6 max-w-4xl text-[clamp(2.4rem,6.4vw,5rem)] font-semibold leading-[1] tracking-[-0.045em] text-balance">
            Got something that needs to <Accent className="text-ember">ship?</Accent>
          </h2>
          <TextGenerateEffect
            words="Looking for a team building real products, or have a product that needs building? Email is the fastest way to reach me."
            className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-on-ink-muted"
          />
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <HoverBorderGradient href={`mailto:${PROFILE.email}?subject=Hello%20Shivam`}>Email me</HoverBorderGradient>
            <ButtonLink href={PROFILE.linkedin} variant="glass" size="lg">
              <LinkedinIcon className="size-4" /> LinkedIn
            </ButtonLink>
            <ButtonLink href={PROFILE.github} variant="glass" size="lg">
              <GithubIcon className="size-4" /> GitHub
            </ButtonLink>
          </div>
          <div className="mt-10 flex flex-col items-center gap-4">
            <CopyEmail />
            <p className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-on-ink-muted">
              <a href={PROFILE.phoneHref} className="inline-flex min-h-6 items-center gap-2 py-1 hover:text-on-ink">
                <Phone className="size-4" aria-hidden /> {PROFILE.phone}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4" aria-hidden /> {PROFILE.location}
              </span>
            </p>
          </div>
        </Container>
      </div>
    </section>
  );
}

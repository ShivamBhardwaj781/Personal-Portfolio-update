import { NOT_FOUND_META } from '@/data/routes';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Spotlight } from '@/components/aceternity/Spotlight';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/primitives';

export default function NotFoundPage() {
  useDocumentMeta(NOT_FOUND_META, true);
  return (
    <section aria-labelledby="nf-title" className="grain relative isolate flex min-h-[80vh] items-center overflow-hidden bg-ink text-on-ink">
      <div aria-hidden className="grid-ink fade-edges absolute inset-0" />
      <Spotlight />
      <Container className="relative py-40">
        <p className="font-mono text-sm text-ember">404</p>
        <h1 id="nf-title" className="mt-4 text-[clamp(2.6rem,7vw,5rem)] font-semibold leading-none tracking-[-0.045em]">
          Nothing shipped here.
        </h1>
        <p className="mt-5 max-w-md text-lg text-on-ink-muted">The page you’re after doesn’t exist, or it moved. The work is one click away.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink to="/" variant="ember" size="lg">
            Back home
          </ButtonLink>
          <ButtonLink to="/#work" variant="glass" size="lg">
            See the work
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

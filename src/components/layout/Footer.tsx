import { Link } from 'react-router-dom';
import { PROFILE } from '@/lib/site';
import { PROJECTS } from '@/data/projects';
import { Container } from '@/components/ui/primitives';
import { Monogram } from './Navbar';

export function Footer() {
  return (
    <footer className="relative bg-ink text-on-ink">
      <Container className="border-t border-white/10 py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Monogram />
              <span className="font-medium">{PROFILE.name}</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-on-ink-muted">
              {PROFILE.role} at{' '}
              <a href={PROFILE.companyUrl} target="_blank" rel="noreferrer" className="text-on-ink underline decoration-white/25 underline-offset-4 hover:decoration-ember">
                {PROFILE.company}
              </a>
              , {PROFILE.location}. {PROFILE.availability}.
            </p>
          </div>
          <nav aria-label="Case studies">
            <p className="eyebrow text-on-ink-muted">Case studies</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-sm md:grid-cols-1">
              {PROJECTS.map((p) => (
                <li key={p.slug}>
                  <Link to={`/work/${p.slug}`} className="inline-flex min-h-6 items-center text-on-ink-muted transition-colors hover:text-on-ink">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow text-on-ink-muted">Elsewhere</p>
            <ul className="mt-4 space-y-1 text-sm">
              {[
                ['Email', `mailto:${PROFILE.email}`],
                ['GitHub', PROFILE.github],
                ['LinkedIn', PROFILE.linkedin],
                ['LeetCode', PROFILE.leetcode],
                ['Résumé', PROFILE.resume],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} className="inline-flex min-h-6 items-center text-on-ink-muted transition-colors hover:text-on-ink">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 font-mono text-xs text-on-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {PROFILE.name}</p>
          <p>Built with React 19, Tailwind v4, GSAP, anime.js, three.js and Motion.</p>
        </div>
      </Container>
    </footer>
  );
}

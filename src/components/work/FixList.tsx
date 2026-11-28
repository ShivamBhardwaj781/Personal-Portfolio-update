// Real problems I fixed on a product: what was wrong, what I changed, what it changed, and the commit that did it.
// FixList is the case study's section (on ink, so it stands apart from the paper sections around it);
// FixLine is the one-liner the home page shows for the first fix.
import { CircleCheck, GitCommitHorizontal } from 'lucide-react';
import type { Fix } from '@/data/projects';
import { FadeUp } from '@/components/motion/FadeUp';
import { cn } from '@/lib/utils';
import { formatDay } from './commitKinds';

const COUNT = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];

function CommitTag({ fix, tone }: { fix: Fix; tone: 'ink' | 'paper' }) {
  return (
    <span
      className={cn(
        'inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11.5px]',
        tone === 'ink' ? 'text-on-ink-muted' : 'text-on-paper-muted',
      )}
    >
      <GitCommitHorizontal className={cn('size-3.5', tone === 'ink' ? 'text-ember' : 'text-ember-strong')} aria-hidden />
      <span className="sr-only">Commit</span>
      <span className={tone === 'ink' ? 'text-on-ink' : 'text-on-paper'}>{fix.commit}</span>
      <span aria-hidden>·</span>
      {formatDay(fix.date)}
      <span aria-hidden>·</span>
      {fix.repo}
    </span>
  );
}

export function FixList({ fixes, index, hasCommits }: { fixes: Fix[]; index: string; hasCommits: boolean }) {
  const count = COUNT[fixes.length] ?? String(fixes.length);
  return (
    <div>
      <FadeUp>
        <p className="eyebrow flex items-center gap-3 text-on-ink-muted">
          <span className="text-ember">{index}</span>
          <span aria-hidden className="h-px w-8 bg-white/20" />
          Problems I fixed
        </p>
        <h2 className="mt-4 max-w-3xl text-[clamp(1.7rem,3.4vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-on-ink text-balance">
          {fixes.length === 1 ? 'A real problem, and how I fixed it.' : `${count} real problems, and how I fixed them.`}
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-on-ink-muted text-pretty">
          Each one names the commit that fixed it{hasCommits ? ', and every commit is listed further down' : ''}.
        </p>
      </FadeUp>

      <ol className="mt-12 border-b border-white/10">
        {fixes.map((f, k) => (
          <FadeUp
            as="li"
            key={f.title}
            className="grid gap-6 border-t border-white/10 py-9 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10 lg:py-11"
          >
            <div>
              <p className="font-mono text-xs text-ember">{String(k + 1).padStart(2, '0')}</p>
              <h3 className="mt-3 text-[1.45rem] font-semibold leading-tight tracking-[-0.025em] text-on-ink text-balance">{f.title}</h3>
              <p className="mt-4">
                <CommitTag fix={f} tone="ink" />
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-on-ink-muted">The problem</p>
              <p className="mt-2 text-[15.5px] leading-relaxed text-on-ink-muted text-pretty">{f.problem}</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-on-ink-muted">What I did</p>
              <p className="mt-2 text-[15.5px] leading-relaxed text-on-ink text-pretty">{f.fix}</p>
              <p className="mt-4 flex gap-2.5 rounded-xl border border-ember/25 bg-ember/[0.08] px-4 py-3 text-[15px] leading-snug text-on-ink">
                <CircleCheck className="mt-0.5 size-4 shrink-0 text-ember" aria-hidden />
                <span>
                  <span className="sr-only">Result: </span>
                  {f.result}
                </span>
              </p>
            </div>
          </FadeUp>
        ))}
      </ol>
    </div>
  );
}

/** The first fix, as a compact callout for a project card. */
export function FixLine({ fix, tone }: { fix: Fix; tone: 'ink' | 'paper' }) {
  const ink = tone === 'ink';
  return (
    <div className={cn('max-w-md rounded-xl border px-4 py-3', ink ? 'border-white/10 bg-white/[0.03]' : 'border-on-paper/10 bg-paper')}>
      <p className={cn('font-mono text-[11px] uppercase tracking-[0.12em]', ink ? 'text-ember' : 'text-ember-strong')}>A real fix</p>
      <p className={cn('mt-1.5 text-[15px] font-medium leading-snug', ink ? 'text-on-ink' : 'text-on-paper')}>{fix.title}</p>
      <p className={cn('mt-1 text-[14px] leading-snug', ink ? 'text-on-ink-muted' : 'text-on-paper-muted')}>{fix.result}</p>
    </div>
  );
}

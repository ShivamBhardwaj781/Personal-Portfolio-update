// The newest commit on a product, plus the totals behind it. Reads the small summary (src/data/commit-summary.json),
// so it shows straight away while the full commit list loads.
import { COMMIT_SUMMARY, KINDS, compact, formatDay } from './commitKinds';

export function LatestCommit({ slug }: { slug: string }) {
  const s = COMMIT_SUMMARY[slug];
  if (!s) return null;
  const c = s.latest;
  const k = KINDS[c.kind];
  const stats = [
    [String(s.total), s.total === 1 ? 'commit' : 'commits'],
    [`+${compact(s.add)}`, 'lines added'],
    [`−${compact(s.del)}`, 'lines removed'],
    [s.first === s.last ? formatDay(s.first) : `${formatDay(s.first, false)} – ${formatDay(s.last)}`, 'active'],
  ];
  return (
    <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr]">
      <article className="relative overflow-hidden rounded-[20px] border border-ember-strong/30 bg-white p-6 sm:p-7">
        <div aria-hidden className="absolute inset-y-0 left-0 w-1 bg-ember" />
        <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-on-paper-muted">
          <span className="text-ember-strong">Latest commit</span>
          <span>{formatDay(c.date)}</span>
          <span className="normal-case tracking-normal">{c.repo}</span>
        </p>
        <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.02em] text-on-paper text-pretty">{c.text}</h3>
        <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-on-paper-muted">
          <span className="inline-flex items-center gap-1.5 font-medium text-on-paper">
            <span aria-hidden className="size-2 rounded-full" style={{ background: k.color }} />
            {k.label}
          </span>
          <span className="font-mono">{c.sha}</span>
          <span className="font-mono">
            +{compact(c.add)} −{compact(c.del)} · {c.files} file{c.files === 1 ? '' : 's'}
          </span>
        </p>
      </article>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-on-paper/10 bg-on-paper/10">
        {stats.map(([v, l]) => (
          <div key={l} className="flex flex-col-reverse bg-white px-5 py-4">
            <dt className="mt-1 text-[13px] text-on-paper-muted">{l}</dt>
            <dd className="text-2xl font-semibold tracking-[-0.03em] text-on-paper">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

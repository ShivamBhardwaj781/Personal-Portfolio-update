// Every commit of mine on a product, newest first (data: src/data/commits.json, from scripts/collect-commits.mjs).
// - An activity strip: a bar per week, or per month when weekly bars would be narrower than a 24 px tap target (phones).
//   Hover or focus a bar for its count; click it to list only that week or month.
// - Kind filters with counts; each row opens to show the commit's hash and the files it changed most.
// Loaded lazily, only on case studies. The list itself is the table view of the strip.
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import data from '@/data/commits.json';
import { cn } from '@/lib/utils';
import { KIND_ORDER, KINDS, compact, formatDay, type CommitBase, type Kind } from './commitKinds';

interface Commit extends CommitBase {
  top: [string, number, number][];
}
interface ProjectCommits {
  total: number;
  unlisted: number;
  commits: Commit[];
}

type Unit = 'week' | 'month';
interface Period {
  unit: Unit;
  /** Monday of the week (2026-11-23) or the month (2026-11). */
  key: string;
}

const PROJECTS = data.projects as unknown as Record<string, ProjectCommits>;
const PAGE = 8;
const DAY = 86_400_000;
/** Narrowest a bar may be before the strip switches to months. */
const MIN_BAR = 24;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const toUTC = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};
const isoOf = (t: number) => new Date(t).toISOString().slice(0, 10);
/** Monday of the week the day falls in. */
const weekOf = (iso: string) => {
  const t = toUTC(iso);
  return isoOf(t - ((new Date(t).getUTCDay() + 6) % 7) * DAY);
};
const keyOf = (unit: Unit, iso: string) => (unit === 'week' ? weekOf(iso) : iso.slice(0, 7));
const monthName = (key: string) => {
  const [y, m] = key.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
};
const periodName = (p: Period) => (p.unit === 'week' ? `the week of ${formatDay(p.key)}` : monthName(p.key));

/** Every week (or month) from the first commit to the last, including empty ones. */
function buckets(commits: Commit[], unit: Unit) {
  const counts = new Map<string, number>();
  for (const c of commits) counts.set(keyOf(unit, c.date), (counts.get(keyOf(unit, c.date)) ?? 0) + 1);
  const out: { key: string; count: number }[] = [];
  const first = keyOf(unit, commits.at(-1)!.date);
  const last = keyOf(unit, commits[0].date);
  if (unit === 'week') {
    for (let t = toUTC(first); t <= toUTC(last); t += 7 * DAY) out.push({ key: isoOf(t), count: counts.get(isoOf(t)) ?? 0 });
  } else {
    let [y, m] = first.split('-').map(Number);
    for (;;) {
      const key = `${y}-${String(m).padStart(2, '0')}`;
      out.push({ key, count: counts.get(key) ?? 0 });
      if (key >= last) break;
      m += 1;
      if (m > 12) {
        m = 1;
        y += 1;
      }
    }
  }
  return out;
}

function Activity({ commits, period, onPeriod }: { commits: Commit[]; period: Period | null; onPeriod: (p: Period | null) => void }) {
  const strip = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [tip, setTip] = useState<number | null>(null);
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const weeks = useMemo(() => buckets(commits, 'week'), [commits]);
  const months = useMemo(() => buckets(commits, 'month'), [commits]);
  // Each bar's share of the strip, after the 2 px gaps between bars.
  const unit: Unit = width > 0 && (width - (weeks.length - 1) * 2) / weeks.length < MIN_BAR ? 'month' : 'week';
  const bars = unit === 'week' ? weeks : months;
  const max = Math.max(...bars.map((b) => b.count));
  const title = unit === 'week' ? 'Commits per week' : 'Commits per month';
  const label = (b: { key: string; count: number }) => `${unit === 'week' ? `Week of ${formatDay(b.key)}` : monthName(b.key)}: ${b.count} commit${b.count === 1 ? '' : 's'}`;
  const edge = (key: string) => (unit === 'week' ? formatDay(key) : monthName(key));

  return (
    <div className="rounded-[18px] border border-on-paper/10 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-sm font-semibold text-on-paper">{title}</p>
        <p className="text-[13px] text-on-paper-muted">{period ? `Showing ${periodName(period)}` : `Pick a ${unit} to list only its commits`}</p>
      </div>
      <div ref={strip} role="group" aria-label={title} className="relative mt-5">
        <div className="flex h-24 items-end gap-[2px]">
          {bars.map((b, i) => {
            const on = period?.unit === unit && period.key === b.key;
            return (
              <div key={b.key} className="relative flex h-full min-w-0 flex-1 items-end justify-center">
                {b.count > 0 ? (
                  <button
                    type="button"
                    aria-label={label(b)}
                    aria-pressed={on}
                    onClick={() => onPeriod(on ? null : { unit, key: b.key })}
                    onPointerEnter={() => setTip(i)}
                    onPointerLeave={() => setTip(null)}
                    onFocus={() => setTip(i)}
                    onBlur={() => setTip(null)}
                    // The hit area is the whole column, not just the painted bar.
                    className="group flex h-full w-full items-end justify-center rounded-sm focus-visible:outline-offset-1"
                  >
                    <span
                      className={cn(
                        'block w-full max-w-6 rounded-t-[4px] transition-[background-color,opacity] duration-200',
                        period && !on ? 'bg-ember-strong/25' : 'bg-ember-strong',
                        'group-hover:opacity-80',
                      )}
                      style={{ height: `${Math.max(6, (b.count / max) * 100)}%` }}
                    />
                  </button>
                ) : (
                  <span aria-hidden className="block h-px w-full max-w-6" />
                )}
                {tip === i && (
                  <span
                    role="tooltip"
                    className={cn(
                      'pointer-events-none absolute bottom-full z-10 mb-2 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1.5 text-xs text-on-ink shadow-lg',
                      i < bars.length / 3 ? 'left-0' : i > (bars.length * 2) / 3 ? 'right-0' : 'left-1/2 -translate-x-1/2',
                    )}
                  >
                    <span className="font-semibold">{b.count}</span> commit{b.count === 1 ? '' : 's'}
                    <span className="text-on-ink-muted"> · {unit === 'week' ? `week of ${formatDay(b.key, false)}` : monthName(b.key)}</span>
                  </span>
                )}
              </div>
            );
          })}
        </div>
        <div aria-hidden className="h-px bg-on-paper/15" />
        <div aria-hidden className="mt-2 flex justify-between font-mono text-[11px] text-on-paper-muted">
          <span>{edge(bars[0].key)}</span>
          <span>{edge(bars.at(-1)!.key)}</span>
        </div>
      </div>
    </div>
  );
}

function Row({ c }: { c: Commit }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const k = KINDS[c.kind];
  return (
    <li className="border-b border-on-paper/[0.08] last:border-0">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="grid w-full grid-cols-[1fr_auto] items-start gap-x-4 gap-y-1.5 px-4 py-4 text-left transition-colors hover:bg-paper/70 sm:grid-cols-[92px_96px_1fr_auto] sm:items-center sm:px-5"
      >
        <span className="font-mono text-[12px] text-on-paper-muted sm:order-none">{formatDay(c.date, false)}</span>
        <span className="col-start-2 row-start-1 flex items-center justify-end gap-3 sm:col-start-auto sm:row-start-auto sm:order-last">
          <span className="font-mono text-[12px] text-on-paper-muted">
            +{compact(c.add)} −{compact(c.del)}
          </span>
          <ChevronDown className={cn('size-4 text-on-paper-muted transition-transform duration-200', open && 'rotate-180')} aria-hidden />
        </span>
        <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-on-paper">
          <span aria-hidden className="size-2 rounded-full" style={{ background: k.color }} />
          {k.label}
        </span>
        <span className="col-span-2 text-[15px] leading-snug text-on-paper sm:col-span-1">
          {c.text}
          {c.scope && <span className="ml-2 font-mono text-[11.5px] text-on-paper-muted">{c.scope}</span>}
        </span>
      </button>
      <div id={id} hidden={!open} className="px-4 pb-5 sm:pl-[calc(92px+96px+2.5rem)] sm:pr-5">
        <p className="font-mono text-[12px] text-on-paper-muted">
          {c.sha} · {c.repo} · {formatDay(c.date)} · {c.files} file{c.files === 1 ? '' : 's'} changed
        </p>
        {c.top.length > 0 ? (
          <ul className="mt-3 space-y-1.5" aria-label="Files changed most">
            {c.top.map(([path, a, d]) => (
              <li key={path} className="flex items-baseline justify-between gap-4 font-mono text-[12px]">
                <span className="min-w-0 truncate text-on-paper" title={path}>
                  {path}
                </span>
                <span className="shrink-0 text-on-paper-muted">
                  +{a} −{d}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-[13px] text-on-paper-muted">Only lockfiles, images or configuration changed.</p>
        )}
      </div>
    </li>
  );
}

export default function CommitLog({ slug }: { slug: string }) {
  const p = PROJECTS[slug];
  const [kind, setKind] = useState<Kind | null>(null);
  const [period, setPeriod] = useState<Period | null>(null);
  const [all, setAll] = useState(false);
  if (!p) return null;

  const counts = KIND_ORDER.map((k) => [k, p.commits.filter((c) => c.kind === k).length] as const).filter(([, n]) => n > 0);
  const filtered = p.commits.filter((c) => (!kind || c.kind === kind) && (!period || keyOf(period.unit, c.date) === period.key));
  const shown = all ? filtered : filtered.slice(0, PAGE);
  const chip = (on: boolean) =>
    cn(
      'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] transition-colors',
      on ? 'border-ink bg-ink text-on-ink' : 'border-on-paper/15 bg-white text-on-paper hover:border-on-paper/35',
    );

  return (
    <div className="space-y-5">
      {p.commits.length > 3 && <Activity commits={p.commits} period={period} onPeriod={setPeriod} />}

      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter commits by kind">
        <button type="button" aria-pressed={!kind} onClick={() => setKind(null)} className={chip(!kind)}>
          All <span className="font-mono text-[11.5px] opacity-70">{p.commits.length}</span>
        </button>
        {counts.map(([k, n]) => (
          <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(kind === k ? null : k)} className={chip(kind === k)}>
            <span aria-hidden className="size-2 rounded-full" style={{ background: KINDS[k].color }} />
            {KINDS[k].plural} <span className="font-mono text-[11.5px] opacity-70">{n}</span>
          </button>
        ))}
        {(kind || period) && (
          <button
            type="button"
            onClick={() => {
              setKind(null);
              setPeriod(null);
            }}
            className="inline-flex items-center gap-1 rounded-full px-2 py-1.5 text-[13px] text-on-paper-muted underline decoration-on-paper/20 underline-offset-4 hover:text-on-paper"
          >
            <X className="size-3.5" aria-hidden /> Clear
          </button>
        )}
      </div>

      <div className="overflow-hidden rounded-[18px] border border-on-paper/10 bg-white">
        {shown.length ? (
          <ol aria-label="Commits, newest first">
            {shown.map((c) => (
              <Row key={c.sha + c.repo} c={c} />
            ))}
          </ol>
        ) : (
          <p className="px-5 py-8 text-center text-[15px] text-on-paper-muted">No commits match these filters.</p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] text-on-paper-muted">
        <p aria-live="polite">
          Showing {shown.length} of {filtered.length}
          {filtered.length !== p.commits.length && ` (${p.commits.length} in all)`}
          {p.unlisted > 0 && ` · ${p.unlisted} not listed: ${p.unlisted === 1 ? 'its subject names' : 'their subjects name'} a private repo’s security details`}
        </p>
        {filtered.length > PAGE && (
          <button type="button" onClick={() => setAll((a) => !a)} className="rounded-full border border-on-paper/15 bg-white px-4 py-2 font-medium text-on-paper transition-colors hover:border-on-paper/35">
            {all ? 'Show fewer' : `Show all ${filtered.length}`}
          </button>
        )}
      </div>
    </div>
  );
}

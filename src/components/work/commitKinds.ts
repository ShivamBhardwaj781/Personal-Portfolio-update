// Commit kinds, as sorted by scripts/collect-commits.mjs. The dot colours passed the dataviz palette validator on white
// (lightness, chroma, colour-blind separation, 3:1 contrast); a kind is never shown by colour alone, always with its name.
import summary from '@/data/commit-summary.json';

export type Kind = 'feature' | 'ui' | 'fix' | 'security' | 'tests' | 'docs' | 'chore';

export const KINDS: Record<Kind, { label: string; plural: string; color: string }> = {
  feature: { label: 'Feature', plural: 'Features', color: '#d9480f' },
  ui: { label: 'UI', plural: 'UI', color: '#7c3aed' },
  fix: { label: 'Fix', plural: 'Fixes', color: '#0a8f6f' },
  security: { label: 'Security', plural: 'Security', color: '#c2255c' },
  tests: { label: 'Tests', plural: 'Tests', color: '#2563eb' },
  docs: { label: 'Docs', plural: 'Docs', color: '#6b7280' },
  chore: { label: 'Chore', plural: 'Chores', color: '#6b7280' },
};

export const KIND_ORDER: Kind[] = ['feature', 'ui', 'fix', 'security', 'tests', 'docs', 'chore'];

export interface CommitBase {
  sha: string;
  date: string;
  repo: string;
  kind: Kind;
  scope: string;
  text: string;
  files: number;
  add: number;
  del: number;
}

/** "2026-11-26" → "26 Nov 2026". Dates are calendar days: no timezone conversion. */
export function formatDay(iso: string, withYear = true) {
  const [y, m, d] = iso.split('-').map(Number);
  const month = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1];
  return withYear ? `${d} ${month} ${y}` : `${d} ${month}`;
}

/** 1234 → "1.2k". */
export function compact(n: number) {
  return n >= 10000 ? `${Math.round(n / 1000)}k` : n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);
}

interface ProjectSummary {
  repos: string[];
  total: number;
  unlisted: number;
  add: number;
  del: number;
  first: string;
  last: string;
  latest: CommitBase;
}

/** Per product: totals and the latest commit. Small, so pages read it up front. */
export const COMMIT_SUMMARY = summary.projects as unknown as Record<string, ProjectSummary>;

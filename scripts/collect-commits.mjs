// Collects my commits from local clones of each product's repository into src/data/commits.json, which the case
// studies' commit timelines read. Run it again whenever the repos move on:
//
//   node scripts/collect-commits.mjs /path/to/folder-with-clones
//
// The folder must hold full clones (not shallow) with every branch fetched: git fetch origin '+refs/heads/*:refs/remotes/origin/*'
// Only the subject line, date, size and the most-changed file paths are kept: commit bodies, .env files, keys and
// lockfiles never leave the repos, because most of them are private.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2];
if (!dir) {
  console.error('Usage: node scripts/collect-commits.mjs /path/to/folder-with-clones');
  process.exit(1);
}

// My identities across machines and accounts (Aiden781Xx is my personal GitHub account).
const AUTHOR = 'Shivam\\|Aiden781Xx';

/** slug → where its commits live. `match` keeps only commits whose subject is about that product. */
const SOURCES = {
  medivaulta: [
    { repo: 'Medivaulta', label: 'Medivaulta ERP' },
    { repo: 'Medivaulta-Website', label: 'medivaulta.com' },
  ],
  'nikat-qr': [{ repo: 'urbanweb.host-revamped', label: 'urbanweb.host', match: /nikat|products/i }],
  deskpanda: [
    { repo: 'Task-Manager', label: 'DeskPanda task manager' },
    { repo: 'urbanweb.host-revamped', label: 'urbanweb.host', match: /deskpanda|products/i },
  ],
  discountfeast: [{ repo: 'DiscountFeast-archana', label: 'DiscountFeast' }],
  'urbanweb-host': [{ repo: 'urbanweb.host-revamped', label: 'urbanweb.host' }],
  internstacks: [{ repo: 'internstacks', label: 'InternStacks' }],
  mechelephant: [{ repo: 'b2b_project', label: 'MechElephant' }],
  chairoll: [{ repo: 'chairoll', label: 'ChaiRoll' }],
};

const SKIP_SUBJECT = /^(wip\b|merge\b)/i;
// Counted, but not listed: subjects that would publish a private repo's security details.
const PRIVATE_SUBJECT = /\.env\b|\bpii\b|exposure|credential|secret|plaintext/i;
const NOT_CODE = /(^|\/)(package-lock\.json|pnpm-lock\.yaml|yarn\.lock|.*\.lock)$|(^|\/)(dist|build|graphify-out|node_modules)\/|\.(png|jpe?g|webp|gif|svg|ico|pdf|zip|woff2?)$/i;
const PRIVATE_PATH = /(^|\/)\.env|secret|credential|\.pem$|\.key$|\.p12$/i;

const git = (repo, args) => execFileSync('git', ['-C', join(dir, repo), ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

const UI_WORDS = /\b(ui|redesign|landing|hover|animated|dark ?mode|brand|showcase|logos?|theme)\b/;

/** feature · ui · fix · security · tests · docs · chore. A conventional-commit prefix decides; otherwise the wording. */
function classify(subject) {
  const m = subject.match(/^(\w+)(?:\(([^)]*)\))?!?:\s*(.+)$/);
  const type = m?.[1].toLowerCase();
  const scope = m?.[2] ?? '';
  const raw = (m?.[3] ?? subject).trim();
  const s = subject.toLowerCase();
  let kind;
  if (/security/.test(scope) || /security|xss|auth bypass/.test(s)) kind = 'security';
  else if (type === 'feat') kind = /\bui\b/.test(scope) || UI_WORDS.test(s) ? 'ui' : 'feature';
  else if (type === 'fix') kind = 'fix';
  else if (type === 'test') kind = 'tests';
  else if (type === 'docs') kind = 'docs';
  else if (['ci', 'chore', 'refactor', 'build', 'style', 'perf'].includes(type)) kind = 'chore';
  else if (/^(test|testing)\b/.test(s) || /\b(tests|test suite|playwright suite)\b/.test(s.slice(0, 60))) kind = 'tests';
  else if (/^(docs?|documentation)\b/.test(s)) kind = 'docs';
  else if (/^(fix|fixed|repair|resolve)\b/.test(s) || /\b(fixed|error fixed)\W*$/.test(s)) kind = 'fix';
  else if (UI_WORDS.test(s)) kind = 'ui';
  else kind = 'feature';
  // Some subjects are a whole paragraph: keep the first sentence.
  let text = raw.split(/(?<=[a-z0-9)])\.\s+(?=[A-Z])/)[0].replace(/[\s,.]+$/, '');
  if (text.length > 120) text = text.slice(0, 117).replace(/\s+\S*$/, '') + '…';
  return { kind, scope, text: text.charAt(0).toUpperCase() + text.slice(1) };
}

function collect({ repo, label, match }) {
  const SEP = '\u001e';
  const out = git(repo, ['log', '--all', '--no-merges', '-i', `--author=${AUTHOR}`, '--date=short', `--format=${SEP}%h%x09%ad%x09%s`, '--numstat']);
  return out
    .split(SEP)
    .filter(Boolean)
    .map((chunk) => {
      const [head, ...lines] = chunk.trim().split('\n');
      const [sha, date, ...rest] = head.split('\t');
      const subject = rest.join('\t').trim();
      const files = lines
        .map((l) => l.split('\t'))
        .filter((p) => p.length === 3)
        .map(([a, d, path]) => ({ path, add: a === '-' ? 0 : Number(a), del: d === '-' ? 0 : Number(d) }));
      const code = files.filter((f) => !NOT_CODE.test(f.path));
      const top = code
        .filter((f) => !PRIVATE_PATH.test(f.path))
        .sort((x, y) => y.add + y.del - (x.add + x.del))
        .slice(0, 5)
        .map((f) => [f.path, f.add, f.del]);
      return {
        sha,
        date,
        repo: label,
        ...classify(subject),
        subject,
        files: files.length,
        add: code.reduce((n, f) => n + f.add, 0),
        del: code.reduce((n, f) => n + f.del, 0),
        top,
      };
    })
    .filter((c) => c.subject && !SKIP_SUBJECT.test(c.subject) && (!match || match.test(c.subject)))
    .map((c) => ({ ...c, private: PRIVATE_SUBJECT.test(c.subject) }));
}

const projects = {};
for (const [slug, sources] of Object.entries(SOURCES)) {
  const seen = new Set();
  const all = sources
    .flatMap(collect)
    // The same change cherry-picked onto two branches shows up twice; keep one.
    .filter((c) => {
      const key = `${c.repo}|${c.date}|${c.subject}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => (a.date === b.date ? 0 : a.date < b.date ? 1 : -1));
  if (!all.length) continue;
  const commits = all.filter((c) => !c.private).map(({ subject, private: _, ...c }) => c);
  projects[slug] = {
    repos: [...new Set(all.map((c) => c.repo))],
    total: all.length,
    unlisted: all.length - commits.length,
    add: all.reduce((n, c) => n + c.add, 0),
    del: all.reduce((n, c) => n + c.del, 0),
    first: all.at(-1).date,
    last: all[0].date,
    commits,
  };
  console.log(`${slug.padEnd(14)} ${String(all.length).padStart(3)} commits (${all.length - commits.length} unlisted)  ${projects[slug].first} → ${projects[slug].last}`);
}

const generated = new Date().toISOString().slice(0, 10);
const file = new URL('../src/data/commits.json', import.meta.url);
writeFileSync(file, JSON.stringify({ generated, projects }) + '\n');
console.log(`wrote ${file.pathname}`);

// A small summary the pages load up front: totals and the latest commit per project.
const summary = Object.fromEntries(
  Object.entries(projects).map(([slug, { commits, ...rest }]) => {
    const { top, ...latest } = commits[0];
    return [slug, { ...rest, latest }];
  }),
);
const sfile = new URL('../src/data/commit-summary.json', import.meta.url);
writeFileSync(sfile, JSON.stringify({ generated, projects: summary }, null, 1) + '\n');
console.log(`wrote ${sfile.pathname}`);

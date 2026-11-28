// Writes one HTML file per route into dist/ with that route's title, description, canonical and social tags, plus
// 404.html, robots.txt and sitemap.xml. Run after `vite build` (npm run build does this).
//
// SITE_URL (e.g. https://your-domain.com) adds canonical and og:url, makes og:image absolute and enables the sitemap.
// Without it the build still works, but link previews and the sitemap need it: set it in your host's build settings.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NOT_FOUND_META, ROUTES, type RouteMeta } from '../src/data/routes';
import { PROFILE, SITE } from '../src/lib/site';
import { getProject } from '../src/data/projects';

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8');
const site = (process.env.SITE_URL ?? '').replace(/\/+$/, '');

if (!site) console.warn('⚠ SITE_URL is not set: no canonical or og:url tags, relative og:image, and no sitemap.xml.');

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const abs = (p: string) => (site ? `${site}${p}` : p);

function replaceAttr(html: string, selector: RegExp, value: string) {
  if (!selector.test(html)) throw new Error(`prerender: tag not found in index.html: ${selector}`);
  return html.replace(selector, (_m, start: string) => `${start}${value}"`);
}

function render(meta: RouteMeta, opts: { noindex?: boolean } = {}) {
  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
  html = replaceAttr(html, /(<meta name="description" content=")[^"]*"/, esc(meta.description));
  html = replaceAttr(html, /(<meta property="og:title" content=")[^"]*"/, esc(meta.title));
  html = replaceAttr(html, /(<meta property="og:description" content=")[^"]*"/, esc(meta.description));
  html = replaceAttr(html, /(<meta property="og:image" content=")[^"]*"/, abs(SITE.ogImage));
  // Canonical and og:url must be absolute, so they only exist when SITE_URL is known.
  if (site && !opts.noindex) {
    html = html.replace(
      '<meta property="og:type"',
      `<link rel="canonical" href="${abs(meta.path)}" />\n    <meta property="og:url" content="${abs(meta.path)}" />\n    <meta property="og:type"`,
    );
  }
  if (opts.noindex) html = replaceAttr(html, /(<meta name="robots" content=")[^"]*"/, 'noindex');

  const project = meta.path.startsWith('/work/') ? getProject(meta.path.slice(6)) : undefined;
  if (project) {
    html = html.replace('<meta property="og:type" content="website" />', '<meta property="og:type" content="article" />');
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.name,
      headline: meta.title,
      description: meta.description,
      ...(project.url ? { url: project.url } : {}),
      ...(project.image ? { image: abs(project.image.src) } : {}),
      creator: { '@type': 'Person', name: PROFILE.name },
      keywords: project.stack.join(', '),
    };
    html = html.replace('</head>', `    <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>\n  </head>`);
  }
  return html;
}

for (const route of ROUTES) {
  const out = route.path === '/' ? path.join(dist, 'index.html') : path.join(dist, route.path.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, render(route));
  console.log(`prerendered ${route.path}`);
}

// Most static hosts (Netlify, Vercel, GitHub Pages, Cloudflare Pages) serve 404.html for unknown paths; the app then
// renders its own Not Found page.
fs.writeFileSync(path.join(dist, '404.html'), render(NOT_FOUND_META, { noindex: true }));

const robots = ['User-agent: *', 'Allow: /', ...(site ? ['', `Sitemap: ${site}/sitemap.xml`] : [])].join('\n') + '\n';
fs.writeFileSync(path.join(dist, 'robots.txt'), robots);

if (site) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = ROUTES.map((r) => `  <url><loc>${site}${r.path}</loc><lastmod>${today}</lastmod></url>`).join('\n');
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  console.log('wrote sitemap.xml');
}
console.log(`done: ${ROUTES.length} routes + 404.html`);

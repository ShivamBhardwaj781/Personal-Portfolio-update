// Every public route with its meta tags. The app reads this at runtime (useDocumentMeta) and scripts/prerender.ts
// writes it into each route's HTML at build time, so the two can't drift.
import { SITE } from '../lib/site';
import { PROJECTS } from './projects';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  image?: string;
}

export const ROUTES: RouteMeta[] = [
  { path: '/', title: SITE.title, description: SITE.description },
  ...PROJECTS.map((p) => ({ path: `/work/${p.slug}`, title: p.seo.title, description: p.seo.description, image: p.image?.src })),
];

export const NOT_FOUND_META: RouteMeta = {
  path: '/404',
  title: 'Page not found — Shivam Kumar Sharma',
  description: 'This page doesn’t exist. Head back to the work.',
};

export function routeMeta(path: string) {
  const clean = path.replace(/\/+$/, '') || '/';
  return ROUTES.find((r) => r.path === clean);
}

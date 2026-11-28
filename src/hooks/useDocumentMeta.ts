import { useEffect } from 'react';
import { SITE } from '@/lib/site';
import type { RouteMeta } from '@/data/routes';

function setMeta(key: string, content: string, attr: 'name' | 'property' = 'name') {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Keeps <title> and the social meta tags in step with client-side navigation. The first load already has the right
 * tags: scripts/prerender.ts writes them into each route's HTML.
 */
export function useDocumentMeta(meta: RouteMeta | undefined, noindex = false) {
  useEffect(() => {
    if (!meta) return;
    document.title = meta.title;
    setMeta('description', meta.description);
    setMeta('og:title', meta.title, 'property');
    setMeta('og:description', meta.description, 'property');
    setMeta('og:image', new URL(SITE.ogImage, window.location.origin).href, 'property');
    setMeta('robots', noindex ? 'noindex' : 'index, follow, max-image-preview:large');
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = new URL(meta.path === '/404' ? '/' : meta.path, window.location.origin).href;
  }, [meta, noindex]);
}

import type { FullPage } from '@/data/projects';

/** How wide the home page's stage screen is drawn: the browser picks the 960 or 1440 px capture from this. */
export const STAGE_SIZES = '(min-width: 1024px) 62vw, 100vw';

/**
 * Starts downloading and decoding a capture the way the stage screen will ask for it, plus its light 640 px copy (the
 * placeholder), so switching to that product shows a picture straight away.
 */
export function preloadStage(full: FullPage) {
  const light = new Image();
  light.decoding = 'async';
  light.src = full.texture;
  light.decode().catch(() => {});
  const sharp = new Image();
  sharp.decoding = 'async';
  sharp.sizes = STAGE_SIZES;
  sharp.srcset = `${full.small} 960w, ${full.src} 1440w`;
  sharp.decode().catch(() => {});
}

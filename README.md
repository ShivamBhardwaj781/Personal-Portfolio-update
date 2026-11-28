# Shivam Kumar Sharma — portfolio

Personal site and case studies: Medivaulta, Nikat QR, DeskPanda, DiscountFeast, UrbanWeb.Host, InternStacks, MechElephant
and ChaiRoll.
React 19 + TypeScript, Vite, Tailwind CSS v4, with GSAP, anime.js, three.js (React Three Fiber) and Motion.

## Run

Node 20 or newer.

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # typecheck → vite build → per-route HTML (scripts/prerender.ts)
npm run preview    # serve dist/ the way production does
npm run lint
```

## Deploy

Any static host works (Vercel, Netlify, Cloudflare Pages, GitHub Pages). Build command `npm run build`, output `dist/`.

Set **`SITE_URL`** (for example `https://your-domain.com`) in the host's build environment. With it, the build adds
`<link rel="canonical">` and `og:url` to every page, makes `og:image` absolute, and writes `sitemap.xml` and a robots.txt
that points to it. Without it the site still works, but link previews and search engines get less.

Every route is pre-rendered as its own `index.html` with the right title and description, and unknown paths get
`404.html` (noindex), which renders the app's Not Found page.

## Where things live

| What | File |
| --- | --- |
| Your name, links, availability line, résumé link | [src/lib/site.ts](src/lib/site.ts) |
| Case studies (live products, in-development platforms, personal projects) | [src/data/projects.ts](src/data/projects.ts) |
| Experience, education, skills, achievements | [src/data/career.ts](src/data/career.ts) |
| Page titles and descriptions (runtime and build) | [src/data/routes.ts](src/data/routes.ts) |
| Colour tokens and fonts | [src/index.css](src/index.css), fonts linked from [index.html](index.html) |

Adding a case study: add an entry to `PROJECTS`. A `status: 'live'` project with an `image` joins "Live in production" on the
home page; anything else appears under "Also built". Its route, meta tags, footer link and sitemap entry follow
automatically. Screenshots are 1440×900 WebP in `public/images/work/`, plus a 960 px copy (`-960.webp`).
A project can also have a `gallery` of extra screens (with a `galleryTitle`) and a `caption` on its main image; without
a caption the image is labelled as the live site.

**Full-page captures.** `image.full` (built with `fullPage(name, height, mobileHeight)`) points to a capture of the whole
page, top to bottom: `<name>-full.webp` (1440 px wide), `<name>-full-960.webp`, `<name>-tex.webp` (640 px, for the small
scrolling frames), and the phone-width capture in `m/<name>-<i>.webp` (390 px at 2×, cut every
2000 px). `height` is the desktop capture's height at 1440 px; `mobileHeight` the phone one's at 390 px. With it:

- the case study pins a screen-filling browser frame under the navbar (wider than the text column, so the site shows
  at ~95% of its real size on a 1440 px screen) and scrolls the whole page past as the visitor scrolls; phones get the
  phone capture at ~90% size, loading tiles just ahead of what's on screen; a Skip link jumps to the overview
  ([ScrollingScreen.tsx](src/components/work/ScrollingScreen.tsx), `PinnedScreen`);
- on the home page, the big stage is one flat 16:10 browser screen showing the active product, so each screen of the
  site is shown whole. It doesn't follow the page's scroll: it rests on the top of the site, and while the mouse is on
  it, it steps down the full-page capture one screen (1440 × 900 of it) at a time, back to the top when the mouse
  leaves; arrows step by hand ([PagedScreen.tsx](src/components/work/PagedScreen.tsx)). Phones get the top of the
  phone-width site, tablets the desktop one, and the "Also built" cards a 16:10 thumbnail (`PassingScreen`).

Where each capture comes from: Medivaulta (704fc0b), UrbanWeb.Host (`Shivam_work` @ 6908111), InternStacks
(`dev_branch` @ 69e7000), MechElephant (`Tirth_Repo` @ d5d9826) and ChaiRoll (`main` @ 0464e2f) were built locally from
the latest commit; Nikat QR, DeskPanda
and DiscountFeast are their live sites (DeskPanda's repo is a desktop app; Nikat QR is built on the chairoll repo's
`Nikat` branch, which has no commits of mine; DiscountFeast's `main` was synced with the live site on 23 Nov 2026). Captures are 1440×900 viewport, page walked first so scroll animations and lazy images
have fired, cookie banners rejected.

**Commits and before/after.** Each case study lists my commits on that product: the latest one, totals, a
commits-per-week chart you can click to filter, kind filters, and rows that open to the files changed. The data is
`src/data/commits.json` (full list, loaded only on case studies) and `src/data/commit-summary.json` (totals and latest
commit, shown at the top of each case study's commit section). Regenerate both from full clones of the
repos, every branch fetched:

```bash
npm run commits -- /path/to/folder-with-clones
```

`scripts/collect-commits.mjs` says which repo (and, for urbanweb.host, which subjects) feed each product. It keeps the
subject line, date, size and most-changed file paths only: no commit bodies, no `.env`/key/secret paths, and subjects
naming a private repo's security details are counted but not listed.
A project's `compare` adds a drag-to-compare slider of its screen before and after my commits; images live in
`public/images/work/compare/` (1440×900 plus a 960 px copy).

**Tech logos.** Brand marks next to technology names come from Simple Icons (CC0). Only the path and colour of the marks
in use are kept, in `src/lib/tech-icons.generated.ts`; add a slug to `scripts/gen-tech-icons.mjs`, run `npm run icons`,
and map the display name in `src/lib/techIcons.ts`. Names without a mark (C#, Hangfire…) show as text.

**Content rule:** `contributions` list only work that traces to a commit. Products where that trail isn't in a repo you
can see (Nikat QR, most of DeskPanda) describe the product (`features`) and keep `myPart` modest. MechElephant's
move to ASP.NET Core is stated by its `note`; that code isn't in a repo yet, so nothing on the page describes it beyond
that.

**Problems I fixed:** each project's `fixes` are real bugs or gaps, written as problem → what I did → result, each with
the short SHA, date and repo of the commit that fixed it (read the commit's message and diff before writing one). The
first fix is the one-liner on the home page cards, so put the strongest first and keep its `result` short. Don't name
a security weakness on a live site unless the fix is in that commit, and never anything that is still open.

## Design

**Ink & paper.** Dark ink carries the hero, the product stack and the closing call to action; warm paper keeps long
reading calm. One accent, ember. Type: Geist (UI and body), Geist Mono (labels), Instrument Serif italic (accents).

Every text colour meets WCAG AA on the surface it's used on:

| Pair | Ratio |
| --- | --- |
| `on-ink` / `ink` | 17.4 |
| `on-ink-muted` / `ink-3` (worst ink case) | 7.2 |
| `ember` / `ink-2` | 6.5 |
| `ink` text on `ember` buttons | 6.9 |
| `on-paper-muted` / `paper-2` | 5.5 |
| `ember-strong` / `paper-2` (only accent allowed as text on paper) | 4.6 |

## Motion: which library does what

| Library | Used for | Files |
| --- | --- | --- |
| GSAP + ScrollTrigger | Sections sliding over each other and the reading-progress bar; which product caption is in view and the scene's scroll progress; full-page captures scrolling inside their frames; the experience rail filling as you scroll | [useScrollLayers.ts](src/components/motion/useScrollLayers.ts), [WorkStory.tsx](src/components/home/WorkStory.tsx), [ScrollingScreen.tsx](src/components/work/ScrollingScreen.tsx), [Experience.tsx](src/components/home/Experience.tsx) |
| three.js + React Three Fiber | The dot field behind "Live in production": it ripples under the pointer and sends a crest in the product's colour when the product changes (custom shader) | [LatticeField.tsx](src/components/three/LatticeField.tsx) |
| anime.js | Hero count-ups, button ripple, grid cells lighting up | [CountUp.tsx](src/components/ui/CountUp.tsx), [ButtonLink.tsx](src/components/ui/ButtonLink.tsx), [GridBoxes.tsx](src/components/aceternity/GridBoxes.tsx) |
| Motion | Page transitions, navbar and mobile menu, fade-ups, the stage crossfade, Aceternity components | across components |

Aceternity UI components are copied in as source in [src/components/aceternity/](src/components/aceternity/) (adapted
from the Medivaulta website: reduced motion, accessibility fixes, ember palette): Spotlight, GridBoxes, FlipWords,
Card3D, GlowingEffect, HoverBorderGradient, BackgroundBeams, TextGenerateEffect.

**three.js budget.** three.js loads in its own chunk (~240 kB gzipped), only on screens ≥1024 px with WebGL and motion
allowed, and only once "Live in production" is within 600 px of the screen. Without it the section shows its static
grid; nothing else depends on it. Rendering pauses while the canvas is off screen.

**Reduced motion:** nothing moves (scroll layering keeps its static look, words don't flip, numbers show their final
value) and the 3D chunk is never requested. A case study's full-page frame becomes an ordinary box you can focus and
scroll inside; the smaller frames show the top of the page.

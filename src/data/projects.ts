// Case studies. Every "contributions" entry traces to a commit in the product's repository; "features" describe the
// product as its live site does. Keep this file free of browser and Vite imports: scripts/prerender.ts reads it.

export interface Item {
  title: string;
  body: string;
}

/** A real problem I fixed, traced to the commit that fixed it. The first one is shown on the home page. */
export interface Fix {
  /** The problem as a headline. */
  title: string;
  /** What was wrong, and who it hurt. */
  problem: string;
  /** What I changed. */
  fix: string;
  /** What changed because of it. Short: it's also the home page's one-liner. */
  result: string;
  /** Short SHA, as it appears in the commit list. */
  commit: string;
  /** YYYY-MM-DD */
  date: string;
  /** Which codebase. */
  repo: string;
}

export interface LibraryRow {
  library: string;
  where: string[];
  files: string;
}

export interface ComponentRow {
  name: string;
  where: string;
  files: string;
}

export interface StackRow {
  part: string;
  tech: string;
  files: string;
}

/** The whole page captured top to bottom. It scrolls inside a browser frame as the visitor scrolls. */
export interface FullPage {
  /** 1440 px wide capture, and a 960 px copy. */
  src: string;
  small: string;
  /** 640 px copy: the texture on the home page's 3D floor, and the image in small scrolling frames. */
  texture: string;
  /** Height of `src` in px. The width is always 1440. */
  height: number;
  /** The same page at phone width (390 px, captured at 2×), cut into 2000 px tiles so phones load only what they reach. */
  mobile?: { height: number; tiles: string[] };
}

export interface Shot {
  src: string;
  small: string;
  alt: string;
  /** Shown under the image. Defaults to "<site> — live site". */
  caption?: string;
  full?: FullPage;
}

/** Height of one phone tile, in CSS px at 390 px wide (the files are 2× that). */
export const MOBILE_TILE = 2000;

const fullPage = (name: string, height: number, mobileHeight?: number): FullPage => ({
  src: `/images/work/${name}-full.webp`,
  small: `/images/work/${name}-full-960.webp`,
  texture: `/images/work/${name}-tex.webp`,
  height,
  mobile: mobileHeight
    ? { height: mobileHeight, tiles: Array.from({ length: Math.ceil(mobileHeight / MOBILE_TILE) }, (_, i) => `/images/work/m/${name}-${i}.webp`) }
    : undefined,
});

export interface CompareShot {
  src: string;
  small: string;
  alt: string;
  /** Where the screen comes from: branch or site, commit, date. */
  label: string;
}

export interface CompareView {
  label: string;
  before: CompareShot;
  after: CompareShot;
  caption?: string;
}

/** Before/after screens of my latest UI work, compared with a draggable divider. */
export interface Compare {
  title: string;
  /** Shown in the browser frame's address bar. */
  url?: string;
  views: CompareView[];
}

const C = '/images/work/compare';
const UWH_CARDS_BEFORE: CompareShot = {
  src: `${C}/uwh-cards-before.webp`,
  small: `${C}/uwh-cards-before-960.webp`,
  alt: 'The old urbanweb.host Products page: two plain cards, DeskPanda and MediVaulta, each with four bullet points and a Visit button.',
  label: 'urbanweb.host/products on master (5c6880a, 14 Aug 2026)',
};

export interface Project {
  slug: string;
  name: string;
  /** Short category shown above the name. */
  kind: string;
  tagline: string;
  status: 'live' | 'building';
  url?: string;
  urlLabel?: string;
  period: string;
  role: string;
  /** One line on what I did, for cards. */
  myPart: string;
  team: string;
  /** Brand tint for small accents (dots, rules). Never used for text. */
  tint: string;
  image?: Shot;
  /** More screens, shown as a gallery on the case study. */
  gallery?: Shot[];
  galleryTitle?: string;
  compare?: Compare;
  summary: string;
  features: Item[];
  contributions?: Item[];
  /** Real problems I fixed, strongest first. */
  fixes?: Fix[];
  stack: string[];
  metrics?: { value: string; label: string }[];
  /** A short callout at the top of the overview, for something the reader should know first. */
  note?: { title: string; body: string };
  /** Medivaulta only: where each animation library and component is used on the site I redesigned. */
  libraries?: LibraryRow[];
  components?: ComponentRow[];
  restOfStack?: StackRow[];
  seo: { title: string; description: string };
}

export const PROJECTS: Project[] = [
  {
    slug: 'medivaulta',
    name: 'Medivaulta',
    kind: 'Hospital management system · Clinical ERP',
    tagline: 'One platform for OPD, IPD, billing, lab, pharmacy and EMR.',
    status: 'live',
    url: 'https://medivaulta.com',
    urlLabel: 'medivaulta.com',
    period: 'Jun 2026 – Nov 2026',
    role: 'Full-stack engineer',
    myPart: 'Built the ERP’s accounting module, then redesigned the marketing site with a three.js hero and Postgres lead capture.',
    team: 'UrbanWeb.Host product team',
    tint: '#4DA8FF',
    image: {
      src: '/images/work/medivaulta.webp',
      small: '/images/work/medivaulta-960.webp',
      alt: 'Medivaulta redesign homepage: "Your whole hospital, connected." on a dark grid, beside a glowing three.js stack of hospital floors, one per module category.',
      caption: 'The medivaulta.com redesign — my commit 704fc0b, 27 Nov 2026.',
      full: fullPage('medivaulta', 14272, 18723),
    },
    galleryTitle: 'The redesign, screen by screen.',
    compare: {
      title: 'The homepage, before and after my redesign.',
      url: 'medivaulta.com',
      views: [
        {
          label: 'Homepage',
          before: {
            src: `${C}/medivaulta-before.webp`,
            small: `${C}/medivaulta-before-960.webp`,
            alt: 'The old medivaulta.com hero: "Revolutionize Your Hospital Operations" beside a stock photo of a nurse.',
            label: 'medivaulta.com as it is live (captured 27 Nov 2026)',
          },
          after: {
            src: '/images/work/medivaulta.webp',
            small: '/images/work/medivaulta-960.webp',
            alt: 'The redesigned hero: "Your whole hospital, connected." beside a glowing three.js stack of hospital floors.',
            label: 'My redesign, commit 704fc0b (27 Nov 2026)',
          },
        },
      ],
    },
    gallery: [
      {
        src: '/images/work/medivaulta-showcase.webp',
        small: '/images/work/medivaulta-showcase-960.webp',
        alt: 'Module showcase: a list of module areas beside a dark 3D constellation of all 17 HMS modules, with counts for modules, features and staff roles.',
        caption: 'All 17 modules from one data file, with a lazy-loaded React Three Fiber module map and a guided patient-journey tour.',
      },
      {
        src: '/images/work/medivaulta-audience.webp',
        small: '/images/work/medivaulta-audience-960.webp',
        alt: '"Perfect for visiting doctors, clinics and hospitals": three tilt cards, each with a small product screen.',
        caption: 'Visiting doctors added as a third audience, with a sample weekly visit schedule and visit fees.',
      },
      {
        src: '/images/work/medivaulta-before-after.webp',
        small: '/images/work/medivaulta-before-after-960.webp',
        alt: '"Drag the line. Watch the paperwork disappear.": a before/after slider comparing sticky-note chaos on paper with Medivaulta alerts.',
        caption: 'A before/after slider: six everyday hospital headaches on paper, and what each looks like on Medivaulta.',
      },
      {
        src: '/images/work/medivaulta-features.webp',
        small: '/images/work/medivaulta-features-960.webp',
        alt: 'Features page hero: "Everything you need to run your hospital", with a tilted 3D stack of module cards.',
        caption: 'Inner pages share one hero: a GSAP-driven 3D card stack you can tilt, tap and fan out on scroll.',
      },
    ],
    summary:
      'Medivaulta is a hospital management system used by hospitals and clinics for OPD registration, IPD wards, billing, lab, pharmacy and electronic health records. I worked on both halves of it: inside the ERP, where I built the accounting module, and on medivaulta.com, which I redesigned and wired to a database.',
    features: [
      { title: '17 connected modules', body: 'OPD, IPD, billing, lab, pharmacy, inventory, EMR, analytics and more, sharing one patient record.' },
      { title: 'Built for three audiences', body: 'Visiting doctors who work across several hospitals, OPD clinics, and small to large speciality hospitals.' },
      { title: 'Role-based access', body: 'Doctors, nurses, front desk, lab, pharmacy and accounts each see only the screens their job needs.' },
    ],
    contributions: [
      {
        title: 'Accounting module inside the ERP',
        body: 'Added the Accountant role end to end: a categorised income and expense ledger with voucher numbers (INC-202606-0001), investment tracking with value history, a printable profit-and-loss statement, Excel export, and an audit log that records who created, edited or deleted each entry with before → after diffs.',
      },
      {
        title: 'Doctor revenue report',
        body: 'OPD and IPD revenue per doctor, split by cash and online, filterable by date range and day, week or month, and resolved the OPD/IPD merge conflicts when the module landed.',
      },
      {
        title: 'Marketing site redesign',
        body: 'A “clinical night & day” design system in Tailwind v4 tokens, with every text colour checked against WCAG AA. The homepage hero is a three.js + GSAP hospital stack, one floor per module category, with a static SVG poster when WebGL is missing.',
      },
      {
        title: 'Interactive product showcase',
        body: 'All 17 modules from one data file: a lazy-loaded React Three Fiber module map, a dashboard replica with a live screen per module, and a 13-chapter patient-journey tour. Responsive from 320 px to 1920 px.',
      },
    ],
    metrics: [
      { value: '17', label: 'HMS modules in the showcase' },
      { value: 'AA', label: 'WCAG contrast on every text colour' },
      { value: '5/min', label: 'Lead requests allowed per IP' },
    ],
    fixes: [
      {
        title: 'Every lead was being thrown away',
        problem: 'The site’s Demo and Contact forms waited a second and a half, then said the request was sent. Nothing was saved or sent anywhere, so every hospital that asked for a demo was lost.',
        fix: 'Built /api/demo and /api/contact on the Express server. One Zod schema checks the form in the browser and on the server; leads land in Postgres behind CHECK constraints, with 5 requests per minute per IP, a 16 KB body cap and no personal data in logs.',
        result: 'Every demo request and enquiry is now stored, and the visitor gets the demo login for the role they picked.',
        commit: '8cd5a81',
        date: '2026-11-18',
        repo: 'medivaulta.com',
      },
      {
        title: 'Inpatient work was credited to no doctor',
        problem: 'The ERP’s doctor-performance report read each admission’s assigned doctors as plain IDs, but they are objects. Every IPD admission and its revenue was filed under one key, “[object Object]”, so no doctor got credit for inpatient work.',
        fix: 'The report now reads the doctor ID from each entry and skips empty ones. The new doctor revenue report credits each bill to one doctor (the consulting doctor for OPD, the primary assigned doctor for IPD), so no rupee is counted twice.',
        result: 'IPD admissions and revenue show against the right doctors, split by cash and online.',
        commit: '7a82813',
        date: '2026-06-30',
        repo: 'Medivaulta ERP',
      },
      {
        title: 'Broken URLs looked like real pages',
        problem: 'Any mistyped address on medivaulta.com returned the homepage with a 200, /features answered with a redirect that matched neither its canonical URL nor the sitemap, and 36 buttons sat inside links, two tab stops each.',
        fix: 'A real 404 page and status for unknown routes and blog slugs, directory redirects off, a path-traversal hole in the server’s fallback closed, and a link mode on the Button component so each call to action is one element.',
        result: 'Search engines see one URL per page, and keyboard users get one stop per button.',
        commit: '8cd5a81',
        date: '2026-11-18',
        repo: 'medivaulta.com',
      },
    ],
    stack: ['React 19', 'React Router 7', 'Vite 6', 'Tailwind CSS v4', 'GSAP', 'anime.js', 'three.js', 'React Three Fiber', 'Motion', 'Express', 'PostgreSQL', 'Zod', 'Node.js', 'MongoDB', 'Joi', 'JWT'],
    libraries: [
      {
        library: 'GSAP + ScrollTrigger',
        where: ['3D card stacks on inner-page heroes', 'Sections sliding over each other as you scroll, and the reading-progress bar', 'Homepage 3D stack: camera moves and floor changes', 'Features page: area-bar scroll tracking and card entrances'],
        files: 'Stack3D.tsx, useScrollLayers.ts, HospitalStack.tsx, FeatureExplorer.tsx',
      },
      {
        library: 'anime.js',
        where: ['Heartbeat line', 'Number count-ups', 'Button ripple', 'Grid cells lighting up', 'Before/After slider', '“Show all features” stagger, and the pulse when you jump to a connected module'],
        files: 'PulseLine.tsx, CountUp.tsx, StatsBand.tsx, Button.tsx, GridBoxes.tsx, BeforeAfter.tsx, ModuleCard.tsx, FeatureExplorer.tsx',
      },
      {
        library: 'three.js + React Three Fiber',
        where: ['Homepage 3D hospital stack, and the 3D module map in the platform showcase'],
        files: 'HospitalStack.tsx, PlatformConstellation.tsx',
      },
      {
        library: 'Motion (Framer Motion)',
        where: ['Page transitions', 'Navbar and mobile menu', 'Fade-ups', 'Features filter re-arranging cards', 'The HMS screen demos in the showcase'],
        files: '38 files: App.tsx, Navbar.tsx, FadeUp.tsx, PageHero.tsx, DashboardWindow.tsx, src/components/platform/screens/ and others',
      },
    ],
    components: [
      { name: 'GridBoxes', where: 'Light-up grid behind the homepage hero and every closing section', files: 'HeroStory.tsx, CtaBand.tsx' },
      { name: 'Spotlight', where: 'Light sweep in every hero', files: 'HeroStory.tsx, PageHero.tsx' },
      { name: 'BackgroundBeams', where: 'Moving beams behind the homepage’s closing section', files: 'CtaBand.tsx' },
      { name: 'HoverBorderGradient', where: 'Main button in every closing section', files: 'CtaBand.tsx' },
      { name: 'GlowingEffect', where: 'Border glow on cards', files: 'ModuleCard.tsx, BentoGrid.tsx, the Pricing, About, Benefits, For Hospitals and For Clinics pages' },
      { name: 'FlipWords', where: 'Rotating word in the homepage headline (“…for your doctors”)', files: 'HeroStory.tsx' },
      { name: 'BentoGrid', where: 'Homepage “Why Medivaulta” grid', files: 'WhyMedivaulta.tsx' },
      { name: 'Card3D', where: 'Homepage “Who it’s for” tilt cards', files: 'Audience.tsx' },
      { name: 'TextGenerateEffect', where: 'Homepage testimonial text appearing word by word', files: 'Testimonial.tsx' },
    ],
    restOfStack: [
      { part: 'Pages and routing', tech: 'React 19, React Router 7, Vite 6', files: 'App.tsx, vite.config.ts' },
      { part: 'Styling', tech: 'Tailwind CSS v4, tailwind-merge + clsx', files: 'index.css' },
      { part: 'Icons', tech: 'lucide-react', files: 'across components' },
      { part: 'Forms and validation', tech: 'React Hook Form, Zod (the same rules are checked in the browser and on the server)', files: 'DemoPage.tsx, leadSchemas.ts' },
      { part: 'Blog articles', tech: 'react-markdown', files: 'BlogPostPage.tsx' },
      { part: 'Server', tech: 'Node.js + Express, with compression and security headers', files: 'server.ts' },
      { part: 'Database', tech: 'PostgreSQL via pg, plus a migration script', files: 'server/leads.ts, server/db.ts, scripts/migrate.ts' },
      { part: 'SEO', tech: 'Each page gets its own title and meta tags at build time, plus a sitemap', files: 'scripts/prerender.ts' },
    ],
    seo: {
      title: 'Medivaulta case study — hospital ERP accounting & site redesign | Shivam Kumar Sharma',
      description: 'How I built Medivaulta’s accounting module and redesigned medivaulta.com with three.js, GSAP, anime.js and Postgres lead capture.',
    },
  },
  {
    slug: 'nikat-qr',
    name: 'Nikat QR',
    kind: 'Venue marketplace · Web + Android',
    tagline: 'Every venue, one QR code. Trusted local vendors, one scan away.',
    status: 'live',
    url: 'https://nikatqr.com',
    urlLabel: 'nikatqr.com',
    period: '2026',
    role: 'Full-stack engineer',
    myPart: 'Part of the UrbanWeb.Host team shipping the venue, vendor and customer apps; I built its showcase on urbanweb.host.',
    team: 'UrbanWeb.Host product team',
    tint: '#F5A524',
    image: {
      src: '/images/work/nikatqr.webp',
      small: '/images/work/nikatqr-960.webp',
      alt: 'Nikat QR homepage: "Trusted services nearby. One scan away.", beside a pinboard of vendor cards around a QR poster.',
      caption: 'nikatqr.com — live site, captured 28 Nov 2026.',
      full: fullPage('nikatqr', 11485, 15898),
    },
    compare: {
      title: 'Nikat QR on urbanweb.host, before and after my commits.',
      url: 'urbanweb.host/products',
      views: [
        {
          label: 'urbanweb.host/products',
          before: UWH_CARDS_BEFORE,
          after: {
            src: '/images/work/urbanwebhost-products-nikat.webp',
            small: '/images/work/urbanwebhost-products-nikat-960.webp',
            alt: 'Nikat QR section: "Get the app. No Play Store. Or just scan." with a phone storefront, a QR poster and a live order card.',
            label: 'My commit 6908111 on the Shivam_work branch (26 Nov 2026)',
          },
          caption: 'Before, the Products page had no Nikat QR at all: its second card was MediVaulta. Now Nikat QR has its own interactive section.',
        },
      ],
    },
    summary:
      'Societies, hospitals, hostels, hotels and offices put up one Nikat QR code in the lobby, lift or reception. People inside scan it with their phone camera and order from, call or WhatsApp verified local vendors. At home, the Android app shows shops that deliver to your location.',
    features: [
      { title: 'Venue-scoped marketplace', body: 'Each venue gets its own QR code the moment it registers. Only vendors that venue approves ever appear on it.' },
      { title: 'Three apps in one', body: 'A venue admin approves vendors, a vendor manages listings and orders, and a customer orders, calls, messages or asks for a quote.' },
      { title: 'Verified before live', body: 'Every vendor is KYC-checked, and every venue passes a document check matched to its premises type.' },
      { title: 'Free for venues', body: '₹0 venue registration and zero commission on standard listings. Six venue types supported today.' },
    ],
    contributions: [
      {
        title: 'Product showcase on urbanweb.host',
        body: 'Built the Nikat QR half of UrbanWeb.Host’s Products page: a phone storefront with live order status, a venue-type marquee, a “three doors” walkthrough for customers, vendors and venues, prepaid-pack pricing, and an Android app block with a QR code. Every fact comes from nikatqr.com.',
      },
    ],
    fixes: [
      {
        title: 'The company site showed the wrong product',
        problem: 'urbanweb.host still presented MediVaulta as one of the studio’s two products. Nikat QR, the product the team was shipping, wasn’t on the site at all.',
        fix: 'Replaced MediVaulta with Nikat QR across the site’s pages, blog and AI-crawler files, then built its showcase on the Products page: a phone storefront with live order status, a venue-type marquee and a walkthrough for venues, vendors and customers.',
        result: 'Nikat QR has its own interactive section on urbanweb.host/products.',
        commit: '9a6bfdd',
        date: '2026-11-12',
        repo: 'urbanweb.host',
      },
      {
        title: 'No way to get the Android app',
        problem: 'The new showcase gave visitors no way to install the Nikat QR app, and its floating cards covered the phone mock-up.',
        fix: 'Added an app block with a direct Android download from nikatqr.com, a QR code and a note for iPhone users, moved the cards off the phone, and put the app’s download URL in the page’s structured data.',
        result: 'Visitors can install the app from the page, and search engines get the download link.',
        commit: '406c48e',
        date: '2026-11-13',
        repo: 'urbanweb.host',
      },
    ],
    stack: [],
    seo: {
      title: 'Nikat QR — venue marketplace on one QR code | Shivam Kumar Sharma',
      description: 'Nikat QR turns any premises into a working marketplace: one QR code, verified vendors, no commission. Built with the UrbanWeb.Host product team.',
    },
  },
  {
    slug: 'deskpanda',
    name: 'DeskPanda',
    kind: 'Work management SaaS',
    tagline: 'Tasks, HR, attendance, payroll and invoices under one login.',
    status: 'live',
    url: 'https://deskpanda.io',
    urlLabel: 'deskpanda.io',
    period: '2026',
    role: 'Full-stack engineer',
    myPart: 'Part of the UrbanWeb.Host team behind it: fixed the login flow in its task-manager codebase and built its showcase on urbanweb.host.',
    team: 'UrbanWeb.Host product team',
    tint: '#8B7CF6',
    image: {
      src: '/images/work/deskpanda.webp',
      small: '/images/work/deskpanda-960.webp',
      alt: 'DeskPanda homepage on a dark network background: "One platform for your tasks, people, and billing."',
      caption: 'deskpanda.io — live site, captured 28 Nov 2026.',
      full: fullPage('deskpanda', 9330, 17015),
    },
    compare: {
      title: 'DeskPanda on urbanweb.host, before and after my commits.',
      url: 'urbanweb.host/products',
      views: [
        {
          label: 'urbanweb.host/products',
          before: UWH_CARDS_BEFORE,
          after: {
            src: '/images/work/urbanwebhost-products-deskpanda.webp',
            small: '/images/work/urbanwebhost-products-deskpanda-960.webp',
            alt: 'DeskPanda section: "One platform for your tasks, people and billing" with a real CRM screenshot and pricing stats.',
            label: 'My commit 6908111 on the Shivam_work branch (26 Nov 2026)',
          },
          caption: 'From one card with four bullet points to a full section: real screens, a module tour, pricing and an install-the-app block.',
        },
      ],
    },
    summary:
      'DeskPanda replaces the WhatsApp threads and Excel sheets that teams of 8 to 80 people run on. Task boards, HR, attendance, payroll, invoicing and team chat share one workspace, with per-user pricing from ₹199 a month and a free tier for up to 8 users.',
    features: [
      { title: 'Tasks and workflows', body: 'Kanban boards, multi-assignee tasks, reviewer approval, urgency levels and live team availability.' },
      { title: 'People operations', body: 'Attendance, leave approvals, HR policies and payroll processing in the same place as the work.' },
      { title: 'Reports', body: 'Weekly and monthly analytics on status, priority and per-person throughput, with Excel export.' },
      { title: 'Session security', body: 'JWT sessions with an 8-hour expiry, automatic timeout and a session audit trail with IP logging.' },
    ],
    contributions: [
      {
        title: 'Product showcase on urbanweb.host',
        body: 'Built the DeskPanda half of UrbanWeb.Host’s Products page: a real CRM screenshot, a seven-module tour that advances by itself and pauses on request, pricing, a “Get the app” block for the installable web app, and an animated logo that blinks, follows the mouse and ducks on hover.',
      },
    ],
    fixes: [
      {
        title: 'The live dashboard was blocked by CORS',
        problem: 'On the first cPanel deploy, dashboard.deskpanda.io couldn’t call its API: the allowed origins came only from an environment variable the new server didn’t have, so the browser refused every request.',
        fix: 'The production origins are always allowed, preflight requests are answered before any other middleware, and blocked origins are logged. Added the Apache .htaccess and a production setup script for cPanel.',
        result: 'The dashboard reaches api.deskpanda.io in production.',
        commit: '4e00e30a',
        date: '2026-06-23',
        repo: 'DeskPanda task manager',
      },
      {
        title: 'Sign-in never reached the server',
        problem: 'The API started on port 5000 by default while the web app’s dev proxy sent requests to 8080. Both sides started without an error, and every sign-in failed.',
        fix: 'Made the defaults match and documented why, and added one-step install scripts for Windows and for macOS and Linux.',
        result: 'A fresh checkout signs in on the first run.',
        commit: 'e8dc0887',
        date: '2026-06-22',
        repo: 'DeskPanda task manager',
      },
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', '.NET'],
    seo: {
      title: 'DeskPanda — all-in-one work management | Shivam Kumar Sharma',
      description: 'DeskPanda unifies tasks, HR, attendance, payroll and invoicing for teams of 8 to 80. Built with the UrbanWeb.Host product team.',
    },
  },
  {
    slug: 'discountfeast',
    name: 'DiscountFeast',
    kind: 'Membership platform · Dining & lifestyle deals',
    tagline: 'One verified card, hand-picked offers at the places members already love.',
    status: 'live',
    url: 'https://discountfeast.co.in',
    urlLabel: 'discountfeast.co.in',
    period: 'Nov 2026',
    role: 'Full-stack engineer · security pass',
    myPart: 'Closed critical auth bypasses and an upload XSS, made redemption atomic, and took npm advisories from 57 to 2.',
    team: 'UrbanWeb.Host product team',
    tint: '#F2994A',
    image: {
      src: '/images/work/discountfeast.webp',
      small: '/images/work/discountfeast-960.webp',
      alt: 'DiscountFeast homepage: a partner banner carousel, a deal search bar, and the start of the “Where every bite meets a better deal” membership panel.',
      caption: 'discountfeast.co.in — live site, captured 28 Nov 2026.',
      full: fullPage('discountfeast', 10711, 25452),
    },
    summary:
      'DiscountFeast is a paid membership for discounts across restaurants, cafés, hotels, travel and shopping in Pune and beyond. Members carry one verified card; merchants publish coupons; an admin team runs memberships, payments and merchant onboarding. I took on the security and reliability pass before the merged codebase went to production.',
    features: [
      { title: 'Members', body: 'OTP sign-in, membership cards, and coupons from verified merchants, redeemed in seconds.' },
      { title: 'Merchants', body: 'Merchant applications, coupon publishing and brand profiles across food, travel, fitness and more.' },
      { title: 'Admin', body: 'Member IDs, payments, support, site content, categories, newsletter and bulk email in one dashboard.' },
    ],
    contributions: [
      {
        title: 'Smaller attack surface',
        body: 'OTP locks after 5 wrong guesses; member auth, card activation, admin login and public forms are rate-limited. Stripped $ operators from input, escaped user input in every email template, hid emails and phone numbers from public lists, removed unused dependencies and took npm advisories from 57 to 2 moderate, neither reachable.',
      },
      {
        title: 'Brand partners and safer deploys',
        body: 'Added 24 client-approved brand logos that take priority over uploaded ones on every card, matched to database names with accents and punctuation ignored. The cPanel package script now leaves out seed data that held real member records.',
      },
    ],
    metrics: [
      { value: '57 → 2', label: 'npm advisories after the audit' },
      { value: '24', label: 'New security test cases' },
      { value: '79/79', label: 'Backend tests passing' },
    ],
    fixes: [
      {
        title: 'Admin powers without an admin login',
        problem: 'A member’s refresh token could be exchanged for an admin token, the routes that list, edit and delete members had no auth at all, and anyone could confirm a payment.',
        fix: 'Refresh tokens are checked against the right account type before rotation, those routes are admin or staff only, older routes refuse member tokens, and confirming a payment is admin-only.',
        result: 'Tests now prove a member token can’t become an admin one and only an admin can confirm a payment.',
        commit: '9d9cb31',
        date: '2026-11-20',
        repo: 'DiscountFeast',
      },
      {
        title: 'Uploads could serve HTML from the site’s own domain',
        problem: 'Uploaded files kept the extension the browser sent, so an HTML file could be uploaded and served from DiscountFeast’s own origin.',
        fix: 'The extension now comes from the checked file type, and /uploads serves only images and PDFs, with nosniff and a sandboxed Content-Security-Policy.',
        result: 'An upload can no longer run script on the site.',
        commit: '9d9cb31',
        date: '2026-11-20',
        repo: 'DiscountFeast',
      },
      {
        title: 'One bad request could take the API down',
        problem: 'Express 4 doesn’t catch errors thrown in async handlers, so a request with an invalid id crashed the whole server.',
        fix: 'Rejections now reach the error handler, and an invalid id returns 400.',
        result: 'A malformed request gets an error message, not an outage.',
        commit: '9d9cb31',
        date: '2026-11-20',
        repo: 'DiscountFeast',
      },
      {
        title: 'Coupon expiry dates were never saved',
        problem: 'The coupon model had no start or end date, so the dates an admin set were silently dropped, and editing any active coupon failed validation.',
        fix: 'Added the fields, and made redemption one atomic step that refuses deleted, expired and not-yet-started coupons.',
        result: 'Coupons expire when they should and can’t be redeemed twice or past their cap.',
        commit: '9d9cb31',
        date: '2026-11-20',
        repo: 'DiscountFeast',
      },
      {
        title: 'Members saw only part of the catalogue',
        problem: 'The homepage stopped at 200 merchants, members saw at most 100 coupons, three admin screens called API paths without /v1, and the duplicate-member check failed for “+91” numbers.',
        fix: 'Removed the caps, fixed the paths and fixed the check for +91 numbers.',
        result: 'Every merchant and coupon shows, and the Coupons, Invitations and Payments screens load.',
        commit: '9d9cb31',
        date: '2026-11-20',
        repo: 'DiscountFeast',
      },
      {
        title: 'A 4 MB hero on every visit',
        problem: 'The homepage carousel loaded banner PNGs of 2.5 to 4.3 MB from the API’s uploads, the current-slide dot was invisible, and the dots covered banner text on phones.',
        fix: 'Bundled the banners as WebP with an 800 px copy for phones, framed them at their own 1280 × 548 shape, moved the dots below and made them visible.',
        result: 'Each banner is now under 100 KB and shows whole, with no cropping.',
        commit: '77c4da3',
        date: '2026-11-21',
        repo: 'DiscountFeast',
      },
    ],
    stack: ['React 18', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'Jest', 'cPanel'],
    seo: {
      title: 'DiscountFeast case study — security pass on a membership platform | Shivam Kumar Sharma',
      description: 'Closing auth bypasses, an upload XSS and crash-on-request bugs in DiscountFeast, with atomic coupon redemption and 24 new security tests.',
    },
  },
  {
    slug: 'urbanweb-host',
    name: 'UrbanWeb.Host',
    kind: 'Digital agency · Product studio',
    tagline: 'The tech backbone behind every product on this page.',
    status: 'live',
    url: 'https://urbanweb.host',
    urlLabel: 'urbanweb.host',
    period: 'Feb 2026 – present',
    role: 'Software engineer',
    myPart: 'My team. I build client platforms and in-house products, and rebuilt the company site’s Products page.',
    team: 'Engineering team, Pune',
    tint: '#FF6B2C',
    image: {
      src: '/images/work/urbanwebhost.webp',
      small: '/images/work/urbanwebhost-960.webp',
      alt: 'UrbanWeb.Host homepage: "Your business doesn’t need more tools. It needs a tech backbone."',
      caption: 'urbanweb.host at my latest commit (6908111, 26 Nov 2026), built from the Shivam_work branch.',
      full: fullPage('urbanwebhost', 5588, 6293),
    },
    galleryTitle: 'The Products page I rebuilt.',
    compare: {
      title: 'The Products page, before and after my commits.',
      url: 'urbanweb.host/products',
      views: [
        {
          label: 'Top of the page',
          before: {
            src: `${C}/uwh-products-before.webp`,
            small: `${C}/uwh-products-before-960.webp`,
            alt: 'The old Products page hero: "We Don’t Just Manage Systems. We Build Them." over plain text.',
            label: 'master (5c6880a, 14 Aug 2026)',
          },
          after: {
            src: '/images/work/urbanwebhost-products-hero.webp',
            small: '/images/work/urbanwebhost-products-hero-960.webp',
            alt: 'The new hero: the same headline beside a DeskPanda dashboard and a Nikat QR phone, with product cards below.',
            label: 'My commit 6908111 on Shivam_work (26 Nov 2026)',
          },
        },
        {
          label: 'DeskPanda',
          before: UWH_CARDS_BEFORE,
          after: {
            src: '/images/work/urbanwebhost-products-deskpanda.webp',
            small: '/images/work/urbanwebhost-products-deskpanda-960.webp',
            alt: 'DeskPanda section with a real CRM screenshot and pricing stats.',
            label: 'My commit 6908111 on Shivam_work (26 Nov 2026)',
          },
        },
        {
          label: 'Nikat QR',
          before: UWH_CARDS_BEFORE,
          after: {
            src: '/images/work/urbanwebhost-products-nikat.webp',
            small: '/images/work/urbanwebhost-products-nikat-960.webp',
            alt: 'Nikat QR section with a phone storefront, a QR poster and a live order card.',
            label: 'My commit 6908111 on Shivam_work (26 Nov 2026)',
          },
          caption: 'Before, the page had no Nikat QR: its second card was MediVaulta.',
        },
      ],
    },
    gallery: [
      {
        src: '/images/work/urbanwebhost-products-hero.webp',
        small: '/images/work/urbanwebhost-products-hero-960.webp',
        alt: '"We Don’t Just Manage Systems. We Build Them.": DeskPanda and Nikat QR cards beside a DeskPanda dashboard and a Nikat QR phone storefront.',
        caption: 'The hero: both products side by side, with cards that tilt and light up under the cursor.',
      },
      {
        src: '/images/work/urbanwebhost-products-deskpanda.webp',
        small: '/images/work/urbanwebhost-products-deskpanda-960.webp',
        alt: 'DeskPanda section: "One platform for your tasks, people and billing" with a real CRM screenshot and pricing stats.',
        caption: 'A sticky switcher jumps between products. Every fact sits in one data file, taken from deskpanda.io and nikatqr.com.',
      },
      {
        src: '/images/work/urbanwebhost-products-modules.webp',
        small: '/images/work/urbanwebhost-products-modules-960.webp',
        alt: '"Seven modules. One login. Zero tool-hopping.": a module list beside a task board, with a Pause control.',
        caption: 'A seven-module tour that advances by itself, with a Pause control, and stops when you pick a module.',
      },
      {
        src: '/images/work/urbanwebhost-products-nikat.webp',
        small: '/images/work/urbanwebhost-products-nikat-960.webp',
        alt: '"Get the app. No Play Store. Or just scan.": a Nikat QR phone storefront, a QR poster and a live order status card.',
        caption: 'Nikat QR: a phone storefront with live order status, and a direct Android download instead of the Play Store.',
      },
    ],
    summary:
      'UrbanWeb.Host is a Pune agency that builds, hosts and runs the systems Indian businesses depend on: web design, SEO, managed hosting, custom software and AI automation, with 300+ projects since 2018. Its product studio ships Medivaulta, Nikat QR, DeskPanda and InternStacks.',
    features: [
      { title: 'Agency services', body: 'Web design and e-commerce, SEO and growth, photography and video, custom tech and AI automation.' },
      { title: 'Managed infrastructure', body: 'LiteSpeed + NVMe hosting with PCI DSS practices and free migration.' },
      { title: 'In-house products', body: 'Hospital ERP, venue marketplace, work management and an internship platform, built by the same team.' },
    ],
    contributions: [
      {
        title: 'Products page, rebuilt',
        body: 'Turned urbanweb.host/products into an interactive showcase for DeskPanda and Nikat QR: a sticky product switcher, a pointer-tilt hero, a module tour, app blocks with QR codes, animated logos and cursor spotlights. All of it is still under prefers-reduced-motion.',
      },
      { title: 'Client and product platforms', body: 'InternStacks (ASP.NET Core), MechElephant (B2B procurement), ChaiRoll (office beverages), Medivaulta and DiscountFeast — see their case studies.' },
    ],
    fixes: [
      {
        title: 'React rebuilt every page on load',
        problem: 'The pre-rendered HTML didn’t match what React expected, so hydration error #418 fired on all 61 pages and React threw the server HTML away and rendered each page again.',
        fix: 'The prerender step now writes React’s Suspense and text markers, and the blog shuffle and “New” badge run after mount.',
        result: 'Hydration errors are gone on all 61 pages.',
        commit: '406c48e',
        date: '2026-11-13',
        repo: 'urbanweb.host',
      },
      {
        title: 'The contact form said “sent” when it wasn’t',
        problem: 'Without an API endpoint the forms told visitors their message had been sent, and the mailer had a broken duplicate transporter.',
        fix: 'Removed the duplicate transporter, made the port follow the SMTP security setting, required an email or phone on both client and server, returned 400 for malformed JSON, and wrote status copy that gives the server’s real reason.',
        result: 'Visitors are told the truth about every enquiry.',
        commit: '406c48e',
        date: '2026-11-13',
        repo: 'urbanweb.host',
      },
      {
        title: 'The main buttons could stay invisible',
        problem: 'An audit of 60 pages at six widths found the hero’s main buttons could stay at opacity 0 (GSAP’s .from() captured the hidden state when the effect re-ran), a Services menu that opened only on hover, and a WhatsApp button that dialled the wrong number.',
        fix: 'fromTo with clearProps for the hero, a menu that opens on click or Enter and closes on Escape, the right number, labelled form fields, and 14 small links raised to 24 px.',
        result: 'Every button on all 60 pages was clicked through, from 320 to 1920 px wide.',
        commit: '36ccd4e',
        date: '2026-11-12',
        repo: 'urbanweb.host',
      },
      {
        title: 'Text failed contrast across the site',
        problem: 'Small labels, footer text and the active nav item fell below WCAG AA contrast; an axe scan reported 327 failures.',
        fix: 'Retuned the paper and accent colour tokens, the footer and the active nav item, and underlined the legal links.',
        result: 'axe failures down from 327 to 25; the rest are decorative numerals and product mock-ups.',
        commit: '406c48e',
        date: '2026-11-13',
        repo: 'urbanweb.host',
      },
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'GSAP', 'React Router 7', 'Node.js'],
    seo: {
      title: 'UrbanWeb.Host — where I build | Shivam Kumar Sharma',
      description: 'UrbanWeb.Host is the Pune agency and product studio behind Medivaulta, Nikat QR and DeskPanda, where I work as a full-stack developer.',
    },
  },
  {
    slug: 'internstacks',
    name: 'InternStacks',
    kind: 'Contribution platform · ASP.NET Core + Next.js',
    tagline: 'Pass a hard assessment, earn a badge, ship real work, keep the proof.',
    status: 'building',
    period: 'Sep 2026 – Nov 2026',
    role: 'Full-stack engineer · top contributor',
    myPart: 'Laid the .NET 10 foundation and built the auth, project and assessment modules, the GitHub integration, Judge0 code grading and much of the Next.js front end — 56 commits, the most on the project.',
    team: 'UrbanWeb.Host product team',
    tint: '#10B981',
    image: {
      src: '/images/work/internstacks.webp',
      small: '/images/work/internstacks-960.webp',
      alt: 'InternStacks landing page: "Make your next move undeniable." beside a proof graph of skill, badge, PR and opportunity cards.',
      caption: 'InternStacks v3 at the latest commit on dev_branch (69e7000, 25 Nov 2026). Not live yet: internstacks.com still runs the earlier prototype.',
      full: fullPage('internstacks', 4599, 7976),
    },
    compare: {
      title: 'The landing page: the live prototype, and the v3 rebuild.',
      url: 'internstacks.com',
      views: [
        {
          label: 'Landing page',
          before: {
            src: `${C}/internstacks-before.webp`,
            small: `${C}/internstacks-before-960.webp`,
            alt: 'The prototype on internstacks.com: "Structured Contribution. Measurable Progress. Verified Experience." on a plain white page.',
            label: 'internstacks.com, the earlier prototype (captured 27 Nov 2026)',
          },
          after: {
            src: '/images/work/internstacks.webp',
            small: '/images/work/internstacks-960.webp',
            alt: 'InternStacks v3: "Make your next move undeniable." beside a proof graph of skill, badge, PR and opportunity cards.',
            label: 'v3 at the latest commit on dev_branch (69e7000, 25 Nov 2026)',
          },
        },
      ],
    },
    summary:
      'InternStacks turns skills into verifiable shipped work. Candidates pass a hard, free assessment, earn a badge, claim a real screen-task on a project, open a pull request and get it reviewed, building a public record of contributions they can show employers. Version 3 is a modular monolith on ASP.NET Core with a Next.js front end.',
    features: [
      { title: 'Graded, not self-reported', body: 'Quiz, SQL and code assessments graded on the server, with hidden test cases for code.' },
      { title: 'Claim a task, get a branch', body: 'Claiming a screen-task opens its branch on GitHub; the pull request links back when it lands.' },
      { title: 'Proof you can share', body: 'Badges and reviewed pull requests form a public profile anyone can check.' },
    ],
    contributions: [
      {
        title: 'The .NET 10 foundation',
        body: 'Set up the solution as a modular monolith: an auth module on ASP.NET Core Identity with JWT bearer tokens, EF Core on PostgreSQL, shared platform types (money, version-7 GUID keys, public IDs) and structured JSON logging with Serilog.',
      },
      {
        title: 'Projects and assessments',
        body: 'Built the project → plan → screen-task → claim spine, with one claim per task enforced by the database, then the Assessment module: timed attempts that autosave, real grading for quiz and SQL items, and manual review for code.',
      },
      {
        title: 'GitHub write path',
        body: 'Claiming a task creates its branch, safely if it already exists. Webhooks are verified and processed exactly once, and branch protection is checked on registration and again every night by a Hangfire job. Added GitHub account linking over OAuth, and fixed a bug that made every GitHub App token after the first fail — branch setup would have stopped an hour into production.',
      },
      {
        title: 'Code grading on Judge0',
        body: 'A LeetCode-style Monaco editor with results per test case, admin controls for difficulty and hidden cases, Python and C# support, and Judge0 running on our own server, with a guard so one stuck run can’t hold up everyone’s submissions.',
      },
      {
        title: 'Next.js front end',
        body: 'Registration and onboarding (handle, GitHub, starting path), the dashboard, assessments, claims, pull-request and review screens, badges and admin pages, on Next.js 16 and React 19.',
      },
      {
        title: 'Testing against the PRD',
        body: 'An xUnit suite on in-memory SQLite and a Playwright suite for the main browser journeys. 76 must-have PRD rules had no test; each now has one, or a written reason. Along the way: an append-only audit log, and fixes for session, 2FA, GST and accessibility bugs.',
      },
    ],
    metrics: [
      { value: '56', label: 'Commits — most on the project' },
      { value: '.NET 10', label: 'ASP.NET Core, EF Core 10, PostgreSQL 17' },
      { value: '11', label: 'Modules in the monolith' },
    ],
    fixes: [
      {
        title: 'GitHub would have stopped working an hour after launch',
        problem: 'Only the first GitHub App installation token ever worked. The token services disposed the RSA key after signing, but the signing library caches the signer per key, so every later token threw. Branch setup, issue creation and repository registration would have stopped about an hour into production.',
        fix: 'Turned signer caching off for those credentials and added a test that fails without the fix.',
        result: 'Tokens keep minting for every installation, with a regression test guarding it.',
        commit: '98acd9f',
        date: '2026-10-23',
        repo: 'InternStacks',
      },
      {
        title: 'Razorpay could switch off payment webhooks',
        problem: 'Correctly signed webhooks with nothing to act on were answered 401. Razorpay retries non-2xx deliveries and can disable the webhook, payment.captured included.',
        fix: 'A new “ignored” outcome answers 200; only a bad signature gets 401.',
        result: 'Payment confirmations keep arriving.',
        commit: '98acd9f',
        date: '2026-10-23',
        repo: 'InternStacks',
      },
      {
        title: 'A hung grader made a submit take 501 seconds',
        problem: 'When Judge0 hung (a firewall dropping packets, an overloaded server), every question in a submit waited out the HTTP client’s 100-second default.',
        fix: 'A 10-second deadline on the first call; after one timeout the remaining questions go to manual review for 30 seconds, then grading resumes by itself. A 401 and a 403 now name their own causes, and production refuses to send the Judge0 token over plain HTTP.',
        result: 'The same submit takes 12 seconds.',
        commit: 'c2d33fb',
        date: '2026-10-15',
        repo: 'InternStacks',
      },
      {
        title: 'The code editor broke itself after 12 seconds',
        problem: 'Driving the deployed build in a real browser showed a “slow editor” timer that was never cleared: 12 seconds into every code question, the working editor was swapped for a plain text box. Admins forced into 2FA also never saw their recovery codes.',
        fix: 'The timer clears once the editor mounts, and the 2FA session waits in a 15-minute httpOnly cookie until the admin confirms the codes are saved. Sign-in also returns you to the page you came from, on this site only.',
        result: 'A Playwright suite covers the main journeys, 16 of 16 passing, alongside 598 API and 51 architecture tests.',
        commit: '61a1ec7',
        date: '2026-10-23',
        repo: 'InternStacks',
      },
      {
        title: 'An expired test trapped candidates in a loop',
        problem: 'An assessment attempt that ran out of time without being submitted sent the candidate back and forth between the attempt page and the result page forever.',
        fix: 'An expired attempt is now graded on the spot. The same QA sweep found that registering a repository with a misconfigured GitHub App key crashed with a 500; it now returns the same clean error as every other GitHub failure.',
        result: 'Candidates always land on their result.',
        commit: '517d8aa',
        date: '2026-09-21',
        repo: 'InternStacks',
      },
    ],
    stack: ['ASP.NET Core', '.NET 10', 'C#', 'EF Core', 'PostgreSQL 17', 'ASP.NET Identity', 'JWT', 'Hangfire', 'Serilog', 'Octokit', 'xUnit', 'Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Monaco', 'Judge0', 'Playwright', 'cPanel'],
    seo: {
      title: 'InternStacks — ASP.NET Core contribution platform | Shivam Kumar Sharma',
      description: 'Building InternStacks v3 on .NET 10: ASP.NET Core Identity, EF Core and PostgreSQL, GitHub-linked task claiming, Judge0 code grading and a Next.js 16 front end.',
    },
  },
  {
    slug: 'mechelephant',
    name: 'MechElephant',
    kind: 'B2B procurement portal · moving to ASP.NET Core',
    tagline: 'Buyers raise RFQs, suppliers quote, admins match leads.',
    status: 'live',
    url: 'https://mechelephant.com',
    urlLabel: 'mechelephant.com',
    period: 'Feb 2026 – present',
    role: 'Full-stack developer · top contributor',
    myPart: 'Built the buyer, supplier and admin sides from the operating model up and redesigned the landing page — 49 commits, the most on the project. Now being rebuilt on ASP.NET Core.',
    team: 'UrbanWeb.Host client project',
    tint: '#22C55E',
    image: {
      src: '/images/work/mechelephant.webp',
      small: '/images/work/mechelephant-960.webp',
      alt: 'MechElephant landing page: "Find verified manufacturing suppliers. Win more industrial work." above buyer, live-RFQ and verified-platform cards.',
      caption: 'The landing page I redesigned (b141229), at my latest commit d5d9826, 22 Oct 2026.',
      full: fullPage('mechelephant', 9453, 19102),
    },
    compare: {
      title: 'The landing page, before and after my redesign.',
      views: [
        {
          label: 'Landing page',
          before: {
            src: `${C}/mechelephant-before.webp`,
            small: `${C}/mechelephant-before-960.webp`,
            alt: 'The old landing page: "Controlled Sourcing" in large type with an "Initialize portal" button.',
            label: 'main (3c37360, 19 Aug 2026)',
          },
          after: {
            src: '/images/work/mechelephant.webp',
            small: '/images/work/mechelephant-960.webp',
            alt: 'The redesigned landing page: "Find verified manufacturing suppliers. Win more industrial work." above buyer, live-RFQ and verified-platform cards.',
            label: 'My redesign b141229, at d5d9826 on Tirth_Repo (22 Oct 2026)',
          },
        },
      ],
    },
    note: {
      title: 'Now on ASP.NET Core',
      body: 'MechElephant is being rebuilt on ASP.NET Core. The features, screens and commits on this page come from the React + Express version I worked on (49 commits).',
    },
    summary:
      'MechElephant is a B2B portal for industrial procurement. Buyers post requests for quotation, suppliers set up verified profiles and respond, and an admin team matches leads between them. I implemented the three-sided operating model and carried it from first screens to backend integration.',
    features: [
      { title: 'RFQ workflow', body: 'Buyers raise RFQs; suppliers quote; admins see every RFQ with the right currency and status.' },
      { title: 'Supplier profiles', body: 'Profile setup with company details and documents before a supplier can respond.' },
      { title: 'Lead matching', body: 'Admins match incoming buyer leads to suppliers, with email notifications over SMTP.' },
    ],
    contributions: [
      { title: 'Operating model', body: 'Implemented the Buyer / Supplier / Admin foundation document: roles, routes and what each side can see.' },
      { title: 'Buyer and admin apps', body: 'Built the buyer side and the admin panel, then fixed the auth error that blocked sign-in across roles.' },
      { title: 'Supplier side', body: 'Added the supplier application: layout, profile setup, and validation shared across user, buyer and supplier flows.' },
      { title: 'Integration and theming', body: 'Connected every screen to the Express API and shipped a full dark mode.' },
      { title: 'Payments and leads', body: 'Added Indian buyers, bank-transfer payments and lead matching; fixed currency handling, the admin RFQ view, SMTP and supplier assignment.' },
      {
        title: 'Brand and landing page',
        body: 'A brand identity and design-system pass with a dark-mode colour sweep, then a landing-page redesign with 3D interactions. Trimmed the hero later on client feedback.',
      },
      {
        title: 'Client feedback rounds',
        body: 'Made chat connect behind the cPanel proxy (polling first, then upgrade) with acknowledged sends and a retry, locked verified emails and phone numbers in supplier profiles on the server, and fixed lead refunds, expiry and rejection reasons found in browser testing.',
      },
    ],
    metrics: [
      { value: '49', label: 'Commits — most on the project' },
      { value: '3', label: 'Sides: buyer, supplier, admin' },
    ],
    fixes: [
      {
        title: 'Refunds that didn’t refund',
        problem: 'The refund endpoint existed but no screen called it, and Edit Lead saved whatever fields it was sent, so a lead could be marked refunded with no credit returned, no wallet entry and no audit.',
        fix: 'Added a Refund action with a mandatory reason; every refund writes to the supplier’s wallet history; Edit Lead saves only status, price, score and visibility. An unlock now records the price the supplier was shown.',
        result: 'Lead Market, revenue and supplier wallets agree.',
        commit: 'd5d9826',
        date: '2026-10-22',
        repo: 'MechElephant',
      },
      {
        title: 'Expired leads were still for sale',
        problem: 'Expired, unsold leads stayed in the supplier marketplace, and in chat, whoever opened a conversation second saw the other person as offline.',
        fix: 'Expired and withdrawn leads leave the marketplace and return 410 when opened, while suppliers who bought them keep access. The chat server now tells a newcomer who is already there.',
        result: 'Suppliers only pay for live leads, and presence is right for both sides.',
        commit: 'd5d9826',
        date: '2026-10-22',
        repo: 'MechElephant',
      },
      {
        title: 'Deals could leave the platform before anyone paid',
        problem: 'Buyers and suppliers could swap phone numbers, emails or WhatsApp in chat and RFQs before paying for access, which undoes the lead business.',
        fix: 'A detector for emails, phone numbers, WhatsApp and links, including “at” and “dot” spelled out, flags the message for admin review. It never deletes or bans, and it records which kind of detail matched, not the detail itself.',
        result: 'Admins see bypass attempts in a review queue.',
        commit: '9756c3a',
        date: '2026-08-26',
        repo: 'MechElephant',
      },
      {
        title: 'Uploaded drawings sat on disk as plain files',
        problem: 'Buyers’ technical drawings and CAD files were stored as ordinary files, and an executable renamed to .pdf would have been accepted.',
        fix: 'Uploads are encrypted at rest with AES-256-GCM and served only through the authorised files route. Each upload’s real bytes are checked: executables are refused whatever their extension, and so are files whose content doesn’t match their type.',
        result: 'A file copied straight off the server can’t be read.',
        commit: '9756c3a',
        date: '2026-08-26',
        repo: 'MechElephant',
      },
    ],
    stack: ['ASP.NET Core', 'C#', 'React 19', 'Vite', 'Tailwind CSS v4', 'Motion', 'Recharts', 'Socket.IO', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Helmet', 'Nodemailer', 'cPanel'],
    seo: {
      title: 'MechElephant — B2B procurement portal | Shivam Kumar Sharma',
      description: 'Building the buyer, supplier and admin sides of a B2B RFQ portal with React 19, Express and MongoDB.',
    },
  },
  {
    slug: 'chairoll',
    name: 'ChaiRoll',
    kind: 'B2B office beverage platform',
    tagline: 'Chai for every office, on schedule, billed per serving.',
    status: 'building',
    period: 'Aug 2026',
    role: 'Full-stack developer',
    myPart: 'Built group ordering, live order updates, delivery assignment and wallet top-ups, worked through a QA audit and added map-based office discovery — 18 commits across API, web and mobile.',
    team: 'UrbanWeb.Host product team',
    tint: '#D97706',
    image: {
      src: '/images/work/chairoll.webp',
      small: '/images/work/chairoll-960.webp',
      alt: 'ChaiRoll landing page: "Every cup counted. Every rupee honest." beside a cup of chai and an ordered, delivered and billed card.',
      caption: 'ChaiRoll’s landing page at the latest commit on main (0464e2f, 21 Aug 2026). Not public yet.',
      full: fullPage('chairoll', 12984, 19712),
    },
    summary:
      'ChaiRoll runs office beverage service for companies: vendors, offices, departments, schedules, orders, a serving ledger and billing, with separate apps for office admins, vendors and delivery staff. It is an independent Fastify API, a Next.js web app and an Expo mobile app.',
    features: [
      { title: 'Five roles', body: 'Super admin, vendor owner, delivery staff, office admin and office sub-users, each with their own screens.' },
      { title: 'Serving ledger', body: 'Every cup served is recorded and rolled into invoices, with the chai-mandatory rule enforced.' },
      { title: 'Web and mobile', body: 'Vendors and offices on the web; delivery staff on an Expo app.' },
    ],
    contributions: [
      { title: 'Group ordering and live updates', body: 'Added group ordering, order-delay handling and Socket.IO updates, and reworked payments to the client’s requirements.' },
      { title: 'Delivery that finds the right desk', body: 'Offices gained floor, landmark and delivery phone, shown in the vendor order view and the delivery queue on web and mobile.' },
      { title: 'Staff availability', body: 'An endpoint flags which delivery staff already have an order in the same one-hour slot, bucketed by absolute timestamp so it doesn’t depend on the server’s timezone.' },
      { title: 'Billing', body: 'A printable vendor invoice page, and manual wallet top-ups for cash, NEFT, UPI and card, written in one atomic transaction with an audit row and a rollback test.' },
      {
        title: 'Nearby offices on a map',
        body: 'Vendors discover nearby offices on an OpenStreetMap map and get notifications pushed over Socket.IO. Switched the tiles from raw OSM rasters to OpenFreeMap vectors and recorded why in an architecture decision.',
      },
      {
        title: 'Sign-in and deployment',
        body: 'Moved vendor owners to email and password while keeping mobile OTP as an option, let delivery staff sign in by email too, and wrote the cPanel/VPS production runbook.',
      },
    ],
    fixes: [
      {
        title: 'A replayed payment could credit a wallet twice',
        problem: 'Nothing stopped a replayed Razorpay webhook from crediting the same office wallet again.',
        fix: 'A unique partial index on wallet transactions, with its migration and a regression test.',
        result: 'A wallet is credited once per payment, however many times the webhook arrives.',
        commit: 'f432cda',
        date: '2026-08-11',
        repo: 'ChaiRoll',
      },
      {
        title: 'Suspended vendors kept their access',
        problem: 'Suspending a vendor only changed the vendor’s status; the owner’s account stayed active. A vendor still waiting for KYC could also start serving offices.',
        fix: 'Suspension now revokes the owner’s access, and a vendor can’t serve offices until KYC is done.',
        result: 'An admin’s suspension takes effect at once.',
        commit: 'f432cda',
        date: '2026-08-11',
        repo: 'ChaiRoll',
      },
      {
        title: 'Recurring orders ignored the credit limit',
        problem: 'The credit-limit check ran only on orders placed by hand; orders generated from an office’s schedule skipped it.',
        fix: 'One shared credit-limit check for every order, wherever it comes from.',
        result: 'An office can’t run past its limit through a schedule.',
        commit: 'f432cda',
        date: '2026-08-11',
        repo: 'ChaiRoll',
      },
      {
        title: 'Two runs, two copies of the same order',
        problem: 'Overlapping schedule runs could create the same office’s order twice for one day, and two invoice requests at once returned a raw 500.',
        fix: 'A unique index on schedule and day, and a clean 409 when an invoice already exists. Regression tests reproduce the races with Promise.all.',
        result: 'One order per schedule per day; 432 tests passing.',
        commit: 'd41a28d',
        date: '2026-08-11',
        repo: 'ChaiRoll',
      },
    ],
    stack: ['TypeScript', 'Fastify', 'Next.js', 'Expo', 'MongoDB', 'Redis', 'Socket.IO', 'Razorpay'],
    seo: {
      title: 'ChaiRoll — B2B office beverage platform | Shivam Kumar Sharma',
      description: 'Group ordering, real-time updates, delivery assignment and wallet billing for an office beverage platform built on Fastify, Next.js and Expo.',
    },
  },
];

export const LIVE_PROJECTS = PROJECTS.filter((p) => p.status === 'live' && p.image);
export const MORE_PROJECTS = PROJECTS.filter((p) => !LIVE_PROJECTS.includes(p));

export function getProject(slug: string | undefined) {
  return PROJECTS.find((p) => p.slug === slug);
}

/** Personal projects from before UrbanWeb.Host. */
export const SIDE_PROJECTS = [
  {
    name: 'CouponX',
    body: 'Offer redemption with real-time flash-deal broadcasts over Socket.IO, live expiry countdowns, and server-side coupon deduction so the client can’t tamper with it.',
    stack: ['MERN', 'Razorpay', 'Socket.IO', 'Redis', 'Docker'],
    links: [{ label: 'Code', href: 'https://github.com/Aiden781Xx/ExclusiveDeal' }],
  },
  {
    name: 'Restaurant ordering',
    body: 'Full-stack food ordering. Page load cut from 3.2 s to 1.8 s with code splitting and lazy loading; Stripe webhooks verified with idempotency keys.',
    stack: ['MERN', 'Stripe', 'Socket.IO', 'Render'],
    links: [{ label: 'Code', href: 'https://github.com/Aiden781Xx/food-frontend' }],
  },
  {
    name: 'E-commerce platform',
    body: 'Product search on MongoDB full-text indexes with a Redis cache, Razorpay payments, Docker images and a GitHub Actions pipeline.',
    stack: ['MERN', 'JWT', 'Redis', 'Razorpay', 'Docker'],
    links: [{ label: 'Code', href: 'https://github.com/Aiden781Xx/E-Commerce-Full-Stack' }],
  },
] as const;

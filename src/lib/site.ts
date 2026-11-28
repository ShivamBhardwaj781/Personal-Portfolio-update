// Profile facts used across the site and by scripts/prerender.ts. Keep this file free of browser and Vite imports.

export const PROFILE = {
  name: 'Shivam Kumar Sharma',
  shortName: 'Shivam Sharma',
  role: 'Full-stack software engineer',
  /** The stacks named on the résumé: shown under the name. */
  stacks: 'MERN · ASP.NET Core (C#)',
  company: 'UrbanWeb.Host',
  companyUrl: 'https://urbanweb.host',
  location: 'Pune, India',
  /** One line shown in the hero and the footer. Change it when your availability changes. */
  availability: 'Available now for software engineer roles — MERN or ASP.NET, remote, hybrid or on-site',
  email: 'shivambhardwaj750000@gmail.com',
  phone: '+91 75056 11192',
  phoneHref: 'tel:+917505611192',
  resume: 'https://drive.google.com/file/d/1tHfCcmuK5TWRvMFC3yz5mQQvsM1GiUy6/view?usp=drivesdk',
  github: 'https://github.com/ShivamBhardwaj781',
  githubHandle: 'ShivamBhardwaj781',
  githubPersonal: 'https://github.com/Aiden781Xx',
  linkedin: 'https://www.linkedin.com/in/shivam-sharma-193226311',
  leetcode: 'https://leetcode.com/u/Shivamsharma750',
  portrait: '/images/shivam-720.webp',
  portraitSmall: '/images/shivam-400.webp',
} as const;

export const SITE = {
  title: 'Shivam Kumar Sharma — Full-stack software engineer (MERN, ASP.NET Core)',
  description:
    'Full-stack software engineer at UrbanWeb.Host, working in the MERN stack and ASP.NET Core (C#). Production work on MechElephant, Medivaulta, InternStacks, DiscountFeast, DeskPanda and Nikat QR.',
  ogImage: '/og-image.png',
} as const;

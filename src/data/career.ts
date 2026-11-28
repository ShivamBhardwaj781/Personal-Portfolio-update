export interface Role {
  company: string;
  companyUrl?: string;
  title: string;
  type: string;
  period: string;
  place: string;
  points: string[];
  proof?: { label: string; href: string };
  current?: boolean;
}

export const EXPERIENCE: Role[] = [
  {
    company: 'UrbanWeb.Host',
    companyUrl: 'https://urbanweb.host',
    title: 'Software engineer',
    type: 'Product team',
    period: 'Feb 2026 – Present',
    place: 'Pune, India',
    current: true,
    points: [
      'Ship production work across the studio’s products — Medivaulta, InternStacks, DiscountFeast, ChaiRoll and MechElephant — in React, Next.js, Node.js, ASP.NET Core, MongoDB and PostgreSQL.',
      'Built Medivaulta’s accounting module (ledger, investments, P&L, audit trail, doctor revenue) and redesigned medivaulta.com with three.js, GSAP and Postgres lead capture.',
      'Ran the DiscountFeast security pass: closed auth bypasses and an upload XSS, made coupon redemption atomic, added 24 security tests and cut npm advisories from 57 to 2.',
      'Top contributor on MechElephant (mechelephant.com), a B2B procurement portal: buyer, supplier and admin modules with role-based access, quotation workflows and lead matching, from the operating model to backend integration, plus its landing-page redesign.',
      'Top contributor on InternStacks’ .NET 10 rebuild: an ASP.NET Core modular monolith with EF Core and PostgreSQL, GitHub-linked task claiming, Judge0 code grading and a Next.js 16 front end.',
      'Rebuilt urbanweb.host’s Products page as an interactive DeskPanda and Nikat QR showcase, and fixed the accessibility, rendering and SEO issues a 60-page audit turned up.',
      'Deploy what I build: cPanel and Render hosting, Docker, CI/CD on GitHub Actions, Redis caching, and modular backends with clear separation of concerns.',
    ],
  },
  {
    company: 'Blue Planet Info Solution Pvt. Ltd.',
    title: 'Backend developer intern',
    type: 'Internship',
    period: 'Jun 2025 – Dec 2025',
    place: 'Pune, India',
    proof: {
      label: 'Completion post',
      href: 'https://www.linkedin.com/posts/shivam-sharma-193226311_nodejs-bpis-fullstack-activity-7419465430936858624-0-y_',
    },
    points: [
      'Refactored 15+ REST APIs and cut average response time from 952 ms to 689 ms through MongoDB query optimisation and indexing.',
      'Added a Redis cache for frequently queried endpoints, reducing database load by 45% at peak.',
      'Structured a MERN platform into controller, service and repository layers.',
      'Kept 95.2% uptime with Winston logging, Sentry and automated health-check alerts.',
    ],
  },
  {
    company: 'GlowLogics Solutions Pvt. Ltd.',
    title: 'Web developer intern',
    type: 'Internship',
    period: 'Mar 2025 – Jun 2025',
    place: 'Remote',
    proof: {
      label: 'Completion post',
      href: 'https://www.linkedin.com/posts/shivam-sharma-193226311_internshipcompleted-webdevelopment-glowlogicssolutions-activity-7343720371805659136-jkun',
    },
    points: [
      'Built responsive landing pages and components in React and Tailwind CSS, improving mobile performance scores by 30%.',
      'Wired REST APIs into client dashboards for real-time data.',
      'Turned Figma mockups into cross-browser interfaces, cutting QA revision cycles by 40%.',
    ],
  },
];

export const EDUCATION = {
  school: 'G.L. Bajaj Institute of Technology and Management',
  degree: 'B.Tech, Computer Science & Engineering',
  period: '2022 – 2026',
  place: 'Greater Noida, UP',
  note: 'First division. Data structures and algorithms, OOP, DBMS, operating systems, computer networks. Team lead, Top Performer at RISE 1.0.',
};

/** The frameworks I reach for first, with where each one runs in my work. `name` picks the logo (TechIcon). */
export const CORE_STACK = [
  { name: 'React', where: 'Every front end on this site' },
  { name: 'Next.js', where: 'InternStacks, ChaiRoll' },
  { name: 'TypeScript', where: 'Medivaulta, InternStacks, ChaiRoll' },
  { name: 'ASP.NET Core', where: 'InternStacks, MechElephant’s rebuild' },
  { name: 'Node.js', where: 'DiscountFeast, MechElephant, ChaiRoll' },
  { name: 'PostgreSQL', where: 'InternStacks, Medivaulta' },
  { name: 'MongoDB', where: 'DiscountFeast, MechElephant, ChaiRoll' },
  { name: 'Redis', where: 'ChaiRoll, CouponX' },
  { name: 'Tailwind CSS', where: 'Medivaulta, MechElephant, InternStacks' },
  { name: 'three.js', where: 'Medivaulta’s hero, this site' },
  { name: 'GSAP', where: 'Medivaulta, urbanweb.host, this site' },
  { name: 'Docker', where: 'CouponX, the e-commerce platform' },
  { name: 'GitHub Actions', where: 'InternStacks CI, the e-commerce pipeline' },
  { name: 'cPanel', where: 'DiscountFeast, MechElephant, InternStacks deploys' },
] as const;

// Matches the résumé's skills section, grouped the way the work uses them.
export const SKILLS = [
  { group: 'Frontend', items: ['React 19', 'Next.js', 'TypeScript', 'Redux', 'Tailwind CSS v4', 'Chart.js', 'React Router', 'Motion', 'GSAP', 'three.js / R3F', 'Responsive design'] },
  { group: 'Backend · .NET', items: ['ASP.NET Core', 'ASP.NET Web API', 'C#', 'EF Core', 'ASP.NET Identity', 'MVC', 'Hangfire', 'Serilog'] },
  { group: 'Backend · Node.js', items: ['Node.js', 'Express', 'Fastify', 'REST', 'WebSocket / Socket.IO', 'GraphQL', 'Zod / Joi'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'SQL Server', 'MySQL', 'Redis', 'Firebase', 'Supabase', 'Query optimisation', 'Indexing'] },
  { group: 'Security', items: ['JWT / OAuth2', 'RBAC', 'CORS', 'Bcrypt', 'Rate limiting', 'CSP', 'Input sanitisation', 'Audit logs'] },
  { group: 'DevOps & cloud', items: ['Docker', 'Kubernetes', 'CI/CD', 'GitHub Actions', 'cPanel', 'Render', 'Nginx', 'PM2', 'Linux'] },
  { group: 'Testing & tools', items: ['Jest', 'xUnit', 'Playwright', 'Postman', 'Swagger', 'Git & GitHub', 'Visual Studio', 'VS Code', 'Agile'] },
  { group: 'Architecture & CS', items: ['Clean architecture', 'Modular monolith', 'Microservices', 'System design', 'DSA', 'OOP', 'DBMS', 'Operating systems', 'Computer networks'] },
] as const;

export const LANGUAGES = ['TypeScript', 'JavaScript', 'C#', 'Java', 'SQL', 'HTML5', 'CSS3'] as const;
export const SPOKEN = ['Hindi (native)', 'English (fluent)'] as const;

export const ACHIEVEMENTS = [
  {
    label: 'Award',
    title: 'Top Performer — RISE 1.0',
    body: 'Recognised across the batch for delivery and leadership as team lead.',
  },
  {
    label: 'Practice',
    title: '300+ DSA problems',
    body: 'Across LeetCode, HackerRank and other competitive programming platforms.',
    href: 'https://leetcode.com/u/Shivamsharma750/',
  },
  {
    label: 'Certificate',
    title: 'Generative AI Bootcamp',
    body: 'With Vaibhav Sisinty: prompt engineering, AI workflow automation and n8n integrations.',
    href: 'https://www.linkedin.com/posts/shivam-sharma-193226311_ai-backenddevelopment-learningjourney-activity-7367633621542707203-vWvX',
  },
] as const;

import { TECH_ICONS } from './tech-icons.generated';

/** Display names (as written across the site, lower-cased, version dropped) → Simple Icons slug. */
const ALIASES: Record<string, string> = {
  react: 'react',
  'next.js': 'nextdotjs',
  typescript: 'typescript',
  'node.js': 'nodedotjs',
  express: 'express',
  fastify: 'fastify',
  // .NET's own mark stands for the .NET pieces.
  '.net': 'dotnet',
  'asp.net core': 'dotnet',
  'ef core': 'dotnet',
  'asp.net identity': 'dotnet',
  postgresql: 'postgresql',
  mongodb: 'mongodb',
  redis: 'redis',
  firebase: 'firebase',
  supabase: 'supabase',
  'tailwind css': 'tailwindcss',
  'three.js': 'threedotjs',
  'three.js / r3f': 'threedotjs',
  'react three fiber': 'threedotjs',
  gsap: 'gsap',
  vite: 'vite',
  'react router': 'reactrouter',
  docker: 'docker',
  'github actions': 'githubactions',
  'socket.io': 'socketdotio',
  nginx: 'nginx',
  graphql: 'graphql',
  'zod / joi': 'zod',
  zod: 'zod',
  jwt: 'jsonwebtokens',
  'jwt / oauth2': 'jsonwebtokens',
  expo: 'expo',
  cpanel: 'cpanel',
  pm2: 'pm2',
  mysql: 'mysql',
  jest: 'jest',
  'asp.net web api': 'dotnet',
  'websocket / socket.io': 'socketdotio',
  redux: 'redux',
  'chart.js': 'chartdotjs',
  kubernetes: 'kubernetes',
  render: 'render',
  postman: 'postman',
  swagger: 'swagger',
  'git & github': 'git',
};

/** "React 19" → React's mark, "Tailwind CSS v4" → Tailwind's, "PostgreSQL 17" → PostgreSQL's. */
export function iconFor(name: string) {
  const slug = ALIASES[name.toLowerCase().replace(/\s+v?\d+(\.\d+)*$/, '').trim()];
  return slug ? TECH_ICONS[slug] : undefined;
}

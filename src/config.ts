/**
 * Site configuration. Edit values here directly.
 */
export const siteConfig = {
  url: 'https://radolex.com',
  language: 'en',
  title: 'Oleksandr Radchenko',
  description:
    'Oleksandr Radchenko is a software engineer building with language models, agents and reinforcement learning.',
  author: {
    name: 'Oleksandr Radchenko',
    shortName: 'Oleksandr',
    title: 'Software engineer',
    email: 'radolex@proton.me',
    location: 'Valencia, Spain',
  },
  social: {
    github: 'https://github.com/cesarion161',
    linkedin: 'https://www.linkedin.com/in/radolex',
    twitter: '' as string,
  },
} as const;

export type SiteConfig = typeof siteConfig;

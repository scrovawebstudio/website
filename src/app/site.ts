/** Contact details, services and other facts used across the site. Edit them here. */
export const SITE = {
  name: 'Scrova Web Studio',
  owner: 'Sujit Gajare',
  /** Public address of the site, with a trailing slash. Also update public/sitemap.xml. */
  url: 'https://scrovawebstudio.github.io/website/',
  email: 'sujitgajare1612@gmail.com',
  phone: '+918149862034',
  phoneLabel: '+91 81498 62034',
  whatsapp: 'https://wa.me/918149862034',
  location: 'Pune, Maharashtra, India',
  linkedin: 'https://www.linkedin.com/in/sujit-gajare-435258120/',
  instagram: 'https://instagram.com/sujju.dev',
  formEndpoint: 'https://formspree.io/f/mreoyepe',
} as const;

export function whatsappLink(text: string): string {
  return `${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

export interface Service {
  /** Used in links such as /services#speed and /contact?need=speed */
  id: string;
  group: 'website' | 'app';
  /** What a client would say */
  need: string;
  title: string;
  summary: string;
  detail: string;
  includes: string[];
}

export const SERVICES: Service[] = [
  {
    id: 'new-website',
    group: 'website',
    need: 'I need a new website',
    title: 'Business and portfolio websites',
    summary: 'A custom WordPress site you can update yourself, without a pile of plugins.',
    detail:
      'Professional websites for startups, consultants and small businesses. They are easy to manage, quick to load and built to earn trust and enquiries.',
    includes: ['Custom WordPress build', 'Works on phones and desktops', 'Easy for you to edit'],
  },
  {
    id: 'redesign',
    group: 'website',
    need: 'My site looks dated',
    title: 'Theme customization and redesign',
    summary: 'A cleaner design that matches your brand, built on the site you already have.',
    detail:
      'I customize your existing WordPress theme to match your brand, with a clean interface, a responsive layout and no bloated page builders.',
    includes: ['Brand-matched design', 'Responsive layout', 'No heavy page builders'],
  },
  {
    id: 'speed',
    group: 'website',
    need: 'My site is slow',
    title: 'Speed and performance',
    summary: 'Faster loading and better Core Web Vitals, so visitors stay.',
    detail:
      'I find what is slowing your site or app down and fix it, using techniques such as lazy loading, code splitting and efficient state management. Faster pages also help you in search.',
    includes: ['Core Web Vitals', 'Lighter images and code', 'Lazy loading'],
  },
  {
    id: 'fix',
    group: 'website',
    need: 'Something is broken',
    title: 'Bug fixes and maintenance',
    summary: 'Layout issues, broken features and plugin conflicts, fixed and kept fixed.',
    detail:
      'I repair layout issues, broken features and plugin conflicts, and can stay on for ongoing support so your site remains stable and secure.',
    includes: ['Layout repairs', 'Plugin conflicts', 'Ongoing support'],
  },
  {
    id: 'web-app',
    group: 'app',
    need: 'I need a web app or dashboard',
    title: 'Web application development',
    summary: 'Custom applications in Angular or React that can grow with your business.',
    detail:
      'For complex interfaces, dashboards and products that need to scale, I build modular applications in Angular and React, including micro-frontend architecture where it makes sense.',
    includes: ['Angular and React', 'Dashboards', 'Micro-frontends'],
  },
  {
    id: 'integration',
    group: 'app',
    need: 'I need payments or an API connected',
    title: 'API integration',
    summary: 'Forms, payments and third-party services, connected securely.',
    detail:
      'I connect your site or application to the services you rely on, working with REST, GraphQL and JWT for secure, efficient data exchange.',
    includes: ['Payments and forms', 'REST and GraphQL', 'Secure sign-in with JWT'],
  },
  {
    id: 'accessibility',
    group: 'app',
    need: 'Everyone must be able to use my site',
    title: 'Accessibility',
    summary: 'Sites and apps built to WCAG 2.2, for people with and without disabilities.',
    detail:
      'I build to WCAG 2.2 and WAI-ARIA best practices, with semantic HTML and testing across devices, so more people can use what you offer.',
    includes: ['WCAG 2.2', 'Semantic HTML', 'Testing across devices'],
  },
  {
    id: 'deployment',
    group: 'app',
    need: 'Our releases are slow or risky',
    title: 'CI/CD automation',
    summary: 'Automated builds and releases, so updates go out without breaking the live site.',
    detail:
      'I set up consistent deployment pipelines with tools like Bamboo and Docker, which shortens the time between finishing a change and releasing it.',
    includes: ['Automated pipelines', 'Bamboo and Docker', 'Consistent environments'],
  },
];

/** Services, projects and profile links shown on the site. Edit them here. */
export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/sujit-gajare-435258120/',
  instagram: 'https://www.instagram.com/sujitgajare/',
  whatsapp: 'https://wa.me/918149862034',
};

export interface Service {
  title: string;
  /** Shown on the home page */
  summary: string;
  /** Heading, text and link on the Services page */
  tagline: string;
  detail: string;
  cta: string;
}

export const SERVICE_LIST: Service[] = [
  {
    title: 'WordPress Websites',
    summary:
      'Custom WordPress websites for portfolios, startups, and small businesses. Easy to manage, fast to load, and built to scale without unnecessary plugins.',
    tagline: 'Professional websites you can manage yourself',
    detail:
      'I build custom WordPress websites and customize existing themes to match your brand. You get a clean, responsive layout with no bloated page builders, designed to build trust and generate leads.',
    cta: 'Start your website',
  },
  {
    title: 'Shopify Stores',
    summary:
      'Online stores set up and styled to match your brand, so customers can browse and buy easily on any device.',
    tagline: 'An online store that fits your brand',
    detail:
      'I set up Shopify stores and customize their themes, from product pages to checkout settings. The result is a store that is simple for your customers to use and simple for you to run.',
    cta: 'Open your store',
  },
  {
    title: 'Web Applications',
    summary:
      'Dashboards, portals, and complex interfaces built with Angular or React, structured to grow with your business.',
    tagline: 'Scalable apps using Angular and React',
    detail:
      'I use Angular and React to deliver high-performance applications. Each part is modular and scalable, with micro-frontend architecture where it makes sense and automated deployments using tools like Bamboo and Docker.',
    cta: 'Discuss your project',
  },
  {
    title: 'Mobile Applications',
    summary:
      'Mobile apps built with React Native, so one codebase can serve both Android and iPhone users.',
    tagline: 'Android and iPhone apps with React Native',
    detail:
      'I build mobile applications with React Native. Sharing one codebase across Android and iOS keeps development and later updates simpler than building two separate apps.',
    cta: 'Plan your app',
  },
  {
    title: 'HTML, CSS & JavaScript Websites',
    summary:
      'Lightweight, hand-coded websites and landing pages for when you need speed and full control over the design.',
    tagline: 'Hand-coded pages with nothing extra',
    detail:
      'Some projects do not need a framework or a content management system. I build responsive websites and landing pages with plain HTML, CSS, and JavaScript that load quickly and are easy to host.',
    cta: 'Build your page',
  },
  {
    title: 'API Integration',
    summary:
      'Integrate forms, payments, dashboards, and third-party APIs when needed. Only what your business requires.',
    tagline: 'Seamless connections for enhanced functionality',
    detail:
      'I connect your website or application with third-party services to expand its functionality. Working with REST, GraphQL, and JWT, I ensure secure and efficient data exchange.',
    cta: 'Connect your systems',
  },
  {
    title: 'Speed & Performance',
    summary:
      'Improve loading speed, responsiveness, and Core Web Vitals. Because slow websites lose visitors and customers.',
    tagline: 'Maximizing speed and efficiency',
    detail:
      'I analyze and improve the speed of your website or application using techniques such as lazy loading, code splitting, and efficient state management. Faster pages keep visitors engaged and help your visibility in search engines.',
    cta: 'Speed up your site',
  },
  {
    title: 'Accessibility',
    summary:
      'Websites and apps that everyone can use, including people with disabilities, built to WCAG 2.2 standards.',
    tagline: 'Ensuring web usability for everyone',
    detail:
      'I build to WCAG 2.2 standards and WAI-ARIA best practices, using semantic HTML and testing across devices. This expands your audience and provides an inclusive experience for all users.',
    cta: 'Make your site accessible',
  },
  {
    title: 'Bug Fixes & Maintenance',
    summary:
      'Fix layout issues, broken features, and plugin conflicts. Ongoing support so your website stays stable and secure.',
    tagline: 'Keeping your website stable and secure',
    detail:
      'I repair layout issues, broken features, and plugin conflicts on existing websites, including ones built by someone else. Ongoing support is available after the fix.',
    cta: 'Fix your website',
  },
];

/** The tiles on the contact page. The label is also what appears in the message. */
export const ENQUIRY_OPTIONS = [
  { label: 'WordPress website', icon: 'wordpress' },
  { label: 'Shopify store', icon: 'shopify' },
  { label: 'Web application', icon: 'angular' },
  { label: 'Mobile app', icon: 'react' },
  { label: 'HTML & CSS website', icon: 'html5' },
  { label: 'API integration', icon: 'integration' },
  { label: 'Faster website', icon: 'speed' },
  { label: 'Accessibility', icon: 'accessibility' },
  { label: 'Fixes and support', icon: 'repair' },
];

export interface Project {
  name: string;
  url: string;
  image: string;
  imageAlt: string;
  text: string;
}

export const PROJECTS: Project[] = [
  {
    name: 'INOMS',
    url: 'https://inoms.in/',
    image: 'assets/project-inoms.webp',
    imageAlt: 'INOMS home page with an interactive product demo',
    text: 'Offline business software for Indian shops, garages, and workshops. It handles billing with GST, inventory, and repair jobs, and visitors can try an interactive demo on the website.',
  },
  {
    name: 'Kundali Milan',
    url: 'https://scrovawebstudio.github.io/kundali-milan/',
    image: 'assets/project-kundali-milan.webp',
    imageAlt: 'Kundali Milan home page with the birth details form',
    text: 'A free Vedic horoscope matching website. Couples enter their birth details to see their Gun Milan compatibility score, in English, Hindi, or Marathi.',
  },
];

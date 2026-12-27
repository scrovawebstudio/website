import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: Home,
    title: 'Scrova Web Studio | Websites and web apps by Sujit Gajare',
    data: {
      description:
        'Fast, accessible websites and web apps for growing businesses. Built by Sujit Gajare, a senior frontend developer in Pune with 5+ years of experience.',
    },
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
    title: 'About Sujit Gajare | Scrova Web Studio',
    data: {
      description:
        'Sujit Gajare is a senior frontend developer in Pune, India, working with Angular, React and WordPress for clients anywhere.',
    },
  },
  {
    path: 'services',
    loadComponent: () => import('./pages/services/services').then((m) => m.Services),
    title: 'Services | Scrova Web Studio',
    data: {
      description:
        'WordPress websites, redesigns, speed and bug fixes, Angular and React web apps, API integration, accessibility and CI/CD.',
    },
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
    title: 'Contact | Scrova Web Studio',
    data: {
      description:
        'Tell Sujit Gajare about your website or web app project by form, WhatsApp, phone or email.',
    },
  },
  { path: 'home', redirectTo: '' },
  { path: '**', redirectTo: '' },
];

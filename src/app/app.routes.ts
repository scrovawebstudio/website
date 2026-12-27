import { Routes } from '@angular/router';

// Each page is its own file, so a visitor first downloads only the page they opened
export const routes: Routes = [
    { path: '', pathMatch: 'full', loadComponent: () => import('./components/homePage/home/home').then((m) => m.Home), title: 'Sujit Gajare | Frontend Developer', data: { description: "Sujit Gajare — Senior Frontend Developer in Pune, India. WordPress and Shopify websites, Angular and React web applications, and React Native mobile apps." } },
    { path: 'about', loadComponent: () => import('./components/aboutPage/aboutpage/aboutpage').then((m) => m.Aboutpage), title: 'About | Sujit Gajare', data: { description: "About Sujit Gajare, a Senior Frontend Developer in Pune, India, working with Angular, React, React Native, WordPress and Shopify." } },
    { path: 'services', loadComponent: () => import('./components/servicepage/servicepage').then((m) => m.Servicepage), title: 'Services | Sujit Gajare', data: { description: "WordPress websites, Shopify stores, Angular and React web applications, React Native mobile apps, API integration, speed, accessibility and maintenance." } },
    { path: 'contact', loadComponent: () => import('./components/contactpage/contactpage').then((m) => m.Contactpage), title: 'Contact | Sujit Gajare', data: { description: "Get in touch with Sujit Gajare for collaboration or inquiries." } },
    { path: 'home', redirectTo: '' },
    { path: '**', redirectTo: '' }
];

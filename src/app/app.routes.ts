import { Routes } from '@angular/router';
import { Aboutpage } from './components/aboutPage/aboutpage/aboutpage';
import { Home } from './components/homePage/home/home';
import { Servicepage } from './components/servicepage/servicepage';
import { Contactpage } from './components/contactpage/contactpage';

export const routes: Routes = [
    { path: '', pathMatch: 'full', component: Home, title: 'Sujit Gajare | Frontend Developer', data: { description: "Sujit Gajare — Senior Frontend Developer in Pune, India. WordPress and Shopify websites, Angular and React web applications, and React Native mobile apps." } },
    { path: 'about', component: Aboutpage, title: 'About | Sujit Gajare', data: { description: "About Sujit Gajare, a Senior Frontend Developer in Pune, India, working with Angular, React, React Native, WordPress and Shopify." } },
    { path: 'services', component: Servicepage, title: 'Services | Sujit Gajare', data: { description: "WordPress websites, Shopify stores, Angular and React web applications, React Native mobile apps, API integration, speed, accessibility and maintenance." } },
    { path: 'contact', component: Contactpage, title: 'Contact | Sujit Gajare', data: { description: "Get in touch with Sujit Gajare for collaboration or inquiries." } },
    { path: 'home', redirectTo: '' },
    { path: '**', redirectTo: '' }
];

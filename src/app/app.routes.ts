import { Routes } from '@angular/router';
import { Aboutpage } from './components/aboutPage/aboutpage/aboutpage';
import { Home } from './components/homePage/home/home';
import { Servicepage } from './components/servicepage/servicepage';
import { Contactpage } from './components/contactpage/contactpage';

export const routes: Routes = [
    { path: '', pathMatch: 'full', component: Home, title: 'Sujit Gajare | Frontend Developer', data: { description: "Sujit Gajare — Senior Frontend Developer specializing in Angular, React, and accessible, high-performance web applications. Based in Maharashtra, India." } },
    { path: 'about', component: Aboutpage, title: 'About | Sujit Gajare', data: { description: "Hi, I'm a Senior Frontend Developer specializing in creating intuitive and responsive web applications." } },
    { path: 'services', component: Servicepage, title: 'Services | Sujit Gajare', data: { description: "Expert frontend development services: web applications, accessibility, API integration, CI/CD automation and performance optimization." } },
    { path: 'contact', component: Contactpage, title: 'Contact | Sujit Gajare', data: { description: "Get in touch with Sujit Gajare for collaboration or inquiries." } },
    { path: 'home', redirectTo: '' },
    { path: '**', redirectTo: '' }
];

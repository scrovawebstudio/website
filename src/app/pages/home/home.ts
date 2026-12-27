import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BeforeAfter } from '../../components/before-after/before-after';
import { ContactCta } from '../../components/contact-cta/contact-cta';
import { ServiceList } from '../../components/service-list/service-list';
import { SITE, whatsappLink } from '../../site';

@Component({
  selector: 'app-home',
  imports: [RouterLink, BeforeAfter, ContactCta, ServiceList],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly site = SITE;
  protected readonly whatsapp = whatsappLink("Hi Sujit, I'd like to talk about a project.");
  protected readonly speedTest = `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(SITE.url)}`;

  protected readonly promises = [
    {
      title: 'The right tool, not the trend',
      text: "If WordPress solves your problem faster and cheaper, I'll say so upfront. I suggest a framework only when your product needs one.",
    },
    {
      title: 'Speed that keeps visitors',
      text: 'I work on load time, responsiveness and how the site feels on a real phone, because people leave slow pages.',
    },
    {
      title: 'Usable by everyone',
      text: 'I build with WCAG 2.2 in mind from day one, not as a patch later. That means more users and a better experience for all of them.',
    },
    {
      title: 'Delivery without drama',
      text: 'Clear communication and clean deployments. Automated releases mean your live site keeps working while it improves.',
    },
  ];

  protected readonly testimonials = [
    {
      quote:
        "Sujit delivered exceptional work on our project, optimizing our web application's performance beyond our expectations. Highly recommended for frontend development.",
      name: 'Amit Sharma',
    },
    {
      quote:
        "Working with Sujit was a game-changer for our website's accessibility and design. His skills truly made a difference in our user experience.",
      name: 'Nina Patel',
    },
    {
      quote:
        'Sujit rebuilt our slow WordPress site from scratch. Page load dropped dramatically and our bounce rate improved noticeably within weeks. Solid work, great communication throughout.',
      name: 'Rahul Desai',
    },
    {
      quote:
        "He integrated a complex third-party payment API without any hiccups and kept us updated every step of the way. No drama, just results. We'll definitely work with him again.",
      name: 'Priya Mehta',
    },
  ];

  protected readonly questions = [
    {
      question: 'Do I need WordPress or a custom web app?',
      answer:
        'For most business and portfolio sites, WordPress is quicker, cheaper and easy for you to update. A custom app in Angular or React makes sense when you need complex screens, dashboards or room to scale. Tell me what the site has to do and I will recommend one.',
    },
    {
      question: 'Can you work on a site someone else built?',
      answer:
        'Yes. Fixing layout issues, broken features, plugin conflicts and slow pages on existing sites is a regular part of what I do.',
    },
    {
      question: 'Do you help after the site is live?',
      answer: 'Yes. I offer ongoing support and maintenance so your site stays stable and secure.',
    },
    {
      question: 'Do you work with clients outside Pune?',
      answer: 'Yes. I freelance remotely with teams and companies worldwide.',
    },
  ];
}

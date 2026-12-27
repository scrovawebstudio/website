import { Component } from '@angular/core';
import { ContactCta } from '../../components/contact-cta/contact-cta';
import { SITE } from '../../site';

@Component({
  selector: 'app-about',
  imports: [ContactCta],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly site = SITE;

  protected readonly skills = [
    { area: 'Web apps', tools: 'Angular, React, TypeScript, JavaScript' },
    { area: 'Websites', tools: 'WordPress, HTML5, CSS3, SCSS, Bootstrap' },
    { area: 'Integrations', tools: 'REST, GraphQL, JWT' },
    { area: 'Delivery', tools: 'Git, GitHub, Bamboo, Docker' },
    { area: 'Standards', tools: 'WCAG 2.2, WAI-ARIA, Core Web Vitals' },
  ];
}

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactCta } from '../../components/contact-cta/contact-cta';
import { SERVICES } from '../../site';

@Component({
  selector: 'app-services',
  imports: [RouterLink, ContactCta],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  protected readonly groups = [
    {
      title: 'Business websites',
      intro: 'Mostly WordPress, because it is quick to launch and easy for you to keep up to date.',
      services: SERVICES.filter((s) => s.group === 'website'),
    },
    {
      title: 'Web applications',
      intro: 'Custom work in Angular, React and TypeScript for products and internal tools.',
      services: SERVICES.filter((s) => s.group === 'app'),
    },
  ];
}

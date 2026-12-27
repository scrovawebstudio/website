import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SITE } from './site';

/** Sets the title, description, canonical address and sharing tags of each page. */
@Injectable({ providedIn: 'root' })
export class SeoStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(state: RouterStateSnapshot): void {
    const title = this.buildTitle(state) ?? SITE.name;
    let route = state.root;
    while (route.firstChild) {
      route = route.firstChild;
    }
    const description: string = route.data['description'] ?? '';
    const path = state.url.split(/[?#]/)[0].replace(/^\/|\/$/g, '');
    const url = SITE.url + (path ? `${path}/` : '');
    const image = `${SITE.url}assets/share.jpg`;

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ name: 'twitter:image', content: image });

    let canonical = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);
    this.addBusinessDetails(image);
  }

  /** Structured data that lets search engines show the studio's name and contact details. */
  private addBusinessDetails(image: string): void {
    if (this.document.getElementById('business-details')) {
      return;
    }
    const script = this.document.createElement('script');
    script.id = 'business-details';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: SITE.name,
      url: SITE.url,
      image,
      email: SITE.email,
      telephone: SITE.phone,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Pune',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      },
      founder: { '@type': 'Person', name: SITE.owner, sameAs: [SITE.linkedin, SITE.instagram] },
    });
    this.document.head.appendChild(script);
  }
}

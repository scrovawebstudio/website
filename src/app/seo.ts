import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

/** Public address of the site, with a trailing slash. Also update sitemap.xml and robots.txt in public/. */
const SITE_URL = 'https://scrovawebstudio.github.io/website/';

/** Sets the title, description, canonical address and sharing tags of each page. */
@Injectable({ providedIn: 'root' })
export class SeoStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(state: RouterStateSnapshot): void {
    const title = this.buildTitle(state) ?? 'Sujit Gajare | Frontend Developer';
    let route = state.root;
    while (route.firstChild) {
      route = route.firstChild;
    }
    const description: string = route.data['description'] ?? '';
    const path = state.url.split(/[?#]/)[0].replace(/^\/|\/$/g, '');
    const url = SITE_URL + (path ? `${path}/` : '');
    const image = `${SITE_URL}assets/profile.jpg`;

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
  }
}

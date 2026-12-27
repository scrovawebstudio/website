import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Links shared before the site had real page addresses look like /website/#/about
const oldLink = location.hash.match(/^#\/([\w-]*)/);

if (oldLink) {
  const page = oldLink[1] === 'home' ? '' : oldLink[1];
  location.replace(new URL(page, document.baseURI));
} else {
  bootstrapApplication(App, appConfig).catch((err) => console.error(err));
}

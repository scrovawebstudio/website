import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes), provideHttpClient()] });
  });

  it('shows the header and footer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('.navbar-brand')?.textContent).toContain('sujitgajare');
    expect(page.querySelector('footer')).toBeTruthy();
  });

  it('links every service to the contact page', async () => {
    const harness = await RouterTestingHarness.create('/services');
    const links = [...harness.fixture.nativeElement.querySelectorAll('a.service-cta')];
    expect(links.length).toBe(9);
    expect(links[1].getAttribute('href')).toBe('/contact?service=Shopify%20store');
  });

  it('recommends a service and chooses it on the contact page', async () => {
    const harness = await RouterTestingHarness.create('/services');
    const page: HTMLElement = harness.fixture.nativeElement;
    const choice = [...page.querySelectorAll('.choice')].find((c) => c.textContent?.includes('sell online'))!;
    choice.querySelector('input')!.click();
    await harness.fixture.whenStable();
    expect(page.querySelector('.answer h3')?.textContent).toBe('Shopify Stores');

    await harness.navigateByUrl(page.querySelector('.answer a')!.getAttribute('href')!);
    expect(page.querySelector('.bubble')?.textContent).toContain('Shopify store');
    expect(page.querySelectorAll('.tile :checked').length).toBe(1);
  });

  it('prints a greeting from the code card', async () => {
    const harness = await RouterTestingHarness.create('/about');
    const page: HTMLElement = harness.fixture.nativeElement;
    expect(page.querySelector('.code')?.textContent).toContain("builds: ['websites', 'online stores', 'web apps', 'mobile apps'],");
    page.querySelector<HTMLButtonElement>('app-code-card button')!.click();
    await harness.fixture.whenStable();
    expect(page.querySelector('.output')?.textContent).toContain('Hello!');
  });
});

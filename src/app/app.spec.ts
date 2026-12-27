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
    expect(links.map((a) => a.getAttribute('href'))).toEqual(Array(6).fill('/contact'));
  });
});

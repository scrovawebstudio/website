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

  it('shows the header, main area and footer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('.brand')?.textContent).toContain('Scrova Web Studio');
    expect(page.querySelector('main')).toBeTruthy();
    expect(page.querySelector('footer')).toBeTruthy();
  });

  for (const path of ['/', '/services', '/about', '/contact']) {
    it(`gives ${path} exactly one main heading`, async () => {
      const harness = await RouterTestingHarness.create(path);
      expect(harness.fixture.nativeElement.querySelectorAll('h1').length).toBe(1);
    });
  }
});

import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Contactpage } from './contactpage';

describe('Contactpage', () => {
  let fixture: ComponentFixture<Contactpage>;
  let page: HTMLElement;
  let http: HttpTestingController;
  const endpoint = 'https://formspree.io/f/mreoyepe';
  const answers = { name: 'Asha', email: 'asha@example.com', message: 'Slow & old' };

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Contactpage);
    await fixture.whenStable();
    page = fixture.nativeElement;
  });

  afterEach(() => http.verify());

  function fill(values: Record<string, string>): void {
    for (const [id, value] of Object.entries(values)) {
      const input = page.querySelector<HTMLInputElement>(`#${id}`)!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
    }
  }

  function pick(label: string): void {
    [...page.querySelectorAll('label')].find((tile) => tile.textContent?.trim() === label)!.querySelector('input')!.click();
  }

  async function submit(): Promise<void> {
    page.querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
  }

  it('explains what is missing instead of sending', async () => {
    await submit();
    expect(page.querySelectorAll('.error-text').length).toBe(3);
  });

  it('sends the message and confirms it on the page', async () => {
    fill(answers);
    pick('Shopify store');
    await submit();
    const request = http.expectOne(endpoint);
    expect(request.request.body).toEqual({ ...answers, service: 'Shopify store', _gotcha: '' });
    request.flush({ ok: true });
    await fixture.whenStable();
    expect(page.querySelector('[role=status]')?.textContent).toContain('has been sent');
  });

  it('keeps the message when sending fails', async () => {
    fill(answers);
    await submit();
    http.expectOne(endpoint).flush('', { status: 500, statusText: 'Error' });
    await fixture.whenStable();
    expect(page.querySelector('[role=status]')?.textContent).toContain('could not be sent');
    expect(page.querySelector<HTMLTextAreaElement>('#message')?.value).toBe(answers.message);
  });

  it('writes the message on the phone as the visitor fills in the form', async () => {
    const bubble = () => page.querySelector('.bubble')!.textContent;
    expect(bubble()).toContain('your name');
    fill(answers);
    pick('Mobile app');
    await fixture.whenStable();
    for (const text of ["I'm Asha.", 'Mobile app', 'Slow & old', 'asha@example.com']) {
      expect(bubble()).toContain(text);
    }
    expect(page.querySelector('.bubble .blank')).toBeNull();
  });

  it('opens WhatsApp without an email address', () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    fill({ name: 'Asha', message: 'Slow & old' });
    [...page.querySelectorAll('button')].find((b) => b.textContent?.includes('WhatsApp'))!.click();
    const link = new URL(open.mock.calls[0][0] as string);
    expect(link.searchParams.get('text')).toBe("Hi Sujit, I'm Asha.\n\nSlow & old");
    open.mockRestore();
  });
});

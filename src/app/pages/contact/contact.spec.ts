import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { SITE } from '../../site';

describe('Contact', () => {
  let harness: RouterTestingHarness;
  let page: HTMLElement;
  let http: HttpTestingController;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    harness = await RouterTestingHarness.create('/contact?need=speed');
    await harness.fixture.whenStable();
    page = harness.fixture.nativeElement;
  });

  afterEach(() => http.verify());

  function fill(values: Record<string, string>): void {
    for (const [id, value] of Object.entries(values)) {
      const input = page.querySelector<HTMLInputElement>(`#${id}`)!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
    }
  }

  async function submit(): Promise<void> {
    page.querySelector('form')!.dispatchEvent(new Event('submit'));
    await harness.fixture.whenStable();
  }

  const answers = { name: 'Asha', email: 'asha@example.com', message: 'Slow & old' };

  it('selects the topic the visitor came from', () => {
    const selected = page.querySelector('input[type=radio]:checked')?.closest('label');
    expect(selected?.textContent?.trim()).toBe('My site is slow');
  });

  it('explains what is missing instead of sending', async () => {
    await submit();
    expect(page.querySelectorAll('.error').length).toBe(3);
  });

  it('sends the message and confirms it', async () => {
    fill(answers);
    await submit();
    const request = http.expectOne(SITE.formEndpoint);
    expect(request.request.body).toEqual({ ...answers, need: 'My site is slow', _gotcha: '' });
    request.flush({ ok: true });
    await harness.fixture.whenStable();
    expect(page.querySelector('[role=status]')?.textContent).toContain('has been sent');
  });

  it('keeps the message and offers other ways when sending fails', async () => {
    fill(answers);
    await submit();
    http.expectOne(SITE.formEndpoint).flush('', { status: 500, statusText: 'Error' });
    await harness.fixture.whenStable();
    expect(page.querySelector('[role=status]')?.textContent).toContain('could not be sent');
    expect(page.querySelector<HTMLTextAreaElement>('#message')?.value).toBe(answers.message);
  });

  it('opens WhatsApp without needing an email address', () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    fill({ name: 'Asha', message: 'Slow & old' });
    [...page.querySelectorAll('button')].find((b) => b.textContent?.includes('WhatsApp'))!.click();
    const link = new URL(open.mock.calls[0][0] as string);
    expect(link.searchParams.get('text')).toBe(
      'Name: Asha\nTopic: My site is slow\nMessage: Slow & old',
    );
    open.mockRestore();
  });
});
